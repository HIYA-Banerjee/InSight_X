"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  AlertTriangle,
  BarChart3,
  Bell,
  Brain,
  ChevronLeft,
  ChevronRight,
  Database,
  FileText,
  HelpCircle,
  LayoutDashboard,
  LineChart,
  MessageSquare,
  Settings,
  TrendingUp,
  Users,
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface NavItem {
  label: string;
  href: string;
  icon: React.ElementType;
  badge?: string;
}

const PRIMARY_NAV: NavItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Analytics", href: "/dashboard/analytics", icon: BarChart3 },
  { label: "AI Assistant", href: "/dashboard/ai-assistant", icon: MessageSquare, badge: "AI" },
  { label: "Forecasting", href: "/dashboard/forecasting", icon: TrendingUp },
  { label: "Anomalies", href: "/dashboard/anomalies", icon: AlertTriangle, badge: "3" },
  { label: "Reports", href: "/dashboard/reports", icon: FileText },
  { label: "Data Sources", href: "/dashboard/data-sources", icon: Database },
];

const SECONDARY_NAV: NavItem[] = [
  { label: "Team", href: "/dashboard/team", icon: Users },
  { label: "Settings", href: "/dashboard/settings", icon: Settings },
  { label: "Help", href: "/dashboard/help", icon: HelpCircle },
];

export function DashboardSidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <motion.aside
      animate={{ width: collapsed ? 72 : 240 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex h-screen flex-shrink-0 flex-col border-r border-border/60 bg-card"
    >
      {/* Logo */}
      <div className="flex h-16 items-center justify-between border-b border-border/60 px-4">
        <AnimatePresence mode="wait">
          {!collapsed ? (
            <motion.div
              key="logo-full"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
              className="flex items-center gap-2.5 font-bold text-foreground"
            >
              <LogoIcon />
              <span className="text-base tracking-tight whitespace-nowrap">
                InsightX <span className="gradient-text">AI</span>
              </span>
            </motion.div>
          ) : (
            <motion.div
              key="logo-icon"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <LogoIcon />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Collapse toggle */}
        <button
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          onClick={() => setCollapsed((c) => !c)}
          className="flex h-7 w-7 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
        >
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </button>
      </div>

      {/* Primary Nav */}
      <nav className="flex flex-1 flex-col gap-1 overflow-y-auto p-3 no-scrollbar">
        {!collapsed && (
          <p className="mb-1 px-2 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground/60">
            Platform
          </p>
        )}
        {PRIMARY_NAV.map((item) => (
          <NavLink key={item.href} item={item} pathname={pathname} collapsed={collapsed} />
        ))}

        <div className="my-2 h-px bg-border/60" />

        {!collapsed && (
          <p className="mb-1 px-2 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground/60">
            Account
          </p>
        )}
        {SECONDARY_NAV.map((item) => (
          <NavLink key={item.href} item={item} pathname={pathname} collapsed={collapsed} />
        ))}
      </nav>

      {/* User profile stub */}
      <div className="border-t border-border/60 p-3">
        <div className="flex items-center gap-3 rounded-xl px-2 py-2">
          <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-brand-500/20 text-sm font-semibold text-brand-400">
            A
          </div>
          <AnimatePresence>
            {!collapsed && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.15 }}
                className="min-w-0 flex-1"
              >
                <p className="truncate text-xs font-semibold text-foreground">Admin User</p>
                <p className="truncate text-[10px] text-muted-foreground">admin@insightx.ai</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.aside>
  );
}

function NavLink({
  item,
  pathname,
  collapsed,
}: {
  item: NavItem;
  pathname: string;
  collapsed: boolean;
}) {
  const isActive = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href));
  const Icon = item.icon;

  return (
    <Link
      href={item.href}
      title={collapsed ? item.label : undefined}
      className={cn(
        "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-150",
        isActive
          ? "bg-brand-500/10 text-brand-400 border border-brand-500/20 shadow-brand-sm"
          : "text-muted-foreground hover:bg-secondary hover:text-foreground",
        collapsed && "justify-center px-2",
      )}
    >
      <Icon className={cn("h-4 w-4 flex-shrink-0", isActive && "text-brand-400")} />
      <AnimatePresence>
        {!collapsed && (
          <motion.span
            initial={{ opacity: 0, x: -5 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -5 }}
            transition={{ duration: 0.15 }}
            className="flex-1 whitespace-nowrap"
          >
            {item.label}
          </motion.span>
        )}
      </AnimatePresence>
      {!collapsed && item.badge && (
        <span
          className={cn(
            "rounded-full px-1.5 py-px text-[10px] font-bold",
            item.badge === "AI"
              ? "bg-brand-500/15 text-brand-400"
              : "bg-danger-500/15 text-danger-400",
          )}
        >
          {item.badge}
        </span>
      )}
    </Link>
  );
}

function LogoIcon() {
  return (
    <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-brand-500 shadow-brand-sm">
      <Brain className="h-4 w-4 text-white" />
    </div>
  );
}
