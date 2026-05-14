import AppShell from '@/components/AppShell';
import Header from '@/components/Header';
import Table from '@/components/Table';
import { activeBookings } from '@/lib/mockData';

export default function BookingsPage() {
  return (
    <AppShell>
      <div className="space-y-6">
        <Header pageTitle="Booking Management" />
        <section className="grid gap-6 lg:grid-cols-[1fr_380px]">
          <div className="space-y-6">
            <div className="rounded-[2rem] border border-slate-800 bg-slate-900/90 p-6 shadow-soft">
              <div className="mb-4 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Bookings list</p>
                  <h3 className="mt-2 text-xl font-semibold text-white">Search and manage trips</h3>
                </div>
                <button className="rounded-3xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-500">
                  New Booking
                </button>
              </div>
              <Table
                caption="Filter by invoice, customer, driver or vehicle"
                columns={['Invoice', 'Customer', 'Driver', 'Vehicle', 'Pickup', 'Status']}
                rows={activeBookings.map((booking) => [
                  booking.invoice,
                  booking.customer,
                  booking.driver,
                  booking.vehicle,
                  booking.pickup,
                  <span className="rounded-full bg-sky-500/10 px-3 py-1 text-xs font-semibold text-sky-300">{booking.status}</span>,
                ])}
              />
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-[2rem] border border-slate-800 bg-slate-900/90 p-6 shadow-soft">
              <h3 className="text-lg font-semibold text-white">Actions</h3>
              <div className="mt-4 space-y-4 text-sm text-slate-300">
                <p>• Generate invoices and trip sheets</p>
                <p>• Attach documents, photos, or confirmation messages</p>
                <p>• Review pending payment statuses</p>
              </div>
            </div>
            <div className="rounded-[2rem] border border-slate-800 bg-slate-900/90 p-6 shadow-soft">
              <h3 className="text-lg font-semibold text-white">Quick filters</h3>
              <div className="mt-4 flex flex-wrap gap-3">
                {['Pending', 'Confirmed', 'Assigned', 'In Progress', 'Completed', 'Cancelled'].map((status) => (
                  <span key={status} className="rounded-full bg-slate-800 px-4 py-2 text-sm text-slate-300">{status}</span>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
