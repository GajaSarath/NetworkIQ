import React, { useState } from 'react';
import { FulfillmentOrder } from '../types';
import { Layers, Box, CheckCircle2, Split, MapPin, DollarSign, Clock, ShieldCheck, Zap } from 'lucide-react';
import { formatCurrency, formatNumber } from '../lib/utils';

interface FulfillmentOptimizerProps {
  orders: FulfillmentOrder[];
  routingStrategy: 'SPLIT_MINIMIZING' | 'DISTANCE_OPTIMIZED' | 'SLA_GUARANTEED' | 'COST_OPTIMIZED';
  onChangeStrategy: (strategy: 'SPLIT_MINIMIZING' | 'DISTANCE_OPTIMIZED' | 'SLA_GUARANTEED' | 'COST_OPTIMIZED') => void;
}

export const FulfillmentOptimizer: React.FC<FulfillmentOptimizerProps> = ({
  orders,
  routingStrategy,
  onChangeStrategy
}) => {
  const totalOrders = orders.length;
  const splitOrdersCount = orders.filter(o => o.isSplitShipment).length;
  const singleBoxRate = totalOrders > 0 ? (((totalOrders - splitOrdersCount) / totalOrders) * 100).toFixed(1) : '100.0';

  const avgDistance = totalOrders > 0 ? Math.round(orders.reduce((acc, o) => acc + o.totalDistanceKm, 0) / totalOrders) : 0;
  const avgCost = totalOrders > 0 ? (orders.reduce((acc, o) => acc + o.totalCost, 0) / totalOrders).toFixed(2) : '0.00';

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white border border-zinc-200/80 rounded-[24px] p-6 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="text-[10px] uppercase tracking-widest text-zinc-400 font-bold mb-1">Routing Strategy</div>
          <div className="flex items-center space-x-2">
            <Layers className="w-5 h-5 text-zinc-800" />
            <h2 className="text-xl font-light text-zinc-900">Fulfillment Strategy & Split-Order Minimizer</h2>
          </div>
          <p className="text-xs text-zinc-500 mt-1">
            Dynamic order routing rules minimize split shipments, optimize multi-item batch fulfillment, and lower last-mile delivery costs.
          </p>
        </div>

        {/* Strategy Switcher Pills */}
        <div className="flex flex-wrap items-center gap-1.5 bg-zinc-100 p-1.5 rounded-2xl border border-zinc-200">
          {[
            { id: 'SPLIT_MINIMIZING', label: 'Split-Minimizing' },
            { id: 'DISTANCE_OPTIMIZED', label: 'Distance-Optimized' },
            { id: 'SLA_GUARANTEED', label: 'SLA-Guaranteed' },
            { id: 'COST_OPTIMIZED', label: 'Cost-Optimized' }
          ].map(s => (
            <button
              key={s.id}
              onClick={() => onChangeStrategy(s.id as any)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
                routingStrategy === s.id
                  ? 'bg-zinc-900 text-white shadow-sm'
                  : 'text-zinc-500 hover:text-zinc-900'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Ribbon */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
        <div className="bg-white border border-zinc-200/80 rounded-[24px] p-6 shadow-sm">
          <p className="text-[10px] uppercase tracking-widest text-zinc-400 font-bold">Single-Box Rate</p>
          <p className="text-2xl font-light text-zinc-900 font-sans tracking-tight mt-1">{singleBoxRate}%</p>
          <p className="text-xs text-zinc-500 mt-0.5">Target: &gt;95.0%</p>
        </div>

        <div className="bg-white border border-zinc-200/80 rounded-[24px] p-6 shadow-sm">
          <p className="text-[10px] uppercase tracking-widest text-zinc-400 font-bold">Split Shipments</p>
          <p className="text-2xl font-light text-zinc-900 font-sans tracking-tight mt-1">{splitOrdersCount} / {totalOrders}</p>
          <p className="text-xs text-zinc-500 mt-0.5">Dual-package dispatches</p>
        </div>

        <div className="bg-white border border-zinc-200/80 rounded-[24px] p-6 shadow-sm">
          <p className="text-[10px] uppercase tracking-widest text-zinc-400 font-bold">Avg Distance</p>
          <p className="text-2xl font-light text-zinc-900 font-sans tracking-tight mt-1">{avgDistance} km</p>
          <p className="text-xs text-zinc-500 mt-0.5">Origin hub to zip</p>
        </div>

        <div className="bg-white border border-zinc-200/80 rounded-[24px] p-6 shadow-sm">
          <p className="text-[10px] uppercase tracking-widest text-zinc-400 font-bold">Avg Freight Cost</p>
          <p className="text-2xl font-light text-zinc-900 font-sans tracking-tight mt-1">{formatCurrency(avgCost)}</p>
          <p className="text-xs text-zinc-500 mt-0.5">Per order fulfillment</p>
        </div>
      </div>

      {/* Live Order Routing Stream Table */}
      <div className="bg-white border border-zinc-200/80 rounded-[32px] p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-zinc-100 pb-3">
          <h3 className="text-sm font-bold text-zinc-900 flex items-center space-x-2">
            <Box className="w-4 h-4 text-zinc-700" />
            <span>Live Order Stream & Multi-Hub Allocations</span>
          </h3>
          <span className="text-xs text-zinc-500 font-sans">
            Active Strategy: <span className="text-zinc-900 font-bold">{routingStrategy}</span>
          </span>
        </div>

        <div className="bg-white rounded-2xl border border-zinc-200 overflow-x-auto">
          <table className="w-full text-left text-xs text-zinc-800">
            <thead className="bg-zinc-50 text-zinc-400 uppercase font-bold text-[10px] tracking-wider border-b border-zinc-200">
              <tr>
                <th className="px-4 py-3">Order ID</th>
                <th className="px-4 py-3">Customer Location</th>
                <th className="px-4 py-3">Ordered Items</th>
                <th className="px-4 py-3">Fulfillment Node(s)</th>
                <th className="px-4 py-3">Split Status</th>
                <th className="px-4 py-3">Transit Distance</th>
                <th className="px-4 py-3">Cost</th>
                <th className="px-4 py-3 text-right">SLA Target</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 font-sans">
              {orders.map(order => (
                <tr key={order.id} className="hover:bg-zinc-50/80 transition-colors">
                  <td className="px-4 py-3 font-bold text-zinc-900">{order.id}</td>
                  <td className="px-4 py-3 text-zinc-600 font-sans">
                    <div className="flex items-center space-x-1">
                      <MapPin className="w-3 h-3 text-zinc-400" />
                      <span>{order.customerRegion}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 font-sans">
                    {order.items.map((it, idx) => (
                      <div key={idx} className="text-zinc-900">
                        {it.quantity}x {it.skuName}
                      </div>
                    ))}
                  </td>
                  <td className="px-4 py-3 font-sans">
                    {order.fulfilledByNodes.map((fn, idx) => (
                      <div key={idx} className="text-zinc-700 text-[11px] font-medium">
                        • {fn.nodeName} ({fn.quantity} units)
                      </div>
                    ))}
                  </td>
                  <td className="px-4 py-3 font-sans">
                    {order.isSplitShipment ? (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-rose-50 text-rose-600 border border-rose-200">
                        <Split className="w-3 h-3 mr-1" /> Split (2 Hubs)
                      </span>
                    ) : (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-50 text-emerald-600 border border-emerald-200">
                        <CheckCircle2 className="w-3 h-3 mr-1" /> Single Box
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-zinc-600">{order.totalDistanceKm} km</td>
                  <td className="px-4 py-3 font-bold text-zinc-900">{formatCurrency(order.totalCost)}</td>
                  <td className="px-4 py-3 text-right font-bold text-emerald-600">{order.deliveredSlaHours}h SLA</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
