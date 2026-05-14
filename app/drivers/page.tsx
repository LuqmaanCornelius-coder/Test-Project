import AppShell from '@/components/AppShell';
import Header from '@/components/Header';
import Table from '@/components/Table';
import { drivers } from '@/lib/mockData';

export default function DriversPage() {
  return (
    <AppShell>
      <div className="space-y-6">
        <Header pageTitle="Driver Management" />
        <section className="space-y-6">
          <div className="rounded-[2rem] border border-slate-800 bg-slate-900/90 p-6 shadow-soft">
            <div className="mb-6 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Driver roster</p>
                <h3 className="mt-2 text-xl font-semibold text-white">Profiles, documents and schedules</h3>
              </div>
              <button className="rounded-3xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-500">
                Add Driver
              </button>
            </div>
            <Table
              caption="Capture license validity, PDP expiries and assignment readiness"
              columns={['Name', 'Contact', 'Status', 'License Expiry', 'PDP Expiry']}
              rows={drivers.map((driver) => [
                driver.name,
                driver.phone,
                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${driver.status === 'On Duty' ? 'bg-emerald-500/10 text-emerald-300' : 'bg-slate-700/80 text-slate-200'}`}>
                  {driver.status}
                </span>,
                driver.licenseExpiry,
                driver.pdlExpiry,
              ])}
            />
          </div>
        </section>
      </div>
    </AppShell>
  );
}
