import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface ToastProps {
  message: string;
  show: boolean;
  onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, show, onClose }) => (
  <AnimatePresence>
    {show && (
      <motion.div 
        className="fixed top-6 right-6 z-50 bg-primary-600 text-white px-6 py-3 rounded-xl shadow-lg"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        onClick={onClose}
      >
        {message}
      </motion.div>
    )}
  </AnimatePresence>
);
