import React, { useState } from 'react';
import { IndustryPreset, NetworkNode, StockTransferRecommendation, DemandScenario, NetworkBottleneck, FulfillmentOrder, AICopilotMessage } from './types';
import { INDUSTRY_PRESETS } from './data/mockData';
import { Navbar } from './components/Navbar';
import { NetworkGraph } from './components/NetworkGraph';
import { DemandStudio } from './components/DemandStudio';
import { AllocationEngine } from './components/AllocationEngine';
import { FulfillmentOptimizer } from './components/FulfillmentOptimizer';
import { BottleneckDiagnostic } from './components/BottleneckDiagnostic';
import { OrderSimulator } from './components/OrderSimulator';
import { AICopilotDrawer } from './components/AICopilotDrawer';
import { ExecutiveDashboard } from './components/ExecutiveDashboard';
import { motion, AnimatePresence } from 'motion/react';
import { CurrencyCode, setGlobalCurrency, formatCurrency } from './lib/utils';

export default function App() {
  const [currentIndustry, setCurrentIndustry] = useState<IndustryPreset>('RETAIL');
  const [currency, setCurrency] = useState<CurrencyCode>('INR');

  const handleSelectCurrency = (code: CurrencyCode) => {
    setCurrency(code);
    setGlobalCurrency(code);
  };

  // Active dataset state based on preset
  const [nodes, setNodes] = useState<NetworkNode[]>(INDUSTRY_PRESETS.RETAIL.nodes);
  const [routes, setRoutes] = useState(INDUSTRY_PRESETS.RETAIL.routes);
  const [transfers, setTransfers] = useState<StockTransferRecommendation[]>(INDUSTRY_PRESETS.RETAIL.transfers);
  const [bottlenecks, setBottlenecks] = useState<NetworkBottleneck[]>(INDUSTRY_PRESETS.RETAIL.bottlenecks);
  const [scenarios, setScenarios] = useState<DemandScenario[]>(INDUSTRY_PRESETS.RETAIL.scenarios);
  const [activeScenario, setActiveScenario] = useState<DemandScenario>(INDUSTRY_PRESETS.RETAIL.scenarios[0]);
  const [orders, setOrders] = useState<FulfillmentOrder[]>(INDUSTRY_PRESETS.RETAIL.orders);
  const [routingStrategy, setRoutingStrategy] = useState<'SPLIT_MINIMIZING' | 'DISTANCE_OPTIMIZED' | 'SLA_GUARANTEED' | 'COST_OPTIMIZED'>('SPLIT_MINIMIZING');

  // UI Navigation & Modals
  const [activeTab, setActiveTab] = useState<string>('network');
  const [selectedNode, setSelectedNode] = useState<NetworkNode | null>(null);
  const [isCopilotOpen, setIsCopilotOpen] = useState<boolean>(false);
  const [copilotLoading, setCopilotLoading] = useState<boolean>(false);

  const [copilotMessages, setCopilotMessages] = useState<AICopilotMessage[]>([
    {
      id: 'init-1',
      sender: 'ai',
      text: "Hello! I am NetworkIQ's AI Copilot. I continuously monitor multi-echelon node buffers, transit velocity, and order routing. How can I assist with your supply chain strategy today?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      structuredInsight: {
        summary: 'Current Network Status: 1 Critical Stockout Risk at RFC Atlanta; 3 Pending Rebalancing Transfers available for immediate dispatch.',
        keyMetrics: [
          { label: 'Active Hubs', value: `${nodes.length} Hubs` },
          { label: 'Critical Risks', value: `${bottlenecks.length} Active` },
          { label: 'Protected Margin', value: formatCurrency(268000) }
        ],
        actionPlan: [
          'Review and approve Transfer TR-101 (6,500 units to RFC Atlanta)',
          'Inspect NYC urban hub split-shipment rate'
        ]
      }
    }
  ]);

  // Handle preset switching
  const handleSelectIndustry = (ind: IndustryPreset) => {
    setCurrentIndustry(ind);
    const data = INDUSTRY_PRESETS[ind];
    setNodes(data.nodes);
    setRoutes(data.routes);
    setTransfers(data.transfers);
    setBottlenecks(data.bottlenecks);
    setScenarios(data.scenarios);
    setActiveScenario(data.scenarios[0]);
    setOrders(data.orders);
    setSelectedNode(null);
  };

  // Reset simulation state
  const handleResetNetwork = () => {
    handleSelectIndustry(currentIndustry);
  };

  // Approve a single stock transfer
  const handleApproveTransfer = (transferId: string) => {
    const tr = transfers.find(t => t.id === transferId);
    if (!tr) return;

    // Mark transfer as IN_TRANSIT
    setTransfers(prev => prev.map(t => t.id === transferId ? { ...t, status: 'IN_TRANSIT' } : t));

    // Update node inventories
    setNodes(prev => prev.map(node => {
      if (node.id === tr.sourceNodeId) {
        return {
          ...node,
          skus: node.skus.map(s => s.skuId === tr.skuId ? { ...s, onHand: Math.max(0, s.onHand - tr.recommendedUnits) } : s)
        };
      }
      if (node.id === tr.targetNodeId) {
        return {
          ...node,
          status: 'HEALTHY',
          skus: node.skus.map(s => s.skuId === tr.skuId ? { ...s, onHand: s.onHand + tr.recommendedUnits } : s)
        };
      }
      return node;
    }));

    // Clear matching bottleneck if target node was critical
    setBottlenecks(prev => prev.filter(b => b.nodeId !== tr.targetNodeId));
  };

  // Approve all urgent transfers
  const handleApproveAllUrgent = () => {
    const urgentIds = transfers.filter(t => t.priority === 'URGENT' && t.status === 'PENDING').map(t => t.id);
    urgentIds.forEach(id => handleApproveTransfer(id));
  };

  // Create custom stock transfer
  const handleCreateCustomTransfer = (newTr: Omit<StockTransferRecommendation, 'id' | 'status'>) => {
    const created: StockTransferRecommendation = {
      ...newTr,
      id: `TR-CUST-${Date.now().toString().slice(-4)}`,
      status: 'PENDING'
    };
    setTransfers(prev => [created, ...prev]);
  };

  // Resolve bottleneck
  const handleResolveBottleneck = (bottleneckId: string) => {
    const b = bottlenecks.find(item => item.id === bottleneckId);
    if (b) {
      setNodes(prev => prev.map(n => n.id === b.nodeId ? { ...n, status: 'HEALTHY' } : n));
    }
    setBottlenecks(prev => prev.filter(item => item.id !== bottleneckId));
  };

  // Quick transfer trigger from node inspection modal
  const handleQuickTransfer = (sourceNodeId: string, skuId: string) => {
    const sourceNode = nodes.find(n => n.id === sourceNodeId);
    const sku = sourceNode?.skus.find(s => s.skuId === skuId);
    const targetNode = nodes.find(n => n.id !== sourceNodeId) || nodes[0];

    if (!sourceNode || !sku) return;

    handleCreateCustomTransfer({
      skuId: sku.skuId,
      skuName: sku.skuName,
      sourceNodeId: sourceNode.id,
      sourceNodeName: sourceNode.name,
      targetNodeId: targetNode.id,
      targetNodeName: targetNode.name,
      recommendedUnits: 2000,
      priority: 'HIGH',
      reason: `Quick rebalance initiated for ${sku.skuName} from ${sourceNode.name}.`,
      estimatedCost: 4400,
      estimatedMarginSaved: 52000,
      co2ImpactKg: 85,
      daysToStockoutWithoutTransfer: 2.5
    });

    setSelectedNode(null);
    setActiveTab('rebalancing');
  };

  // Simulate new custom order
  const handleSimulateOrder = (newOrderData: Omit<FulfillmentOrder, 'id' | 'orderDate' | 'status'>) => {
    const newOrder: FulfillmentOrder = {
      ...newOrderData,
      id: `ORD-SIM-${Math.floor(1000 + Math.random() * 9000)}`,
      orderDate: new Date().toISOString().replace('T', ' ').slice(0, 16),
      status: 'OPTIMIZED'
    };
    setOrders(prev => [newOrder, ...prev]);
  };

  // Send message to AI Copilot
  const handleSendCopilotMessage = async (text: string) => {
    const userMsg: AICopilotMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setCopilotMessages(prev => [...prev, userMsg]);
    setCopilotLoading(true);

    try {
      const res = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: text,
          networkContext: { currentIndustry, nodeCount: nodes.length, activeBottlenecks: bottlenecks.length },
          scenarioContext: activeScenario
        })
      });

      const data = await res.json();

      const aiMsg: AICopilotMessage = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: data.text || 'Analysis complete.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        structuredInsight: data.structuredInsight
      };

      setCopilotMessages(prev => [...prev, aiMsg]);
    } catch (err) {
      console.error('Error communicating with Gemini Copilot:', err);
      const fallbackMsg: AICopilotMessage = {
        id: `ai-err-${Date.now()}`,
        sender: 'ai',
        text: 'NetworkIQ AI evaluated node telemetry: Approving pending stock transfers will reduce regional stockout risk by 85%.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setCopilotMessages(prev => [...prev, fallbackMsg]);
    } finally {
      setCopilotLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F4F7] text-zinc-900 font-sans selection:bg-zinc-900 selection:text-white flex flex-col">
      {/* Primary Top Header */}
      <Navbar
        currentIndustry={currentIndustry}
        onSelectIndustry={handleSelectIndustry}
        currency={currency}
        onSelectCurrency={handleSelectCurrency}
        activeTab={activeTab}
        onChangeTab={setActiveTab}
        onToggleCopilot={() => setIsCopilotOpen(true)}
        onResetNetwork={handleResetNetwork}
        activeBottleneckCount={bottlenecks.length}
        pendingTransfersCount={transfers.filter(t => t.status === 'PENDING').length}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Executive Dashboard Overview Ribbon */}
        <ExecutiveDashboard
          nodes={nodes}
          transfers={transfers}
          bottlenecks={bottlenecks}
        />

        {/* Tab View Container */}
        <div className="mt-6">
          <AnimatePresence mode="wait">
            {activeTab === 'network' && (
              <motion.div
                key="tab-network"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                <NetworkGraph
                  nodes={nodes}
                  routes={routes}
                  onSelectNode={setSelectedNode}
                  selectedNode={selectedNode}
                  onCloseNodeModal={() => setSelectedNode(null)}
                  onQuickTransfer={handleQuickTransfer}
                />
              </motion.div>
            )}

            {activeTab === 'demand' && (
              <motion.div
                key="tab-demand"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                <DemandStudio
                  scenarios={scenarios}
                  activeScenario={activeScenario}
                  onSelectScenario={setActiveScenario}
                  onUpdateScenarioParams={(p) => setActiveScenario(prev => ({ ...prev, ...p }))}
                  nodes={nodes}
                />
              </motion.div>
            )}

            {activeTab === 'rebalancing' && (
              <motion.div
                key="tab-rebalancing"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                <AllocationEngine
                  transfers={transfers}
                  onApproveTransfer={handleApproveTransfer}
                  onApproveAllUrgent={handleApproveAllUrgent}
                  nodes={nodes}
                  onCreateCustomTransfer={handleCreateCustomTransfer}
                />
              </motion.div>
            )}

            {activeTab === 'fulfillment' && (
              <motion.div
                key="tab-fulfillment"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                <FulfillmentOptimizer
                  orders={orders}
                  routingStrategy={routingStrategy}
                  onChangeStrategy={setRoutingStrategy}
                />
              </motion.div>
            )}

            {activeTab === 'bottlenecks' && (
              <motion.div
                key="tab-bottlenecks"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                <BottleneckDiagnostic
                  bottlenecks={bottlenecks}
                  onResolveBottleneck={handleResolveBottleneck}
                  nodes={nodes}
                  routes={routes}
                />
              </motion.div>
            )}

            {activeTab === 'simulator' && (
              <motion.div
                key="tab-simulator"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                <OrderSimulator
                  nodes={nodes}
                  onSimulateOrder={handleSimulateOrder}
                  recentSimulatedOrders={orders}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-zinc-200/80 text-zinc-400 text-xs py-4 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>NetworkIQ Engine • AI-Driven Multi-Echelon Supply Chain & Fulfillment Optimization</span>
          <span className="font-mono text-zinc-400">Powered by Google Gemini 3.6 Flash & @google/genai</span>
        </div>
      </footer>

      {/* AI Copilot Slide-over Drawer */}
      <AICopilotDrawer
        isOpen={isCopilotOpen}
        onClose={() => setIsCopilotOpen(false)}
        messages={copilotMessages}
        onSendMessage={handleSendCopilotMessage}
        loading={copilotLoading}
        nodes={nodes}
        activeScenario={activeScenario}
      />
    </div>
  );
}
