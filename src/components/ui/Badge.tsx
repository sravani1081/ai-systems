'use client';

import React from 'react';

export interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'purple' | 'outline' | 'info' | 'neutral';
  size?: 'sm' | 'md';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({ children, variant = 'default', size = 'sm', className = '' }) => {
  const sizeClasses = size === 'sm' ? 'px-2.5 py-0.5 text-xs' : 'px-3 py-1 text-sm';

  let variantClasses = 'bg-slate-800 text-slate-300 border border-slate-700';

  switch (variant) {
    case 'success':
      variantClasses = 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30';
      break;
    case 'warning':
      variantClasses = 'bg-amber-500/10 text-amber-400 border border-amber-500/30';
      break;
    case 'danger':
      variantClasses = 'bg-rose-500/10 text-rose-400 border border-rose-500/30';
      break;
    case 'purple':
      variantClasses = 'bg-purple-500/10 text-purple-400 border border-purple-500/30';
      break;
    case 'info':
      variantClasses = 'bg-blue-500/10 text-blue-400 border border-blue-500/30';
      break;
    case 'neutral':
      variantClasses = 'bg-slate-800/80 text-slate-400 border border-slate-700/60';
      break;
    case 'outline':
      variantClasses = 'bg-transparent text-slate-400 border border-slate-700';
      break;
  }

  return (
    <span className={`inline-flex items-center font-medium rounded-full ${sizeClasses} ${variantClasses} ${className}`}>
      {children}
    </span>
  );
};

