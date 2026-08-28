'use client';

import React from 'react';
import { Users, ShieldCheck, Mail, CheckCircle2 } from 'lucide-react';
import { useStore } from '../../hooks/useStore';
import { Badge } from '../../components/ui/Badge';

export default function TeamPage() {
  const store = useStore();

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2.5">
            <Users className="w-6 h-6 text-purple-400" />
            Studio Team & Role-Based Access
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Game designers, gameplay programmers, AI engineers, technical artists, and QA leads.
          </p>
        </div>

        <Badge variant="purple">{store.teamMembers.length} Active Studio Members</Badge>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {store.teamMembers.map(member => (
          <div key={member.id} className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-4 text-center flex flex-col items-center">
            <div className="relative">
              <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center font-bold text-base text-white border-2 border-purple-400/40">
                {member.avatarInitials}
              </div>
              {member.onlineStatus && (
                <span className="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-slate-900" />
              )}
            </div>

            <div>
              <h3 className="font-bold text-sm text-white">{member.name}</h3>
              <p className="text-xs text-purple-300 font-mono mt-0.5">{member.role}</p>
            </div>

            <div className="pt-3 border-t border-slate-800 w-full text-[11px] text-slate-400 flex items-center justify-between font-mono">
              <span>Tasks: {member.assignedTasksCount}</span>
              <span className={member.onlineStatus ? 'text-emerald-400' : 'text-slate-500'}>
                {member.onlineStatus ? 'Online' : 'Offline'}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
