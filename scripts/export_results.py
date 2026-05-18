"""
export_results.py
Runs all 10 SQL query files against data/orders.db and exports
each result as a CSV to data/processed/.
"""

import sqlite3
import pandas as pd
import os
import glob

BASE_DIR      = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DB_PATH       = os.path.join(BASE_DIR, 'data', 'orders.db')
SQL_DIR       = os.path.join(BASE_DIR, 'sql')
PROCESSED_DIR = os.path.join(BASE_DIR, 'data', 'processed')

os.makedirs(PROCESSED_DIR, exist_ok=True)

conn = sqlite3.connect(DB_PATH)

sql_files = sorted(glob.glob(os.path.join(SQL_DIR, '*.sql')))
if not sql_files:
    print("No SQL files found in /sql/ — run from repo root.")
    exit(1)

for sql_file in sql_files:
    name     = os.path.splitext(os.path.basename(sql_file))[0]
    out_csv  = os.path.join(PROCESSED_DIR, f'{name}.csv')

    with open(sql_file) as f:
        query = f.read()

    # Strip comment-only lines for execution (SQLite handles -- comments fine)
    df = pd.read_sql_query(query, conn)
    df.to_csv(out_csv, index=False)
    print(f"Exported: {name}.csv — {len(df)} rows")

conn.close()
print(f"\n✓ All exports written to {PROCESSED_DIR}")
