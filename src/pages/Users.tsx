
import React from 'react';
import { motion } from 'framer-motion';
import { Plus, PhoneCall, Users as UsersIcon, Mail } from 'lucide-react';
import { useStore } from '../store';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

export default function Users() {
  const { users, fetchUsers } = useStore();
  const navigate = useNavigate();
  // Loading state for API integration
  const [loading, setLoading] = useState(false);
  // Toast notification state
  const [toast, setToast] = useState<string | null>(null);

  // Fetch users from API on mount
  React.useEffect(() => {
    setLoading(true);
    fetchUsers().finally(() => setLoading(false));
  }, [fetchUsers]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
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

      <div className="flex justify-between items-center bg-white/50 dark:bg-slate-900/50 p-6 rounded-3xl backdrop-blur-md shadow-lg border border-white/20 dark:border-slate-800/50">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">Caregiver Network</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Manage connected family members and caregivers.</p>
        </div>
        <button
          className="bg-primary-600 hover:bg-primary-500 text-white px-6 py-3 rounded-xl font-bold transition-all shadow-lg shadow-primary-500/30 flex items-center gap-2 hover:scale-105"
          onClick={() => navigate('/users/invite')}
        >
          <Plus size={20} /> Invite Member
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {users.map((user) => (
          <motion.div 
            key={user.id}
            whileHover={{ scale: 1.02 }}
            className="glass-panel p-8 rounded-3xl flex items-center gap-6"
          >
             <div className="relative">
               <img src={user.profilePic} alt={user.name} className="w-24 h-24 rounded-full border-4 border-primary-100 shadow-xl" />
               <div className="absolute bottom-0 right-0 w-6 h-6 bg-green-500 border-4 border-white rounded-full"></div>
             </div>
             <div className="flex-1">
               <p className="text-sm text-primary-600 dark:text-primary-400 font-bold mb-1">Primary Patient</p>
               <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-4">{user.name}</h2>
               <div className="flex gap-2">
                 <button
                   className="p-3 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-xl transition"
                   onClick={() => {
                     // Call user (mock)
                     console.log('Call', user.name);
                   }}
                 >
                   <PhoneCall size={18} />
                 </button>
                 <button
                   className="p-3 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-xl transition"
                   onClick={() => {
                     // Email user (mock)
                     console.log('Email', user.name);
                   }}
                 >
                   <Mail size={18} />
                 </button>
               </div>
             </div>
          </motion.div>
        ))}

        <motion.div 
          whileHover={{ scale: 1.02 }}
          className="glass-panel p-8 rounded-3xl border-dashed border-2 border-slate-300 dark:border-slate-700 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
        >
          <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400 mb-4">
            <UsersIcon size={32} />
          </div>
          <h3 className="text-lg font-bold text-slate-700 dark:text-slate-300">Add Caregiver</h3>
          <p className="text-sm text-slate-500">Allow another family member to monitor medication schedules.</p>
        </motion.div>
      </div>
    </motion.div>
  );
}


