"use client";

import { usePathname } from "next/navigation";
import { Calendar } from "lucide-react";

const PAGE_TITLES: Record<string, string> = {
  "/dashboard":           "Executive Overview",
  "/dashboard/delivery":  "Delivery Performance",
  "/dashboard/dwell":     "Dock & Dwell Time",
  "/dashboard/findings":  "Process Improvement Findings",
};

export default function TopBar() {
  const pathname = usePathname();
  const title = PAGE_TITLES[pathname] ?? "Dashboard";
  const today = new Date().toLocaleDateString("en-US", {
    year: "numeric", month: "long", day: "numeric",
  });

  return (
    <header className="fixed top-0 left-64 right-0 z-20 h-16 bg-bg-card border-b border-border flex items-center justify-between px-8 shadow-[0_1px_3px_rgba(0,0,0,0.06)]">
      <h1 className="font-display text-[18px] font-semibold text-text-primary">
        {title}
      </h1>
      <div className="flex items-center gap-2 text-sm text-text-secondary">
        <Calendar size={15} className="text-teal" />
        <span>{today}</span>
      </div>
    </header>
  );
}
