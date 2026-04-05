import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';

export default function Layout() {
  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-[#0f172a] text-slate-800 dark:text-slate-100 transition-colors duration-300">
      <Sidebar />
      <main className="flex-1 min-h-screen overflow-y-auto px-8 py-8 relative">
        <Outlet />
      </main>
    </div>
  );
}
