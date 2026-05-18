"""
load_to_sqlite.py
Loads data/raw/orders.csv into a SQLite database at data/orders.db.
Creates the `orders` table with proper types and adds indexes for fast queries.
"""

import sqlite3
import pandas as pd
import os

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CSV_PATH = os.path.join(BASE_DIR, 'data', 'raw', 'orders.csv')
DB_PATH  = os.path.join(BASE_DIR, 'data', 'orders.db')

print(f"Loading {CSV_PATH} ...")
df = pd.read_csv(CSV_PATH)

# Normalize boolean column (True/False → 1/0 for SQLite)
df['order_accuracy'] = df['order_accuracy'].astype(int)

conn = sqlite3.connect(DB_PATH)
cur  = conn.cursor()

cur.execute("DROP TABLE IF EXISTS orders")
cur.execute("""
CREATE TABLE orders (
    order_id        TEXT PRIMARY KEY,
    order_date      TEXT NOT NULL,
    ship_date       TEXT NOT NULL,
    due_date        TEXT NOT NULL,
    carrier         TEXT NOT NULL,
    region          TEXT NOT NULL,
    dock_bay        INTEGER NOT NULL,
    units_ordered   INTEGER NOT NULL,
    units_shipped   INTEGER NOT NULL,
    delivery_status TEXT NOT NULL,
    dwell_time_hrs  REAL NOT NULL,
    order_accuracy  INTEGER NOT NULL,   -- 1=True, 0=False
    sku_category    TEXT NOT NULL
)
""")

df.to_sql('orders', conn, if_exists='replace', index=False)

# Add indexes for common filter columns
cur.execute("CREATE INDEX IF NOT EXISTS idx_order_date      ON orders(order_date)")
cur.execute("CREATE INDEX IF NOT EXISTS idx_carrier         ON orders(carrier)")
cur.execute("CREATE INDEX IF NOT EXISTS idx_dock_bay        ON orders(dock_bay)")
cur.execute("CREATE INDEX IF NOT EXISTS idx_delivery_status ON orders(delivery_status)")
conn.commit()

row_count = cur.execute("SELECT COUNT(*) FROM orders").fetchone()[0]
print(f"✓ Loaded {row_count} rows into {DB_PATH}")
conn.close()
