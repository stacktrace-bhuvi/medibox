import { motion } from 'framer-motion';
import { useStore } from '../store';
import { Moon, Sun, Smartphone, Wifi, Bell, Shield } from 'lucide-react';

export default function Settings() {
  const { settings, toggleDarkMode } = useStore();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8 max-w-4xl mx-auto"
    >
      <div className="flex justify-between items-center bg-white/50 dark:bg-slate-900/50 p-6 rounded-3xl backdrop-blur-md shadow-lg border border-white/20 dark:border-slate-800/50">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">Settings</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Configure your MediBox preferences and connected devices.</p>
        </div>
      </div>

      <div className="space-y-6">
        <div className="glass-panel rounded-3xl overflow-hidden divide-y divide-slate-200 dark:divide-slate-800/50">
          
          <div className="p-6 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300">
                {settings.darkMode ? <Moon size={24} /> : <Sun size={24} />}
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Appearance</h3>
                <p className="text-slate-500 text-sm">Toggle between light and dark mode</p>
              </div>
            </div>
            <button 
              onClick={() => {
                toggleDarkMode();
                // Show toast or notification (mock)
                console.log('Dark mode toggled');
              }}
              className={`w-14 h-8 flex items-center rounded-full p-1 transition-colors ${settings.darkMode ? 'bg-primary-500' : 'bg-slate-300 dark:bg-slate-700'}`}
              aria-label="Toggle dark mode"
            >
              <motion.div 
                layout
                className="bg-white w-6 h-6 rounded-full shadow-md" 
                animate={{ x: settings.darkMode ? 24 : 0 }}
              />
            </button>
          </div>

          <div className="p-6 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 flex items-center justify-center">
                <Bell size={24} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Notifications</h3>
                <p className="text-slate-500 text-sm">Alerts for missed doses & refills</p>
              </div>
            </div>
            <button
              className="w-14 h-8 flex items-center rounded-full p-1 transition-colors bg-primary-500"
              onClick={() => {
                // Toggle notifications (mock)
                console.log('Notifications toggled');
              }}
              aria-label="Toggle notifications"
            >
              <motion.div className="bg-white w-6 h-6 rounded-full shadow-md translate-x-6" />
            </button>
          </div>

          <div className="p-6 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                <Wifi size={24} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Device Connectivity</h3>
                <p className="text-slate-500 text-sm">Manage MediBox Wi-Fi connection</p>
              </div>
            </div>
            <button
              className="px-4 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg font-medium transition text-sm"
              onClick={() => {
                // Open device config modal (mock)
                console.log('Configure device');
              }}
            >
              Configure
            </button>
          </div>
          
          <div className="p-6 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 flex items-center justify-center">
                <Shield size={24} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Privacy & Security</h3>
                <p className="text-slate-500 text-sm">Manage your health data</p>
              </div>
            </div>
            <button
              className="px-4 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg font-medium transition text-sm"
              onClick={() => {
                // Open privacy modal (mock)
                console.log('Manage privacy');
              }}
            >
              Manage
            </button>
          </div>

        </div>
      </div>
    </motion.div>
  );
}
