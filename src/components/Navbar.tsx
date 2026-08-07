import React from 'react';
import { IndustryPreset } from '../types';
import { INDUSTRY_PRESETS } from '../data/mockData';
import { Network, Sparkles, AlertTriangle, ShieldCheck, RefreshCw, Zap, Layers, Coins } from 'lucide-react';
import { formatCurrency, CurrencyCode } from '../lib/utils';

interface NavbarProps {
  currentIndustry: IndustryPreset;
  onSelectIndustry: (ind: IndustryPreset) => void;
  currency: CurrencyCode;
  onSelectCurrency: (currency: CurrencyCode) => void;
  activeTab: string;
  onChangeTab: (tab: string) => void;
  onToggleCopilot: () => void;
  onResetNetwork: () => void;
  activeBottleneckCount: number;
  pendingTransfersCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentIndustry,
  onSelectIndustry,
  currency,
  onSelectCurrency,
  activeTab,
  onChangeTab,
  onToggleCopilot,
  onResetNetwork,
  activeBottleneckCount,
  pendingTransfersCount
}) => {
  const industryConfig = INDUSTRY_PRESETS[currentIndustry];

  return (
    <header className="bg-white border-b border-zinc-200/80 text-zinc-900 sticky top-0 z-40 shadow-sm">
      {/* Top Banner Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Brand */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-zinc-900 flex items-center justify-center text-white shadow-sm">
              <Network className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-light text-xl tracking-tight text-zinc-900">
                  Network<span className="font-medium">IQ</span>
                </span>
                <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200/60">
                  AI Fulfillment OS
                </span>
              </div>
              <p className="text-xs text-zinc-400 hidden sm:block">
                Multi-Echelon Supply Chain & Inventory Optimization
              </p>
            </div>
          </div>

          {/* Preset Selector & Action Buttons */}
          <div className="flex items-center space-x-2.5">
            {/* Currency Selector */}
            <div className="relative">
              <label htmlFor="currency-select" className="sr-only">Currency</label>
              <div className="flex items-center space-x-1.5 bg-zinc-100/80 border border-zinc-200 rounded-xl px-2.5 py-1.5 text-xs text-zinc-800 shadow-sm">
                <Coins className="w-3.5 h-3.5 text-emerald-600" />
                <select
                  id="currency-select"
                  value={currency}
                  onChange={(e) => onSelectCurrency(e.target.value as CurrencyCode)}
                  className="bg-transparent text-zinc-900 font-semibold focus:outline-none cursor-pointer"
                >
                  <option value="INR" className="bg-white text-zinc-900">₹ INR (Rupees)</option>
                  <option value="USD" className="bg-white text-zinc-900">$ USD (Dollars)</option>
                </select>
              </div>
            </div>

            {/* Industry Selector */}
            <div className="relative">
              <label htmlFor="industry-select" className="sr-only">Industry Preset</label>
              <div className="flex items-center space-x-2 bg-zinc-100/80 border border-zinc-200 rounded-xl px-3 py-1.5 text-xs text-zinc-800 shadow-sm">
                <Layers className="w-3.5 h-3.5 text-zinc-500" />
                <span className="text-zinc-400 uppercase tracking-wider text-[10px] font-bold hidden md:inline">Preset:</span>
                <select
                  id="industry-select"
                  value={currentIndustry}
                  onChange={(e) => onSelectIndustry(e.target.value as IndustryPreset)}
                  className="bg-transparent text-zinc-900 font-medium focus:outline-none cursor-pointer"
                >
                  <option value="RETAIL" className="bg-white text-zinc-900">Omnichannel Retail</option>
                  <option value="ELECTRONICS" className="bg-white text-zinc-900">Tech Electronics</option>
                  <option value="PHARMA" className="bg-white text-zinc-900">Cold-Chain Pharma</option>
                </select>
              </div>
            </div>

            {/* Reset Button */}
            <button
              onClick={onResetNetwork}
              title="Reset simulation state"
              className="p-2 text-zinc-500 hover:text-zinc-900 bg-zinc-100 hover:bg-zinc-200/80 rounded-xl transition-colors border border-zinc-200"
            >
              <RefreshCw className="w-4 h-4" />
            </button>

            {/* AI Copilot Trigger */}
            <button
              onClick={onToggleCopilot}
              className="flex items-center space-x-2 bg-zinc-900 hover:bg-black text-white text-xs font-medium px-4 py-2 rounded-2xl shadow-sm transition-all transform active:scale-95"
            >
              <Sparkles className="w-4 h-4 text-emerald-400 animate-pulse" />
              <span>AI Copilot</span>
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Tabs Bar */}
      <div className="bg-zinc-50/80 border-t border-zinc-200/60 px-4 sm:px-6 lg:px-8 overflow-x-auto scrollbar-none">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <nav className="flex space-x-1 sm:space-x-2 py-2">
            {[
              { id: 'network', label: 'Network Graph & Nodes', icon: Network },
              { id: 'demand', label: 'Demand & Scenario Studio', icon: Zap },
              {
                id: 'rebalancing',
                label: 'Stock Rebalancing',
                icon: ShieldCheck,
                badge: pendingTransfersCount > 0 ? pendingTransfersCount : undefined
              },
              { id: 'fulfillment', label: 'Fulfillment & Routing', icon: Layers },
              {
                id: 'bottlenecks',
                label: 'Bottleneck Diagnostics',
                icon: AlertTriangle,
                badge: activeBottleneckCount > 0 ? activeBottleneckCount : undefined,
                badgeColor: 'bg-rose-500 text-white'
              },
              { id: 'simulator', label: 'Order Simulator', icon: Sparkles }
            ].map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onChangeTab(item.id)}
                  className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all ${
                    isActive
                      ? 'bg-zinc-900 text-white shadow-sm font-medium'
                      : 'text-zinc-500 hover:text-zinc-900 hover:bg-zinc-200/60'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-zinc-400'}`} />
                  <span>{item.label}</span>
                  {item.badge !== undefined && (
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${item.badgeColor || 'bg-amber-100 text-amber-700 border border-amber-200'}`}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Active Preset Tagline Summary */}
          <div className="hidden lg:flex items-center text-[11px] text-zinc-400 py-2 pl-4 border-l border-zinc-200">
            <span className="truncate max-w-xs">{industryConfig.tagline}</span>
          </div>
        </div>
      </div>
    </header>
  );
};
