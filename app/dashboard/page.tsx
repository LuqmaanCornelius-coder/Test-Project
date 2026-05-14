import AppShell from '@/components/AppShell';
import Header from '@/components/Header';
import StatusCard from '@/components/StatusCard';
import Table from '@/components/Table';
import { activeBookings, dashboardStats, inspectionAlerts, revenueSummary } from '@/lib/mockData';

export default function DashboardPage() {
  return (
    <AppShell>
      <div className="space-y-6">
        <Header pageTitle="Operations Overview" />
        <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {dashboardStats.map((stat) => (
            <StatusCard key={stat.label} label={stat.label} value={stat.value} trend={stat.trend} />
          ))}
        </section>

        <section className="grid gap-6 xl:grid-cols-[1.4fr_0.6fr]">
          <div className="rounded-[2rem] border border-slate-800 bg-slate-900/90 p-6 shadow-soft">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Active bookings</p>
                <h3 className="mt-2 text-xl font-semibold text-white">Today’s assignments</h3>
              </div>
            </div>
            <Table
              caption="Bookings currently in progress and assigned today"
              columns={['Invoice', 'Customer', 'Driver', 'Vehicle', 'Status']}
              rows={activeBookings.map((booking) => [
                booking.invoice,
                booking.customer,
                booking.driver,
                booking.vehicle,
                <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300">{booking.status}</span>,
              ])}
            />
          </div>

          <div className="space-y-6">
            <div className="rounded-[2rem] border border-slate-800 bg-slate-900/90 p-6 shadow-soft">
              <h3 className="text-lg font-semibold text-white">Inspection Alerts</h3>
              <div className="mt-4 space-y-4">
                {inspectionAlerts.map((alert) => (
                  <div key={alert.title} className="rounded-3xl border border-slate-800 bg-slate-950/90 p-4">
                    <p className="font-semibold text-slate-100">{alert.title}</p>
                    <p className="text-sm text-slate-400">{alert.vehicle} • {alert.due}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[2rem] border border-slate-800 bg-slate-900/90 p-6 shadow-soft">
              <h3 className="text-lg font-semibold text-white">Revenue Trend</h3>
              <div className="mt-6 space-y-4">
                {revenueSummary.map((item) => (
                  <div key={item.label} className="flex items-center gap-4">
                    <span className="w-16 text-sm text-slate-400">{item.label}</span>
                    <div className="relative h-3 flex-1 overflow-hidden rounded-full bg-slate-950">
                      <div
                        className="h-full rounded-full bg-brand-500"
                        style={{ width: `${Math.min(100, (item.value / 118000) * 100)}%` }}
                      />
                    </div>
                    <span className="w-20 text-right text-sm text-slate-300">R {item.value.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
