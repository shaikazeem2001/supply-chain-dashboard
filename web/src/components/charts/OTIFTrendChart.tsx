"use client";

import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  Legend, ResponsiveContainer, ReferenceLine,
} from "recharts";
import type { OTIFMonthly, AccuracyTrend } from "@/types";

interface Props {
  otif: OTIFMonthly[];
  accuracy: AccuracyTrend[];
}

export default function OTIFTrendChart({ otif, accuracy }: Props) {
  // Merge by month
  const data = otif.map((o) => {
    const acc = accuracy.find((a) => a.month === o.month);
    return {
      month: o.month.slice(5),          // "01"
      "OTIF %":     o.otif_pct,
      "Accuracy %": acc?.accuracy_pct ?? null,
    };
  });

  return (
    <div className="bg-bg-card rounded-xl p-6 shadow-card">
      <h2 className="font-display text-base font-semibold text-text-primary mb-4">
        Monthly OTIF & Accuracy Trend
      </h2>
      <ResponsiveContainer width="100%" height={280}>
        <LineChart data={data} margin={{ top: 4, right: 24, bottom: 0, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E5E9F2" />
          <XAxis
            dataKey="month"
            tick={{ fontSize: 12, fontFamily: "var(--font-inter)" }}
            stroke="#D0D7E3"
          />
          <YAxis
            domain={[0, 100]}
            tick={{ fontSize: 12, fontFamily: "var(--font-inter)" }}
            stroke="#D0D7E3"
            tickFormatter={(v) => `${v}%`}
          />
          <Tooltip
            contentStyle={{
              background: "#1A1A2E", border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "8px", color: "#fff", fontSize: "13px",
            }}
            formatter={(v: unknown) => [`${(v as number).toFixed(1)}%`]}
          />
          <Legend wrapperStyle={{ fontSize: "13px", fontFamily: "var(--font-inter)" }} />
          <ReferenceLine y={78} stroke="#D97706" strokeDasharray="4 4" label={{ value: "Target 78%", fontSize: 11, fill: "#D97706" }} />
          <Line type="monotone" dataKey="OTIF %"     stroke="#0D7377" strokeWidth={2.5} dot={{ r: 3 }} activeDot={{ r: 5 }} />
          <Line type="monotone" dataKey="Accuracy %" stroke="#16A34A" strokeWidth={2}   dot={{ r: 3 }} activeDot={{ r: 5 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
