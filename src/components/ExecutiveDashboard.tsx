import React from 'react';
import { NetworkNode, StockTransferRecommendation, NetworkBottleneck } from '../types';
import { ShieldCheck, AlertTriangle, TrendingUp, DollarSign, Layers, Truck, Activity } from 'lucide-react';
import { formatCurrency, formatNumber } from '../lib/utils';

interface ExecutiveDashboardProps {
  nodes: NetworkNode[];
  transfers: StockTransferRecommendation[];
  bottlenecks: NetworkBottleneck[];
}

export const ExecutiveDashboard: React.FC<ExecutiveDashboardProps> = ({
  nodes,
  transfers,
  bottlenecks
}) => {
  const healthyCount = nodes.filter(n => n.status === 'HEALTHY').length;
  const totalCapacity = nodes.reduce((acc, n) => acc + n.totalCapacity, 0);
  const usedCapacity = nodes.reduce((acc, n) => acc + n.usedCapacity, 0);
  const totalUsedPercent = Math.round((usedCapacity / totalCapacity) * 100);

  const pendingMargin = transfers.filter(t => t.status === 'PENDING').reduce((acc, t) => acc + t.estimatedMarginSaved, 0);

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white border border-zinc-200/80 rounded-[24px] p-6 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-widest text-zinc-400 font-bold">OTIF Delivery Rate</p>
            <p className="text-3xl font-light text-zinc-900 tracking-tight mt-1 font-sans">98.2%</p>
            <p className="text-xs text-emerald-600 font-medium mt-1">+1.4% vs last month</p>
          </div>
          <div className="p-3.5 bg-emerald-50 rounded-2xl text-emerald-600 border border-emerald-100">
            <ShieldCheck className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white border border-zinc-200/80 rounded-[24px] p-6 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-widest text-zinc-400 font-bold">Rebalancing Protection</p>
            <p className="text-3xl font-light text-zinc-900 tracking-tight mt-1 font-sans">{formatCurrency(pendingMargin)}</p>
            <p className="text-xs text-zinc-500 mt-1">Gross margin saved</p>
          </div>
          <div className="p-3.5 bg-zinc-100 rounded-2xl text-zinc-800 border border-zinc-200/60">
            <DollarSign className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white border border-zinc-200/80 rounded-[24px] p-6 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-widest text-zinc-400 font-bold">Hub Storage Capacity</p>
            <p className="text-3xl font-light text-zinc-900 tracking-tight mt-1 font-sans">{totalUsedPercent}%</p>
            <p className="text-xs text-zinc-500 mt-1">{formatNumber(usedCapacity)} units stored</p>
          </div>
          <div className="p-3.5 bg-zinc-100 rounded-2xl text-zinc-800 border border-zinc-200/60">
            <Layers className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white border border-zinc-200/80 rounded-[24px] p-6 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-widest text-zinc-400 font-bold">Active Bottlenecks</p>
            <p className="text-3xl font-light text-rose-600 tracking-tight mt-1 font-sans">{bottlenecks.length} Critical</p>
            <p className="text-xs text-zinc-500 mt-1">Requires CSCO action</p>
          </div>
          <div className="p-3.5 bg-rose-50 rounded-2xl text-rose-600 border border-rose-100">
            <AlertTriangle className="w-6 h-6" />
          </div>
        </div>
      </div>
    </div>
  );
};
