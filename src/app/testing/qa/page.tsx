'use client';

import React, { useState } from 'react';
import { Activity, Play, CheckCircle2, XCircle, Clock, ShieldCheck } from 'lucide-react';
import { useStore } from '../../../hooks/useStore';
import { TestCase } from '../../../types';
import { Badge } from '../../../components/ui/Badge';

export default function QATestingPage() {
  const store = useStore();
  const [testCases, setTestCases] = useState<TestCase[]>(store.testCases);
  const [isRunningAll, setIsRunningAll] = useState(false);

  const handleRunAll = () => {
    setIsRunningAll(true);
    setTimeout(() => {
      setTestCases(prev => prev.map(tc => ({
        ...tc,
        status: 'PASSED',
        executionDurationMs: Math.floor(Math.random() * 18) + 6,
      })));
      setIsRunningAll(false);
    }, 600);
  };

  const passCount = testCases.filter(t => t.status === 'PASSED').length;

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2.5">
            <Activity className="w-6 h-6 text-purple-400" />
            QA Automated Test Suites
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Validate physics collision boundaries, combat multipliers, save state integrity, and dialogue graph transitions.
          </p>
        </div>

        <button
          disabled={isRunningAll}
          onClick={handleRunAll}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 disabled:opacity-50 text-white rounded-lg text-xs font-bold transition-all shadow-lg shadow-purple-500/20"
        >
          <Play className="w-3.5 h-3.5 fill-current" />
          {isRunningAll ? 'Running QA Suite...' : 'Run All Test Cases'}
        </button>
      </div>

      {/* Test Cases Table */}
      <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <span className="text-xs font-bold text-white uppercase tracking-wider">Test Case Matrix</span>
          <Badge variant="success">{passCount} / {testCases.length} Tests Passing</Badge>
        </div>

        <div className="space-y-3">
          {testCases.map(tc => (
            <div
              key={tc.id}
              className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex flex-wrap items-center justify-between gap-4 text-xs"
            >
              <div className="space-y-1 max-w-xl">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-white">{tc.title}</span>
                  <Badge variant="purple">{tc.category}</Badge>
                </div>
                <p className="text-slate-400 leading-relaxed">{tc.description}</p>
                <div className="text-[11px] text-slate-500 font-mono">Expected: {tc.expectedResult}</div>
              </div>

              <div className="flex items-center gap-4">
                <span className="text-slate-500 font-mono text-[11px]">{tc.executionDurationMs}ms</span>
                <Badge variant={tc.status === 'PASSED' ? 'success' : 'danger'}>
                  {tc.status === 'PASSED' ? <CheckCircle2 className="w-3 h-3 mr-1 inline" /> : <XCircle className="w-3 h-3 mr-1 inline" />}
                  {tc.status}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
