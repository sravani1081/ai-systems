'use client';

import React from 'react';
import { useToast } from '../../hooks/useToast';
import { CheckCircle2, AlertTriangle, XCircle, Info, X } from 'lucide-react';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useToast();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-3 max-w-md w-full px-4 pointer-events-none">
      {toasts.map(t => {
        let Icon = Info;
        let border = 'border-blue-500/40';
        let bg = 'bg-slate-900/90';
        let textClr = 'text-blue-400';

        if (t.type === 'success') {
          Icon = CheckCircle2;
          border = 'border-emerald-500/40';
          textClr = 'text-emerald-400';
        } else if (t.type === 'error') {
          Icon = XCircle;
          border = 'border-rose-500/40';
          textClr = 'text-rose-400';
        } else if (t.type === 'warning') {
          Icon = AlertTriangle;
          border = 'border-amber-500/40';
          textClr = 'text-amber-400';
        }

        return (
          <div
            key={t.id}
            className={`pointer-events-auto flex items-start gap-3 p-4 rounded-xl border ${border} ${bg} backdrop-blur-md shadow-2xl transition-all duration-300 animate-in slide-in-from-bottom-5`}
          >
            <Icon className={`w-5 h-5 mt-0.5 shrink-0 ${textClr}`} />
            <div className="flex-1">
              <h4 className="text-sm font-semibold text-slate-100">{t.title}</h4>
              {t.message && <p className="text-xs text-slate-400 mt-0.5">{t.message}</p>}
            </div>
            <button
              onClick={() => removeToast(t.id)}
              className="text-slate-400 hover:text-slate-200 transition-colors p-1"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
