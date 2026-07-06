"use client";

import { Bell, Moon, Search, Settings, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function DashboardTopbar() {
  const { resolvedTheme, setTheme } = useTheme();
  const [searchFocused, setSearchFocused] = useState(false);

  return (
    <header className="flex h-16 flex-shrink-0 items-center justify-between border-b border-border/60 bg-card/50 px-6 backdrop-blur-sm">
      {/* Search */}
      <div
        className={cn(
          "relative flex items-center gap-2 rounded-xl border bg-background px-3.5 py-2 text-sm transition-all duration-200",
          searchFocused
            ? "w-72 border-brand-500/50 ring-2 ring-brand-500/20"
            : "w-52 border-border/60",
        )}
      >
        <Search className="h-3.5 w-3.5 text-muted-foreground" />
        <input
          type="search"
          placeholder="Search data, reports, insights…"
          onFocus={() => setSearchFocused(true)}
          onBlur={() => setSearchFocused(false)}
          className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          aria-label="Global search"
        />
        <kbd className="hidden rounded border border-border px-1.5 py-0.5 text-[10px] text-muted-foreground sm:block">
          ⌘K
        </kbd>
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-1">
        {/* Notifications */}
        <button
          aria-label="Notifications"
          className="relative rounded-xl p-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
        >
          <Bell className="h-4 w-4" />
          {/* Unread indicator */}
          <span
            aria-label="3 unread notifications"
            className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-brand-500 ring-2 ring-card"
          />
        </button>

        {/* Settings */}
        <button
          aria-label="Settings"
          className="rounded-xl p-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
        >
          <Settings className="h-4 w-4" />
        </button>

        {/* Theme toggle */}
        <button
          aria-label="Toggle theme"
          onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
          className="rounded-xl p-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
        >
          {resolvedTheme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>

        {/* Divider */}
        <div className="mx-2 h-5 w-px bg-border" />

        {/* Avatar */}
        <button
          aria-label="User menu"
          className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-500/20 text-sm font-semibold text-brand-400 transition-all hover:ring-2 hover:ring-brand-500/40"
        >
          A
        </button>
      </div>
    </header>
  );
}
