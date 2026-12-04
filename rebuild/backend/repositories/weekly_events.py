import json
from uuid import uuid4

from sqlalchemy import text

from db import get_connection


def ensure_tables():
    # Existing installations also receive these tables without reinitializing the DB.
    with get_connection() as connection:
        connection.execute(text("""
            CREATE TABLE IF NOT EXISTS weekly_events_subscriptions (
                id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
                email VARCHAR(254) NOT NULL UNIQUE,
                start_date DATE NOT NULL,
                end_date DATE NULL,
                categories TEXT NOT NULL,
                holiday_country VARCHAR(3) NULL,
                weekdays TEXT NOT NULL,
                send_time CHAR(5) NOT NULL,
                active BOOLEAN NOT NULL DEFAULT TRUE,
                registered_at DATETIME(6) NOT NULL,
                INDEX weekly_events_active (active, start_date, end_date)
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
        """))
        connection.execute(text("""
            ALTER TABLE weekly_events_subscriptions
            ADD COLUMN IF NOT EXISTS holiday_country VARCHAR(3) NULL
        """))
        connection.execute(text("""
            CREATE TABLE IF NOT EXISTS weekly_events_deliveries (
                subscription_id BIGINT UNSIGNED NOT NULL,
                delivery_date DATE NOT NULL,
                token CHAR(32) NOT NULL,
                state VARCHAR(12) NOT NULL,
                attempts INT NOT NULL DEFAULT 0,
                retry_after DATETIME NOT NULL,
                sent_at DATETIME NULL,
                PRIMARY KEY (subscription_id, delivery_date),
                FOREIGN KEY (subscription_id) REFERENCES weekly_events_subscriptions(id)
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
        """))


def subscribe(settings):
    ensure_tables()
    params = {"holiday_country": None, **settings, "categories": json.dumps(settings["categories"]),
              "weekdays": json.dumps(settings["weekdays"])}
    with get_connection() as connection:
        connection.execute(text("""
            INSERT INTO weekly_events_subscriptions
                (email, start_date, end_date, categories, holiday_country, weekdays, send_time, registered_at)
            VALUES (:email, :start_date, :end_date, :categories, :holiday_country, :weekdays, :send_time, UTC_TIMESTAMP(6))
            ON DUPLICATE KEY UPDATE start_date=VALUES(start_date), end_date=VALUES(end_date),
                categories=VALUES(categories), holiday_country=VALUES(holiday_country), weekdays=VALUES(weekdays), send_time=VALUES(send_time),
                active=TRUE, registered_at=UTC_TIMESTAMP(6)
        """), params)


def unsubscribe(email):
    ensure_tables()
    with get_connection() as connection:
        connection.execute(text("UPDATE weekly_events_subscriptions SET active=FALSE WHERE email=:email"), {"email": email})


def get_active(today):
    with get_connection() as connection:
        rows = connection.execute(text("""
            SELECT * FROM weekly_events_subscriptions
            WHERE active=TRUE AND start_date<=:today AND (end_date IS NULL OR end_date>=:today)
        """), {"today": today}).mappings()
        return [{**row, "categories": json.loads(row["categories"]),
                 "weekdays": json.loads(row["weekdays"])} for row in rows]


def claim(subscription, delivery_date):
    params = {"id": subscription["id"], "date": delivery_date, "token": uuid4().hex,
              "registered_at": subscription["registered_at"]}
    with get_connection() as connection:
        # Serialize claims with cancellation/settings changes and other server workers.
        active = connection.execute(text("""
            SELECT id FROM weekly_events_subscriptions
            WHERE id=:id AND active=TRUE AND registered_at=:registered_at FOR UPDATE
        """), params).first()
        if not active:
            return None
        connection.execute(text("""
            INSERT IGNORE INTO weekly_events_deliveries
                (subscription_id, delivery_date, token, state, retry_after)
            VALUES (:id, :date, :token, 'pending', UTC_TIMESTAMP())
        """), params)
        result = connection.execute(text("""
            UPDATE weekly_events_deliveries
            SET token=:token, state='sending', attempts=attempts+1,
                retry_after=DATE_ADD(UTC_TIMESTAMP(), INTERVAL 10 MINUTE)
            WHERE subscription_id=:id AND delivery_date=:date AND state<>'sent'
                AND attempts<3 AND retry_after<=UTC_TIMESTAMP()
        """), params)
        return params["token"] if result.rowcount == 1 else None


def finish(subscription_id, delivery_date, token, success):
    with get_connection() as connection:
        connection.execute(text("""
            UPDATE weekly_events_deliveries SET state=:state,
                sent_at=CASE WHEN :success THEN UTC_TIMESTAMP() ELSE NULL END,
                retry_after=DATE_ADD(UTC_TIMESTAMP(), INTERVAL 5 MINUTE)
            WHERE subscription_id=:id AND delivery_date=:date AND token=:token
        """), {"state": "sent" if success else "failed", "success": success,
               "id": subscription_id, "date": delivery_date, "token": token})
