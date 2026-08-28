'use client';

import React from 'react';
import { TrendingUp, TrendingDown, LucideIcon } from 'lucide-react';

export interface MetricCardProps {
  title: string;
  value: string | number;
  change?: string;
  isPositive?: boolean;
  icon?: LucideIcon;
  subtext?: string;
  subtitle?: string;
  glow?: 'blue' | 'purple' | 'emerald' | 'rose' | 'none';
}

export const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  change,
  isPositive = true,
  icon: Icon,
  subtext,
  subtitle,
  glow = 'blue',
}) => {
  const displaySubtext = subtitle || subtext;
  let glowClass = '';
  if (glow === 'blue') glowClass = 'neural-glow';
  else if (glow === 'purple') glowClass = 'neural-glow-accent';
  else if (glow === 'emerald') glowClass = 'glow-emerald';
  else if (glow === 'rose') glowClass = 'glow-rose';

  return (
    <div className={`glass-panel p-5 rounded-2xl glass-panel-hover flex flex-col justify-between ${glowClass}`}>
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">{title}</span>
        {Icon && (
          <div className="p-2 rounded-lg bg-slate-800/80 border border-slate-700/60 text-blue-400">
            <Icon className="w-4 h-4" />
          </div>
        )}
      </div>

      <div className="mt-3">
        <div className="text-2xl lg:text-3xl font-bold tracking-tight text-white terminal-font">{value}</div>

        <div className="flex items-center gap-2 mt-2">
          {change && (
            <span
              className={`inline-flex items-center text-xs font-medium px-2 py-0.5 rounded-md ${
                isPositive
                  ? 'text-emerald-400 bg-emerald-500/10 border border-emerald-500/20'
                  : 'text-rose-400 bg-rose-500/10 border border-rose-500/20'
              }`}
            >
              {isPositive ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
              {change}
            </span>
          )}
          {displaySubtext && <span className="text-xs text-slate-400">{displaySubtext}</span>}
        </div>
      </div>
    </div>
  );
};
