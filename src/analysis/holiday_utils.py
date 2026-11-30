import holidays
import pandas as pd

COUNTRY_CODES = {
    "대만": "TW", 
    "미국": "US", 
    "베트남": "VN", 
    "싱가포르": "SG", 
    "일본": "JP",
    "중국": "CN", 
    "태국": "TH", 
    "필리핀": "PH", 
    "홍콩": "HK",
}


def holiday_count(df):
    df = df.copy()
    years = sorted(df["base_ym"].dt.year.unique().tolist())

    # 국가별/월별 공휴일 수를 한 번에 집계
    rows = [
        (country, pd.Timestamp(d.year, d.month, 1))
        for country, code in COUNTRY_CODES.items()
        for d in holidays.country_holidays(code, years=years, observed=True)
    ]
    counts = (
        pd.DataFrame(rows, columns=["country_nm", "base_ym"])
        .value_counts()
        .rename("holiday_cnt")
        .reset_index()
    )

    df = df.merge(counts, on=["country_nm", "base_ym"], how="left")
    df["holiday_cnt"] = df["holiday_cnt"].fillna(0)  # 공휴일 없는 달은 0

    # 기타: 9개국 평균
    is_main = df["country_nm"].isin(COUNTRY_CODES)
    main_mean = df[is_main].groupby("base_ym")["holiday_cnt"].mean()
    df.loc[~is_main, "holiday_cnt"] = df.loc[~is_main, "base_ym"].map(main_mean)
    return df
