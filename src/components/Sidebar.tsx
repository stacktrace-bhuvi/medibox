import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Pill, Users, Activity, BarChart, Settings } from 'lucide-react';
import { motion } from 'framer-motion';

const navItems = [
  { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/medications', icon: Pill, label: 'Medications' },
  { path: '/users', icon: Users, label: 'Users' },
  { path: '/monitoring', icon: Activity, label: 'Live Monitor' },
  { path: '/analytics', icon: BarChart, label: 'Analytics' },
  { path: '/settings', icon: Settings, label: 'Settings' },
];

export default function Sidebar() {
  return (
    <div className="h-screen w-64 glass-panel border-r border-slate-200 dark:border-slate-800/60 sticky top-0 flex flex-col pt-8 pb-4 px-4 z-10 transition-colors">
      <div className="flex items-center gap-3 px-2 mb-10">
        <div className="w-10 h-10 bg-primary-500 rounded-xl flex items-center justify-center shadow-lg shadow-primary-500/30">
          <Pill className="text-white" size={24} />
        </div>
        <h1 className="text-2xl font-bold bg-gradient-to-br from-primary-600 to-primary-400 bg-clip-text text-transparent dark:from-primary-400 dark:to-primary-200">
          MediBox
        </h1>
      </div>

      <nav className="flex-1 space-y-2">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl transition-all relative ${
                isActive
                  ? 'text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-900/20 font-medium'
                  : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50'
              }`
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-primary-50 dark:bg-primary-900/20 rounded-xl border border-primary-100 dark:border-primary-800/30"
                    initial={false}
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <item.icon size={20} className="relative z-10" />
                <span className="relative z-10">{item.label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="mt-8 px-4 py-4 rounded-xl bg-gradient-to-b from-primary-50 to-white dark:from-slate-800 dark:to-slate-900 border border-primary-100 dark:border-slate-700/50 flex flex-col items-center">
        <img 
          src="https://i.pravatar.cc/150?u=martha" 
          alt="User Profile" 
          className="w-12 h-12 rounded-full border-2 border-primary-200 dark:border-primary-800 mb-2"
        />
        <p className="text-sm font-medium text-slate-800 dark:text-slate-200">Martha Stewart</p>
        <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">Primary Caregiver</p>
        {/* Dark mode toggle button */}
        <button
          onClick={() => {
            // Toggle dark mode using Zustand store
            const event = new CustomEvent('toggle-dark-mode');
            window.dispatchEvent(event);
          }}
          className="w-full mt-2 px-4 py-2 rounded-lg bg-primary-600 text-white dark:bg-primary-400 dark:text-slate-900 font-semibold shadow hover:bg-primary-700 dark:hover:bg-primary-300 transition-colors"
          aria-label="Toggle dark mode"
        >
          Toggle Dark Mode
        </button>
      </div>
    </div>
  );
}
