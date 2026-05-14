import Sidebar from './Sidebar';

export default function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen">
      <div className="lg:flex lg:min-h-screen">
        <Sidebar />
        <main className="flex-1 p-6 xl:px-10">
          {children}
        </main>
      </div>
    </div>
  );
}
