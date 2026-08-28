'use client';

import React, { useState } from 'react';
import { Terminal, Send, RefreshCw, Trash2, Cpu } from 'lucide-react';
import { useStore } from '../../hooks/useStore';
import { LocalRAGEngine } from '../../simulation/ragEngine';
import { Badge } from '../../components/ui/Badge';

export default function TerminalPage() {
  const store = useStore();
  const [inputCmd, setInputCmd] = useState('');
  const [history, setHistory] = useState<string[]>([
    'AIEngine Systems Interactive CLI v2.4.0 (Local Demo Mode)',
    'Type `aiengine help` for available commands list.\n',
  ]);

  const handleRunCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = inputCmd.trim();
    if (!cmd) return;

    const newHistory = [...history, `> ${cmd}`];
    setInputCmd('');

    const lower = cmd.toLowerCase();

    if (lower === 'aiengine help') {
      newHistory.push(
        'Available AIEngine CLI Commands:\n' +
        '  aiengine status              Show system telemetry & active counts\n' +
        '  aiengine models list         List registered ML models in catalog\n' +
        '  aiengine datasets            List ingested datasets\n' +
        '  aiengine experiments         List active experiment runs\n' +
        '  aiengine agents              List active autonomous AI agents\n' +
        '  aiengine deployments         List active production endpoints\n' +
        '  aiengine rag search <query>  Execute local vector RAG search\n' +
        '  aiengine clear               Clear terminal buffer\n'
      );
    } else if (lower === 'aiengine status') {
      const h = store.getSystemHealth();
      newHistory.push(
        `System Status: ${h.status} (Uptime: ${h.uptimePercentage}%)\n` +
        `Active Models: ${h.activeModels} | Active Agents: ${h.activeAgents}\n` +
        `Avg Latency: ${h.avgLatencyMs}ms | Throughput: ${h.throughputRps} RPS\n` +
        `Simulated Cost: $${h.simulatedCostUsd.toFixed(2)}\n`
      );
    } else if (lower === 'aiengine models' || lower === 'aiengine models list') {
      const list = store.models.map(m => `  • ${m.name} (${m.type}) [${m.currentVersion}] - Status: ${m.status}`).join('\n');
      newHistory.push(`Registered Models:\n${list}\n`);
    } else if (lower === 'aiengine datasets') {
      const list = store.datasets.map(d => `  • ${d.name} (${d.totalRecords} records)`).join('\n');
      newHistory.push(`Datasets:\n${list}\n`);
    } else if (lower === 'aiengine agents') {
      const list = store.agents.map(a => `  • ${a.name} [Status: ${a.status}] - Tools: ${a.tools.length}`).join('\n');
      newHistory.push(`Autonomous Agents:\n${list}\n`);
    } else if (lower === 'aiengine deployments') {
      const list = store.endpoints.map(e => `  • ${e.name} (${e.path}) - ${e.avgLatencyMs}ms`).join('\n');
      newHistory.push(`Production Endpoints:\n${list}\n`);
    } else if (lower.startsWith('aiengine rag search')) {
      const q = cmd.replace(/aiengine rag search/i, '').trim();
      if (!q) {
        newHistory.push('Usage: aiengine rag search <query text>\n');
      } else {
        const chunks = store.documents.flatMap(doc =>
          LocalRAGEngine.chunkDocument(doc.id, doc.content, 40, 10).map(c => ({ chunk: c, documentTitle: doc.title }))
        );
        const res = LocalRAGEngine.executePipeline(q, chunks);
        newHistory.push(`RAG Search Result for "${q}":\n${res.generatedResponse}\n`);
      }
    } else if (lower === 'aiengine clear') {
      setHistory(['AIEngine Systems Interactive CLI v2.4.0 (Local Demo Mode)\n']);
      return;
    } else {
      newHistory.push(`Command not recognized: "${cmd}". Type \`aiengine help\` for available commands.\n`);
    }

    setHistory(newHistory);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2.5">
            <Terminal className="w-6 h-6 text-blue-400" />
            Interactive `aiengine` Terminal CLI
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Simulated CLI terminal for inspecting platform state, models, deployments, and running RAG queries.
          </p>
        </div>

        <button
          onClick={() => setHistory(['AIEngine Systems Interactive CLI v2.4.0 (Local Demo Mode)\n'])}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 border border-slate-800 text-slate-300 text-xs font-medium rounded-xl hover:bg-slate-800"
        >
          <Trash2 className="w-3.5 h-3.5" />
          Clear Buffer
        </button>
      </div>

      {/* Terminal Window */}
      <div className="glass-panel rounded-2xl border border-slate-800 overflow-hidden shadow-2xl flex flex-col h-[520px]">
        {/* Terminal Header Bar */}
        <div className="p-3 border-b border-slate-800 bg-slate-900 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-rose-500/80"></div>
            <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
            <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
            <span className="text-xs font-mono text-slate-400 ml-2">bash — aiengine-cli</span>
          </div>
          <span className="text-[11px] font-mono text-slate-500">Local Sandbox Session</span>
        </div>

        {/* Console Buffer */}
        <div className="flex-1 bg-slate-950 p-5 font-mono text-xs text-slate-200 overflow-y-auto space-y-1.5 whitespace-pre-wrap">
          {history.map((line, idx) => (
            <div key={idx} className={line.startsWith('>') ? 'text-blue-400 font-bold' : ''}>
              {line}
            </div>
          ))}
        </div>

        {/* Input Shell Bar */}
        <form onSubmit={handleRunCommand} className="p-3 border-t border-slate-800 bg-slate-900/90 flex items-center gap-3">
          <span className="font-mono text-xs text-blue-400 font-bold">$</span>
          <input
            type="text"
            value={inputCmd}
            onChange={e => setInputCmd(e.target.value)}
            placeholder="Type command (e.g. `aiengine help`, `aiengine status`, `aiengine models`)..."
            className="flex-1 bg-transparent font-mono text-xs text-slate-100 placeholder-slate-600 outline-none"
          />
          <button type="submit" className="p-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white">
            <Send className="w-3.5 h-3.5" />
          </button>
        </form>
      </div>
    </div>
  );
}
