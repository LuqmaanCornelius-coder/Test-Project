import { Bell, Search, Users } from 'lucide-react';

export default function Header({ pageTitle }: { pageTitle: string }) {
  return (
    <header className="flex flex-col gap-4 rounded-[2rem] border border-slate-800 bg-slate-900/80 p-5 shadow-soft backdrop-blur-xl lg:flex-row lg:items-center lg:justify-between">
      <div>
        <p className="text-sm uppercase tracking-[0.28em] text-slate-500">Operations Dashboard</p>
        <h2 className="mt-2 text-3xl font-semibold text-white">{pageTitle}</h2>
      </div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex w-full items-center overflow-hidden rounded-3xl border border-slate-800 bg-slate-950 px-4 py-3 shadow-sm sm:w-auto">
          <Search className="mr-3 h-4 w-4 text-slate-400" />
          <input
            type="search"
            placeholder="Search bookings, drivers or vehicles"
            className="w-full bg-transparent text-sm text-slate-200 placeholder:text-slate-500 focus:outline-none"
          />
        </div>
        <button className="inline-flex items-center gap-2 rounded-3xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-500">
          <Bell className="h-4 w-4" />
          Alerts
        </button>
        <button className="inline-flex items-center gap-2 rounded-3xl border border-slate-800 bg-slate-950/90 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-brand-500">
          <Users className="h-4 w-4 text-brand-300" />
          Team
        </button>
      </div>
    </header>
  );
}
