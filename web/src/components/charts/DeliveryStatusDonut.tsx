"use client";

import {
  PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer,
} from "recharts";

interface StatusData {
  name: string;
  value: number;
  color: string;
}

interface Props {
  data: StatusData[];
}

export default function DeliveryStatusDonut({ data }: Props) {
  return (
    <div className="bg-bg-card rounded-xl p-6 shadow-card h-full">
      <h2 className="font-display text-base font-semibold text-text-primary mb-4">
        Delivery Status Breakdown
      </h2>
      <ResponsiveContainer width="100%" height={240}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={90}
            paddingAngle={3}
            dataKey="value"
          >
            {data.map((entry, i) => (
              <Cell key={i} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              background: "#1A1A2E", border: "none", borderRadius: "8px",
              color: "#fff", fontSize: "13px",
            }}
            formatter={(v: unknown) => [v as number, ""]}
          />
          <Legend
            iconType="circle"
            iconSize={10}
            wrapperStyle={{ fontSize: "13px", fontFamily: "var(--font-inter)" }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
