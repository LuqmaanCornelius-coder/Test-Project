import Link from 'next/link';
import { Home, ClipboardList, Truck, Users, ShieldCheck, BarChart3, Settings2 } from 'lucide-react';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: Home },
  { href: '/bookings', label: 'Bookings', icon: ClipboardList },
  { href: '/fleet', label: 'Fleet', icon: Truck },
  { href: '/drivers', label: 'Drivers', icon: Users },
  { href: '/inspections', label: 'Inspections', icon: ShieldCheck },
  { href: '/reports', label: 'Reports', icon: BarChart3 },
  { href: '/login', label: 'Settings', icon: Settings2 },
];

export default function Sidebar() {
  return (
    <aside className="hidden w-72 shrink-0 flex-col border-r border-slate-800 bg-slate-950 p-6 lg:flex">
      <div className="mb-10 flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-600/10 text-brand-300 ring-1 ring-brand-500/20">
          T
        </div>
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Transport Ops</p>
          <h1 className="text-lg font-semibold text-white">Control Center</h1>
        </div>
      </div>

      <nav className="space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-slate-200 transition hover:bg-slate-800 hover:text-white"
            >
              <Icon className="h-5 w-5 text-slate-400" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto rounded-3xl border border-slate-800 bg-slate-900 p-4 text-sm text-slate-400">
        <p className="font-semibold text-white">Pro operations suite</p>
        <p className="mt-2">Track bookings, assign drivers, manage vehicles, and close invoices in one secure place.</p>
      </div>
    </aside>
  );
}
