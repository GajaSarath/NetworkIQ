import React, { useState } from 'react';
import { NetworkNode, TransitRoute, NodeTier } from '../types';
import { Building2, Warehouse, Store, AlertCircle, ArrowRight, ShieldCheck, Activity, PackageCheck, Truck, BarChart2, Eye } from 'lucide-react';
import { formatNumber, formatCurrency } from '../lib/utils';

interface NetworkGraphProps {
  nodes: NetworkNode[];
  routes: TransitRoute[];
  onSelectNode: (node: NetworkNode) => void;
  selectedNode: NetworkNode | null;
  onCloseNodeModal: () => void;
  onQuickTransfer: (sourceNodeId: string, skuId: string) => void;
}

export const NetworkGraph: React.FC<NetworkGraphProps> = ({
  nodes,
  routes,
  onSelectNode,
  selectedNode,
  onCloseNodeModal,
  onQuickTransfer
}) => {
  const [filterTier, setFilterTier] = useState<NodeTier | 'ALL'>('ALL');
  const [filterStatus, setFilterStatus] = useState<string>('ALL');

  const filteredNodes = nodes.filter(n => {
    if (filterTier !== 'ALL' && n.tier !== filterTier) return false;
    if (filterStatus === 'CRITICAL' && n.status !== 'CRITICAL' && n.status !== 'WARNING') return false;
    return true;
  });

  const getNodeIcon = (tier: NodeTier) => {
    switch (tier) {
      case 'CDC':
        return <Building2 className="w-5 h-5 text-zinc-800" />;
      case 'RFC':
        return <Warehouse className="w-5 h-5 text-zinc-800" />;
      case 'LMF':
        return <Store className="w-5 h-5 text-zinc-800" />;
      default:
        return <Store className="w-5 h-5 text-zinc-800" />;
    }
  };

  const getStatusBadge = (status: NetworkNode['status']) => {
    switch (status) {
      case 'HEALTHY':
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-50 text-emerald-600 border border-emerald-200"><ShieldCheck className="w-3 h-3 mr-1" /> Healthy</span>;
      case 'WARNING':
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-amber-50 text-amber-600 border border-amber-200"><AlertCircle className="w-3 h-3 mr-1" /> Warning</span>;
      case 'CRITICAL':
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-rose-50 text-rose-600 border border-rose-200"><AlertCircle className="w-3 h-3 mr-1 animate-pulse" /> Critical</span>;
      default:
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-purple-50 text-purple-600 border border-purple-200">Overstocked</span>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Controls & Network Summary */}
      <div className="bg-white border border-zinc-200/80 rounded-[24px] p-6 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="text-[10px] uppercase tracking-widest text-zinc-400 font-bold mb-1">Infrastructure Overview</div>
          <h2 className="text-xl font-light text-zinc-900 flex items-center space-x-2">
            <span>Multi-Echelon Network</span>
            <span className="text-xs px-2.5 py-0.5 bg-zinc-100 text-zinc-700 rounded-full font-medium border border-zinc-200">
              {nodes.length} Active Hubs
            </span>
          </h2>
          <p className="text-xs text-zinc-500 mt-1">
            Visualizing inventory buffers, capacity constraints, and active transit corridors across CDCs, RFCs, and LMFs.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Tier filter */}
          <div className="flex bg-zinc-100 p-1 rounded-2xl border border-zinc-200/80 text-xs">
            {(['ALL', 'CDC', 'RFC', 'LMF'] as const).map(tier => (
              <button
                key={tier}
                onClick={() => setFilterTier(tier)}
                className={`px-3 py-1.5 rounded-xl font-medium transition-all ${
                  filterTier === tier
                    ? 'bg-zinc-900 text-white shadow-sm'
                    : 'text-zinc-500 hover:text-zinc-900'
                }`}
              >
                {tier}
              </button>
            ))}
          </div>

          {/* Status filter */}
          <button
            onClick={() => setFilterStatus(filterStatus === 'ALL' ? 'CRITICAL' : 'ALL')}
            className={`px-3.5 py-2 rounded-2xl text-xs font-medium border transition-all flex items-center space-x-1.5 ${
              filterStatus === 'CRITICAL'
                ? 'bg-rose-50 text-rose-700 border-rose-200 shadow-sm'
                : 'bg-zinc-100 text-zinc-700 border-zinc-200 hover:bg-zinc-200/60'
            }`}
          >
            <AlertCircle className="w-3.5 h-3.5 text-rose-500" />
            <span>{filterStatus === 'CRITICAL' ? 'Showing Risk Hubs' : 'All Health States'}</span>
          </button>
        </div>
      </div>

      {/* Main Interactive Map Canvas */}
      <div className="relative bg-white border border-zinc-200/80 rounded-[32px] p-6 min-h-[520px] shadow-sm overflow-hidden flex flex-col justify-between">
        {/* Decorative Grid Lines */}
        <div className="absolute inset-0 bg-[radial-gradient(#e4e4e7_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

        {/* Route Lines SVG Overlay */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
          <defs>
            <linearGradient id="routeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#71717a" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#a1a1aa" stopOpacity="0.2" />
            </linearGradient>
          </defs>
          {routes.map(route => {
            const source = nodes.find(n => n.id === route.sourceNodeId);
            const target = nodes.find(n => n.id === route.targetNodeId);
            if (!source || !target) return null;

            return (
              <g key={route.id}>
                <line
                  x1={`${source.location.x}%`}
                  y1={`${source.location.y}%`}
                  x2={`${target.location.x}%`}
                  y2={`${target.location.y}%`}
                  stroke={route.riskLevel === 'HIGH' ? '#f43f5e' : 'url(#routeGradient)'}
                  strokeWidth={route.riskLevel === 'HIGH' ? 2.5 : 1.5}
                  strokeDasharray={route.riskLevel === 'HIGH' ? '6 4' : 'none'}
                  className={route.riskLevel === 'HIGH' ? 'animate-pulse' : ''}
                />
              </g>
            );
          })}
        </svg>

        {/* Node Cards on Canvas */}
        <div className="relative z-10 w-full h-[460px]">
          {filteredNodes.map(node => {
            const capacityPercent = Math.round((node.usedCapacity / node.totalCapacity) * 100);
            const isSelected = selectedNode?.id === node.id;

            return (
              <div
                key={node.id}
                style={{ left: `${node.location.x}%`, top: `${node.location.y}%` }}
                onClick={() => onSelectNode(node)}
                className={`absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group transition-all duration-300 ${
                  isSelected ? 'scale-110 z-30' : 'hover:scale-105 z-20'
                }`}
              >
                <div className={`w-52 bg-white/95 backdrop-blur-md rounded-2xl p-3.5 border shadow-sm transition-all ${
                  isSelected
                    ? 'border-zinc-900 shadow-md ring-2 ring-zinc-900/10'
                    : node.status === 'CRITICAL'
                    ? 'border-rose-300 shadow-rose-100/50'
                    : node.status === 'WARNING'
                    ? 'border-amber-300 shadow-amber-100/50'
                    : 'border-zinc-200 hover:border-zinc-300'
                }`}>
                  {/* Node Header */}
                  <div className="flex items-start justify-between gap-1 mb-2">
                    <div className="flex items-center space-x-2">
                      <div className="p-1.5 bg-zinc-100 rounded-xl">
                        {getNodeIcon(node.tier)}
                      </div>
                      <div>
                        <h3 className="text-xs font-bold text-zinc-900 truncate w-28">
                          {node.name}
                        </h3>
                        <p className="text-[10px] text-zinc-400 font-mono uppercase tracking-wider">
                          {node.tier} • {node.location.city}
                        </p>
                      </div>
                    </div>
                    {getStatusBadge(node.status)}
                  </div>

                  {/* Capacity Bar */}
                  <div className="space-y-1 my-2">
                    <div className="flex justify-between text-[10px]">
                      <span className="text-zinc-500">Hub Storage</span>
                      <span className={`font-mono font-medium ${capacityPercent > 88 ? 'text-rose-600 font-bold' : 'text-zinc-700'}`}>
                        {capacityPercent}% ({formatNumber(node.usedCapacity)})
                      </span>
                    </div>
                    <div className="w-full bg-zinc-100 h-1.5 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          capacityPercent > 88 ? 'bg-rose-500' : capacityPercent > 75 ? 'bg-amber-500' : 'bg-zinc-900'
                        }`}
                        style={{ width: `${capacityPercent}%` }}
                      />
                    </div>
                  </div>

                  {/* Quick SKUs Summary */}
                  <div className="pt-2 border-t border-zinc-100 flex items-center justify-between text-[10px] text-zinc-500">
                    <span className="flex items-center space-x-1">
                      <PackageCheck className="w-3 h-3 text-emerald-600" />
                      <span>{node.skus.length} SKUs</span>
                    </span>
                    <span className="text-zinc-900 font-semibold group-hover:underline flex items-center">
                      Inspect <Eye className="w-3 h-3 ml-1" />
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Legend Ribbon */}
        <div className="relative z-10 bg-zinc-50/90 backdrop-blur-md border border-zinc-200/80 rounded-2xl p-3.5 flex flex-wrap items-center justify-between gap-4 text-xs text-zinc-500">
          <div className="flex items-center space-x-4">
            <span className="font-bold uppercase tracking-wider text-[10px] text-zinc-400">Echelon Legend:</span>
            <span className="flex items-center space-x-1.5 text-zinc-700">
              <span className="w-2.5 h-2.5 rounded-full bg-zinc-900" />
              <span>Central DC (CDC)</span>
            </span>
            <span className="flex items-center space-x-1.5 text-zinc-700">
              <span className="w-2.5 h-2.5 rounded-full bg-zinc-600" />
              <span>Regional FC (RFC)</span>
            </span>
            <span className="flex items-center space-x-1.5 text-zinc-700">
              <span className="w-2.5 h-2.5 rounded-full bg-zinc-400" />
              <span>Local Hub (LMF)</span>
            </span>
          </div>
          <div className="flex items-center space-x-3 text-[11px]">
            <span className="text-zinc-400 font-bold uppercase tracking-wider text-[10px]">Corridors:</span>
            <span className="flex items-center space-x-1 text-zinc-600">
              <span className="w-4 h-0.5 bg-zinc-400" />
              <span>Standard Transit</span>
            </span>
            <span className="flex items-center space-x-1 text-rose-600">
              <span className="w-4 h-0.5 bg-rose-500 border-dashed" />
              <span>Delay Risk Corridor</span>
            </span>
          </div>
        </div>
      </div>

      {/* Node Inspection Modal */}
      {selectedNode && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-900/40 backdrop-blur-sm animate-fade-in">
          <div className="bg-white border border-zinc-200/90 rounded-[32px] w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl p-8 space-y-6 text-zinc-900">
            {/* Modal Header */}
            <div className="flex items-start justify-between border-b border-zinc-100 pb-4">
              <div className="flex items-center space-x-3">
                <div className="p-3 bg-zinc-100 rounded-2xl">
                  {getNodeIcon(selectedNode.tier)}
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <h3 className="text-xl font-light text-zinc-900">{selectedNode.name}</h3>
                    {getStatusBadge(selectedNode.status)}
                  </div>
                  <p className="text-xs text-zinc-500 mt-0.5">
                    Location: {selectedNode.location.city}, {selectedNode.location.region} • Fulfillment SLA: {selectedNode.fulfillmentSlaHours}h • Unit Processing: {formatCurrency(selectedNode.processingCostPerUnit)}
                  </p>
                </div>
              </div>

              <button
                onClick={onCloseNodeModal}
                className="text-zinc-400 hover:text-zinc-900 p-2 bg-zinc-100 hover:bg-zinc-200 rounded-xl transition-colors text-xs font-semibold"
              >
                Close ✕
              </button>
            </div>

            {/* Hub Metrics Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-zinc-50 p-5 rounded-2xl border border-zinc-200/70">
                <p className="text-[10px] uppercase tracking-widest text-zinc-400 font-bold">Total Storage Capacity</p>
                <p className="text-lg font-light text-zinc-900 mt-1 font-sans">
                  {formatNumber(selectedNode.usedCapacity)} / {formatNumber(selectedNode.totalCapacity)}
                </p>
                <div className="w-full bg-zinc-200 h-2 rounded-full overflow-hidden mt-2">
                  <div
                    className="h-full bg-zinc-900 rounded-full"
                    style={{ width: `${Math.round((selectedNode.usedCapacity / selectedNode.totalCapacity) * 100)}%` }}
                  />
                </div>
              </div>

              <div className="bg-zinc-50 p-5 rounded-2xl border border-zinc-200/70">
                <p className="text-[10px] uppercase tracking-widest text-zinc-400 font-bold">Processing SLA Commitment</p>
                <p className="text-lg font-light text-emerald-600 mt-1 font-sans">
                  {selectedNode.fulfillmentSlaHours} Hours
                </p>
                <p className="text-[10px] text-zinc-400 mt-1">Average order dispatch latency</p>
              </div>

              <div className="bg-zinc-50 p-5 rounded-2xl border border-zinc-200/70">
                <p className="text-[10px] uppercase tracking-widest text-zinc-400 font-bold">Processing Cost / Unit</p>
                <p className="text-lg font-light text-zinc-900 mt-1 font-sans">
                  {formatCurrency(selectedNode.processingCostPerUnit)}
                </p>
                <p className="text-[10px] text-zinc-400 mt-1">Handling & pick-pack rate</p>
              </div>
            </div>

            {/* SKU Breakdown Table */}
            <div>
              <h4 className="text-xs uppercase tracking-widest text-zinc-400 font-bold mb-3 flex items-center justify-between">
                <span>SKU Stock Allocation & Demand Forecast</span>
                <span className="text-xs text-zinc-500 font-normal normal-case">
                  {selectedNode.skus.length} active SKUs tracked
                </span>
              </h4>

              <div className="bg-white rounded-2xl border border-zinc-200 overflow-x-auto shadow-sm">
                <table className="w-full text-left text-xs text-zinc-800">
                  <thead className="bg-zinc-50 text-zinc-400 uppercase font-bold text-[10px] tracking-wider border-b border-zinc-200">
                    <tr>
                      <th className="px-4 py-3">SKU Name</th>
                      <th className="px-4 py-3">Category</th>
                      <th className="px-4 py-3">On Hand</th>
                      <th className="px-4 py-3">Allocated</th>
                      <th className="px-4 py-3">Safety Stock</th>
                      <th className="px-4 py-3">Daily Demand</th>
                      <th className="px-4 py-3">30d Forecast</th>
                      <th className="px-4 py-3 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-100 font-sans">
                    {selectedNode.skus.map(sku => {
                      const isStockAtRisk = sku.onHand <= sku.safetyStock;
                      return (
                        <tr key={sku.skuId} className="hover:bg-zinc-50/80 transition-colors">
                          <td className="px-4 py-3 font-medium text-zinc-900">
                            <div>{sku.skuName}</div>
                            <div className="text-[10px] text-zinc-400 font-mono">{sku.skuId}</div>
                          </td>
                          <td className="px-4 py-3 text-zinc-500">{sku.category}</td>
                          <td className="px-4 py-3 font-bold">
                            <span className={isStockAtRisk ? 'text-rose-600 animate-pulse' : 'text-zinc-900'}>
                              {formatNumber(sku.onHand)}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-zinc-500">{formatNumber(sku.allocated)}</td>
                          <td className="px-4 py-3 text-zinc-500">{formatNumber(sku.safetyStock)}</td>
                          <td className="px-4 py-3 text-zinc-800 font-medium">{formatNumber(sku.dailyDemand)} / day</td>
                          <td className="px-4 py-3 text-zinc-800 font-medium">{formatNumber(sku.predictedDemand30d)}</td>
                          <td className="px-4 py-3 text-right">
                            <button
                              onClick={() => onQuickTransfer(selectedNode.id, sku.skuId)}
                              className="px-3 py-1 bg-zinc-900 hover:bg-black text-white text-[10px] font-medium rounded-xl transition-colors shadow-sm"
                            >
                              Rebalance SKU
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
