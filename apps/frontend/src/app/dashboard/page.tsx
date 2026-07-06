import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Executive Dashboard",
};

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Executive Dashboard</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Welcome back — here&apos;s your business intelligence overview.
        </p>
      </div>

      {/* KPI placeholder grid — fully implemented in Phase 3 */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Total Revenue", value: "$4.2M", change: "+12.5%", positive: true },
          { label: "Active Customers", value: "18,340", change: "+3.2%", positive: true },
          { label: "Churn Rate", value: "2.1%", change: "-0.4%", positive: true },
          { label: "Operating Margin", value: "34.8%", change: "-1.2%", positive: false },
        ].map((kpi) => (
          <div key={kpi.label} className="card-base">
            <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
              {kpi.label}
            </p>
            <p className="mt-2 text-3xl font-bold text-foreground">{kpi.value}</p>
            <p
              className={`mt-1 text-xs font-semibold ${
                kpi.positive ? "text-accent-500" : "text-danger-400"
              }`}
            >
              {kpi.change} vs last period
            </p>
          </div>
        ))}
      </div>

      {/* Coming soon panels */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="card-base flex min-h-[300px] items-center justify-center text-muted-foreground">
          <p className="text-sm">📊 Revenue chart — Phase 3</p>
        </div>
        <div className="card-base flex min-h-[300px] items-center justify-center text-muted-foreground">
          <p className="text-sm">🤖 AI Assistant preview — Phase 5</p>
        </div>
      </div>
    </div>
  );
}
