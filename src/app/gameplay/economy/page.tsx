'use client';

import React, { useState } from 'react';
import { Coins, TrendingUp, TrendingDown, RefreshCw, ShoppingCart, Sliders } from 'lucide-react';
import { useStore } from '../../../hooks/useStore';
import { LocalEconomySimulatorEngine } from '../../../simulation/economySimulatorEngine';
import { MarketItem } from '../../../types';
import { Badge } from '../../../components/ui/Badge';

export default function EconomyPage() {
  const store = useStore();
  const [marketItems, setMarketItems] = useState<MarketItem[]>(store.marketItems);
  const [cycleCount, setCycleCount] = useState(1);

  const handleSimulateCycle = () => {
    const updated = LocalEconomySimulatorEngine.simulateMarketCycle(marketItems);
    setMarketItems(updated);
    setCycleCount(c => c + 1);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2.5">
            <Coins className="w-6 h-6 text-purple-400" />
            In-Game Economy & Market Simulator
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Dynamic supply-demand pricing curves, market inflation tuning, and vendor trade telemetry.
          </p>
        </div>

        <button
          onClick={handleSimulateCycle}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white rounded-lg text-xs font-bold transition-all shadow-lg shadow-purple-500/20"
        >
          <RefreshCw className="w-4 h-4" />
          Simulate Market Cycle #{cycleCount + 1}
        </button>
      </div>

      {/* Market Items Table */}
      <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <span className="text-xs font-bold text-white uppercase tracking-wider">Outpost Merchant Commodities</span>
          <Badge variant="purple">Market Cycle #{cycleCount}</Badge>
        </div>

        <div className="space-y-3">
          {marketItems.map(item => (
            <div
              key={item.itemId}
              className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex flex-wrap items-center justify-between gap-4 text-xs font-mono"
            >
              <div className="space-y-0.5">
                <span className="text-sm font-bold text-white font-sans">{item.name}</span>
                <div className="text-[11px] text-slate-500">Base Cost: {item.basePrice}g • In Stock: {item.supplyCount} units</div>
              </div>

              <div className="flex items-center gap-6">
                <div>
                  <span className="text-slate-500 text-[10px] block">Demand Index</span>
                  <span className="text-purple-300 font-bold">{item.demandIndex.toFixed(2)}x</span>
                </div>

                <div className="text-right">
                  <span className="text-slate-500 text-[10px] block">Current Price</span>
                  <span className="text-amber-400 font-bold text-sm flex items-center gap-1 justify-end">
                    {item.currentPrice} Gold
                    {item.priceTrend === 'Rising' ? (
                      <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                    ) : item.priceTrend === 'Falling' ? (
                      <TrendingDown className="w-3.5 h-3.5 text-rose-400" />
                    ) : null}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
