'use client';

import React, { useState } from 'react';
import { Volume2, Play, Music, Sparkles, Sliders } from 'lucide-react';
import { LocalAudioSynthEngine } from '../../simulation/audioSynthEngine';
import { Badge } from './Badge';

export function AudioSynthesizer() {
  const [freq, setFreq] = useState(440);
  const [waveType, setWaveType] = useState<OscillatorType>('sine');
  const [duration, setDuration] = useState(0.25);

  const handlePlayTone = () => {
    LocalAudioSynthEngine.playTone(freq, waveType, duration, 0.25);
  };

  const presets: ('Jump' | 'Coin' | 'Laser' | 'Hit' | 'Powerup' | 'Explosion')[] = [
    'Jump', 'Coin', 'Laser', 'Hit', 'Powerup', 'Explosion'
  ];

  return (
    <div className="p-4 rounded-lg bg-slate-900 border border-slate-800 space-y-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Volume2 className="w-4 h-4 text-purple-400" />
          <span className="text-xs font-semibold text-slate-100">Web Audio Tone Synthesizer</span>
          <Badge variant="purple">No External API</Badge>
        </div>
      </div>

      {/* Preset Sound Effects */}
      <div className="space-y-2">
        <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
          Retro Sound Presets
        </label>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
          {presets.map(p => (
            <button
              key={p}
              onClick={() => LocalAudioSynthEngine.playPreset(p)}
              className="px-2.5 py-1.5 rounded-md bg-slate-800 hover:bg-purple-600/80 text-white text-xs font-medium transition-colors flex items-center justify-center gap-1.5"
            >
              <Music className="w-3 h-3 text-purple-300" />
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Custom Oscillator Synthesizer */}
      <div className="space-y-3 pt-3 border-t border-slate-800">
        <div className="flex items-center justify-between">
          <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
            Custom Oscillator Lab
          </label>
          <button
            onClick={handlePlayTone}
            className="flex items-center gap-1.5 px-3 py-1 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white rounded text-xs font-bold transition-all shadow-md shadow-purple-500/20"
          >
            <Play className="w-3 h-3 fill-current" />
            Synthesize Tone
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="space-y-1">
            <div className="flex justify-between text-xs text-slate-400 font-mono">
              <span>Frequency:</span>
              <span className="text-purple-300">{freq} Hz</span>
            </div>
            <input
              type="range"
              min="100"
              max="1500"
              step="10"
              value={freq}
              onChange={e => setFreq(Number(e.target.value))}
              className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-purple-500"
            />
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-xs text-slate-400 font-mono">
              <span>Waveform:</span>
              <span className="text-purple-300 capitalize">{waveType}</span>
            </div>
            <select
              value={waveType}
              onChange={e => setWaveType(e.target.value as OscillatorType)}
              className="w-full px-2 py-1 bg-slate-950 border border-slate-800 rounded text-xs text-slate-200"
            >
              <option value="sine">Sine Wave</option>
              <option value="square">Square Wave (8-Bit)</option>
              <option value="sawtooth">Sawtooth Wave</option>
              <option value="triangle">Triangle Wave</option>
            </select>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-xs text-slate-400 font-mono">
              <span>Duration:</span>
              <span className="text-purple-300">{duration}s</span>
            </div>
            <input
              type="range"
              min="0.05"
              max="1.5"
              step="0.05"
              value={duration}
              onChange={e => setDuration(Number(e.target.value))}
              className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-purple-500"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
