import pandas as pd
import numpy as np
from sqlalchemy import create_engine
from holiday_utils import holiday_count
from exchange_utils import exchange_rate

from sklearn.ensemble import RandomForestRegressor
from lightgbm import LGBMRegressor
from sklearn.linear_model import Ridge
from sklearn.preprocessing import StandardScaler

from sklearn.metrics import (
    mean_absolute_error, mean_squared_error, mean_absolute_percentage_error, r2_score)

# 데이터베이스 연결
engine = create_engine(
    "mysql+pymysql://hm_user:hm_passwd@localhost:4567/hm_db"
)

# 테이블 불러오기 
tourist_df = pd.read_sql("select * from tourist_counts", engine)
countries_df = pd.read_sql("select * from countries where country_id <=25", engine)
sgg_df = pd.read_sql("SELECT * FROM sigungu", engine)

# 국가 데이터 결합
df = pd.merge(
    tourist_df,
    countries_df,
    on="country_id",
    how="left"
)

# 시군구 데이터 결합
df = pd.merge(
    df,
    sgg_df[["sgg_cd", "sgg_nm"]],
    on="sgg_cd",
    how="left",
    validate="many_to_one"
)

# 대표 4개국
target_countries = ["대만", "중국", "일본", "미국"]

df = df[df["country_nm"].isin(target_countries)]

# 월별, 구군별 관광객 수 합산
df_tourist = (
    df.groupby(
        ["base_ym","sgg_nm","country_nm"],
        as_index=False
    )["tourist_cnt"].sum()
)

# 기준월 날짜형태로 변경
df_tourist["base_ym"] = pd.to_datetime(df_tourist["base_ym"])

# 파생변수
df = df_tourist.copy()

df = df.sort_values(
    ["sgg_nm","country_nm","base_ym"]
).reset_index(drop=True)

# 연도, 월
df["year"] = df["base_ym"].dt.year
df["month"] = df["base_ym"].dt.month

# 전년 동월 관광객 수
df["prev_year_cnt"] = (
    df.groupby(["sgg_nm","country_nm"])["tourist_cnt"]
    .shift(12)
)

# 전년 동월 대비 증감률
df["growth_rate"] = (
    (df["tourist_cnt"] - df["prev_year_cnt"]) / df["prev_year_cnt"] * 100)

# 공휴일 추가
df = holiday_count(df)

# horize 별 파생변수
def make_features(df, horizon):

    data = df.copy()

    # 관광객 수 Lag
    for lag in [1, 2, 3, 6]:

        data[f"lag_{lag}"] = (
            data.groupby(["sgg_nm","country_nm"])["tourist_cnt"]
            .shift(lag + horizon - 1)
        )

    # 증감률 Lag
    for lag in [1, 2, 3]:

        data[f"growth_lag_{lag}"] = (
            data.groupby(["sgg_nm","country_nm"])["growth_rate"]
            .shift(lag + horizon - 1)
        )
    
    # Horizon별 환율 추가
    data = exchange_rate(data, horizon) 
    
    # 무한대 및 결측치 처리
    data = data.replace([np.inf, -np.inf], np.nan)
    data = data.dropna().reset_index(drop=True)

    return data

# 성능 결과 저장
scores = []

# 학습된 모델 저장
saved_models = {}

# 예측 결과 저장
results = []


for horizon in [1, 2, 3]:
    
    # Horizon별 파생변수 생성
    data = make_features(df, horizon)

    # 구군별, 국가별 데이터 추출
    for (region, country), country_df in data.groupby(
        ["sgg_nm", "country_nm"]
    ):
        
        # 학습 데이터
        train = country_df[
            (country_df["base_ym"] >= "2024-01-01") &
            (country_df["base_ym"] < "2026-01-01")
        ].reset_index(drop=True)

        # 평가 데이터
        test = country_df[
            (country_df["base_ym"] >= "2026-03-01") &
            (country_df["base_ym"] < "2026-09-01")
        ].reset_index(drop=True)

        # 독립변수
        features = [
            "month",
            "prev_year_cnt",
            "lag_1",
            "lag_2",
            "lag_3",
            "lag_6",
            "growth_lag_1",
            "growth_lag_2",
            "growth_lag_3",
            "holiday_cnt",
            "exchange_lag_1",
            "exchange_lag_2",
            "exchange_lag_3",
            "exchange_rolling_3"
        ]

        X_train = train[features]
        X_test = test[features]

        # 종속변수
        y_train = train["growth_rate"]
        y_test = test["growth_rate"]

        # Ridge 모델
        model = make_pipeline(
        StandardScaler(),
        Ridge(alpha=1.0)
        )
        
        # 모델 학습
        model.fit(X_train, y_train)

        # 증감률 예측
        pred = model.predict(X_test)

        # 관광객 수 복원
        pred_cnt = (
            test["prev_year_cnt"] * (1 + pred / 100)
        ).clip(lower=0)

        actual = test["tourist_cnt"]

        # 성능 평가
        scores.append({
            "model": "Ridge",
            "sgg_nm": region,
            "country": country,
            "horizon": horizon,
            "MAE": mean_absolute_error(actual, pred_cnt),
            "RMSE": np.sqrt(
                mean_squared_error(actual, pred_cnt)
            ),
            "MAPE": mean_absolute_percentage_error(
                actual, pred_cnt
            ) * 100,
            "R2": r2_score(actual, pred_cnt)
        })

        # 모델 저장
        saved_models[(region, country, horizon)] = model

        # 예측 결과 저장
        result = test[
            ["base_ym", "sgg_nm", "country_nm", "tourist_cnt"]
        ].copy()
    
        result["horizon"] = horizon
        result["pred_growth"] = pred
        result["pred_cnt"] = pred_cnt
        
        results.append(result)
        
# 성능 평가 결과
scores_df = pd.DataFrame(scores)

# 예측 결과
result_df = pd.concat(
    results, ignore_index=True
) if results else pd.DataFrame()

scores_df.to_csv(
    "sgg_ridge_scores.csv",
    index=False,
    encoding="utf-8-sig"
)
