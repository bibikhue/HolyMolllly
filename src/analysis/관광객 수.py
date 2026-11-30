import pandas as pd
import numpy as np
from sqlalchemy import create_engine

from sklearn.ensemble import RandomForestRegressor
from lightgbm import LGBMRegressor
from sklearn.linear_model import Ridge
from sklearn.preprocessing import StandardScaler

from sklearn.metrics import (
    mean_absolute_error, mean_squared_error, mean_absolute_percentage_error, r2_score)
from holiday_utils import holiday_count
# from exchange_utils import exchange_rate
from exchange_utils_orig import exchange_rate

# 데이터베이스 연결
engine = create_engine(
    "mysql+pymysql://hm_user:hm_passwd@localhost:4567/hm_db"
)

# 테이블 불러오기 
tourist_df = pd.read_sql("select * from tourist_counts", engine)
countries_df = pd.read_sql("select * from countries where country_id <=25", engine)

# 국가 데이터 결합
df = pd.merge(
    tourist_df,
    countries_df,
    on="country_id",
    how="left"
)

# 국가 9개국 + 기타 분류
main_countries = ["대만","미국","베트남","싱가포르","일본","중국","태국","필리핀","홍콩"]

df["country_nm"] = df["country_nm"].apply(
    lambda x: x if x in main_countries else "기타"
)

# 월별, 국가별 관광객 수 합산
df_tourist = (
    df.groupby(
        ["base_ym","country_nm"],
        as_index=False
    )["tourist_cnt"].sum()
)

# 기준월 날짜형태로 변경
df_tourist["base_ym"] = pd.to_datetime(df_tourist["base_ym"])

# 파생변수
df = df_tourist.copy()

df = df.sort_values(
    ["country_nm","base_ym"]
).reset_index(drop=True)

# 연도, 월
df["month"] = df["base_ym"].dt.month
df["year"] = df["base_ym"].dt.year

# 전년 동월 관광객 수
df["prev_year_cnt"] = (
    df.groupby("country_nm")["tourist_cnt"]
    .shift(12)
)

# 전년 동월 대비 증감률
df["growth_rate"] = (
    (df["tourist_cnt"] - df["prev_year_cnt"]) / df["prev_year_cnt"] * 100)

# 공휴일 추가
df = holiday_count(df)

# Horizon별 파생변수 생성
def make_features(df, horizon):

    data = df.copy()

    # 국가별 날짜순 정렬
    data = data.sort_values(
        ["country_nm", "base_ym"]
    ).reset_index(drop=True)

    # 관광객 수 Lag
    for lag in [1, 2, 3, 6]:

        data[f"lag_{lag}"] = (
            data.groupby("country_nm")["tourist_cnt"]
            .shift(lag + horizon - 1)
        )

    # 증감률 Lag
    for lag in [1, 2, 3]:

        data[f"growth_lag_{lag}"] = (
            data.groupby("country_nm")["growth_rate"]
            .shift(lag + horizon - 1)
        )

    # Horizon별 환율 추가
    data = exchange_rate(data, horizon)

    # 무한대 처리
    data = data.replace([np.inf, -np.inf], np.nan)

    return data



####################################################################################
features = [
    "month",
    "country_nm",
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

# 성능 평가 결과 저장
scores = []

# 예측 결과 저장
results = []

# 학습된 모델 저장
saved_models = {}

for horizon in [1, 2, 3]:

    # Horizon별 파생변수 생성
    data = make_features(df, horizon)
    
    # # Horizon별 학습 종료 기준
    # train_end = pd.Timestamp("2026-01-01") - pd.DateOffset(
    #     months=horizon - 1
    # )

    # 학습 데이터
    train = data[
        (data["base_ym"] >= "2024-01-01") &
        (data["base_ym"] < "2026-01-01")
    ].reset_index(drop=True)

    train = train.dropna(subset=features)
    
    # 평가 데이터
    test = data[
        (data["base_ym"] >= "2026-01-01") &
        (data["base_ym"] < "2026-09-01")
    ].reset_index(drop=True)

    # 독립변수
    X_train = train[features]
    X_test = test[features]
    
    # 원핫인코딩
    X_train = pd.get_dummies(
        X_train,
        columns=["country_nm"],
        dtype=int
    )

    X_test = pd.get_dummies(
        X_test,
        columns=["country_nm"],
        dtype=int
    )

    # 종속변수
    y_train = train["tourist_cnt"]
    y_test = test["tourist_cnt"]

    
    # 랜덤포레스트 모델
    rf_model = RandomForestRegressor(random_state=42)
    rf_model.fit(X_train, y_train)
    rf_pred = rf_model.predict(X_test) # 예측
    rf_pred = np.maximum(rf_pred, 0)

    # lightGBM
    lgbm_model = LGBMRegressor(random_state=42)    
    lgbm_model.fit(X_train, y_train)
    lgbm_pred = lgbm_model.predict(X_test)
    lgbm_pred = np.maximum(lgbm_pred, 0)

    # Ridge
    # 독립변수 표준화
    scaler = StandardScaler()
    
    X_train_scaled = scaler.fit_transform(X_train)
    X_test_scaled = scaler.transform(X_test)
    
    ridge_model = Ridge(alpha=1.0)
    ridge_model.fit(X_train_scaled, y_train)
    
    ridge_pred = ridge_model.predict(X_test_scaled)
    ridge_pred = np.maximum(ridge_pred, 0)

    # 모델별 예측 결과
    predictions = {
        "RandomForest": rf_pred,
        "LightGBM": lgbm_pred,
        "Ridge": ridge_pred
    }
    
    actual = y_test.to_numpy()
    
    for model_name, pred in predictions.items():
    
        # 성능 평가
        scores.append({
            "model": model_name,
            "horizon": horizon,
            "MAE": mean_absolute_error(actual, pred),
            "RMSE": np.sqrt(
                mean_squared_error(actual, pred)
            ),
            "MAPE": (
                mean_absolute_percentage_error(
                    actual, pred
                ) * 100
            ),
            "R2": r2_score(actual, pred)
        })
    
        # 예측 결과 저장
        result = test[
            ["base_ym", "country_nm", "tourist_cnt"]
        ].copy()
    
        result["model"] = model_name
        result["horizon"] = horizon
        result["pred_cnt"] = pred
    
        results.append(result)


# 성능 평가 결과
scores_df = pd.DataFrame(scores)

# 예측 결과
result_df = pd.concat(
    results, ignore_index=True
) if results else pd.DataFrame()

scores_df.to_csv(
    "tot_torist_1.csv",
    index=False,
    encoding="utf-8-sig"
)
