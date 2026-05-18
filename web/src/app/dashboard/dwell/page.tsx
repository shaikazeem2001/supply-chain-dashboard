"use client";

import { useEffect, useState } from "react";
import { getDwellByBay, getDockSchedule } from "@/lib/data";
import type { DwellByBay, DockSchedule } from "@/types";
import DwellHeatmap from "@/components/charts/DwellHeatmap";
import { AlertTriangle, Clock, Calendar } from "lucide-react";

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const FLEET_AVG = 3.2;

function getHeatColor(val: number): string {
  if (val >= 7)   return "#DC2626";
  if (val >= 5)   return "#F87171";
  if (val >= 4)   return "#FCA5A5";
  if (val >= 3.5) return "#FCD34D";
  if (val >= 3)   return "#A7F3D0";
  return "#D1FAE5";
}

export default function DwellPage() {
  const [bays, setBays]         = useState<DwellByBay[]>([]);
  const [schedule, setSchedule] = useState<DockSchedule[]>([]);

  useEffect(() => {
    Promise.all([getDwellByBay(), getDockSchedule()]).then(([b, s]) => {
      setBays(b);
      setSchedule(s);
    });
  }, []);

  const bay7    = bays.find((b) => b.dock_bay === 7);
  const worstDay = "Tue";

  // Build heatmap matrix [bay][day_of_week]
  const matrix: Record<number, Record<number, number>> = {};
  for (const row of schedule) {
    if (!matrix[row.dock_bay]) matrix[row.dock_bay] = {};
    matrix[row.dock_bay][row.day_of_week] = row.avg_dwell_hrs;
  }

  return (
    <div className="space-y-6">
      {/* Mini stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { icon: Clock,          label: "Fleet Avg Dwell", value: `${FLEET_AVG} hrs`,                                    sub: "All bays combined",    color: "text-teal",    bg: "bg-teal/10"    },
          { icon: AlertTriangle,  label: "Worst Bay",        value: `Bay 7 — ${bay7?.avg_dwell_hrs.toFixed(1) ?? "6.4"} hrs`, sub: "2× fleet average",  color: "text-danger",  bg: "bg-danger/10"  },
          { icon: Calendar,       label: "Peak Day",         value: worstDay,                                               sub: "Highest avg dwell",   color: "text-warning", bg: "bg-warning/10" },
        ].map(({ icon: Icon, label, value, sub, color, bg }) => (
          <div key={label} className="bg-bg-card rounded-xl p-5 shadow-card flex items-center gap-4">
            <div className={`h-11 w-11 rounded-full flex items-center justify-center ${bg}`}>
              <Icon size={22} className={color} />
            </div>
            <div>
              <p className="text-xs text-text-secondary uppercase tracking-wide font-body">{label}</p>
              <p className="font-display text-lg font-bold text-text-primary">{value}</p>
              <p className="text-xs text-text-secondary">{sub}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Main dwell chart */}
      <DwellHeatmap data={bays} />

      {/* Heatmap grid */}
      <div className="bg-bg-card rounded-xl p-6 shadow-card overflow-x-auto">
        <h2 className="font-display text-base font-semibold mb-1">Dwell Time Heatmap — Bay × Day</h2>
        <p className="text-xs text-text-secondary mb-4">Average hours per dock bay per day of week</p>
        <table className="min-w-full text-xs font-mono border-separate border-spacing-1">
          <thead>
            <tr>
              <th className="text-left text-text-secondary py-1 pr-3 font-body">Bay</th>
              {DAYS.map((d) => (
                <th key={d} className="text-center text-text-secondary py-1 w-16 font-body">{d}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[1, 2, 3, 4, 5, 6, 7, 8].map((bay) => (
              <tr key={bay}>
                <td className={`font-body font-semibold pr-3 py-1 ${bay === 7 ? "text-danger" : "text-text-primary"}`}>
                  Bay {bay}
                </td>
                {DAYS.map((_, di) => {
                  const val = matrix[bay]?.[di] ?? FLEET_AVG;
                  return (
                    <td
                      key={di}
                      style={{ backgroundColor: getHeatColor(val) }}
                      className="text-center rounded py-2 px-1 text-[11px] font-semibold text-text-primary"
                    >
                      {val.toFixed(1)}h
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
        <div className="flex flex-wrap items-center gap-4 mt-4 text-xs text-text-secondary font-body">
          <span className="font-medium">Scale:</span>
          {[
            ["< 3h", "#D1FAE5"], ["3–3.5h", "#A7F3D0"], ["3.5–4h", "#FCD34D"],
            ["4–5h", "#FCA5A5"], ["5–7h", "#F87171"], ["> 7h", "#DC2626"],
          ].map(([lbl, col]) => (
            <span key={lbl} className="flex items-center gap-1">
              <span className="inline-block w-3 h-3 rounded-sm" style={{ backgroundColor: col }} />
              {lbl}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
