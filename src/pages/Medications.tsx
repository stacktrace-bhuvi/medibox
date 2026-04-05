
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, MoreVertical, Pill, Edit2, Trash2 } from 'lucide-react';
import { useStore } from '../store';
import { Modal } from '../components/ui/Modal';
import { Form } from '../components/ui/Form';
import { Toast } from '../components/ui/Toast';

export default function Medications() {

  const { medications, addMedication, updateMedication, deleteMedication } = useStore();
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [editMed, setEditMed] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  // Medication form state
  const [form, setForm] = useState({
    name: '',
    dosage: '',
    time: '',
    frequency: '',
    assignedUser: '',
    color: 'blue',
    icon: '',
    instructions: '',
    stock: 30,
  });

  const resetForm = () => setForm({
    name: '', dosage: '', time: '', frequency: '', assignedUser: '', color: 'blue', icon: '', instructions: '', stock: 30
  });

  const openAddModal = () => {
    setEditMed(null);
    resetForm();
    setModalOpen(true);
  };
  const openEditModal = (med) => {
    setEditMed(med);
    setForm({ ...med, assignedUser: med.userId });
    setModalOpen(true);
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: name === 'stock' ? Number(value) : value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    // Simple validation
    if (!form.name || !form.dosage || !form.time || !form.frequency) {
      setToast('Please fill all required fields.');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      if (editMed) {
        updateMedication(editMed.id, { ...form, userId: form.assignedUser });
        setToast('Medication updated!');
      } else {
        addMedication({ ...form, userId: form.assignedUser });
        setToast('Medication added!');
      }
      setLoading(false);
      setModalOpen(false);
      resetForm();
    }, 500);
  };

  const handleDelete = (id) => {
    setLoading(true);
    setTimeout(() => {
      deleteMedication(id);
      setToast('Medication deleted!');
      setLoading(false);
      setDeleteConfirm(null);
    }, 500);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    show: { opacity: 1, x: 0, transition: { type: 'spring' } }
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-8 max-w-6xl mx-auto"
      >
        {/* Loading spinner */}
        {loading && (
          <div className="fixed inset-0 bg-black/20 flex items-center justify-center z-40">
            <div className="w-12 h-12 border-4 border-primary-600 border-t-transparent rounded-full animate-spin"></div>
          </div>
        )}

        <div className="flex justify-between items-center bg-white/50 dark:bg-slate-900/50 p-6 rounded-3xl backdrop-blur-md shadow-lg border border-white/20 dark:border-slate-800/50">
          <div>
            <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">Active Prescriptions</h1>
            <p className="text-slate-500 dark:text-slate-400 mt-1">Manage 3 daily medications for Martha Stewart.</p>
          </div>
          <button
            className="bg-primary-600 hover:bg-primary-500 text-white px-6 py-3 rounded-xl font-bold transition-all shadow-lg shadow-primary-500/30 flex items-center gap-2 hover:scale-105"
            onClick={openAddModal}
          >
            <Plus size={20} /> Add New
          </button>
        </div>

        <motion.div variants={containerVariants} initial="hidden" animate="show" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {medications.length === 0 && (
            <div className="col-span-full text-center text-slate-400 py-12">No medications found.</div>
          )}
          {medications.map((med) => (
            <motion.div 
              key={med.id} 
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className="glass-panel p-6 rounded-3xl flex flex-col relative group cursor-pointer"
            >
              <div className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <MoreVertical size={20} />
              </div>

              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-inner ${
                  med.color === 'blue' ? 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400' :
                  med.color === 'green' ? 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400' : 
                  med.color === 'yellow' ? 'bg-yellow-100 text-yellow-600 dark:bg-yellow-900/30 dark:text-yellow-400' :
                  'bg-slate-100 text-slate-600'
              }`}>
                <Pill size={32} />
              </div>

              <div className="space-y-1 mb-6">
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{med.name}</h3>
                <p className="text-primary-600 dark:text-primary-400 font-semibold">{med.dosage}</p>
              </div>

              <div className="space-y-3 flex-1">
                <div className="bg-slate-100 dark:bg-slate-800/50 p-3 rounded-xl">
                  <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">Instructions</p>
                  <p className="text-sm text-slate-800 dark:text-slate-200">{med.instructions}</p>
                </div>
                
                <div className="bg-slate-100 dark:bg-slate-800/50 p-3 rounded-xl flex justify-between items-center">
                  <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Stock Remaining</p>
                  <p className={`text-sm font-bold ${med.stock < 10 ? 'text-red-500' : 'text-slate-800 dark:text-slate-200'}`}>{med.stock} pills</p>
                </div>
              </div>

              <div className="mt-6 flex gap-2">
                <button
                  className="flex-1 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 py-2 rounded-xl transition flex items-center justify-center gap-2 font-medium"
                  onClick={() => openEditModal(med)}
                >
                  <Edit2 size={16} /> Edit
                </button>
                <button 
                  onClick={() => setDeleteConfirm(med.id)}
                  className="flex-1 bg-red-50 hover:bg-red-100 dark:bg-red-900/20 dark:hover:bg-red-900/40 text-red-600 py-2 rounded-xl transition flex items-center justify-center gap-2 font-medium"
                >
                  <Trash2 size={16} /> Delete
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Add/Edit Medication Modal */}
      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editMed ? 'Edit Medication' : 'Add Medication'}>
        <Form onSubmit={handleFormSubmit}>
          <div className="space-y-2">
            <label className="block text-sm font-medium">Name *</label>
            <input name="name" value={form.name} onChange={handleFormChange} className="w-full input input-bordered" placeholder="e.g. Paracetamol" required />
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-medium">Dosage *</label>
            <input name="dosage" value={form.dosage} onChange={handleFormChange} className="w-full input input-bordered" placeholder="e.g. 500mg" required />
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-medium">Time *</label>
            <input name="time" value={form.time} onChange={handleFormChange} className="w-full input input-bordered" placeholder="e.g. 08:00" required />
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-medium">Frequency *</label>
            <input name="frequency" value={form.frequency} onChange={handleFormChange} className="w-full input input-bordered" placeholder="e.g. Daily" required />
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-medium">Instructions</label>
            <input name="instructions" value={form.instructions} onChange={handleFormChange} className="w-full input input-bordered" placeholder="e.g. After food" />
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-medium">Stock</label>
            <input name="stock" type="number" min={0} value={form.stock} onChange={handleFormChange} className="w-full input input-bordered" />
          </div>
          <div className="flex gap-2 mt-4">
            <button type="submit" className="flex-1 bg-primary-600 hover:bg-primary-700 text-white py-2 rounded-xl font-bold transition">{editMed ? 'Update' : 'Add'}</button>
            <button type="button" className="flex-1 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 py-2 rounded-xl font-medium transition" onClick={() => setModalOpen(false)}>Cancel</button>
          </div>
        </Form>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal open={!!deleteConfirm} onClose={() => setDeleteConfirm(null)} title="Delete Medication?">
        <div className="mb-4">Are you sure you want to delete this medication? This action cannot be undone.</div>
        <div className="flex gap-2">
          <button className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 rounded-xl font-bold transition" onClick={() => handleDelete(deleteConfirm)}>Delete</button>
          <button className="flex-1 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 py-2 rounded-xl font-medium transition" onClick={() => setDeleteConfirm(null)}>Cancel</button>
        </div>
      </Modal>

      {/* Toast Notification */}
      <Toast message={toast || ''} show={!!toast} onClose={() => setToast(null)} />
    </>
  );
}
