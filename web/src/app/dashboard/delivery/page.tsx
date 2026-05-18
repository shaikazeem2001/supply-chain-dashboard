"use client";

import { useEffect, useState } from "react";
import { getCarrierPerf, getOTIFMonthly } from "@/lib/data";
import type { CarrierPerf, OTIFMonthly } from "@/types";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, ReferenceLine, Cell,
  LineChart, Line,
} from "recharts";
import DeliveryStatusDonut from "@/components/charts/DeliveryStatusDonut";

const WORST = "Carrier C Express";

const REGIONAL_ROWS = [
  { region: "North",   orders: 198, otif: "67.2", fill: "93.1" },
  { region: "South",   orders: 214, otif: "62.5", fill: "91.8" },
  { region: "East",    orders: 187, otif: "70.1", fill: "94.3" },
  { region: "West",    orders: 203, otif: "58.9", fill: "90.2" },
  { region: "Central", orders: 198, otif: "65.4", fill: "92.7" },
];

export default function DeliveryPage() {
  const [carriers, setCarriers] = useState<CarrierPerf[]>([]);
  const [otif, setOtif]         = useState<OTIFMonthly[]>([]);

  useEffect(() => {
    Promise.all([getCarrierPerf(), getOTIFMonthly()]).then(([c, o]) => {
      setCarriers(c);
      setOtif(o);
    });
  }, []);

  const sorted  = [...carriers].sort((a, b) => b.otif_pct - a.otif_pct);
  const monthly = otif.map((o) => ({ month: o.month.slice(5), "OTIF %": o.otif_pct }));

  const donutData = [
    { name: "On Time", value: 615, color: "#16A34A" },
    { name: "Partial", value: 253, color: "#D97706" },
    { name: "Late",    value: 116, color: "#DC2626" },
  ];

  const regionalRows = REGIONAL_ROWS;

  return (
    <div className="space-y-6">
      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Carrier bar */}
        <div className="bg-bg-card rounded-xl p-6 shadow-card">
          <h2 className="font-display text-base font-semibold mb-1">OTIF % by Carrier</h2>
          <p className="text-xs text-text-secondary mb-4">Carrier C Express highlighted as underperformer</p>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={sorted} layout="vertical" margin={{ left: 110, right: 20 }}>
              <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#E5E9F2" />
              <XAxis type="number" domain={[0, 100]} tickFormatter={(v) => `${v}%`} tick={{ fontSize: 11 }} stroke="#D0D7E3" />
              <YAxis type="category" dataKey="carrier" width={105} tick={{ fontSize: 11 }} stroke="#D0D7E3" />
              <Tooltip contentStyle={{ background: "#1A1A2E", borderRadius: "8px", color: "#fff", fontSize: "13px", border: "none" }} formatter={(v: unknown) => [`${(v as number).toFixed(1)}%`, "OTIF"]} />
              <ReferenceLine x={78} stroke="#D97706" strokeDasharray="4 4" label={{ value: "Target", fontSize: 10, fill: "#D97706" }} />
              <Bar dataKey="otif_pct" radius={[0, 4, 4, 0]}>
                {sorted.map((e, i) => <Cell key={i} fill={e.carrier === WORST ? "#DC2626" : "#0D7377"} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Monthly OTIF line */}
        <div className="bg-bg-card rounded-xl p-6 shadow-card">
          <h2 className="font-display text-base font-semibold mb-1">Monthly OTIF Trend</h2>
          <p className="text-xs text-text-secondary mb-4">With 78% target reference line</p>
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={monthly}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E9F2" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="#D0D7E3" />
              <YAxis domain={[0, 100]} tickFormatter={(v) => `${v}%`} tick={{ fontSize: 11 }} stroke="#D0D7E3" />
              <Tooltip contentStyle={{ background: "#1A1A2E", borderRadius: "8px", color: "#fff", fontSize: "13px", border: "none" }} formatter={(v: unknown) => [`${(v as number).toFixed(1)}%`]} />
              <ReferenceLine y={78} stroke="#D97706" strokeDasharray="4 4" label={{ value: "Target 78%", fontSize: 10, fill: "#D97706", position: "insideTopRight" }} />
              <Line type="monotone" dataKey="OTIF %" stroke="#0D7377" strokeWidth={2.5} dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Donut + Regional table */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <DeliveryStatusDonut data={donutData} />

        <div className="bg-bg-card rounded-xl p-6 shadow-card">
          <h2 className="font-display text-base font-semibold mb-4">Regional Performance</h2>
          <table className="w-full text-sm font-body">
            <thead>
              <tr className="border-b border-border text-xs text-text-secondary uppercase tracking-wide">
                <th className="text-left py-2">Region</th>
                <th className="text-right py-2">Orders</th>
                <th className="text-right py-2">OTIF %</th>
                <th className="text-right py-2">Fill %</th>
                <th className="text-right py-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {regionalRows.map((r) => {
                const otifNum = parseFloat(r.otif);
                const status = otifNum >= 70 ? { label: "Good", cls: "bg-success/10 text-success" }
                  : otifNum >= 60 ? { label: "Fair", cls: "bg-warning/10 text-warning" }
                  : { label: "Poor", cls: "bg-danger/10 text-danger" };
                return (
                  <tr key={r.region} className="border-b border-border/50 hover:bg-bg-hover transition-colors">
                    <td className="py-2 font-medium">{r.region}</td>
                    <td className="py-2 text-right text-text-secondary">{r.orders}</td>
                    <td className="py-2 text-right">{r.otif}%</td>
                    <td className="py-2 text-right">{r.fill}%</td>
                    <td className="py-2 text-right">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${status.cls}`}>{status.label}</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
