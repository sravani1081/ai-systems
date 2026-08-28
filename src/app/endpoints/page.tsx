'use client';

import React, { useState } from 'react';
import { Server, Play, Copy, Check, Send } from 'lucide-react';
import { useStore } from '../../hooks/useStore';
import { useToast } from '../../hooks/useToast';
import { LocalMLEngine } from '../../simulation/mlEngine';
import { Badge } from '../../components/ui/Badge';
import { DataGrid, Column } from '../../components/ui/DataGrid';

export default function EndpointsPage() {
  const store = useStore();
  const { toast } = useToast();

  const [selectedEp, setSelectedEp] = useState(store.endpoints[0]);
  const [inputText, setInputText] = useState('Great service and super fast response!');
  const [response, setResponse] = useState<any>(null);

  const handleTestEndpoint = () => {
    if (!selectedEp) return;
    const model = store.models.find(m => m.id === selectedEp.modelId) || store.models[0];
    const res = LocalMLEngine.predict({
      modelType: model?.type || 'sentiment-analysis',
      modelId: model?.id || 'mod-1',
      version: selectedEp?.modelVersion || '2.1.0',
      text: inputText,
    });
    setResponse(res);
    toast('success', 'Endpoint Responded 200 OK', `Latency: ${res.latencyMs}ms`);
  };

  const columns: Column<any>[] = [
    { key: 'name', header: 'Endpoint Name', render: r => <span className="font-semibold text-slate-100">{r.name}</span> },
    { key: 'path', header: 'REST Path', render: r => <span className="font-mono text-xs text-blue-400">{r.path}</span> },
    { key: 'environment', header: 'Environment', render: r => <span className="font-mono text-xs uppercase text-purple-400">{r.environment}</span> },
    { key: 'requestsCount', header: 'Total Requests', render: r => <span className="font-mono text-xs text-slate-300">{r.requestsCount.toLocaleString()}</span> },
    { key: 'status', header: 'Health Status', render: r => <Badge variant="success">{r.status}</Badge> },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2.5">
            <Server className="w-6 h-6 text-purple-400" />
            Inference Endpoints & REST Simulation
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Local endpoint definitions, path routing specs, and interactive HTTP REST tester.
          </p>
        </div>

        <Badge variant="purple">Demo REST Specs</Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <DataGrid data={store.endpoints} columns={columns} searchPlaceholder="Search endpoints..." />

        {/* REST Tester */}
        <div className="glass-panel p-6 rounded-2xl space-y-4">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Send className="w-4 h-4 text-blue-400" />
            Interactive REST Endpoint Tester
          </h3>

          <div className="space-y-3">
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">Target Endpoint</label>
              <select
                value={selectedEp?.id}
                onChange={e => setSelectedEp(store.endpoints.find(ep => ep.id === e.target.value) || store.endpoints[0])}
                className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl px-3 py-2 text-xs text-slate-100 outline-none font-mono"
              >
                {store.endpoints.map(ep => (
                  <option key={ep.id} value={ep.id}>
                    POST {ep.path} ({ep.environment})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">JSON Payload Body</label>
              <textarea
                rows={4}
                value={inputText}
                onChange={e => setInputText(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl p-3 text-xs text-slate-100 font-mono outline-none resize-none"
              />
            </div>

            <button
              onClick={handleTestEndpoint}
              className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs rounded-xl shadow-lg neural-glow transition-all flex items-center justify-center gap-2"
            >
              <Send className="w-3.5 h-3.5" />
              Dispatch POST Request
            </button>

            {response && (
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-xs text-slate-200 overflow-x-auto max-h-48">
                <pre>{JSON.stringify(response, null, 2)}</pre>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
