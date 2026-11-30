from sqlalchemy import text

from db import get_connection


# Festival IDs use 3,000,000,000 + UC_SEQ; concert IDs use
# 2,100,000,000 + the source concert number (see the two DB loaders).
def get_events(start_date: str, end_date: str):
    query = text(
        """
        SELECT DISTINCT event_id, event_type_cd, event_type_nm, event_nm, place_nm,
               start_date, end_date, event_time,
               CASE
                   WHEN event_type_cd = 3
                        AND event_id BETWEEN 3000000000 AND 3000099999 THEN 'festival'
                   WHEN event_type_cd = 3 AND event_id >= 2100000000 THEN 'concert'
                   ELSE 'mice'
               END AS category
        FROM mice_events
        WHERE start_date <= :end_date AND end_date >= :start_date
        ORDER BY start_date, event_nm
        LIMIT 2000
        """
    )
    with get_connection() as connection:
        rows = connection.execute(
            query, {"start_date": start_date, "end_date": end_date}
        ).mappings()
        return [
            {
                **row,
                "start_date": row["start_date"].isoformat(),
                "end_date": row["end_date"].isoformat(),
            }
            for row in rows
        ]
