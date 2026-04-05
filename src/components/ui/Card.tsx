import React from 'react';

interface CardProps {
  className?: string;
  children: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({ className = '', children }) => (
  <div className={`bg-white dark:bg-slate-900 rounded-xl shadow p-4 ${className}`}>
    {children}
  </div>
);
