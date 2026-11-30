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
from exchange_utils import exchange_rate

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

# 관광객 수 Lag
for lag in [1, 2, 3, 6]:
    df[f"lag_{lag}"] = (
        df.groupby("country_nm")["tourist_cnt"].shift(lag)
    )

# 증감률 Lag
for lag in [1, 2, 3]:
    df[f"growth_lag_{lag}"] = (
        df.groupby("country_nm")["growth_rate"].shift(lag)
    )

# 공휴일 추가
df = holiday_count(df)

# 환율 추가 
df = exchange_rate(df)

####################################################################################
# 학습/평가데이터
train = df[
    (df["base_ym"] >= "2024-01-01") &
    (df["base_ym"] < "2026-01-01")
].reset_index(drop=True)
test = df[
    (df["base_ym"] >= "2026-01-01") &
    (df["base_ym"] < "2026-09-01")
].reset_index(drop=True)


# 독립/종속변수
X_train = train.drop(["base_ym","tourist_cnt","growth_rate","year"], axis=1)
X_test = test.drop(["base_ym","tourist_cnt","growth_rate","year"], axis=1)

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

# 전년 동월 대비 증감률
y_train = train["growth_rate"]
y_test = test["growth_rate"]

######################################################################################################
# 랜덤포레스트 모델
rf_model = RandomForestRegressor(random_state=42)

rf_model.fit(X_train, y_train)

rf_pred = rf_model.predict(X_test) # 예측

# lightGBM
lgbm_model = LGBMRegressor(random_state=42)

lgbm_model.fit(X_train, y_train)

lgbm_pred = lgbm_model.predict(X_test)

# Ridge
# 독립변수 표준화
scaler = StandardScaler()

X_train_scaled = scaler.fit_transform(X_train)
X_test_scaled = scaler.transform(X_test)

ridge_model = Ridge(alpha=1.0)
ridge_model.fit(X_train_scaled, y_train)
ridge_pred = ridge_model.predict(X_test_scaled)

mean_absolute_error(y_test, ridge_pred)
np.sqrt(mean_squared_error(y_test, ridge_pred))

###################################################################################################

# 실제값 예측값 평균, 표준편차
df["tourist_cnt"].mean()
df["tourist_cnt"].std()

np.mean(rf_pred)
np.mean(lgbm_pred)
np.mean(ridge_pred)
np.std(rf_pred)
np.std(lgbm_pred)
np.std(ridge_pred)

# 모델별 관광객 수 복원
rf_cnt = (
    test["prev_year_cnt"] * (1 + rf_pred / 100)
).clip(lower=0)

lgbm_cnt = (
    test["prev_year_cnt"] * (1 + lgbm_pred / 100)
).clip(lower=0)

ridge_cnt = (
    test["prev_year_cnt"] * (1 + ridge_pred / 100)
).clip(lower=0)

actual = test["tourist_cnt"]

# 모델별 예측 결과
models = {
    "RandomForest": rf_cnt,
    "LightGBM": lgbm_cnt,
    "Ridge": ridge_cnt
}

# 모델별 성능 평가
scores = []

for name, pred in models.items():
    scores.append({
        "model": name,
        "MAE": mean_absolute_error(actual, pred),
        "RMSE": np.sqrt(mean_squared_error(actual, pred)),
        "MAPE": mean_absolute_percentage_error(actual, pred) * 100,
        "R2": r2_score(actual, pred)
    })

# 성능 평가 결과
scores_df = pd.DataFrame(scores)
