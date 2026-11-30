from sqlalchemy import text

from db import get_connection


def get_accommodations():
    query = text("""
        SELECT poi_id, place_nm, category_nm, latitude, longitude, address
        FROM tourism_places
        WHERE place_type = '관광지'
          AND category_nm IN ('호텔', '기타숙박')
          AND latitude IS NOT NULL
          AND longitude IS NOT NULL
        ORDER BY category_nm, place_nm
    """)
    with get_connection() as connection:
        rows = connection.execute(query).mappings().all()
    return [
        {
            "id": row["poi_id"],
            "name": row["place_nm"],
            "category": row["category_nm"],
            "latitude": float(row["latitude"]),
            "longitude": float(row["longitude"]),
            "address": row["address"],
        }
        for row in rows
    ]


def get_bus_stops():
    query = text("""
        SELECT station_name, latitude, longitude
        FROM bus_stops
        WHERE latitude IS NOT NULL
          AND longitude IS NOT NULL
        ORDER BY station_name, longitude, latitude
    """)
    with get_connection() as connection:
        rows = connection.execute(query).mappings().all()
    return [
        {
            "id": f"{row['station_name']}:{row['longitude']}:{row['latitude']}",
            "name": row["station_name"],
            "latitude": float(row["latitude"]),
            "longitude": float(row["longitude"]),
        }
        for row in rows
    ]


def get_tourist_attractions():
    query = text("""
        SELECT poi_id, place_nm, category_nm, latitude, longitude, address
        FROM tourism_places
        WHERE place_type = '관광지'
          AND category_nm = '부산명소'
          AND latitude IS NOT NULL
          AND longitude IS NOT NULL
        ORDER BY place_nm
    """)
    with get_connection() as connection:
        rows = connection.execute(query).mappings().all()
    return [
        {
            "id": row["poi_id"],
            "name": row["place_nm"],
            "category": row["category_nm"],
            "latitude": float(row["latitude"]),
            "longitude": float(row["longitude"]),
            "address": row["address"],
        }
        for row in rows
    ]


def get_experiential_attractions():
    query = text("""
        SELECT place_nm, latitude, longitude, address
        FROM busan_marine_experiences
        WHERE latitude IS NOT NULL
          AND longitude IS NOT NULL
        ORDER BY place_nm, sgg_cd
    """)
    with get_connection() as connection:
        rows = connection.execute(query).mappings().all()
    return [
        {
            "id": f"{row['place_nm']}:{row['longitude']}:{row['latitude']}",
            "name": row["place_nm"],
            "category": "체험형 관광지",
            "latitude": float(row["latitude"]),
            "longitude": float(row["longitude"]),
            "address": row["address"],
        }
        for row in rows
    ]


def get_tourist_information_centers():
    query = text("""
        SELECT place_nm, longitude, latitude, op_time, address, supported_languages
        FROM busan_tourist_info
        WHERE latitude IS NOT NULL
          AND longitude IS NOT NULL
          AND place_nm IS NOT NULL
          AND place_nm <> ''
        ORDER BY place_nm
    """)
    with get_connection() as connection:
        rows = connection.execute(query).mappings().all()
    return [
        {
            "id": f"{row['place_nm']}:{row['longitude']}:{row['latitude']}",
            "name": row["place_nm"],
            "latitude": float(row["latitude"]),
            "longitude": float(row["longitude"]),
            "address": row["address"],
            "operating_hours": row["op_time"],
            "supported_languages": row["supported_languages"],
        }
        for row in rows
    ]
