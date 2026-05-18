// ── KPI & Summary ────────────────────────────────────────────────────────────
export interface ExecSummary {
  overall_otif_pct: number;
  overall_fill_rate_pct: number;
  overall_accuracy_pct: number;
  avg_dwell_hrs: number;
  total_orders: number;
  late_orders: number;
  worst_carrier: string;
  worst_bay: number;
}

// ── Monthly OTIF ──────────────────────────────────────────────────────────────
export interface OTIFMonthly {
  month: string;        // "2024-01"
  total_orders: number;
  otif_count: number;
  otif_pct: number;
}

// ── Fill Rate ─────────────────────────────────────────────────────────────────
export interface FillRateSKU {
  sku_category: string;
  units_ordered: number;
  units_shipped: number;
  fill_rate_pct: number;
}

// ── Dwell Time ────────────────────────────────────────────────────────────────
export interface DwellByBay {
  dock_bay: number;
  avg_dwell_hrs: number;
  max_dwell_hrs: number;
  order_count: number;
  pct_above_5hrs: number;
}

// ── Carrier Performance ───────────────────────────────────────────────────────
export interface CarrierPerf {
  carrier: string;
  total_orders: number;
  otif_pct: number;
  avg_dwell_hrs: number;
  accuracy_pct: number;
  rank: number;
}

// ── Order Accuracy ────────────────────────────────────────────────────────────
export interface AccuracyTrend {
  month: string;
  total_orders: number;
  accurate_orders: number;
  accuracy_pct: number;
  rolling_3mo_avg: number;
}

// ── Dock Schedule ─────────────────────────────────────────────────────────────
export interface DockSchedule {
  dock_bay: number;
  day_of_week: number;   // 0=Sun … 6=Sat
  day_name: string;
  avg_dwell_hrs: number;
  order_count: number;
}

// ── Regional Fill Rate ────────────────────────────────────────────────────────
export interface RegionalFill {
  region: string;
  sku_category: string;
  fill_rate_pct: number;
  order_count: number;
}

// ── Q3 Anomaly ────────────────────────────────────────────────────────────────
export interface Q3Anomaly {
  quarter: string;
  carrier: string;
  total_orders: number;
  otif_pct: number;
  avg_dwell_hrs: number;
}
