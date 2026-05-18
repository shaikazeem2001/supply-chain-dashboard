/**
 * data.ts — Loads fixture JSON from /public/data/ at runtime.
 * In dev & prod the files are served statically by Next.js.
 */

import type {
  ExecSummary, OTIFMonthly, FillRateSKU, DwellByBay,
  CarrierPerf, AccuracyTrend, DockSchedule, RegionalFill, Q3Anomaly,
} from "@/types";

async function load<T>(filename: string): Promise<T> {
  const res = await fetch(`/data/${filename}`);
  if (!res.ok) throw new Error(`Failed to load /data/${filename}`);
  return res.json() as Promise<T>;
}

export const getExecSummary    = () => load<ExecSummary[]>("exec_summary.json");
export const getOTIFMonthly    = () => load<OTIFMonthly[]>("otif_monthly.json");
export const getFillRateSKU    = () => load<FillRateSKU[]>("fill_rate_sku.json");
export const getDwellByBay     = () => load<DwellByBay[]>("dwell_by_bay.json");
export const getCarrierPerf    = () => load<CarrierPerf[]>("carrier_perf.json");
export const getAccuracyTrend  = () => load<AccuracyTrend[]>("accuracy_trend.json");
export const getDockSchedule   = () => load<DockSchedule[]>("dock_schedule.json");
export const getRegionalFill   = () => load<RegionalFill[]>("regional_fill.json");
export const getQ3Anomaly      = () => load<Q3Anomaly[]>("q3_anomaly.json");
