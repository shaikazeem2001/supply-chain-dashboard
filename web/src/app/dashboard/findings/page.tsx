"use client";

import { cn } from "@/lib/utils";

interface Finding {
  id: number;
  title: string;
  metricImpact: string;
  rootCause: string;
  recommendations: string[];
  before: number;
  after: number;
  beforeLabel: string;
  afterLabel: string;
  unit: string;
  higherIsBetter: boolean;
}

const FINDINGS: Finding[] = [
  {
    id: 1,
    title: "Carrier C Express OTIF Collapse in Q3",
    metricImpact: "-23pp OTIF",
    rootCause:
      "Carrier C Express OTIF dropped from 81% (Q2) to 58% (Q3) — a 23 percentage-point collapse. This carrier accounts for ~34% of all late deliveries in the dataset. The Q3 volume surge was not matched with additional capacity from this carrier.",
    recommendations: [
      "Escalate SLA review meeting with Carrier C Express leadership",
      "Onboard backup carrier for Q3 volume to reduce dependency",
      "Implement weekly performance check-in cadence during peak quarters",
    ],
    before: 58, after: 78, beforeLabel: "Q3 OTIF", afterLabel: "Projected", unit: "%", higherIsBetter: true,
  },
  {
    id: 2,
    title: "Dock Bay 7 Dwell Time Outlier",
    metricImpact: "+3.2 hrs dwell",
    rootCause:
      "Dock Bay 7 averages 6.4 hrs dwell time vs. fleet average of 3.2 hrs — exactly 2× the baseline. The worst dwell periods cluster on Tuesday and Wednesday mornings, suggesting a systemic scheduling conflict. No staffing has been assigned specifically to Bay 7 peak windows.",
    recommendations: [
      "Stagger dock arrival scheduling — shift Bay 7 inbound to off-peak slots (Thu–Fri)",
      "Assign dedicated unloading staff to Bay 7 during Tue/Wed peak windows",
      "Audit carrier routing that repeatedly maps to Bay 7",
    ],
    before: 6.4, after: 3.8, beforeLabel: "Current avg", afterLabel: "Projected", unit: " hrs", higherIsBetter: false,
  },
  {
    id: 3,
    title: "Electronics SKU Fill Rate Gap",
    metricImpact: "-10pp fill rate",
    rootCause:
      "Electronics category fill rate sits at 84% vs. the 94% company average — a 10 percentage-point gap. Since Electronics orders require 95%+ fill to qualify as OTIF, this directly drags down the overall OTIF number. Root cause: safety stock levels for high-velocity Electronics SKUs are not keeping pace with demand volatility.",
    recommendations: [
      "Review and increase safety stock levels for the top 10 Electronics SKUs",
      "Audit demand forecasting model for Electronics — add seasonality adjustment",
      "Add automated reorder triggers when stock falls below 2-week supply",
    ],
    before: 84, after: 93, beforeLabel: "Current fill", afterLabel: "Projected", unit: "%", higherIsBetter: true,
  },
];

const ACTIONS = [
  { action: "Escalate Carrier C SLA review", effort: "Low",  impact: "High",   owner: "Ops Manager",  timeline: "2 weeks" },
  { action: "Add backup carrier for Q3",      effort: "High", impact: "High",   owner: "Procurement",  timeline: "6 weeks" },
  { action: "Stagger Bay 7 dock schedule",    effort: "Low",  impact: "Medium", owner: "DC Supervisor",timeline: "1 week"  },
  { action: "Assign Bay 7 dedicated staff",   effort: "Medium",impact:"Medium", owner: "HR / DC Ops",  timeline: "3 weeks" },
  { action: "Increase Electronics safety stock",effort:"Medium",impact:"High",  owner: "Supply Planner",timeline:"4 weeks" },
  { action: "Add SKU reorder triggers",       effort: "Low",  impact: "High",   owner: "Systems",      timeline: "2 weeks" },
];

const BADGE: Record<string, string> = {
  High:   "bg-danger/10 text-danger",
  Medium: "bg-warning/10 text-warning",
  Low:    "bg-success/10 text-success",
};

export default function FindingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-xl font-semibold text-text-primary">Key Findings</h2>
        <p className="text-sm text-text-secondary mt-1">3 data-backed operational improvements with projected impact estimates</p>
      </div>

      {/* Finding cards */}
      {FINDINGS.map((f) => {
      const max   = f.higherIsBetter ? 100 : 10;
        const beforePct = (f.before / max) * 100;
        const afterPct  = (f.after  / max) * 100;

        return (
          <div key={f.id} className="bg-bg-card rounded-xl shadow-card border-l-[6px] border-l-teal overflow-hidden">
            {/* Header */}
            <div className="flex items-start justify-between p-6 pb-4">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-navy text-white text-sm font-bold font-display">
                  {f.id}
                </span>
                <h3 className="font-display text-base font-semibold text-text-primary">{f.title}</h3>
              </div>
              <span className="ml-4 flex-shrink-0 rounded-full bg-danger/10 px-3 py-1 text-xs font-semibold text-danger">
                {f.metricImpact}
              </span>
            </div>

            {/* Body */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 px-6 pb-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-text-secondary mb-2">Root Cause</p>
                <p className="text-sm text-text-secondary leading-relaxed font-body">{f.rootCause}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-text-secondary mb-2">Recommendations</p>
                <ul className="space-y-1.5">
                  {f.recommendations.map((r, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-text-secondary font-body">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-teal flex-shrink-0" />
                      {r}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Impact bar */}
            <div className="px-6 pb-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-text-secondary mb-3">Projected Impact</p>
              <div className="flex items-center gap-4">
                <span className="text-xs text-text-secondary w-24 text-right font-mono">{f.beforeLabel}: {f.before}{f.unit}</span>
                <div className="flex-1 h-4 rounded-full bg-border relative overflow-hidden">
                  <div
                    className={cn("h-full rounded-full absolute left-0", f.higherIsBetter ? "bg-danger" : "bg-danger")}
                    style={{ width: `${Math.min(beforePct, 100)}%` }}
                  />
                  <div
                    className="h-full rounded-full absolute left-0 bg-success opacity-70"
                    style={{ width: `${Math.min(afterPct, 100)}%` }}
                  />
                </div>
                <span className="text-xs text-success font-semibold w-24 font-mono">{f.afterLabel}: {f.after}{f.unit}</span>
              </div>
            </div>
          </div>
        );
      })}

      {/* Action matrix */}
      <div className="bg-bg-card rounded-xl p-6 shadow-card">
        <h2 className="font-display text-base font-semibold mb-4">Action Priority Matrix</h2>
        <table className="w-full text-sm font-body">
          <thead>
            <tr className="border-b border-border text-xs text-text-secondary uppercase tracking-wide">
              <th className="text-left py-2">Action</th>
              <th className="text-center py-2">Effort</th>
              <th className="text-center py-2">Impact</th>
              <th className="text-left py-2">Owner</th>
              <th className="text-right py-2">Timeline</th>
            </tr>
          </thead>
          <tbody>
            {ACTIONS.map((a, i) => (
              <tr key={i} className="border-b border-border/50 hover:bg-bg-hover transition-colors">
                <td className="py-2 text-text-primary font-medium">{a.action}</td>
                <td className="py-2 text-center">
                  <span className={cn("px-2 py-0.5 rounded-full text-xs font-medium", BADGE[a.effort])}>{a.effort}</span>
                </td>
                <td className="py-2 text-center">
                  <span className={cn("px-2 py-0.5 rounded-full text-xs font-medium", BADGE[a.impact])}>{a.impact}</span>
                </td>
                <td className="py-2 text-text-secondary">{a.owner}</td>
                <td className="py-2 text-right text-text-secondary">{a.timeline}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
