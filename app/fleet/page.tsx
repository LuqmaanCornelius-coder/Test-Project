import AppShell from '@/components/AppShell';
import Header from '@/components/Header';
import Table from '@/components/Table';
import { fleet } from '@/lib/mockData';

export default function FleetPage() {
  return (
    <AppShell>
      <div className="space-y-6">
        <Header pageTitle="Fleet Management" />
        <section className="space-y-6">
          <div className="rounded-[2rem] border border-slate-800 bg-slate-900/90 p-6 shadow-soft">
            <div className="mb-6 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Fleet overview</p>
                <h3 className="mt-2 text-xl font-semibold text-white">Vehicle inventory & availability</h3>
              </div>
              <button className="rounded-3xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-500">
                Add Vehicle
              </button>
            </div>
            <Table
              caption="Track registration, service reminders, insurance, and availability"
              columns={['Registration', 'Make / Model', 'Status', 'License', 'Insurance', 'Mileage']}
              rows={fleet.map((vehicle) => [
                vehicle.reg,
                vehicle.model,
                <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300">{vehicle.status}</span>,
                vehicle.licenseExpiry,
                vehicle.insuranceExpiry,
                vehicle.mileage,
              ])}
            />
          </div>
        </section>
      </div>
    </AppShell>
  );
}
