"""
dataset_generator.py
Generates synthetic supply chain orders data (1,000 rows) with realistic
business anomalies baked in for portfolio storytelling.

Business Rules Encoded:
  - Overall OTIF ~78%
  - Carrier C Express: OTIF drops to 58% in Q3, normal 81% otherwise
  - Dock Bay 7: avg dwell 6.4 hrs vs fleet avg 3.2 hrs
  - Electronics fill rate: 84% vs 94% company average
  - Q4 (Oct-Dec): 30% more orders (holiday surge)
  - Order accuracy: 94% overall, 89% for Late/Partial orders
"""

import pandas as pd
import numpy as np
from faker import Faker
import random
import os
from datetime import date, timedelta

fake = Faker()
np.random.seed(42)
random.seed(42)

# ── Constants ───────────────────────────────────────────────────────────────
CARRIERS = [
    'FastFreight Co',
    'BlueLine Logistics',
    'Carrier C Express',
    'NorthStar Shipping',
    'PrimeDock LLC',
]

REGIONS = ['North', 'South', 'East', 'West', 'Central']

SKU_CATEGORIES = ['Electronics', 'Apparel', 'Industrial', 'Food & Beverage', 'Healthcare']

# Fill rate by SKU category (units_shipped / units_ordered)
# Most categories fill >=97% so they contribute to OTIF
# Electronics is the intentional outlier at 84%
SKU_FILL_RATES = {
    'Electronics':    0.84,   # intentional gap — 10pp below average
    'Apparel':        0.98,
    'Industrial':     0.97,
    'Food & Beverage':0.99,
    'Healthcare':     0.98,
}

YEAR = date.today().year - 1  # use last full year

# ── Month weight distribution (Q4 surge = 30% more orders) ──────────────────
# Base weight 1.0 per month; Q4 months get 1.3x weight
MONTH_WEIGHTS = [1.0]*9 + [1.3, 1.3, 1.3]  # Jan-Sep=1.0, Oct-Dec=1.3

def weighted_date(year):
    """Pick a random date weighted toward Q4."""
    months = list(range(1, 13))
    month = random.choices(months, weights=MONTH_WEIGHTS, k=1)[0]
    # Pick random day within the month
    if month == 12:
        max_day = 31
    elif month in [4, 6, 9, 11]:
        max_day = 30
    elif month == 2:
        max_day = 28
    else:
        max_day = 31
    day = random.randint(1, max_day)
    return date(year, month, day)

def get_dwell_time(dock_bay):
    """
    Dock Bay 7 is an outlier — avg 6.4 hrs vs fleet avg 3.2 hrs.
    All other bays: normal(3.2, 1.4), clamped 0.5–14.0.
    """
    if dock_bay == 7:
        val = np.random.normal(6.4, 1.8)
    else:
        val = np.random.normal(3.2, 1.4)
    return round(float(np.clip(val, 0.5, 14.0)), 2)

def get_otif_prob(carrier, order_date):
    """
    Carrier C Express: 58% OTIF in Q3, 81% otherwise.
    All other carriers average ~82%.
    Combined fleet produces ~78% overall.
    """
    month = order_date.month
    is_q3 = month in [7, 8, 9]

    if carrier == 'Carrier C Express':
        return 0.58 if is_q3 else 0.81
    elif carrier == 'FastFreight Co':
        return 0.84
    elif carrier == 'BlueLine Logistics':
        return 0.80
    elif carrier == 'NorthStar Shipping':
        return 0.82
    elif carrier == 'PrimeDock LLC':
        return 0.79
    return 0.78

def get_delivery_status(ship_date, due_date, units_shipped, units_ordered):
    """
    Determine delivery_status from ship/due dates and fill.
    On Time:  ship_date <= due_date AND fill >= 95%
    Partial:  fill < 95% (regardless of timing)
    Late:     ship_date > due_date AND fill >= 95%
    Failed:   ship_date > due_date + 2 AND fill < 50%
    """
    on_time = ship_date <= due_date
    fill_pct = units_shipped / units_ordered if units_ordered > 0 else 0
    full = fill_pct >= 0.95

    if on_time and full:
        return 'On Time'
    elif not on_time and full:
        return 'Late'
    elif fill_pct < 0.50:
        return 'Failed'
    else:
        return 'Partial'

# ── Main Generation Loop ────────────────────────────────────────────────────
rows = []
for i in range(1, 1001):
    order_id   = f'ORD-{i:05d}'
    order_date = weighted_date(YEAR)
    due_lag    = random.randint(3, 7)
    due_date   = order_date + timedelta(days=due_lag)

    carrier      = random.choice(CARRIERS)
    region       = random.choice(REGIONS)
    dock_bay     = random.randint(1, 8)
    sku_category = random.choice(SKU_CATEGORIES)

    units_ordered = random.randint(10, 500)

    # Fill rate with SKU-specific rule
    # Non-Electronics categories: fill always >= 95% (tight distribution)
    # Electronics: lower fill creates the story anomaly
    base_fill = SKU_FILL_RATES[sku_category]
    if sku_category == 'Electronics':
        fill_noise = np.random.normal(0, 0.04)
        fill_rate  = float(np.clip(base_fill + fill_noise, 0.60, 0.94))
    else:
        # High fill rate, floored at 0.95 to ensure OTIF eligibility
        fill_noise = np.random.normal(0, 0.01)
        fill_rate  = float(np.clip(base_fill + fill_noise, 0.95, 1.0))
    units_shipped = int(units_ordered * fill_rate)

    # Apply OTIF probability: base case = on-time; penalty = push ship past due
    otif_prob = get_otif_prob(carrier, order_date)
    if random.random() > otif_prob:
        # Late delivery — ship 1-4 days after due date
        ship_date = due_date + timedelta(days=random.randint(1, 4))
    else:
        # On-time delivery — ship 0 to due_lag days after order date
        ship_date = order_date + timedelta(days=random.randint(0, due_lag))

    delivery_status = get_delivery_status(ship_date, due_date, units_shipped, units_ordered)

    dwell_time_hrs = get_dwell_time(dock_bay)

    # Order accuracy: 94% overall; Late/Partial/Failed orders only 89% accurate
    if delivery_status in ('Late', 'Partial', 'Failed'):
        order_accuracy = random.random() < 0.89
    else:
        order_accuracy = random.random() < 0.97

    rows.append({
        'order_id':        order_id,
        'order_date':      order_date.isoformat(),
        'ship_date':       ship_date.isoformat(),
        'due_date':        due_date.isoformat(),
        'carrier':         carrier,
        'region':          region,
        'dock_bay':        dock_bay,
        'units_ordered':   units_ordered,
        'units_shipped':   units_shipped,
        'delivery_status': delivery_status,
        'dwell_time_hrs':  dwell_time_hrs,
        'order_accuracy':  order_accuracy,
        'sku_category':    sku_category,
    })

df = pd.DataFrame(rows)

# ── Save ────────────────────────────────────────────────────────────────────
out_path = os.path.join(os.path.dirname(__file__), '..', 'data', 'raw', 'orders.csv')
out_path = os.path.abspath(out_path)
os.makedirs(os.path.dirname(out_path), exist_ok=True)
df.to_csv(out_path, index=False)

# ── Summary stats ───────────────────────────────────────────────────────────
otif = df[(df['ship_date'] <= df['due_date']) & (df['units_shipped'] >= df['units_ordered'])]
print(f"Generated {len(df)} rows → {out_path}")
print(f"Overall OTIF (On Time status): {(df['delivery_status']=='On Time').mean()*100:.1f}%")
print(f"Q4 orders: {len(df[df['order_date'].str[5:7].isin(['10','11','12'])])} (target ~325)")
bay7 = df[df['dock_bay'] == 7]
print(f"Dock Bay 7 avg dwell: {bay7['dwell_time_hrs'].mean():.2f} hrs  (target ~6.4)")
elec = df[df['sku_category'] == 'Electronics']
print(f"Electronics fill rate: {elec['units_shipped'].sum()/elec['units_ordered'].sum()*100:.1f}%  (target ~84%)")
print(f"Delivery status breakdown:\n{df['delivery_status'].value_counts().to_string()}")
