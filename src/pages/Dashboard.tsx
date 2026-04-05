import { motion } from 'framer-motion';
import { useStore } from '../store';
import { format } from 'date-fns';
import { CheckCircle2, Clock, XCircle, ChevronRight, Droplet, Bell } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import React, { useState } from 'react';
export default function Dashboard() {
  const navigate = useNavigate();
  const { schedules, medications, fetchSchedules } = useStore();
  const today = format(new Date(), 'yyyy-MM-dd');

  // Loading state for API integration
  const [loading, setLoading] = useState(false);
  // Toast notification state
  const [toast, setToast] = useState<string | null>(null);

  // Fetch schedules from API on mount
  React.useEffect(() => {
    setLoading(true);
    fetchSchedules().finally(() => setLoading(false));
  }, [fetchSchedules]);

  const todaysSchedules = schedules.filter(s => s.date === today).sort((a, b) => a.time.localeCompare(b.time));
  const taken = todaysSchedules.filter(s => s.status === 'taken').length;
  const missed = todaysSchedules.filter(s => s.status === 'missed').length;
  const pending = todaysSchedules.filter(s => s.status === 'pending').length;
  const total = todaysSchedules.length;
  const progress = total === 0 ? 100 : Math.round((taken / total) * 100);

  const getMedication = (id: string) => medications.find(m => m.id === id);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 24 } }
  };

  // Example: Show toast for actions
  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2000);
  };

  return (
    <motion.div
      className="space-y-8 max-w-6xl mx-auto"
    >
      {/* Toast notification */}
      {toast && (
        <div className="fixed top-6 right-6 z-50 bg-primary-600 text-white px-6 py-3 rounded-xl shadow-lg animate-fade-in">
          {toast}
        </div>
      )}

      {/* Loading spinner */}
      {loading && (
        <div className="fixed inset-0 bg-black/20 flex items-center justify-center z-40">
          <div className="w-12 h-12 border-4 border-primary-600 border-t-transparent rounded-full animate-spin"></div>
        </div>
      )}

      {/* Hero Section */}
      <motion.div variants={itemVariants} className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-600 to-primary-800 text-white shadow-2xl p-8 md:p-12">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-20 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white via-transparent to-transparent pointer-events-none" />
        
        <div className="flex flex-col md:flex-row items-center gap-8 relative z-10">
          <div className="flex-1 space-y-4">
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="inline-block py-1 px-3 rounded-full bg-primary-500/30 border border-primary-400/30 text-sm font-medium backdrop-blur-md"
            >
              MediBox Connected
            </motion.span>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight">Smart Medication.<br/>Zero Mistakes.</h1>
            <p className="text-primary-100 text-lg max-w-lg">
              Your smart pill dispenser is active. Next dose is scheduled in 45 minutes. Stay healthy and on track.
            </p>
            <button
              className="mt-4 bg-primary-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-primary-700 transition-colors shadow-lg flex items-center gap-2"
              onClick={() => navigate('/medications')}
            >
              View Schedule <ChevronRight size={18} />
            </button>
          </div>
          <div className="w-full md:w-1/3 relative flex justify-center">
             <motion.img 
                initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ delay: 0.2, type: 'spring' }}
                src="/medibox_mockup.png" 
                alt="MediBox Device" 
                className="w-full max-w-xs object-cover rounded-2xl shadow-2xl border-4 border-white/20"
             />
             {/* Decorative glow */}
             <div className="absolute inset-0 bg-blue-400 blur-3xl opacity-20 -z-10 rounded-full" />
          </div>
        </div>
      </motion.div>

      {/* Stats row */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-panel p-6 rounded-2xl flex items-center gap-6">
          <div className="w-16 h-16 rounded-full bg-primary-100 text-primary-600 dark:bg-primary-900/30 dark:text-primary-400 border-4 border-primary-50 dark:border-primary-900/50 relative flex items-center justify-center">
            <svg className="w-full h-full -rotate-90">
              <circle cx="32" cy="32" r="28" fill="none" stroke="currentColor" strokeWidth="4" className="opacity-20" />
              <circle cx="32" cy="32" r="28" fill="none" stroke="currentColor" strokeWidth="4" strokeDasharray="175" strokeDashoffset={175 - (175 * progress) / 100} className="transition-all duration-1000 ease-out" />
            </svg>
            <span className="absolute inset-0 flex items-center justify-center text-xl font-bold">{progress}%</span>
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200">Daily Adherence</h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm">Great job keeping up today!</p>
          </div>
        </div>

        <div className="glass-panel p-6 rounded-2xl flex flex-col justify-center relative overflow-hidden">
           <div className="absolute top-2 right-2 text-green-500/20"><CheckCircle2 size={64}/></div>
           <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Doses Taken</p>
           <h2 className="text-4xl font-black text-slate-800 dark:text-white mt-1">{taken} <span className="text-lg font-normal text-slate-400">/ {total}</span></h2>
        </div>

        <div className="glass-panel p-6 rounded-2xl flex flex-col justify-center relative overflow-hidden">
           <div className="absolute top-2 right-2 text-orange-500/10"><Bell size={64}/></div>
           <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Next Dose In</p>
           <h2 className="text-4xl font-black text-primary-600 dark:text-primary-400 mt-1">45 <span className="text-lg font-normal text-slate-500">mins</span></h2>
        </div>
      </motion.div>

      {/* Schedule List */}
      <motion.div variants={itemVariants}>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
          <Clock className="text-primary-500" /> Today's Schedule
        </h2>
        
        <div className="space-y-4">
          {todaysSchedules.length === 0 ? (
             <div className="p-8 text-center glass-panel rounded-2xl">
               <p className="text-slate-500">No medications scheduled for today.</p>
             </div>
          ) : todaysSchedules.map((schedule, idx) => {
            const med = getMedication(schedule.medicationId);
            if (!med) return null;
            
            return (
              <motion.div 
                key={schedule.id}
                variants={itemVariants}
                custom={idx}
                className={`glass-panel p-5 rounded-2xl flex items-center gap-6 border-l-4 transition-all hover:scale-[1.01] ${
                  schedule.status === 'taken' ? 'border-l-green-500' :
                  schedule.status === 'missed' ? 'border-l-red-500 bg-red-50 dark:bg-red-900/10' :
                  'border-l-yellow-500'
                }`}
              >
                <div className="w-20 text-center">
                  <div className="text-xl font-bold text-slate-800 dark:text-slate-200">{schedule.time}</div>
                  <div className={`text-xs font-semibold uppercase ${
                    schedule.status === 'taken' ? 'text-green-600' :
                    schedule.status === 'missed' ? 'text-red-500' :
                    'text-yellow-600'
                  }`}>
                    {schedule.status}
                  </div>
                </div>

                <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 shadow-inner ${
                    med.color === 'blue' ? 'bg-blue-100 text-blue-600' :
                    med.color === 'green' ? 'bg-green-100 text-green-600' : 
                    med.color === 'yellow' ? 'bg-yellow-100 text-yellow-600' :
                    'bg-slate-100 text-slate-600'
                 }`}>
                   <Droplet size={24} />
                </div>

                <div className="flex-1">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">{med.name}</h3>
                  <p className="text-slate-500 dark:text-slate-400">{med.dosage} • {med.instructions}</p>
                </div>


                <div className="hidden sm:block">
                  {schedule.status === 'pending' && (
                    <button
                      className="px-6 py-2 bg-primary-600 text-white dark:bg-primary-400 dark:text-slate-900 rounded-lg font-medium hover:bg-primary-700 dark:hover:bg-primary-300 transition shadow-lg shrink-0"
                      onClick={() => {
                        useStore.getState().markDose(schedule.id, 'taken');
                        showToast('Dose marked as taken!');
                      }}
                    >
                      Take Now
                    </button>
                  )}
                  {schedule.status === 'taken' && (
                    <div className="text-green-500 flex items-center gap-2 px-4 font-medium"><CheckCircle2 /> Done</div>
                  )}
                  {schedule.status === 'missed' && (
                    <div className="text-red-500 flex items-center gap-2 px-4 font-medium"><XCircle /> Missed</div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </motion.div>
  );
}
