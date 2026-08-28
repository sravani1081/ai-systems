'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, FolderKanban, Layers, Globe, Grid,
  Sparkles, Users, MessageSquare, Scroll, Swords,
  Zap, Package, Coins, BarChart3, Image as ImageIcon,
  Volume2, Play, Bug, Activity, Boxes, Rocket,
  FileText, Settings, UserCheck
} from 'lucide-react';

interface NavSection {
  title: string;
  items: { label: string; href: string; icon: React.ComponentType<{ className?: string }> }[];
}

const SECTIONS: NavSection[] = [
  {
    title: 'Core Studio',
    items: [
      { label: 'Dashboard', href: '/', icon: LayoutDashboard },
      { label: 'Projects Hub', href: '/projects', icon: FolderKanban },
    ],
  },
  {
    title: 'World & Scene Editor',
    items: [
      { label: 'Scene Hierarchy', href: '/studio/scenes', icon: Layers },
      { label: 'Procedural World', href: '/studio/world', icon: Globe },
      { label: 'Level Designer', href: '/studio/levels', icon: Grid },
    ],
  },
  {
    title: 'AI Studio',
    items: [
      { label: 'AI Game Assistant', href: '/ai-studio/assistant', icon: Sparkles },
      { label: 'NPC Generator', href: '/ai-studio/npc-generator', icon: Users },
      { label: 'Behavior Trees', href: '/ai-studio/behavior-trees', icon: Zap },
      { label: 'Dialogue Graph', href: '/ai-studio/dialogue', icon: MessageSquare },
      { label: 'Quest Designer', href: '/ai-studio/quests', icon: Scroll },
    ],
  },
  {
    title: 'Gameplay Systems',
    items: [
      { label: 'Characters & Stats', href: '/gameplay/characters', icon: UserCheck },
      { label: 'Combat Simulator', href: '/gameplay/combat', icon: Swords },
      { label: 'Skill Trees', href: '/gameplay/skills', icon: Zap },
      { label: 'Inventory & Items', href: '/gameplay/inventory', icon: Package },
      { label: 'Economy & Market', href: '/gameplay/economy', icon: Coins },
      { label: 'Balancing Lab', href: '/gameplay/balance', icon: BarChart3 },
    ],
  },
  {
    title: 'Assets & Media',
    items: [
      { label: 'Asset Library', href: '/assets/library', icon: ImageIcon },
      { label: 'Texture & Sprites', href: '/assets/generator', icon: Boxes },
      { label: 'Audio Synth Lab', href: '/assets/audio', icon: Volume2 },
    ],
  },
  {
    title: 'Playtest & Testing',
    items: [
      { label: 'Interactive Playtest', href: '/playtest', icon: Play },
      { label: 'QA Test Cases', href: '/testing/qa', icon: Activity },
      { label: 'Bug Tracker', href: '/testing/bugs', icon: Bug },
      { label: 'Performance Profiler', href: '/testing/profiler', icon: Activity },
    ],
  },
  {
    title: 'Operations & DevOps',
    items: [
      { label: 'Game Analytics', href: '/analytics', icon: BarChart3 },
      { label: 'Build Pipeline', href: '/builds', icon: Boxes },
      { label: 'Releases', href: '/releases', icon: Rocket },
      { label: 'Game Design Doc (GDD)', href: '/gdd', icon: FileText },
      { label: 'Team & RBAC', href: '/team', icon: Users },
      { label: 'Documentation', href: '/docs', icon: FileText },
      { label: 'Settings & Backup', href: '/settings', icon: Settings },
    ],
  },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 border-r border-slate-800 bg-[#090d16] flex flex-col shrink-0 min-h-[calc(100vh-3.5rem)] select-none">
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6 scrollbar-thin scrollbar-thumb-slate-800">
        {SECTIONS.map(section => (
          <div key={section.title} className="space-y-1">
            <h3 className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">
              {section.title}
            </h3>
            <div className="space-y-0.5 pt-1">
              {section.items.map(item => {
                const Icon = item.icon;
                const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-2.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                      isActive
                        ? 'bg-gradient-to-r from-purple-950/80 to-indigo-950/80 text-purple-200 border border-purple-800/60 shadow-sm'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${isActive ? 'text-purple-400' : 'text-slate-500'}`} />
                    <span className="truncate">{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
}
