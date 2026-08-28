'use client';

import React from 'react';
import { Rocket, Tag, Download, CheckCircle2, Globe, Shield } from 'lucide-react';
import { useStore } from '../../hooks/useStore';
import { Badge } from '../../components/ui/Badge';

export default function ReleasesPage() {
  const store = useStore();

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2.5">
            <Rocket className="w-6 h-6 text-purple-400" />
            Game Releases & Version Control
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Publish version tags, distribution changelogs, and binary release artifacts.
          </p>
        </div>

        <Badge variant="purple">{store.releases.length} Published Releases</Badge>
      </div>

      <div className="space-y-4">
        {store.releases.map(rel => (
          <div key={rel.id} className="p-6 rounded-xl bg-slate-900 border border-slate-800 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <div className="flex items-center gap-2.5">
                  <h2 className="text-lg font-bold text-white">{rel.version}</h2>
                  <Badge variant="purple">{rel.releaseTag}</Badge>
                </div>
                <div className="text-xs text-slate-400 font-mono mt-0.5">
                  Platforms: {rel.platformsSupported.join(', ')} • {rel.downloadCount} Total Downloads
                </div>
              </div>

              <Badge variant="success">{rel.status}</Badge>
            </div>

            {/* Changelog Notes */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-300 uppercase tracking-wider block">Changelog Highlights:</span>
              <ul className="space-y-1.5 text-xs text-slate-400 pl-4 list-disc">
                {rel.changelogNotes.map((note, idx) => (
                  <li key={idx}>{note}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
