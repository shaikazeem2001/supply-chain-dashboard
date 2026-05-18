"use client";

import { type LucideIcon } from "lucide-react";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  LineChart, Line, ResponsiveContainer,
} from "recharts";

interface KPICardProps {
  id: string;
  title: string;
  value: string;
  delta?: number;
  deltaLabel?: string;
  icon: LucideIcon;
  iconBg: string;
  iconColor: string;
  trend?: number[];
  trendColor?: string;
  status: "good" | "warning" | "danger";
}

const STATUS_BORDER: Record<string, string> = {
  good:    "border-l-success",
  warning: "border-l-warning",
  danger:  "border-l-danger",
};

export default function KPICard({
  id, title, value, delta, deltaLabel, icon: Icon,
  iconBg, iconColor, trend, trendColor = "#0D7377", status,
}: KPICardProps) {
  const trendData = (trend ?? []).map((v, i) => ({ i, v }));

  const DeltaIcon = delta === undefined ? null
    : delta > 0 ? TrendingUp
    : delta < 0 ? TrendingDown
    : Minus;

  const deltaColor = delta === undefined ? ""
    : delta > 0 ? "text-success"
    : delta < 0 ? "text-danger"
    : "text-neutral";

  return (
    <div
      id={id}
      className={cn(
        "bg-bg-card rounded-xl p-6 shadow-kpi border-l-4 flex flex-col gap-3 hover:shadow-hover transition-shadow duration-200",
        STATUS_BORDER[status]
      )}
    >
      {/* Top row */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className={cn("flex h-10 w-10 items-center justify-center rounded-full", iconBg)}>
            <Icon size={20} className={iconColor} />
          </div>
          <p className="text-xs font-medium uppercase tracking-widest text-text-secondary font-body">
            {title}
          </p>
        </div>
        {/* Sparkline */}
        {trendData.length > 0 && (
          <div className="w-20 h-10">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData}>
                <Line
                  type="monotone"
                  dataKey="v"
                  stroke={trendColor}
                  strokeWidth={1.5}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      {/* KPI value */}
      <p className="font-display text-4xl font-bold text-text-primary leading-none">
        {value}
      </p>

      {/* Delta */}
      {DeltaIcon && delta !== undefined && (
        <div className={cn("flex items-center gap-1 text-sm", deltaColor)}>
          <DeltaIcon size={14} />
          <span className="font-medium">{Math.abs(delta).toFixed(1)}%</span>
          {deltaLabel && (
            <span className="text-text-secondary text-xs ml-1">{deltaLabel}</span>
          )}
        </div>
      )}
    </div>
  );
}
