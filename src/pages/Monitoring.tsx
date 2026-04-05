
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useStore } from '../store';
import { Activity, BellRing, Info, ShieldCheck, AlertCircle } from 'lucide-react';

export default function Monitoring() {
  const alerts = useStore(state => state.alerts);
  const fetchAlerts = useStore((state: any) => state.fetchAlerts);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetchAlerts().finally(() => setLoading(false));
  }, [fetchAlerts]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8 max-w-5xl mx-auto"
    >


      {/* Loading spinner */}
      {loading && (
        <div className="fixed inset-0 bg-black/20 flex items-center justify-center z-40">
          <div className="w-12 h-12 border-4 border-primary-600 border-t-transparent rounded-full animate-spin"></div>
        </div>
      )}

      <div className="flex justify-between items-center bg-white/50 dark:bg-slate-900/50 p-6 rounded-3xl backdrop-blur-md shadow-lg border border-white/20 dark:border-slate-800/50">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">Live Monitoring</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Real-time status feed from MediBox hardware.</p>
        </div>
        <div className="flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full font-bold shadow-sm">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
          </span>
          System Online
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-panel p-6 rounded-3xl md:col-span-1 space-y-6">
           <h2 className="text-xl font-bold flex items-center gap-2"><ShieldCheck className="text-primary-500" /> Device Sensors</h2>
           <ul className="space-y-4">
             <li className="flex justify-between items-center p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
               <span className="text-slate-600 dark:text-slate-400 font-medium">Lid Status</span>
               <span className="text-slate-900 dark:text-white font-bold">Closed</span>
             </li>
             <li className="flex justify-between items-center p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
               <span className="text-slate-600 dark:text-slate-400 font-medium">Tray Level</span>
               <span className="text-green-600 font-bold">Normal</span>
             </li>
             <li className="flex justify-between items-center p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
               <span className="text-slate-600 dark:text-slate-400 font-medium">Battery</span>
               <span className="text-slate-900 dark:text-white font-bold">82%</span>
             </li>
             <li className="flex justify-between items-center p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
               <span className="text-slate-600 dark:text-slate-400 font-medium">Wi-Fi Signal</span>
               <span className="text-slate-900 dark:text-white font-bold">Strong</span>
             </li>
           </ul>
        </div>

        <div className="glass-panel p-6 rounded-3xl md:col-span-2">
           <h2 className="text-xl font-bold flex items-center gap-2 mb-6"><Activity className="text-primary-500" /> Event Stream</h2>
           <div className="space-y-4 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 dark:before:via-slate-700 before:to-transparent">
             {alerts.map((alert) => (
               <div key={alert.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className={`flex items-center justify-center w-10 h-10 rounded-full border-4 border-white dark:border-slate-900 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-md ${
                    alert.type === 'error' ? 'bg-red-500 text-white' : 
                    alert.type === 'warning' ? 'bg-orange-500 text-white' : 'bg-primary-500 text-white'
                  }`}>
                    {alert.type === 'error' ? <AlertCircle size={16} /> : alert.type === 'warning' ? <BellRing size={16} /> : <Info size={16} />}
                  </div>
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass-panel p-4 rounded-2xl shadow-sm">
                    <div className="flex items-center justify-between mb-1">
                      <span className={`font-bold text-sm ${
                        alert.type === 'error' ? 'text-red-500' : 
                        alert.type === 'warning' ? 'text-orange-500' : 'text-primary-500'
                      }`}>
                        {alert.type === 'error' ? 'Alert' : alert.type === 'warning' ? 'Warning' : 'Info'}
                      </span>
                      <time className="text-xs text-slate-400">{new Date(alert.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</time>
                    </div>
                    <p className="text-slate-700 dark:text-slate-300 text-sm font-medium">{alert.message}</p>
                  </div>
                </div>
             ))}

             <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white dark:border-slate-900 bg-green-500 text-white shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-md">
                    <Info size={16} />
                  </div>
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass-panel p-4 rounded-2xl shadow-sm opacity-60">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-bold text-sm text-green-500">Info</span>
                      <time className="text-xs text-slate-400">09:05 AM</time>
                    </div>
                    <p className="text-slate-700 dark:text-slate-300 text-sm font-medium">Lisinopril successfully dispensed and taken.</p>
                  </div>
             </div>

             <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white dark:border-slate-900 bg-primary-500 text-white shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-md">
                    <ShieldCheck size={16} />
                  </div>
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass-panel p-4 rounded-2xl shadow-sm opacity-40">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-bold text-sm text-primary-500">System</span>
                      <time className="text-xs text-slate-400">08:00 AM</time>
                    </div>
                    <p className="text-slate-700 dark:text-slate-300 text-sm font-medium">Daily schedule initialized and updated.</p>
                  </div>
             </div>

           </div>
        </div>
      </div>
    </motion.div>
  );
}
