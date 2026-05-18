"use client";

import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, ReferenceLine, Cell,
} from "recharts";
import type { DwellByBay } from "@/types";

const FLEET_AVG = 3.2;

interface Props { data: DwellByBay[] }

export default function DwellHeatmap({ data }: Props) {
  const sorted = [...data].sort((a, b) => a.dock_bay - b.dock_bay);

  return (
    <div className="bg-bg-card rounded-xl p-6 shadow-card">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="font-display text-base font-semibold text-text-primary">
            Avg Dwell Time by Dock Bay
          </h2>
          <p className="text-xs text-text-secondary mt-0.5">
            Bay 7 is the critical outlier — 2× fleet average
          </p>
        </div>
        <div className="flex items-center gap-4 text-xs">
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-sm bg-teal inline-block" /> Normal
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-sm bg-danger inline-block" /> Outlier
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-8 h-px border-t-2 border-dashed border-warning inline-block" /> Fleet avg
          </span>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={sorted} margin={{ top: 4, right: 16, bottom: 0, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E5E9F2" />
          <XAxis
            dataKey="dock_bay"
            tick={{ fontSize: 12, fontFamily: "var(--font-inter)" }}
            tickFormatter={(v) => `Bay ${v}`}
            stroke="#D0D7E3"
          />
          <YAxis
            tick={{ fontSize: 12, fontFamily: "var(--font-inter)" }}
            stroke="#D0D7E3"
            tickFormatter={(v) => `${v}h`}
            domain={[0, 10]}
          />
          <Tooltip
            contentStyle={{ background: "#1A1A2E", border: "none", borderRadius: "8px", color: "#fff", fontSize: "13px" }}
            formatter={(v: unknown) => [
              `${(v as number).toFixed(2)} hrs`,
              "Avg Dwell",
            ]}
          />
          <ReferenceLine
            y={FLEET_AVG} stroke="#D97706" strokeDasharray="4 4"
            label={{ value: `Fleet avg ${FLEET_AVG}h`, fontSize: 11, fill: "#D97706", position: "insideTopRight" }}
          />
          <Bar dataKey="avg_dwell_hrs" radius={[4, 4, 0, 0]}>
            {sorted.map((entry) => (
              <Cell key={entry.dock_bay} fill={entry.dock_bay === 7 ? "#DC2626" : "#0D7377"} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
