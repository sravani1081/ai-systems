'use client';

import React, { useState } from 'react';
import { Bug, Plus, CheckCircle2, AlertCircle, Clock, User, Sparkles } from 'lucide-react';
import { useStore } from '../../../hooks/useStore';
import { BugReport, BugStatus } from '../../../types';
import { Badge } from '../../../components/ui/Badge';

export default function BugTrackerPage() {
  const store = useStore();
  const [bugs, setBugs] = useState<BugReport[]>(store.bugs);

  const statuses: BugStatus[] = ['Open', 'In Progress', 'Fixed', 'Verified', 'Closed'];

  const handleStatusChange = (id: string, newStatus: BugStatus) => {
    store.updateBugStatus(id, newStatus);
    setBugs(bList => bList.map(b => b.id === id ? { ...b, status: newStatus } : b));
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2.5">
            <Bug className="w-6 h-6 text-purple-400" />
            Integrated Studio Bug Tracker
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Track gameplay glitches, visual artifacts, physics collision anomalies, and reproduction steps.
          </p>
        </div>

        <Badge variant="purple">{bugs.length} Tracked Issues</Badge>
      </div>

      {/* Bugs Kanban / Column List */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {(['Open', 'In Progress', 'Fixed'] as BugStatus[]).map(status => (
          <div key={status} className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
              <span className="text-xs font-bold text-white uppercase tracking-wider">{status}</span>
              <Badge variant={status === 'Fixed' ? 'success' : status === 'In Progress' ? 'warning' : 'danger'}>
                {bugs.filter(b => b.status === status).length}
              </Badge>
            </div>

            <div className="space-y-3">
              {bugs.filter(b => b.status === status).map(bug => (
                <div key={bug.id} className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2.5 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white text-xs">{bug.title}</span>
                    <Badge variant={bug.severity === 'CRITICAL' ? 'danger' : 'neutral'}>
                      {bug.severity}
                    </Badge>
                  </div>

                  <p className="text-slate-400 leading-relaxed">{bug.description}</p>

                  <div className="text-[11px] text-slate-500 font-mono">
                    Scene: <span className="text-purple-300">{bug.sceneName}</span> • Assignee: {bug.assignee}
                  </div>

                  {/* Status Dropdown */}
                  <div className="pt-2 border-t border-slate-800/80">
                    <select
                      value={bug.status}
                      onChange={e => handleStatusChange(bug.id, e.target.value as BugStatus)}
                      className="w-full px-2 py-1 bg-slate-900 border border-slate-800 rounded text-[11px] text-slate-200"
                    >
                      {statuses.map(s => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
