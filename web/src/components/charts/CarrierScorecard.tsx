"use client";

import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, ReferenceLine, Cell,
} from "recharts";
import type { CarrierPerf } from "@/types";

const WORST = "Carrier C Express";

interface Props { data: CarrierPerf[] }

export default function CarrierScorecard({ data }: Props) {
  const sorted = [...data].sort((a, b) => b.otif_pct - a.otif_pct);

  return (
    <div className="bg-bg-card rounded-xl p-6 shadow-card h-full">
      <h2 className="font-display text-base font-semibold text-text-primary mb-1">
        Carrier OTIF Scorecard
      </h2>
      <p className="text-xs text-text-secondary mb-4">Ranked by OTIF % — Carrier C highlighted</p>

      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={sorted} layout="vertical" margin={{ left: 110, right: 20, top: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#E5E9F2" />
          <XAxis
            type="number" domain={[0, 100]}
            tick={{ fontSize: 11, fontFamily: "var(--font-inter)" }}
            tickFormatter={(v) => `${v}%`}
            stroke="#D0D7E3"
          />
          <YAxis
            type="category" dataKey="carrier" width={105}
            tick={{ fontSize: 11, fontFamily: "var(--font-inter)" }}
            stroke="#D0D7E3"
          />
          <Tooltip
            contentStyle={{ background: "#1A1A2E", border: "none", borderRadius: "8px", color: "#fff", fontSize: "13px" }}
            formatter={(v: unknown) => [`${(v as number).toFixed(1)}%`, "OTIF"]}
          />
          <ReferenceLine x={78} stroke="#D97706" strokeDasharray="4 4" />
          <Bar dataKey="otif_pct" radius={[0, 4, 4, 0]}>
            {sorted.map((entry, i) => (
              <Cell key={i} fill={entry.carrier === WORST ? "#DC2626" : "#0D7377"} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      {/* Table summary */}
      <table className="w-full text-xs mt-4 font-body">
        <thead>
          <tr className="border-b border-border text-text-secondary uppercase tracking-wide">
            <th className="text-left py-1.5">Carrier</th>
            <th className="text-right py-1.5">OTIF</th>
            <th className="text-right py-1.5">Accuracy</th>
            <th className="text-right py-1.5">Rank</th>
          </tr>
        </thead>
        <tbody>
          {sorted.map((c) => (
            <tr key={c.carrier} className={`border-b border-border/50 hover:bg-bg-hover transition-colors ${c.carrier === WORST ? "text-danger font-semibold" : ""}`}>
              <td className="py-1.5 text-left">{c.carrier}</td>
              <td className="py-1.5 text-right">{c.otif_pct.toFixed(1)}%</td>
              <td className="py-1.5 text-right">{c.accuracy_pct.toFixed(1)}%</td>
              <td className="py-1.5 text-right">#{c.rank}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
