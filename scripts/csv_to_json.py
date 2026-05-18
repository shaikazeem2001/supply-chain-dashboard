"""
csv_to_json.py
Converts all CSVs in data/processed/ to JSON files in web/public/data/.
Run this after export_results.py so the Next.js dashboard can load fixture data.
"""

import pandas as pd
import json
import os
import glob

BASE_DIR  = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC_DIR   = os.path.join(BASE_DIR, 'data', 'processed')
DEST_DIR  = os.path.join(BASE_DIR, 'web', 'public', 'data')

os.makedirs(DEST_DIR, exist_ok=True)

# Map CSV filename → JSON filename for the web app
NAME_MAP = {
    '01_otif_monthly':            'otif_monthly',
    '02_fill_rate_by_sku':        'fill_rate_sku',
    '03_dwell_time_by_bay':       'dwell_by_bay',
    '04_carrier_performance':     'carrier_perf',
    '05_order_accuracy_trend':    'accuracy_trend',
    '06_late_delivery_root_cause':'late_root_cause',
    '07_q3_anomaly_investigation':'q3_anomaly',
    '08_regional_fill_rate':      'regional_fill',
    '09_dock_scheduling_analysis':'dock_schedule',
    '10_executive_summary_view':  'exec_summary',
}

csv_files = sorted(glob.glob(os.path.join(SRC_DIR, '*.csv')))
for csv_file in csv_files:
    stem    = os.path.splitext(os.path.basename(csv_file))[0]
    js_name = NAME_MAP.get(stem, stem)
    out     = os.path.join(DEST_DIR, f'{js_name}.json')

    df = pd.read_csv(csv_file)
    df.to_json(out, orient='records', indent=2)
    print(f"Converted: {stem}.csv → {js_name}.json  ({len(df)} rows)")

print(f"\n✓ JSON fixtures written to {DEST_DIR}")
