<div align="center">

# 📦 Supply Chain Operations Analytics Dashboard

**A full-stack, data-driven analytics portfolio project for a Data Support / Operations Analyst role.**

Simulates a real warehouse/distribution center tracking four mission-critical logistics KPIs across 1,000 synthetic orders — from Python data generation to an interactive Next.js web dashboard.

[![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=nextdotjs)](https://nextjs.org)
[![Python](https://img.shields.io/badge/Python-3.10+-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://python.org)
[![SQLite](https://img.shields.io/badge/SQLite-3-003B57?style=for-the-badge&logo=sqlite)](https://sqlite.org)
[![Recharts](https://img.shields.io/badge/Recharts-2.x-22b5bf?style=for-the-badge)](https://recharts.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript)](https://typescriptlang.org)

[Live Demo](#) · [Report Bug](https://github.com/shaikazeem2001/supply-chain-dashboard/issues) · [View PRD](#)

</div>

---

## 📸 Screenshots

### Executive Overview
![Executive Overview](docs/screenshots/01_overview.png)
*4 live KPI cards with sparklines, monthly OTIF & accuracy trend line, carrier scorecard, and delivery status donut*

### Delivery Performance
![Delivery Performance](docs/screenshots/02_delivery.png)
*Carrier OTIF bar chart with Carrier C highlighted, monthly trend, donut breakdown, and regional performance table*

### Dock & Dwell Time
![Dock & Dwell Time](docs/screenshots/03_dwell.png)
*Fleet avg stats, dock bay bar chart, and color-coded Bay × Day-of-Week heatmap revealing Bay 7 as the outlier*

### Process Improvement Findings
![Process Improvement Findings](docs/screenshots/04_findings.png)
*3 data-backed findings with root cause analysis, projected impact bars, and a prioritized action matrix*

---

## 🎯 Project Summary

This is a **production-grade portfolio project** demonstrating end-to-end data analytics skills across the full stack:

| Layer | Technology | Purpose |
|-------|-----------|---------|
| Data Generation | Python · pandas · Faker | 1,000-row synthetic orders dataset with baked-in anomalies |
| Database | SQLite 3 | Relational store with indexed query layer |
| Analytics | SQL (10 queries) | KPI computation, trend analysis, root cause detection |
| API / Transform | Python scripts | CSV → JSON pipeline for the web frontend |
| Frontend | Next.js 14 · TypeScript | App Router SPA with 4 analytics pages |
| Charts | Recharts 2 | Line, bar, donut, sparkline, heatmap |
| Styling | Tailwind CSS 3 | Custom design system with Navy/Teal brand palette |

---

## 📊 KPIs Tracked

| KPI | Description | Target | Generated Value |
|-----|-------------|--------|----------------|
| **OTIF** | On-Time In-Full — ship ≤ due date AND fill ≥ 95% | ≥ 78% | ~61.5%* |
| **Fill Rate** | `units_shipped / units_ordered` | ≥ 94% | ~92.7% |
| **Dwell Time** | Hours trucks wait at dock | ≤ 4.0 hrs | 3.7 hrs avg |
| **Order Accuracy** | Correct items shipped | ≥ 95% | ~92.2% |

> *OTIF is intentionally below target — Electronics SKU at 84% fill rate can't hit the 95% threshold, creating a realistic portfolio story.

---

## 🔍 Business Anomalies (Deliberately Engineered)

These baked-in anomalies demonstrate the ability to find and communicate real operational problems:

### 1. 🚨 Carrier C Express — Q3 OTIF Collapse
- OTIF drops from **81% → 58%** in Q3 (Jul–Sep)
- A **23 percentage-point collapse** during peak season
- Root cause: capacity not scaled to match Q3 order surge

### 2. ⚠️ Dock Bay 7 — 2× Dwell Time Outlier
- Average dwell: **6.4 hrs vs. 3.2 hrs fleet average**
- Peaks on **Tuesday–Wednesday mornings**
- Visible in both the bar chart and the heatmap

### 3. 📦 Electronics SKU — Fill Rate Gap
- Electronics fills at **84%** vs. **94% company average**
- A **10 percentage-point gap** dragging OTIF below target
- Driven by safety stock levels not matching demand volatility

---

## 🗂️ Project Structure

```
supply-chain-dashboard/
├── data/
│   ├── raw/
│   │   └── orders.csv              # 1,000-row synthetic dataset
│   └── processed/
│       ├── 01_otif_monthly.csv     # Monthly OTIF results
│       ├── 02_fill_rate_by_sku.csv # Fill rate by category
│       ├── 03_dwell_time_by_bay.csv
│       ├── 04_carrier_performance.csv
│       ├── 05_order_accuracy_trend.csv
│       ├── 06_late_delivery_root_cause.csv
│       ├── 07_q3_anomaly_investigation.csv
│       ├── 08_regional_fill_rate.csv
│       ├── 09_dock_scheduling_analysis.csv
│       └── 10_executive_summary_view.csv
├── scripts/
│   ├── dataset_generator.py        # Synthetic data with anomalies
│   ├── load_to_sqlite.py           # CSV → SQLite loader
│   ├── export_results.py           # Runs SQL queries → CSVs
│   └── csv_to_json.py              # Converts CSVs → JSON fixtures
├── sql/
│   ├── 01_otif_monthly.sql
│   ├── 02_fill_rate_by_sku.sql
│   ├── 03_dwell_time_by_bay.sql
│   ├── 04_carrier_performance.sql  # RANK() window function
│   ├── 05_order_accuracy_trend.sql # Rolling 3-month AVG()
│   ├── 06_late_delivery_root_cause.sql
│   ├── 07_q3_anomaly_investigation.sql
│   ├── 08_regional_fill_rate.sql
│   ├── 09_dock_scheduling_analysis.sql
│   └── 10_executive_summary_view.sql
├── web/                            # Next.js 14 App Router
│   ├── public/data/                # JSON fixtures served statically
│   └── src/
│       ├── app/
│       │   ├── dashboard/          # 4 analytics pages
│       │   │   ├── page.tsx        # Executive Overview
│       │   │   ├── delivery/       # Delivery Performance
│       │   │   ├── dwell/          # Dock & Dwell Time
│       │   │   └── findings/       # Process Improvement
│       ├── components/
│       │   ├── layout/             # Sidebar, TopBar
│       │   ├── charts/             # Recharts wrappers
│       │   └── dashboard/          # KPI Card component
│       ├── lib/
│       │   ├── data.ts             # JSON fetch helpers
│       │   └── utils.ts            # cn() utility
│       └── types/
│           └── index.ts            # Shared TypeScript interfaces
├── docs/screenshots/               # README screenshots
├── requirements.txt                # Python dependencies
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- **Python 3.10+** with pip
- **Node.js 18+** with npm

### 1. Clone the Repository

```bash
git clone https://github.com/shaikazeem2001/supply-chain-dashboard.git
cd supply-chain-dashboard
```

### 2. Run the Python Data Pipeline

```bash
# Install Python dependencies
pip install -r requirements.txt

# Step 1: Generate 1,000 synthetic orders
python scripts/dataset_generator.py

# Step 2: Load into SQLite database
python scripts/load_to_sqlite.py

# Step 3: Run all 10 SQL queries → CSV outputs
python scripts/export_results.py

# Step 4: Convert CSVs to JSON fixtures for the web app
python scripts/csv_to_json.py
```

Expected output after step 1:
```
Generated 1000 rows → data/raw/orders.csv
Overall OTIF (On Time status): 61.5%
Q4 orders: 302 (target ~325)
Dock Bay 7 avg dwell: 6.55 hrs  (target ~6.4)
Electronics fill rate: 83.6%  (target ~84%)
```

### 3. Start the Web Dashboard

```bash
cd web
npm install
npm run dev
```

Open **[http://localhost:3000](http://localhost:3000)** → automatically redirects to the dashboard.

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────┐
│                     Python Layer                        │
│                                                         │
│  dataset_generator.py                                   │
│  (pandas + Faker + numpy)                               │
│         │                                               │
│         ▼                                               │
│  orders.csv  ──►  load_to_sqlite.py  ──►  orders.db    │
│                           │                             │
│                    10 SQL queries                       │
│                    (export_results.py)                  │
│                           │                             │
│                    processed/*.csv                      │
│                           │                             │
│                    csv_to_json.py                       │
│                           │                             │
│                    public/data/*.json                   │
└─────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────┐
│                   Next.js 14 Frontend                   │
│                                                         │
│  /dashboard          →  Executive Overview              │
│  /dashboard/delivery →  Delivery Performance            │
│  /dashboard/dwell    →  Dock & Dwell Time               │
│  /dashboard/findings →  Process Improvement             │
│                                                         │
│  Recharts: Line · Bar · Donut · Sparkline · Heatmap     │
│  Tailwind CSS: Navy/Teal design system                  │
└─────────────────────────────────────────────────────────┘
```

---

## 🧮 SQL Techniques Used

| Query | SQL Feature |
|-------|------------|
| `04_carrier_performance.sql` | `RANK() OVER (ORDER BY ...)` window function |
| `05_order_accuracy_trend.sql` | `AVG() OVER (ROWS BETWEEN 2 PRECEDING AND CURRENT ROW)` rolling average |
| `06_late_delivery_root_cause.sql` | `CROSS JOIN` with CTE for percentage of total |
| `07_q3_anomaly_investigation.sql` | `CASE` expression for quarter segmentation |
| `09_dock_scheduling_analysis.sql` | `strftime('%w', ...)` for day-of-week pivot |
| `10_executive_summary_view.sql` | Multi-CTE composition with scalar subqueries |

---

## 🎨 Design System

| Token | Value | Usage |
|-------|-------|-------|
| `navy` | `#1B3A5C` | Sidebar, headings, icon badges |
| `teal` | `#0D7377` | Primary brand, chart lines, active nav |
| `success` | `#16A34A` | On-Time status, positive deltas |
| `warning` | `#D97706` | Partial status, reference lines |
| `danger` | `#DC2626` | Late/Failed, Carrier C Express highlight |
| `bg-page` | `#F4F6F9` | Page background |
| `bg-card` | `#FFFFFF` | Card surfaces |

**Fonts:** DM Sans (display) · Inter (body) · JetBrains Mono (heatmap values)

---

## 📋 Dashboard Pages

### Page 1 — Executive Overview (`/dashboard`)
- 4 KPI cards: OTIF, Fill Rate, Order Accuracy, Avg Dwell — each with sparkline and MoM delta
- Monthly OTIF & accuracy trend line chart with 78% target reference line
- Carrier OTIF scorecard (bar chart + sortable table)
- Delivery status donut chart

### Page 2 — Delivery Performance (`/dashboard/delivery`)
- OTIF % by carrier (horizontal bar, Carrier C highlighted in red)
- Monthly OTIF trend line
- Delivery status breakdown donut
- Regional performance table with Good/Fair/Poor status badges

### Page 3 — Dock & Dwell Time (`/dashboard/dwell`)
- Fleet avg, worst bay, peak day stat cards
- Dock bay average dwell time bar chart (Bay 7 highlighted)
- 8-bay × 7-day color heatmap with intensity scale

### Page 4 — Process Improvement Findings (`/dashboard/findings`)
- 3 finding cards with numbered IDs, root cause analysis, and recommendations
- Projected impact progress bars (before → after)
- Action priority matrix: effort, impact, owner, timeline

---

## 🛠️ Tech Stack

| Category | Technology |
|----------|-----------|
| **Frontend Framework** | Next.js 14 (App Router) |
| **Language** | TypeScript 5 |
| **Styling** | Tailwind CSS 3 |
| **Charts** | Recharts 2 |
| **Icons** | Lucide React |
| **Data Generation** | Python · pandas · Faker · numpy |
| **Database** | SQLite 3 |
| **Fonts** | Google Fonts (DM Sans, Inter, JetBrains Mono) |

---

## 👤 Author

**Azeem Shaik**
- GitHub: [@shaikazeem2001](https://github.com/shaikazeem2001)

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

<div align="center">

Built as a portfolio project for **Data Support / Operations Analyst** roles.
Demonstrates Python data engineering, SQL analytics, and full-stack web development.

⭐ Star this repo if you found it useful!

</div>
