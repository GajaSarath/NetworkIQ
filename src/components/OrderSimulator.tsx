import React, { useState } from 'react';
import { NetworkNode, SKUInventory, FulfillmentOrder } from '../types';
import { Sparkles, Box, CheckCircle2, Split, MapPin, Send, RefreshCw } from 'lucide-react';
import { formatCurrency } from '../lib/utils';

interface OrderSimulatorProps {
  nodes: NetworkNode[];
  onSimulateOrder: (order: Omit<FulfillmentOrder, 'id' | 'orderDate' | 'status'>) => void;
  recentSimulatedOrders: FulfillmentOrder[];
}

export const OrderSimulator: React.FC<OrderSimulatorProps> = ({
  nodes,
  onSimulateOrder,
  recentSimulatedOrders
}) => {
  const [customerRegion, setCustomerRegion] = useState('New York, NY');
  const [customerZip, setCustomerZip] = useState('10001');
  const [selectedSkuId, setSelectedSkuId] = useState(nodes[0]?.skus[0]?.skuId || '');
  const [quantity, setQuantity] = useState(2);
  const [secondSkuId, setSecondSkuId] = useState(nodes[0]?.skus[1]?.skuId || '');
  const [secondQuantity, setSecondQuantity] = useState(1);

  // Available unique SKUs
  const allSkusMap = new Map<string, SKUInventory>();
  nodes.forEach(n => n.skus.forEach(s => allSkusMap.set(s.skuId, s)));
  const allSkus = Array.from(allSkusMap.values());

  const handleSimulate = (e: React.FormEvent) => {
    e.preventDefault();
    const sku1 = allSkusMap.get(selectedSkuId);
    if (!sku1) return;

    const items = [{ skuId: sku1.skuId, skuName: sku1.skuName, quantity: Number(quantity) }];

    if (secondSkuId && secondSkuId !== selectedSkuId) {
      const sku2 = allSkusMap.get(secondSkuId);
      if (sku2) {
        items.push({ skuId: sku2.skuId, skuName: sku2.skuName, quantity: Number(secondQuantity) });
      }
    }

    // Determine fulfillment nodes logic
    const primaryNode = nodes.find(n => n.skus.some(s => s.skuId === selectedSkuId && s.onHand >= quantity)) || nodes[0];
    const secondaryNode = items.length > 1
      ? nodes.find(n => n.skus.some(s => s.skuId === secondSkuId && s.onHand >= secondQuantity)) || nodes[1]
      : primaryNode;

    const isSplit = primaryNode.id !== secondaryNode.id && items.length > 1;

    const fulfilledByNodes = [
      { nodeId: primaryNode.id, nodeName: primaryNode.name, skuId: selectedSkuId, quantity: Number(quantity) }
    ];

    if (items.length > 1) {
      fulfilledByNodes.push({ nodeId: secondaryNode.id, nodeName: secondaryNode.name, skuId: secondSkuId, quantity: Number(secondQuantity) });
    }

    onSimulateOrder({
      customerZip,
      customerRegion,
      items,
      fulfilledByNodes,
      isSplitShipment: isSplit,
      totalDistanceKm: isSplit ? 1850 : 320,
      totalCost: isSplit ? 18.50 : 6.20,
      deliveredSlaHours: isSplit ? 36 : 24
    });
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white border border-zinc-200/80 rounded-[24px] p-6 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="text-[10px] uppercase tracking-widest text-zinc-400 font-bold mb-1">Sandbox Testing</div>
          <div className="flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-zinc-800" />
            <h2 className="text-xl font-light text-zinc-900">Live Custom Order Sandbox Simulator</h2>
          </div>
          <p className="text-xs text-zinc-500 mt-1">
            Test custom multi-item order routing against real-time multi-echelon stock levels to verify split-shipment prevention rates and SLA commitments.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Order Form */}
        <div className="bg-white border border-zinc-200/80 rounded-[32px] p-6 shadow-sm space-y-5">
          <h3 className="text-sm font-bold text-zinc-900 flex items-center space-x-2 border-b border-zinc-100 pb-3">
            <Box className="w-4 h-4 text-zinc-700" />
            <span>Configure Test Order</span>
          </h3>

          <form onSubmit={handleSimulate} className="space-y-4 text-xs">
            <div>
              <label className="text-zinc-700 font-medium block mb-1">Customer Destination Region</label>
              <input
                type="text"
                value={customerRegion}
                onChange={(e) => setCustomerRegion(e.target.value)}
                className="w-full bg-zinc-50 border border-zinc-200 rounded-xl p-2.5 text-zinc-900"
                placeholder="e.g. San Francisco, CA"
              />
            </div>

            <div>
              <label className="text-zinc-700 font-medium block mb-1">Customer Postal Zip Code</label>
              <input
                type="text"
                value={customerZip}
                onChange={(e) => setCustomerZip(e.target.value)}
                className="w-full bg-zinc-50 border border-zinc-200 rounded-xl p-2.5 text-zinc-900 font-sans"
                placeholder="94103"
              />
            </div>

            <div className="p-3 bg-zinc-50 rounded-2xl border border-zinc-200/80 space-y-3">
              <span className="text-zinc-900 font-bold block">Primary Item</span>
              <select
                value={selectedSkuId}
                onChange={(e) => setSelectedSkuId(e.target.value)}
                className="w-full bg-white border border-zinc-200 rounded-xl p-2 text-zinc-900"
              >
                {allSkus.map(s => (
                  <option key={s.skuId} value={s.skuId}>{s.skuName}</option>
                ))}
              </select>

              <div className="flex items-center space-x-2">
                <span className="text-zinc-500">Qty:</span>
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                  className="w-20 bg-white border border-zinc-200 rounded-xl p-1.5 text-zinc-900 font-sans"
                  min={1}
                />
              </div>
            </div>

            <div className="p-3 bg-zinc-50 rounded-2xl border border-zinc-200/80 space-y-3">
              <span className="text-zinc-900 font-bold block">Secondary Item (Multi-Item Order Test)</span>
              <select
                value={secondSkuId}
                onChange={(e) => setSecondSkuId(e.target.value)}
                className="w-full bg-white border border-zinc-200 rounded-xl p-2 text-zinc-900"
              >
                <option value="">-- None --</option>
                {allSkus.map(s => (
                  <option key={s.skuId} value={s.skuId}>{s.skuName}</option>
                ))}
              </select>

              {secondSkuId && (
                <div className="flex items-center space-x-2">
                  <span className="text-zinc-500">Qty:</span>
                  <input
                    type="number"
                    value={secondQuantity}
                    onChange={(e) => setSecondQuantity(Number(e.target.value))}
                    className="w-20 bg-white border border-zinc-200 rounded-xl p-1.5 text-zinc-900 font-sans"
                    min={1}
                  />
                </div>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-zinc-900 hover:bg-black text-white font-medium rounded-2xl shadow-sm transition-all active:scale-95 flex items-center justify-center space-x-2"
            >
              <Send className="w-4 h-4 text-zinc-300" />
              <span>Simulate Order Routing</span>
            </button>
          </form>
        </div>

        {/* Recent Simulation Results List */}
        <div className="lg:col-span-2 bg-white border border-zinc-200/80 rounded-[32px] p-6 shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-zinc-900 flex items-center justify-between border-b border-zinc-100 pb-3">
            <span>Simulation Results Log ({recentSimulatedOrders.length})</span>
            <span className="text-xs text-zinc-400 font-normal">Real-time routing engine output</span>
          </h3>

          <div className="space-y-3">
            {recentSimulatedOrders.map(order => (
              <div
                key={order.id}
                className="bg-zinc-50 border border-zinc-200/80 rounded-2xl p-4 space-y-3 font-sans text-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-zinc-900">{order.id}</span>
                  <span className="text-zinc-500 font-sans">{order.customerRegion} ({order.customerZip})</span>
                  {order.isSplitShipment ? (
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-rose-50 text-rose-700 border border-rose-200">
                      SPLIT SHIPMENT (2 Hubs)
                    </span>
                  ) : (
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-200">
                      SINGLE BOX FULFILLED
                    </span>
                  )}
                </div>

                <div className="text-zinc-800 font-sans">
                  {order.items.map((it, idx) => (
                    <div key={idx}>• {it.quantity}x {it.skuName}</div>
                  ))}
                </div>

                <div className="pt-2 border-t border-zinc-200/80 flex items-center justify-between text-[11px] text-zinc-500">
                  <span>Assigned: {order.fulfilledByNodes.map(fn => fn.nodeName).join(' & ')}</span>
                  <span className="text-emerald-600 font-bold">{formatCurrency(order.totalCost)} freight • {order.deliveredSlaHours}h SLA</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
