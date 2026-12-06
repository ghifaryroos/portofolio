import type { ChartBar, KpiMetric } from '../data/projects';

interface DashboardPreviewProps {
  chartTitle: string;
  chartSubtitle: string;
  kpis: KpiMetric[];
  bars: ChartBar[];
}

export function DashboardPreview({
  chartTitle,
  chartSubtitle,
  kpis,
  bars,
}: DashboardPreviewProps) {
  return (
    <div className="rounded-xl border border-slate-800 bg-[#111827] p-5 shadow-xs sm:p-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {kpis.map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-lg border border-slate-800 bg-[#0F172A] p-3.5"
          >
            <p className="text-xs font-medium text-[#94A3B8]">{kpi.label}</p>
            <p className="mt-1 font-mono text-lg font-semibold text-[#F8FAFC] sm:text-xl">
              {kpi.value}
            </p>
            <span
              className={`mt-1 inline-block font-mono text-[11px] font-medium ${
                kpi.positive ? 'text-emerald-400' : 'text-amber-400'
              }`}
            >
              {kpi.delta}
            </span>
          </div>
        ))}
      </div>

      {/* Bar Chart Frame */}
      <div className="mt-6 rounded-lg border border-slate-800 bg-[#0F172A] p-4 sm:p-5">
        <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h4 className="text-sm font-semibold text-[#F8FAFC]">{chartTitle}</h4>
            <p className="text-xs text-[#94A3B8]">{chartSubtitle}</p>
          </div>
          <span className="font-mono text-[11px] uppercase tracking-wider text-[#94A3B8]">
            Preview Chart
          </span>
        </div>

        <div className="space-y-3">
          {bars.map((bar) => (
            <div
              key={bar.label}
              className="grid grid-cols-[100px_1fr_48px] items-center gap-2.5 sm:grid-cols-[120px_1fr_56px] sm:gap-3"
            >
              <span className="truncate text-xs font-medium text-[#94A3B8]">
                {bar.label}
              </span>
              <div className="h-3 w-full overflow-hidden rounded-full bg-slate-800">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    bar.accent ? 'bg-[#38BDF8]' : 'bg-slate-500'
                  }`}
                  style={{ width: `${Math.min(100, Math.max(8, bar.value))}%` }}
                />
              </div>
              <span className="text-right font-mono text-xs font-medium text-[#F8FAFC]">
                {bar.displayValue}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
