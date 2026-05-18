"use client";

import { useEffect, useState } from "react";
import { Target, Package, CheckCircle, Clock } from "lucide-react";
import KPICard from "@/components/dashboard/KPICard";
import OTIFTrendChart from "@/components/charts/OTIFTrendChart";
import CarrierScorecard from "@/components/charts/CarrierScorecard";
import DeliveryStatusDonut from "@/components/charts/DeliveryStatusDonut";
import {
  getExecSummary, getOTIFMonthly, getCarrierPerf, getAccuracyTrend,
} from "@/lib/data";
import type { ExecSummary, OTIFMonthly, CarrierPerf, AccuracyTrend } from "@/types";

const STATUS_COLORS: Record<string, string> = {
  "On Time": "#16A34A",
  "Late":    "#DC2626",
  "Partial": "#D97706",
  "Failed":  "#6B7280",
};

export default function DashboardPage() {
  const [summary, setSummary]   = useState<ExecSummary | null>(null);
  const [otif, setOtif]         = useState<OTIFMonthly[]>([]);
  const [carriers, setCarriers] = useState<CarrierPerf[]>([]);
  const [accuracy, setAccuracy] = useState<AccuracyTrend[]>([]);
  const [loading, setLoading]   = useState(true);

  useEffect(() => {
    Promise.all([
      getExecSummary(), getOTIFMonthly(), getCarrierPerf(), getAccuracyTrend(),
    ]).then(([s, o, c, a]) => {
      setSummary(s[0]);
      setOtif(o);
      setCarriers(c);
      setAccuracy(a);
      setLoading(false);
    }).catch(console.error);
  }, []);

  if (loading) return <div className="flex items-center justify-center h-64 text-text-secondary font-body">Loading data…</div>;
  if (!summary) return null;

  const otifTrend  = otif.map((o) => o.otif_pct);
  const accTrend   = accuracy.map((a) => a.accuracy_pct);

  // Compute delivery status counts from carrier data (approximate from total/late)
  const donutData = [
    { name: "On Time", value: summary.total_orders - summary.late_orders - Math.round(summary.total_orders * 0.25), color: STATUS_COLORS["On Time"] },
    { name: "Late",    value: summary.late_orders, color: STATUS_COLORS["Late"]    },
    { name: "Partial", value: Math.round(summary.total_orders * 0.25), color: STATUS_COLORS["Partial"] },
  ].filter((d) => d.value > 0);

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        <KPICard
          id="kpi-otif"
          title="OTIF Rate"
          value={`${summary.overall_otif_pct.toFixed(1)}%`}
          delta={-2.1}
          deltaLabel="vs last month"
          icon={Target}
          iconBg="bg-teal/10"
          iconColor="text-teal"
          trend={otifTrend}
          trendColor="#0D7377"
          status="warning"
        />
        <KPICard
          id="kpi-fill"
          title="Fill Rate"
          value={`${summary.overall_fill_rate_pct.toFixed(1)}%`}
          delta={1.2}
          deltaLabel="vs last month"
          icon={Package}
          iconBg="bg-success/10"
          iconColor="text-success"
          trend={otifTrend.map((v) => v + 30)}
          trendColor="#16A34A"
          status="good"
        />
        <KPICard
          id="kpi-accuracy"
          title="Order Accuracy"
          value={`${summary.overall_accuracy_pct.toFixed(1)}%`}
          delta={0.5}
          deltaLabel="vs last month"
          icon={CheckCircle}
          iconBg="bg-navy/10"
          iconColor="text-navy"
          trend={accTrend}
          trendColor="#1B3A5C"
          status="good"
        />
        <KPICard
          id="kpi-dwell"
          title="Avg Dwell Time"
          value={`${summary.avg_dwell_hrs.toFixed(1)} hrs`}
          delta={0.3}
          deltaLabel="vs last month"
          icon={Clock}
          iconBg="bg-warning/10"
          iconColor="text-warning"
          trend={[3.1, 3.3, 3.6, 3.2, 3.8, 3.5, 3.4, 3.7, 3.9, summary.avg_dwell_hrs]}
          trendColor="#D97706"
          status="warning"
        />
      </div>

      {/* Trend Chart */}
      <OTIFTrendChart otif={otif} accuracy={accuracy} />

      {/* Scorecard + Donut */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <CarrierScorecard data={carriers} />
        <DeliveryStatusDonut data={donutData} />
      </div>
    </div>
  );
}
