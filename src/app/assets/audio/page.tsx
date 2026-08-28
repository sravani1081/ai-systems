'use client';

import React from 'react';
import { Volume2, Sparkles } from 'lucide-react';
import { AudioSynthesizer } from '../../../components/ui/AudioSynthesizer';
import { Badge } from '../../../components/ui/Badge';

export default function AudioLabPage() {
  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2.5">
            <Volume2 className="w-6 h-6 text-purple-400" />
            Audio Lab & Tone Synthesizer
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Browser-generated Web Audio oscillator sound effects, waveforms, and retro 8-bit game tones.
          </p>
        </div>

        <Badge variant="success">Web Audio API Synthesis</Badge>
      </div>

      <AudioSynthesizer />
    </div>
  );
}
