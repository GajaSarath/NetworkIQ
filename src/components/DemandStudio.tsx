import React, { useState } from 'react';
import { DemandScenario, NetworkNode } from '../types';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid, BarChart, Bar, Legend } from 'recharts';
import { Sliders, Zap, TrendingUp, AlertOctagon, DollarSign, RefreshCcw, CheckCircle2, CloudLightning } from 'lucide-react';
import { formatCurrency, formatPercent, formatNumber } from '../lib/utils';

interface DemandStudioProps {
  scenarios: DemandScenario[];
  activeScenario: DemandScenario;
  onSelectScenario: (scenario: DemandScenario) => void;
  onUpdateScenarioParams: (params: Partial<DemandScenario>) => void;
  nodes: NetworkNode[];
}

export const DemandStudio: React.FC<DemandStudioProps> = ({
  scenarios,
  activeScenario,
  onSelectScenario,
  onUpdateScenarioParams,
  nodes
}) => {
  const [promoBoost, setPromoBoost] = useState(activeScenario.promoBoostPercent);
  const [leadTimeVar, setLeadTimeVar] = useState(activeScenario.leadTimeVarianceDays);
  const [disruptionProb, setDisruptionProb] = useState(activeScenario.supplierDisruptionProb);
  const [weatherToggle, setWeatherToggle] = useState(activeScenario.weatherDisruption);

  // Generate 30-day forecast curve based on slider parameters
  const generate30DayForecast = () => {
    const data = [];
    const baseDemand = 4500;
    for (let day = 1; day <= 30; day++) {
      const isWeekend = day % 7 === 0 || day % 7 === 6;
      const seasonalFactor = isWeekend ? 1.25 : 1.0;
      const promoFactor = 1 + (promoBoost / 100);
      const weatherFactor = weatherToggle && day > 12 && day < 20 ? 0.7 : 1.0;

      const baseline = Math.round(baseDemand * seasonalFactor);
      const scenarioDemand = Math.round(baseDemand * seasonalFactor * promoFactor * weatherFactor);
      const capacityLine = 7500;

      data.push({
        day: `Day ${day}`,
        Baseline: baseline,
        SimulatedScenario: scenarioDemand,
        MaxFulfillmentCapacity: capacityLine
      });
    }
    return data;
  };

  const forecastData = generate30DayForecast();

  // Handle slider adjustments
  const handleSliderChange = (key: keyof DemandScenario, val: any) => {
    if (key === 'promoBoostPercent') setPromoBoost(val);
    if (key === 'leadTimeVarianceDays') setLeadTimeVar(val);
    if (key === 'supplierDisruptionProb') setDisruptionProb(val);
    if (key === 'weatherDisruption') setWeatherToggle(val);

    onUpdateScenarioParams({
      [key]: val,
      projectedRevenue: Math.round(activeScenario.projectedRevenue * (1 + (promoBoost / 200))),
      projectedStockoutLoss: Math.round(activeScenario.projectedStockoutLoss * (1 + (disruptionProb / 100) + (leadTimeVar * 0.15)))
    });
  };

  // Node SKU capacity breakdown for Bar Chart
  const nodeCapacityData = nodes.map(n => ({
    nodeName: n.name.split(' ')[0],
    UsedCapacity: n.usedCapacity,
    RemainingCapacity: n.totalCapacity - n.usedCapacity,
    TotalCapacity: n.totalCapacity
  }));

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white border border-zinc-200/80 rounded-[24px] p-6 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="text-[10px] uppercase tracking-widest text-zinc-400 font-bold mb-1">Scenario Planning</div>
          <div className="flex items-center space-x-2">
            <Zap className="w-5 h-5 text-amber-500" />
            <h2 className="text-xl font-light text-zinc-900">Demand Forecasting & What-If Studio</h2>
          </div>
          <p className="text-xs text-zinc-500 mt-1">
            Simulate regional demand spikes, weather shocks, and supplier delays to evaluate financial margins and inventory buffer resilience.
          </p>
        </div>

        {/* Preset Scenarios Selector */}
        <div className="flex items-center space-x-2 bg-zinc-100 p-1.5 rounded-2xl border border-zinc-200">
          <span className="text-[10px] uppercase tracking-wider text-zinc-400 font-bold pl-2">Presets:</span>
          <div className="flex space-x-1">
            {scenarios.map(s => (
              <button
                key={s.id}
                onClick={() => {
                  onSelectScenario(s);
                  setPromoBoost(s.promoBoostPercent);
                  setLeadTimeVar(s.leadTimeVarianceDays);
                  setDisruptionProb(s.supplierDisruptionProb);
                  setWeatherToggle(s.weatherDisruption);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
                  activeScenario.id === s.id
                    ? 'bg-zinc-900 text-white shadow-sm'
                    : 'text-zinc-500 hover:text-zinc-900'
                }`}
              >
                {s.name.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Grid: Parameter Controls & Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls Panel */}
        <div className="bg-white border border-zinc-200/80 rounded-[32px] p-6 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-zinc-100 pb-3">
            <h3 className="text-sm font-bold text-zinc-900 flex items-center space-x-2">
              <Sliders className="w-4 h-4 text-zinc-700" />
              <span>Simulation Controls</span>
            </h3>
            <span className="text-[10px] text-zinc-600 bg-zinc-100 px-2.5 py-1 rounded-full font-medium">
              Live Control
            </span>
          </div>

          {/* Promo Boost Slider */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <label htmlFor="promo-boost-slider" className="text-zinc-700 font-medium">Promotional Demand Surge</label>
              <span className="font-mono text-amber-600 font-bold">+{promoBoost}%</span>
            </div>
            <input
              id="promo-boost-slider"
              type="range"
              min="0"
              max="80"
              value={promoBoost}
              onChange={(e) => handleSliderChange('promoBoostPercent', Number(e.target.value))}
              className="w-full accent-zinc-900 bg-zinc-100 rounded-lg cursor-pointer h-2"
            />
            <p className="text-[10px] text-zinc-400">Simulates demand acceleration from marketing campaigns.</p>
          </div>

          {/* Supplier Lead Time Variance Slider */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <label htmlFor="lead-time-slider" className="text-zinc-700 font-medium">Supplier Lead Time Delay</label>
              <span className="font-mono text-indigo-600 font-bold">+{leadTimeVar} Days</span>
            </div>
            <input
              id="lead-time-slider"
              type="range"
              min="0"
              max="10"
              value={leadTimeVar}
              onChange={(e) => handleSliderChange('leadTimeVarianceDays', Number(e.target.value))}
              className="w-full accent-zinc-900 bg-zinc-100 rounded-lg cursor-pointer h-2"
            />
            <p className="text-[10px] text-zinc-400">Inbound shipment latency from port or manufacturing delays.</p>
          </div>

          {/* Supplier Disruption Probability Slider */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <label htmlFor="disruption-slider" className="text-zinc-700 font-medium">Supplier Disruption Risk</label>
              <span className="font-mono text-rose-600 font-bold">{disruptionProb}%</span>
            </div>
            <input
              id="disruption-slider"
              type="range"
              min="0"
              max="100"
              value={disruptionProb}
              onChange={(e) => handleSliderChange('supplierDisruptionProb', Number(e.target.value))}
              className="w-full accent-rose-500 bg-zinc-100 rounded-lg cursor-pointer h-2"
            />
            <p className="text-[10px] text-zinc-400">Probability of partial inbound PO cancellations.</p>
          </div>

          {/* Weather Disruption Toggle */}
          <div className="flex items-center justify-between p-3.5 bg-zinc-50 rounded-2xl border border-zinc-200">
            <div className="flex items-center space-x-2.5">
              <CloudLightning className="w-4 h-4 text-cyan-600" />
              <div>
                <p className="text-xs font-semibold text-zinc-900">Weather Disruption Event</p>
                <p className="text-[10px] text-zinc-400">Regional storm closure (Days 12–20)</p>
              </div>
            </div>
            <button
              onClick={() => handleSliderChange('weatherDisruption', !weatherToggle)}
              className={`w-11 h-6 flex items-center rounded-full p-1 transition-colors ${
                weatherToggle ? 'bg-zinc-900 justify-end' : 'bg-zinc-200 justify-start'
              }`}
            >
              <span className="w-4 h-4 rounded-full bg-white shadow-md" />
            </button>
          </div>

          {/* Scenario Financial Summary Scorecard */}
          <div className="bg-zinc-50 rounded-2xl p-4 border border-zinc-200/80 space-y-3">
            <h4 className="text-[10px] uppercase tracking-widest text-zinc-400 font-bold">Projected Financial Impact</h4>
            <div className="grid grid-cols-2 gap-2 text-xs font-sans">
              <div>
                <span className="text-[10px] text-zinc-400 block uppercase tracking-wider font-bold">Revenue</span>
                <span className="text-emerald-600 font-bold text-sm">{formatCurrency(activeScenario.projectedRevenue)}</span>
              </div>
              <div>
                <span className="text-[10px] text-zinc-400 block uppercase tracking-wider font-bold">Stockout Risk Loss</span>
                <span className="text-rose-600 font-bold text-sm">{formatCurrency(activeScenario.projectedStockoutLoss)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Chart Panel */}
        <div className="lg:col-span-2 bg-white border border-zinc-200/80 rounded-[32px] p-6 shadow-sm flex flex-col justify-between space-y-6">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-sm font-bold text-zinc-900">30-Day Simulated Demand vs Fulfillment Capacity</h3>
                <p className="text-xs text-zinc-400">Comparing baseline curve against active parameter scenario</p>
              </div>
              <span className="flex items-center text-xs text-amber-700 bg-amber-50 border border-amber-200 px-3 py-1 rounded-full font-medium">
                <TrendingUp className="w-3.5 h-3.5 mr-1" /> Peak Demand Day 14
              </span>
            </div>

            {/* Recharts Area Chart */}
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={forecastData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="baselineGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="scenarioGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e4e4e7" />
                  <XAxis dataKey="day" stroke="#71717a" fontSize={10} tickLine={false} />
                  <YAxis stroke="#71717a" fontSize={10} tickLine={false} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e4e4e7', borderRadius: '16px', fontSize: '12px', color: '#18181b', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}
                  />
                  <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                  <Area type="monotone" dataKey="Baseline" stroke="#3b82f6" fillOpacity={1} fill="url(#baselineGrad)" strokeWidth={2} />
                  <Area type="monotone" dataKey="SimulatedScenario" stroke="#f59e0b" fillOpacity={1} fill="url(#scenarioGrad)" strokeWidth={2} />
                  <Area type="step" dataKey="MaxFulfillmentCapacity" stroke="#f43f5e" fillOpacity={0} strokeDasharray="4 4" strokeWidth={1.5} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Node Capacity Utilization Breakdown Chart */}
          <div className="pt-4 border-t border-zinc-100">
            <h4 className="text-xs font-bold text-zinc-900 mb-3">Multi-Node Capacity Storage Stress Test</h4>
            <div className="h-40 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={nodeCapacityData} margin={{ top: 0, right: 10, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e4e4e7" />
                  <XAxis dataKey="nodeName" stroke="#71717a" fontSize={10} />
                  <YAxis stroke="#71717a" fontSize={10} />
                  <Tooltip contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e4e4e7', borderRadius: '16px', fontSize: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }} />
                  <Bar dataKey="UsedCapacity" stackId="a" fill="#18181b" />
                  <Bar dataKey="RemainingCapacity" stackId="a" fill="#e4e4e7" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
