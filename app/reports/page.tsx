import AppShell from '@/components/AppShell';
import Header from '@/components/Header';
import { revenueSummary } from '@/lib/mockData';

export default function ReportsPage() {
  return (
    <AppShell>
      <div className="space-y-6">
        <Header pageTitle="Reports & Analytics" />
        <section className="grid gap-6 xl:grid-cols-[1fr_0.7fr]">
          <div className="rounded-[2rem] border border-slate-800 bg-slate-900/90 p-6 shadow-soft">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Monthly metrics</p>
                <h3 className="mt-2 text-xl font-semibold text-white">Revenue and route performance</h3>
              </div>
              <button className="rounded-3xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-500">
                Export PDF
              </button>
            </div>
            <div className="mt-8 space-y-4">
              {revenueSummary.map((item) => (
                <div key={item.label} className="flex items-center gap-4">
                  <div className="w-20 text-sm text-slate-400">{item.label}</div>
                  <div className="flex-1 overflow-hidden rounded-full bg-slate-950">
                    <div
                      className="h-3 rounded-full bg-brand-500"
                      style={{ width: `${Math.min(100, (item.value / 118000) * 100)}%` }}
                    />
                  </div>
                  <div className="w-24 text-right text-sm text-slate-200">R {item.value.toLocaleString()}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-[2rem] border border-slate-800 bg-slate-900/90 p-6 shadow-soft">
              <h3 className="text-lg font-semibold text-white">Report library</h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-300">
                <li>• Revenue by route</li>
                <li>• Driver performance scorecard</li>
                <li>• Vehicle utilization and fuel analytics</li>
                <li>• Outstanding invoices and cash-up summaries</li>
              </ul>
            </div>
            <div className="rounded-[2rem] border border-slate-800 bg-slate-900/90 p-6 shadow-soft">
              <h3 className="text-lg font-semibold text-white">Quick metrics</h3>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl bg-slate-950/80 p-4 text-sm">
                  <p className="text-slate-400">Trips completed</p>
                  <p className="mt-3 text-2xl font-semibold text-white">128</p>
                </div>
                <div className="rounded-3xl bg-slate-950/80 p-4 text-sm">
                  <p className="text-slate-400">Outstanding payments</p>
                  <p className="mt-3 text-2xl font-semibold text-white">9</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
