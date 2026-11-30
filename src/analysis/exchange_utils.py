import pandas as pd

# 경로는 한 곳에서만 관리 (함수 인자로 바꿔 넘겨도 됨)
EXCHANGE_CSV = "C:/Users/user/Desktop/프로젝트/team1Project/sources/results/봉진 데이터/원 데이터/환율_월별.csv"

EXCHANGE_FEATURES = [
    "exchange_lag_1", "exchange_lag_2", "exchange_lag_3", "exchange_rolling_3",
]


def exchange_rate(df, horizon=1, path=EXCHANGE_CSV):
    ex = pd.read_csv(path, usecols=["month", "nationality", "krw_per_unit"]).rename(
        columns={"month": "base_ym", "nationality": "country_nm", "krw_per_unit": "rate"}
    )
    ex["base_ym"] = pd.to_datetime(ex["base_ym"])

    # 국가 x 월 전체 격자로 맞춤 (df의 마지막 월까지 포함)
    # -> 중간에 빠진 월이 있어도 shift가 어긋나지 않고, 평가 구간 월의 행도 항상 존재
    months = pd.date_range(ex["base_ym"].min(), df["base_ym"].max(), freq="MS")
    full = pd.MultiIndex.from_product(
        [ex["country_nm"].unique(), months], names=["country_nm", "base_ym"]
    )
    ex = ex.set_index(["country_nm", "base_ym"]).reindex(full).reset_index()

    # 통화 단위가 제각각(USD 약 1,400원 vs VND 약 0.05원)이라 수준값 대신 전월 대비 변화율 사용
    ex["chg"] = ex.groupby("country_nm")["rate"].pct_change(fill_method=None)
    g = ex.groupby("country_nm")["chg"]

    for lag in [1, 2, 3]:
        ex[f"exchange_lag_{lag}"] = g.shift(lag + horizon - 1)
    ex["exchange_rolling_3"] = g.transform(lambda x: x.shift(horizon).rolling(3).mean())

    df = df.merge(
        ex[["base_ym", "country_nm", *EXCHANGE_FEATURES]],
        on=["base_ym", "country_nm"],
        how="left",
        validate="many_to_one",
    )

    # 기타 그룹: 변화 없음(0)으로 처리
    df.loc[df["country_nm"] == "기타", EXCHANGE_FEATURES] = 0
    return df
