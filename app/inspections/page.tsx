import AppShell from '@/components/AppShell';
import Header from '@/components/Header';
import { inspectionAlerts } from '@/lib/mockData';

export default function InspectionsPage() {
  return (
    <AppShell>
      <div className="space-y-6">
        <Header pageTitle="Inspection Sheets" />
        <section className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-[2rem] border border-slate-800 bg-slate-900/90 p-6 shadow-soft">
            <h3 className="text-lg font-semibold text-white">Pre- and post-trip checks</h3>
            <div className="mt-6 space-y-4 text-sm text-slate-300">
              <p>• Vehicle condition, tyres, fuel, lights, damage and cleanliness.</p>
              <p>• Upload photos, attach signatures, and timestamp each report.</p>
              <p>• Prevent issues with a digital checklist for every route.</p>
            </div>
          </div>

          <div className="space-y-6">
            {inspectionAlerts.map((alert) => (
              <div key={alert.title} className="rounded-[2rem] border border-slate-800 bg-slate-900/90 p-6 shadow-soft">
                <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Alert</p>
                <h3 className="mt-3 text-xl font-semibold text-white">{alert.title}</h3>
                <p className="mt-2 text-sm text-slate-400">Vehicle: {alert.vehicle}</p>
                <p className="text-sm text-slate-400">Due: {alert.due}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </AppShell>
  );
}
