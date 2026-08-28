'use client';

import React from 'react';
import { Users, UserPlus, Shield, CheckCircle2 } from 'lucide-react';
import { useStore } from '../../hooks/useStore';
import { Badge } from '../../components/ui/Badge';
import { DataGrid, Column } from '../../components/ui/DataGrid';
import { TeamMember } from '../../types';

export default function TeamPage() {
  const store = useStore();

  const columns: Column<TeamMember>[] = [
    {
      key: 'name',
      header: 'Teammate',
      render: r => (
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center font-bold text-xs text-white">
            {r.name.split(' ').map(n => n[0]).join('')}
          </div>
          <div>
            <span className="font-semibold text-slate-100 block">{r.name}</span>
            <span className="text-[11px] text-slate-400">{r.email}</span>
          </div>
        </div>
      ),
    },
    { key: 'role', header: 'Assigned Role', render: r => <Badge variant="purple">{r.role}</Badge> },
    { key: 'status', header: 'Status', render: r => <Badge variant="success">{r.status}</Badge> },
    { key: 'joinedAt', header: 'Joined Date', render: r => <span className="font-mono text-xs text-slate-500">{r.joinedAt}</span> },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2.5">
            <Users className="w-6 h-6 text-blue-400" />
            Team Management & Role-Based Access Control (RBAC)
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Manage engineering team members, role assignments (ML Eng, Security, Data Scientist, Viewer), and access rights.
          </p>
        </div>

        <Badge variant="success">Local Demo Profile</Badge>
      </div>

      <DataGrid data={store.teamMembers} columns={columns} searchPlaceholder="Search team members by name or role..." />
    </div>
  );
}
