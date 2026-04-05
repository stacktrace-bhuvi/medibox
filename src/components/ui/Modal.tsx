import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
}

export const Modal: React.FC<ModalProps> = ({ open, onClose, title, children }) => (
  <AnimatePresence>
    {open && (
      <motion.div 
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div 
          className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl p-6 w-full max-w-md relative"
          initial={{ scale: 0.95, y: 40 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.95, y: 40 }}
          onClick={e => e.stopPropagation()}
        >
          {title && <h2 className="text-xl font-bold mb-4">{title}</h2>}
          {children}
          <button className="absolute top-3 right-3 text-slate-400 hover:text-slate-700 dark:hover:text-white" onClick={onClose} aria-label="Close">✕</button>
        </motion.div>
      </motion.div>
    )}
  </AnimatePresence>
);
