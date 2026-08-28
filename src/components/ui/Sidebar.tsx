'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, Cpu, Play, Database, GitMerge, FlaskConical, Gauge, 
  CheckSquare, MessageSquare, Bot, Workflow, BookOpen, Search, HardDrive, 
  Rocket, Server, Zap, Activity, FileText, GitPullRequest, Bell, Shield, 
  Lock, KeyRound, DollarSign, BarChart3, Users, BookMarked, Terminal, Settings 
} from 'lucide-react';

export const Sidebar: React.FC = () => {
  const pathname = usePathname();

  const sections = [
    {
      title: 'CORE OPERATIONS',
      items: [
        { label: 'Dashboard', href: '/', icon: LayoutDashboard },
        { label: 'Model Registry', href: '/models', icon: Cpu },
        { label: 'Model Playground', href: '/playground', icon: Play },
        { label: 'Datasets Catalog', href: '/datasets', icon: Database },
        { label: 'Data Pipelines', href: '/pipelines', icon: GitMerge },
      ],
    },
    {
      title: 'TRAINING & EVALUATION',
      items: [
        { label: 'Experiments', href: '/experiments', icon: FlaskConical },
        { label: 'Training Simulator', href: '/training', icon: Gauge },
        { label: 'Model Evaluation', href: '/evaluation', icon: CheckSquare },
        { label: 'Prompts Library', href: '/prompts', icon: MessageSquare },
      ],
    },
    {
      title: 'AGENTS & WORKFLOWS',
      items: [
        { label: 'AI Agents', href: '/agents', icon: Bot },
        { label: 'AI Workflows', href: '/workflows', icon: Workflow },
      ],
    },
    {
      title: 'RAG & VECTOR STORE',
      items: [
        { label: 'Knowledge Base', href: '/knowledge', icon: BookOpen },
        { label: 'RAG Pipeline', href: '/rag', icon: Search },
        { label: 'Vector Search', href: '/vector-search', icon: HardDrive },
      ],
    },
    {
      title: 'DEPLOYMENT & INFERENCE',
      items: [
        { label: 'Deployments', href: '/deployments', icon: Rocket },
        { label: 'Endpoints', href: '/endpoints', icon: Server },
        { label: 'Inference Logs', href: '/inference', icon: Zap },
      ],
    },
    {
      title: 'OBSERVABILITY',
      items: [
        { label: 'Monitoring & Drift', href: '/monitoring', icon: Activity },
        { label: 'Execution Logs', href: '/logs', icon: FileText },
        { label: 'Tracing Visualizer', href: '/traces', icon: GitPullRequest },
        { label: 'Alert Rules', href: '/alerts', icon: Bell },
      ],
    },
    {
      title: 'SAFETY & SECURITY',
      items: [
        { label: 'AI Safety', href: '/safety', icon: Shield },
        { label: 'Guardrails Config', href: '/guardrails', icon: Lock },
        { label: 'AI Security', href: '/security', icon: KeyRound },
        { label: 'Feature Flags', href: '/feature-flags', icon: Zap },
      ],
    },
    {
      title: 'ANALYTICS & ADMIN',
      items: [
        { label: 'Cost Analytics', href: '/analytics/cost', icon: DollarSign },
        { label: 'Usage Analytics', href: '/analytics/usage', icon: BarChart3 },
        { label: 'AI Projects', href: '/projects', icon: Workflow },
        { label: 'Team & RBAC', href: '/team', icon: Users },
        { label: 'API Specs', href: '/api-docs', icon: BookMarked },
        { label: 'Platform Docs', href: '/docs', icon: BookOpen },
        { label: 'Terminal CLI', href: '/terminal', icon: Terminal },
        { label: 'System Settings', href: '/settings', icon: Settings },
      ],
    },
  ];

  return (
    <aside className="w-64 border-r border-slate-800 bg-slate-950/90 flex flex-col h-[calc(100vh-4rem)] sticky top-16 overflow-y-auto no-scrollbar">
      <div className="p-4 space-y-6">
        {sections.map((group, gIdx) => (
          <div key={gIdx}>
            <h3 className="text-[10px] font-bold text-slate-400 tracking-wider uppercase px-3 mb-2">
              {group.title}
            </h3>
            <div className="space-y-0.5">
              {group.items.map(item => {
                const Icon = item.icon;
                const isActive = pathname === item.href || (item.href !== '/' && pathname?.startsWith(item.href));

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                      isActive
                        ? 'bg-blue-500/10 text-blue-400 border border-blue-500/30 neural-glow font-semibold'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                    }`}
                  >
                    <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-blue-400' : 'text-slate-400'}`} />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
};
