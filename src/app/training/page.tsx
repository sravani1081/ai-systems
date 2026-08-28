'use client';

import React, { useState } from 'react';
import { Gauge, Play, RefreshCw, CheckCircle2, Flame, Layers } from 'lucide-react';
import { useToast } from '../../hooks/useToast';
import { LocalTrainingEngine } from '../../simulation/trainingEngine';
import { ModelType, TrainingEpoch } from '../../types';
import { Badge } from '../../components/ui/Badge';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';

export default function TrainingSimulatorPage() {
  const { toast } = useToast();

  const [modelType, setModelType] = useState<ModelType>('sentiment-analysis');
  const [learningRate, setLearningRate] = useState(0.00003);
  const [batchSize, setBatchSize] = useState(32);
  const [epochs, setEpochs] = useState(10);
  const [optimizer, setOptimizer] = useState<'adamw' | 'adam' | 'sgd'>('adamw');

  const [isTraining, setIsTraining] = useState(false);
  const [currentEpochIndex, setCurrentEpochIndex] = useState(0);
  const [epochHistory, setEpochHistory] = useState<TrainingEpoch[]>([]);

  const handleStartTraining = () => {
    setIsTraining(true);
    setCurrentEpochIndex(0);
    setEpochHistory([]);

    const fullHistory = LocalTrainingEngine.generateEpochHistory(epochs, modelType, {
      learningRate,
      batchSize,
      epochs,
      optimizer,
    });

    fullHistory.forEach((ep, idx) => {
      setTimeout(() => {
        setEpochHistory(prev => [...prev, ep]);
        setCurrentEpochIndex(idx + 1);

        if (idx === fullHistory.length - 1) {
          setIsTraining(false);
          toast('success', 'Training Simulation Complete', `Achieved validation accuracy of ${(ep.valAccuracy * 100).toFixed(1)}%.`);
        }
      }, (idx + 1) * 350);
    });
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2.5">
            <Gauge className="w-6 h-6 text-emerald-400" />
            Local Model Training Simulator
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Simulate training epoch curves, loss decay, validation convergence, and hyperparameter optimization.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Badge variant="warning">Local Training Simulation</Badge>
          <Badge variant="outline">No GPU Cloud Required</Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Config Panel */}
        <div className="glass-panel p-6 rounded-2xl space-y-5">
          <h3 className="text-base font-semibold text-white flex items-center gap-2">
            <Flame className="w-4 h-4 text-amber-400" />
            Hyperparameter Configuration
          </h3>

          <div className="space-y-4 text-xs">
            <div>
              <label className="block font-semibold text-slate-300 mb-1">Target Model Type</label>
              <select
                value={modelType}
                onChange={e => setModelType(e.target.value as ModelType)}
                className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl px-3 py-2 text-slate-100 outline-none"
              >
                <option value="sentiment-analysis">Sentiment Transformer</option>
                <option value="intent-detection">Intent Classifier</option>
                <option value="code-vulnerability">AST Code Vulnerability</option>
                <option value="regression">Churn Regressor</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-300 mb-1">Learning Rate: <span className="font-mono text-blue-400">{learningRate}</span></label>
              <input
                type="range"
                min="0.00001"
                max="0.001"
                step="0.00001"
                value={learningRate}
                onChange={e => setLearningRate(Number(e.target.value))}
                className="w-full accent-blue-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-300 mb-1">Batch Size: <span className="font-mono text-purple-400">{batchSize}</span></label>
              <select
                value={batchSize}
                onChange={e => setBatchSize(Number(e.target.value))}
                className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl px-3 py-2 text-slate-100 outline-none"
              >
                <option value={16}>16</option>
                <option value={32}>32</option>
                <option value={64}>64</option>
                <option value={128}>128</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-300 mb-1">Total Epochs: <span className="font-mono text-emerald-400">{epochs}</span></label>
              <input
                type="number"
                min={3}
                max={30}
                value={epochs}
                onChange={e => setEpochs(Number(e.target.value))}
                className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl px-3 py-2 text-slate-100 outline-none"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-300 mb-1">Optimizer</label>
              <select
                value={optimizer}
                onChange={e => setOptimizer(e.target.value as any)}
                className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl px-3 py-2 text-slate-100 outline-none"
              >
                <option value="adamw">AdamW</option>
                <option value="adam">Adam</option>
                <option value="sgd">SGD with Momentum</option>
              </select>
            </div>
          </div>

          <button
            onClick={handleStartTraining}
            disabled={isTraining}
            className="w-full flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 disabled:opacity-50 text-white font-semibold text-xs rounded-xl shadow-lg glow-emerald transition-all"
          >
            {isTraining ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4 fill-white" />}
            {isTraining ? `Training Epoch ${currentEpochIndex}/${epochs}...` : 'Start Local Training Run'}
          </button>
        </div>

        {/* Right Column: Training Loss & Accuracy Curves */}
        <div className="lg:col-span-2 glass-panel p-6 rounded-2xl space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold text-white">Live Training Curves</h3>
            <Badge variant={isTraining ? 'warning' : epochHistory.length > 0 ? 'success' : 'default'}>
              {isTraining ? `Epoch ${currentEpochIndex}/${epochs}` : epochHistory.length > 0 ? 'Run Finished' : 'Idle'}
            </Badge>
          </div>

          {epochHistory.length === 0 ? (
            <div className="h-72 flex flex-col items-center justify-center text-center text-slate-500">
              <Gauge className="w-12 h-12 mb-3 text-slate-700 animate-pulse" />
              <p className="text-xs">Click &quot;Start Local Training Run&quot; to begin epoch simulation.</p>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Loss Curve */}
              <div>
                <h4 className="text-xs font-semibold text-slate-400 mb-2">Loss vs Validation Loss</h4>
                <div className="h-44 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={epochHistory}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                      <XAxis dataKey="epoch" stroke="#64748b" fontSize={10} />
                      <YAxis stroke="#64748b" fontSize={10} />
                      <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', fontSize: '11px' }} />
                      <Legend wrapperStyle={{ fontSize: '11px' }} />
                      <Line type="monotone" dataKey="loss" name="Train Loss" stroke="#f43f5e" strokeWidth={2} dot={{ r: 3 }} />
                      <Line type="monotone" dataKey="valLoss" name="Val Loss" stroke="#f59e0b" strokeWidth={2} dot={{ r: 3 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Accuracy Curve */}
              <div>
                <h4 className="text-xs font-semibold text-slate-400 mb-2">Accuracy vs Validation Accuracy</h4>
                <div className="h-44 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={epochHistory}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                      <XAxis dataKey="epoch" stroke="#64748b" fontSize={10} />
                      <YAxis stroke="#64748b" fontSize={10} domain={[0.4, 1.0]} />
                      <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', fontSize: '11px' }} />
                      <Legend wrapperStyle={{ fontSize: '11px' }} />
                      <Line type="monotone" dataKey="accuracy" name="Train Acc" stroke="#3b82f6" strokeWidth={2} dot={{ r: 3 }} />
                      <Line type="monotone" dataKey="valAccuracy" name="Val Acc" stroke="#10b981" strokeWidth={2} dot={{ r: 3 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
