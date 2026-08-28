'use client';

import React, { useState } from 'react';
import { Sparkles, Send, Bot, User, ShieldCheck, Gamepad2, Lightbulb, RefreshCw } from 'lucide-react';
import { useStore } from '../../../hooks/useStore';
import { Badge } from '../../../components/ui/Badge';

export default function AIAssistantPage() {
  const store = useStore();
  const activeProject = store.getActiveProject();

  const [inputPrompt, setInputPrompt] = useState('Suggest 3 unique boss encounter mechanics for our fantasy RPG.');
  const [messages, setMessages] = useState<Array<{ sender: 'ai' | 'user'; text: string; timestamp: string }>>([
    {
      sender: 'ai',
      text: `Hello! I am your Local GameFlow AI Assistant. I have loaded context for "${activeProject?.name || 'Eldoria'}" (${activeProject?.genre || 'RPG'}). How can I assist with game mechanics, level balance, or lore design today?`,
      timestamp: '10:00 AM',
    },
  ]);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputPrompt.trim() || isGenerating) return;

    const userMsg = { sender: 'user' as const, text: inputPrompt, timestamp: new Date().toLocaleTimeString() };
    setMessages(prev => [...prev, userMsg]);
    setInputPrompt('');
    setIsGenerating(true);

    setTimeout(() => {
      let aiResponseText = `[LOCAL GAME DESIGN SIMULATION]\n\nBased on your project genre (${activeProject?.genre || 'RPG'}) and lore:\n\n1. **Phase 1: Astral Eclipse (DPS Check)** — Boss cloaks the arena in shadow mist. Players must ignite 3 solar braziers while dodging orbital projectile sweeps.\n2. **Phase 2: Celestial Gravity Well** — The boss inverts local gravity vectors, forcing players to perform wall-runs to dodge ground shockwaves.\n3. **Phase 3: Shattered Mirror Clones** — 3 spectral echoes spawn with mirrored abilities. Players must identity the true boss by tracking chromatic aberration lighting glints.`;

      if (userMsg.text.toLowerCase().includes('economy') || userMsg.text.toLowerCase().includes('gold')) {
        aiResponseText = `[LOCAL ECONOMY BALANCING RECOMMENDATION]\n\nTo prevent hyperinflation in "${activeProject?.name}":\n- **Gold Sink 1:** Gear reforging and gem socketing with progressive gold costs.\n- **Gold Sink 2:** Guild Outpost upgrades requiring community investment.\n- **Faucet Control:** Cap repeatable sidequest gold rewards to 150g and reward craftable consumables instead.`;
      }

      setMessages(prev => [...prev, {
        sender: 'ai',
        text: aiResponseText,
        timestamp: new Date().toLocaleTimeString(),
      }]);
      setIsGenerating(false);
    }, 400);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2.5">
            <Sparkles className="w-6 h-6 text-purple-400" />
            AI Game Design Assistant
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Deterministic local AI simulation engine for game design documents, mechanics, and lore generation.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Badge variant="purple">Local Rule Engine</Badge>
          <Badge variant="success">Zero Cloud API Required</Badge>
        </div>
      </div>

      {/* Chat Container */}
      <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex flex-col h-[520px]">
        {/* Messages Scroll Area */}
        <div className="flex-1 overflow-y-auto space-y-4 pr-2">
          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`flex gap-3 text-xs leading-relaxed ${
                m.sender === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              {m.sender === 'ai' && (
                <div className="w-7 h-7 rounded-lg bg-purple-600/20 border border-purple-500/30 flex items-center justify-center text-purple-400 shrink-0 mt-0.5">
                  <Bot className="w-4 h-4" />
                </div>
              )}

              <div
                className={`max-w-[78%] rounded-xl p-3.5 space-y-1.5 ${
                  m.sender === 'user'
                    ? 'bg-purple-600 text-white rounded-br-none'
                    : 'bg-slate-950/80 border border-slate-800 text-slate-200 rounded-bl-none shadow-md'
                }`}
              >
                <div className="whitespace-pre-line text-xs font-normal">{m.text}</div>
                <div className={`text-[10px] font-mono ${m.sender === 'user' ? 'text-purple-200' : 'text-slate-500'}`}>
                  {m.timestamp}
                </div>
              </div>

              {m.sender === 'user' && (
                <div className="w-7 h-7 rounded-lg bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 shrink-0 mt-0.5">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          ))}
          {isGenerating && (
            <div className="flex items-center gap-2 text-xs text-purple-400 animate-pulse py-2">
              <Bot className="w-4 h-4" />
              <span>Simulating local game design heuristics...</span>
            </div>
          )}
        </div>

        {/* Input Bar */}
        <form onSubmit={handleSend} className="mt-4 pt-3 border-t border-slate-800 flex gap-2">
          <input
            type="text"
            value={inputPrompt}
            onChange={e => setInputPrompt(e.target.value)}
            placeholder="Ask about game mechanics, narrative lore, balance curves..."
            className="flex-1 px-3.5 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
          />
          <button
            type="submit"
            disabled={isGenerating || !inputPrompt.trim()}
            className="flex items-center gap-1.5 px-4 py-2 bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white rounded-lg text-xs font-bold transition-all shadow-md shadow-purple-500/20"
          >
            <Send className="w-3.5 h-3.5" />
            Generate
          </button>
        </form>
      </div>
    </div>
  );
}
