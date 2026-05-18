"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  TrendingUp,
  Timer,
  Lightbulb,
  FileText,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/dashboard",          icon: LayoutDashboard, label: "Overview"   },
  { href: "/dashboard/delivery", icon: TrendingUp,      label: "Delivery"   },
  { href: "/dashboard/dwell",    icon: Timer,           label: "Dock & Dwell" },
  { href: "/dashboard/findings", icon: Lightbulb,       label: "Findings"   },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed inset-y-0 left-0 z-30 flex w-64 flex-col bg-navy text-text-inverse shadow-lg">
      {/* Logo */}
      <div className="flex items-center gap-2 px-6 py-6 border-b border-white/10">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal">
          <Zap size={16} className="text-white" />
        </div>
        <div>
          <p className="font-display text-sm font-bold text-white leading-tight">SC Dashboard</p>
          <p className="text-[10px] text-white/50 uppercase tracking-widest">Supply Chain Ops</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {NAV_ITEMS.map(({ href, icon: Icon, label }) => {
          const active = pathname === href || (href !== "/dashboard" && pathname.startsWith(href));
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-150",
                active
                  ? "bg-teal text-white shadow-sm"
                  : "text-white/70 hover:bg-white/10 hover:text-white"
              )}
            >
              <Icon size={18} />
              {label}
            </Link>
          );
        })}

        <div className="pt-4 border-t border-white/10 mt-4">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-white/50 hover:bg-white/10 hover:text-white transition-all duration-150"
          >
            <FileText size={18} />
            GitHub README
          </a>
        </div>
      </nav>

      {/* Footer */}
      <div className="px-6 py-4 border-t border-white/10">
        <p className="text-xs text-white/40">Portfolio Project · v1.0</p>
        <p className="text-xs text-white/60 font-medium mt-0.5">Azeem</p>
      </div>
    </aside>
  );
}
