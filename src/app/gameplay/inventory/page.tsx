'use client';

import React, { useState } from 'react';
import { Package, Plus, Sparkles, Shield, Swords, Coins } from 'lucide-react';
import { useStore } from '../../../hooks/useStore';
import { GameItem, ItemRarity } from '../../../types';
import { Badge } from '../../../components/ui/Badge';

export default function InventoryPage() {
  const store = useStore();

  const [items, setItems] = useState<GameItem[]>(store.items);
  const [filterRarity, setFilterRarity] = useState<string>('ALL');

  const filtered = filterRarity === 'ALL' ? items : items.filter(i => i.rarity === filterRarity);

  const handleGenerateProceduralItem = () => {
    const seed = Date.now();
    const rarities: ItemRarity[] = ['Common', 'Uncommon', 'Rare', 'Epic', 'Legendary'];
    const rarity = rarities[seed % rarities.length];
    const types: GameItem['category'][] = ['Weapon', 'Armor', 'Consumable', 'Accessory'];
    const category = types[seed % types.length];

    const newItem: GameItem = {
      id: `item-gen-${seed.toString().slice(-4)}`,
      projectId: store.activeProjectId,
      name: `${rarity} ${category} of the Phoenix #${seed.toString().slice(-3)}`,
      category,
      rarity,
      description: `A mastercrafted ${category.toLowerCase()} infused with mystical ember essence.`,
      valueGold: 150 + (seed % 600),
      weightKg: category === 'Armor' ? 8.4 : 2.1,
      statsBonus: category === 'Weapon' ? { damage: 45, critPct: 10 } : { defense: 30 },
      icon: category === 'Weapon' ? 'Sword' : 'Shield',
      stackable: category === 'Consumable',
      maxStack: category === 'Consumable' ? 20 : 1,
    };

    setItems([newItem, ...items]);
    store.addItem(newItem);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2.5">
            <Package className="w-6 h-6 text-purple-400" />
            Inventory & Procedural Item Catalog
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Weapons, armors, consumables, item rarities, weight limits, and stat bonuses.
          </p>
        </div>

        <button
          onClick={handleGenerateProceduralItem}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white rounded-lg text-xs font-bold transition-all shadow-lg shadow-purple-500/20"
        >
          <Sparkles className="w-4 h-4" />
          Generate Procedural Item
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 pb-2 border-b border-slate-800 text-xs">
        {['ALL', 'Common', 'Uncommon', 'Rare', 'Epic', 'Legendary'].map(rar => (
          <button
            key={rar}
            onClick={() => setFilterRarity(rar)}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-colors ${
              filterRarity === rar ? 'bg-purple-600 text-white' : 'text-slate-400 hover:text-white bg-slate-900'
            }`}
          >
            {rar}
          </button>
        ))}
      </div>

      {/* Items Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(item => (
          <div key={item.id} className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-bold text-sm text-white">{item.name}</span>
              <Badge variant={item.rarity === 'Legendary' ? 'warning' : item.rarity === 'Epic' ? 'purple' : 'info'}>
                {item.rarity}
              </Badge>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">{item.description}</p>

            <div className="pt-2 border-t border-slate-800/80 grid grid-cols-2 gap-2 text-[11px] font-mono">
              <div className="text-amber-400 font-bold flex items-center gap-1">
                <Coins className="w-3.5 h-3.5" />
                {item.valueGold} Gold
              </div>
              <div className="text-slate-400">
                Weight: {item.weightKg} kg
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
