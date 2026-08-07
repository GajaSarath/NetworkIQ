import React, { useState } from 'react';
import { StockTransferRecommendation, NetworkNode } from '../types';
import { ArrowRight, CheckCircle2, ShieldAlert, Truck, Sparkles, DollarSign, Leaf, Clock, PlusCircle } from 'lucide-react';
import { formatCurrency, formatNumber } from '../lib/utils';

interface AllocationEngineProps {
  transfers: StockTransferRecommendation[];
  onApproveTransfer: (transferId: string) => void;
  onApproveAllUrgent: () => void;
  nodes: NetworkNode[];
  onCreateCustomTransfer: (transfer: Omit<StockTransferRecommendation, 'id' | 'status'>) => void;
}

export const AllocationEngine: React.FC<AllocationEngineProps> = ({
  transfers,
  onApproveTransfer,
  onApproveAllUrgent,
  nodes,
  onCreateCustomTransfer
}) => {
  const [showCustomModal, setShowCustomModal] = useState(false);
  const [sourceNodeId, setSourceNodeId] = useState(nodes[0]?.id || '');
  const [targetNodeId, setTargetNodeId] = useState(nodes[1]?.id || '');
  const [selectedSkuId, setSelectedSkuId] = useState(nodes[0]?.skus[0]?.skuId || '');
  const [units, setUnits] = useState(1000);

  const pendingTransfers = transfers.filter(t => t.status === 'PENDING');
  const approvedTransfers = transfers.filter(t => t.status === 'IN_TRANSIT');

  const totalMarginProtected = pendingTransfers.reduce((acc, t) => acc + t.estimatedMarginSaved, 0);
  const totalCo2Saved = pendingTransfers.reduce((acc, t) => acc + t.co2ImpactKg, 0);

  const handleCreateCustom = (e: React.FormEvent) => {
    e.preventDefault();
    const source = nodes.find(n => n.id === sourceNodeId);
    const target = nodes.find(n => n.id === targetNodeId);
    const sku = source?.skus.find(s => s.skuId === selectedSkuId);

    if (!source || !target || !sku) return;

    onCreateCustomTransfer({
      skuId: sku.skuId,
      skuName: sku.skuName,
      sourceNodeId: source.id,
      sourceNodeName: source.name,
      targetNodeId: target.id,
      targetNodeName: target.name,
      recommendedUnits: Number(units),
      priority: 'HIGH',
      reason: `Manual inventory rebalancing initiated by CSCO operator.`,
      estimatedCost: Number(units) * 2.2,
      estimatedMarginSaved: Number(units) * (sku.unitPrice - sku.unitCost),
      co2ImpactKg: Math.round(Number(units) * 0.05),
      daysToStockoutWithoutTransfer: 2.0
    });

    setShowCustomModal(false);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white border border-zinc-200/80 rounded-[24px] p-6 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="text-[10px] uppercase tracking-widest text-zinc-400 font-bold mb-1">Stock Optimization</div>
          <div className="flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-zinc-800" />
            <h2 className="text-xl font-light text-zinc-900">Multi-Echelon AI Rebalancing Engine</h2>
          </div>
          <p className="text-xs text-zinc-500 mt-1">
            Automated inventory re-allocation algorithms optimize safety stock buffers across CDCs, RFCs, and LMFs to eliminate stockouts and maximize profit margins.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={() => setShowCustomModal(true)}
            className="flex items-center space-x-2 bg-zinc-100 hover:bg-zinc-200/80 text-zinc-900 text-xs font-medium px-4 py-2.5 rounded-2xl border border-zinc-200 transition-colors shadow-sm"
          >
            <PlusCircle className="w-4 h-4 text-zinc-700" />
            <span>Create Custom Transfer</span>
          </button>

          {pendingTransfers.length > 0 && (
            <button
              onClick={onApproveAllUrgent}
              className="flex items-center space-x-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-medium px-4 py-2.5 rounded-2xl shadow-sm transition-all transform active:scale-95"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-100" />
              <span>Approve All Urgent</span>
            </button>
          )}
        </div>
      </div>

      {/* Impact Scorecards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-white border border-zinc-200/80 rounded-[24px] p-6 flex items-center space-x-4 shadow-sm">
          <div className="p-3.5 bg-emerald-50 rounded-2xl text-emerald-600 border border-emerald-100">
            <DollarSign className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-widest text-zinc-400 font-bold">Total Margin Protected</p>
            <p className="text-2xl font-light text-zinc-900 font-sans tracking-tight">{formatCurrency(totalMarginProtected)}</p>
            <p className="text-xs text-zinc-500 mt-0.5">Prevented revenue loss</p>
          </div>
        </div>

        <div className="bg-white border border-zinc-200/80 rounded-[24px] p-6 flex items-center space-x-4 shadow-sm">
          <div className="p-3.5 bg-amber-50 rounded-2xl text-amber-600 border border-amber-100">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-widest text-zinc-400 font-bold">Pending Transfers</p>
            <p className="text-2xl font-light text-zinc-900 font-sans tracking-tight">{pendingTransfers.length} Actionable</p>
            <p className="text-xs text-zinc-500 mt-0.5">Awaiting operational approval</p>
          </div>
        </div>

        <div className="bg-white border border-zinc-200/80 rounded-[24px] p-6 flex items-center space-x-4 shadow-sm">
          <div className="p-3.5 bg-zinc-100 rounded-2xl text-zinc-800 border border-zinc-200/60">
            <Leaf className="w-6 h-6 text-emerald-600" />
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-widest text-zinc-400 font-bold">Freight CO2 Savings</p>
            <p className="text-2xl font-light text-zinc-900 font-sans tracking-tight">{totalCo2Saved} kg CO2</p>
            <p className="text-xs text-zinc-500 mt-0.5">Optimized route consolidation</p>
          </div>
        </div>
      </div>

      {/* Recommended Transfers List */}
      <div className="bg-white border border-zinc-200/80 rounded-[32px] p-6 shadow-sm space-y-4">
        <h3 className="text-sm font-bold text-zinc-900 flex items-center justify-between">
          <span className="flex items-center space-x-2">
            <Truck className="w-4 h-4 text-zinc-700" />
            <span>AI Rebalancing Action Queue ({pendingTransfers.length})</span>
          </span>
          <span className="text-xs text-zinc-400 font-normal">
            Real-time stock level audit active
          </span>
        </h3>

        {pendingTransfers.length === 0 ? (
          <div className="text-center py-12 bg-zinc-50 rounded-2xl border border-zinc-200 space-y-3">
            <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
            <p className="text-sm font-semibold text-zinc-900">Network Fully Rebalanced!</p>
            <p className="text-xs text-zinc-500 max-w-md mx-auto">
              All multi-echelon nodes are currently operating within optimal safety stock parameters.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {pendingTransfers.map((item) => {
              const isUrgent = item.priority === 'URGENT';
              return (
                <div
                  key={item.id}
                  className={`bg-zinc-50 rounded-2xl p-5 border transition-all hover:border-zinc-300 shadow-sm ${
                    isUrgent ? 'border-rose-200 bg-rose-50/30' : 'border-zinc-200/80'
                  }`}
                >
                  <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
                    {/* Source & Target Corridor */}
                    <div className="space-y-2 max-w-xl">
                      <div className="flex items-center space-x-2 text-xs">
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          isUrgent ? 'bg-rose-100 text-rose-700 border border-rose-200' : 'bg-amber-100 text-amber-700 border border-amber-200'
                        }`}>
                          {item.priority}
                        </span>
                        <span className="font-semibold text-zinc-900">{item.skuName}</span>
                        <span className="text-zinc-400 font-mono text-[10px]">({item.skuId})</span>
                      </div>

                      {/* Route Arrow */}
                      <div className="flex items-center space-x-3 text-sm font-medium text-zinc-900">
                        <span className="bg-white px-3.5 py-1.5 rounded-xl border border-zinc-200 text-zinc-800 shadow-sm">
                          {item.sourceNodeName}
                        </span>
                        <ArrowRight className="w-4 h-4 text-zinc-400" />
                        <span className="bg-white px-3.5 py-1.5 rounded-xl border border-zinc-200 text-zinc-800 shadow-sm">
                          {item.targetNodeName}
                        </span>
                      </div>

                      <p className="text-xs text-zinc-500 leading-relaxed">
                        {item.reason}
                      </p>
                    </div>

                    {/* Transfer Details & Action */}
                    <div className="flex flex-wrap lg:flex-col items-end gap-3 w-full lg:w-auto pt-3 lg:pt-0 border-t lg:border-t-0 border-zinc-200">
                      <div className="text-right font-sans space-y-0.5">
                        <div className="text-xs text-zinc-500">
                          Transfer Quantity: <span className="text-zinc-900 font-bold">{formatNumber(item.recommendedUnits)} Units</span>
                        </div>
                        <div className="text-xs text-emerald-600 font-bold">
                          Protected Margin: {formatCurrency(item.estimatedMarginSaved)}
                        </div>
                        <div className="text-[10px] text-zinc-400">
                          Freight Cost: {formatCurrency(item.estimatedCost)} • Stockout in {item.daysToStockoutWithoutTransfer}d
                        </div>
                      </div>

                      <button
                        onClick={() => onApproveTransfer(item.id)}
                        className="w-full lg:w-auto px-4 py-2 bg-zinc-900 hover:bg-black text-white text-xs font-medium rounded-xl shadow-sm transition-all active:scale-95"
                      >
                        Approve Transfer
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Approved / In-Transit Section */}
      {approvedTransfers.length > 0 && (
        <div className="bg-white border border-zinc-200/80 rounded-[32px] p-6 shadow-sm space-y-3">
          <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-widest flex items-center space-x-2">
            <Truck className="w-4 h-4 text-emerald-600" />
            <span>Active In-Transit Pipeline ({approvedTransfers.length})</span>
          </h3>

          <div className="divide-y divide-zinc-100 font-sans text-xs text-zinc-800">
            {approvedTransfers.map(item => (
              <div key={item.id} className="py-3 flex items-center justify-between">
                <div>
                  <span className="text-zinc-900 font-bold">{item.skuName}</span> ({formatNumber(item.recommendedUnits)} units)
                  <span className="text-zinc-400 text-[11px] block">{item.sourceNodeName} → {item.targetNodeName}</span>
                </div>
                <span className="px-2.5 py-0.5 bg-emerald-50 text-emerald-600 border border-emerald-200 rounded-full text-[10px] font-bold uppercase tracking-wider">
                  IN TRANSIT
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Custom Transfer Modal */}
      {showCustomModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-900/40 backdrop-blur-sm animate-fade-in">
          <div className="bg-white border border-zinc-200/90 rounded-[32px] w-full max-w-lg p-8 shadow-2xl space-y-5 text-zinc-900">
            <div className="flex justify-between items-center border-b border-zinc-100 pb-3">
              <h3 className="text-base font-bold text-zinc-900 flex items-center space-x-2">
                <PlusCircle className="w-5 h-5 text-zinc-800" />
                <span>Initiate Custom Stock Transfer</span>
              </h3>
              <button
                onClick={() => setShowCustomModal(false)}
                className="text-zinc-400 hover:text-zinc-900 text-xs font-bold"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateCustom} className="space-y-4 text-xs">
              <div>
                <label className="text-zinc-700 font-medium block mb-1">Source Node (Origin)</label>
                <select
                  value={sourceNodeId}
                  onChange={(e) => setSourceNodeId(e.target.value)}
                  className="w-full bg-zinc-50 border border-zinc-200 rounded-xl p-2.5 text-zinc-900"
                >
                  {nodes.map(n => (
                    <option key={n.id} value={n.id}>{n.name} ({n.tier})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-zinc-700 font-medium block mb-1">Target Node (Destination)</label>
                <select
                  value={targetNodeId}
                  onChange={(e) => setTargetNodeId(e.target.value)}
                  className="w-full bg-zinc-50 border border-zinc-200 rounded-xl p-2.5 text-zinc-900"
                >
                  {nodes.filter(n => n.id !== sourceNodeId).map(n => (
                    <option key={n.id} value={n.id}>{n.name} ({n.tier})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-zinc-700 font-medium block mb-1">Select SKU</label>
                <select
                  value={selectedSkuId}
                  onChange={(e) => setSelectedSkuId(e.target.value)}
                  className="w-full bg-zinc-50 border border-zinc-200 rounded-xl p-2.5 text-zinc-900"
                >
                  {nodes.find(n => n.id === sourceNodeId)?.skus.map(s => (
                    <option key={s.skuId} value={s.skuId}>{s.skuName} (Available: {s.onHand})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-zinc-700 font-medium block mb-1">Units to Transfer</label>
                <input
                  type="number"
                  value={units}
                  onChange={(e) => setUnits(Number(e.target.value))}
                  className="w-full bg-zinc-50 border border-zinc-200 rounded-xl p-2.5 text-zinc-900 font-sans"
                  min={100}
                  max={50000}
                />
              </div>

              <div className="pt-3 flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setShowCustomModal(false)}
                  className="px-4 py-2 bg-zinc-100 text-zinc-700 hover:bg-zinc-200 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-zinc-900 hover:bg-black text-white font-medium rounded-xl shadow-sm"
                >
                  Create & Dispatch
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
