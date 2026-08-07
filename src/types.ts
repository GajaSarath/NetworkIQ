export type NodeTier = 'CDC' | 'RFC' | 'LMF' | 'RETAIL';

export interface LocationCoordinates {
  x: number; // Percentage on canvas 0-100
  y: number; // Percentage on canvas 0-100
  lat: number;
  lng: number;
  city: string;
  region: string;
}

export interface SKUInventory {
  skuId: string;
  skuName: string;
  category: string;
  unitCost: number;
  unitPrice: number;
  onHand: number;
  allocated: number;
  safetyStock: number;
  maxCapacity: number;
  reorderPoint: number;
  leadTimeDays: number;
  dailyDemand: number;
  predictedDemand30d: number;
}

export interface NetworkNode {
  id: string;
  name: string;
  tier: NodeTier;
  location: LocationCoordinates;
  status: 'HEALTHY' | 'WARNING' | 'CRITICAL' | 'OVERSTOCKED';
  totalCapacity: number; // total storage units
  usedCapacity: number;
  skus: SKUInventory[];
  processingCostPerUnit: number;
  fulfillmentSlaHours: number;
  connectedNodeIds: string[]; // downstream / upstream IDs
}

export interface TransitRoute {
  id: string;
  sourceNodeId: string;
  targetNodeId: string;
  distanceKm: number;
  standardLeadDays: number;
  expressLeadDays: number;
  standardCostPerUnit: number;
  expressCostPerUnit: number;
  co2PerUnitKm: number; // kg CO2
  activeShipmentsCount: number;
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH';
}

export interface StockTransferRecommendation {
  id: string;
  skuId: string;
  skuName: string;
  sourceNodeId: string;
  sourceNodeName: string;
  targetNodeId: string;
  targetNodeName: string;
  recommendedUnits: number;
  priority: 'URGENT' | 'HIGH' | 'MEDIUM' | 'ROUTINE';
  reason: string;
  estimatedCost: number;
  estimatedMarginSaved: number;
  co2ImpactKg: number;
  daysToStockoutWithoutTransfer: number;
  status: 'PENDING' | 'APPROVED' | 'IN_TRANSIT' | 'REJECTED';
}

export interface DemandScenario {
  id: string;
  name: string;
  description: string;
  promoBoostPercent: number;
  leadTimeVarianceDays: number;
  macroInflationPercent: number;
  supplierDisruptionProb: number; // 0-100%
  weatherDisruption: boolean;
  projectedRevenue: number;
  projectedHoldingCost: number;
  projectedStockoutLoss: number;
}

export interface FulfillmentOrder {
  id: string;
  customerZip: string;
  customerRegion: string;
  orderDate: string;
  items: {
    skuId: string;
    skuName: string;
    quantity: number;
  }[];
  fulfilledByNodes: {
    nodeId: string;
    nodeName: string;
    skuId: string;
    quantity: number;
  }[];
  isSplitShipment: boolean;
  totalDistanceKm: number;
  totalCost: number;
  deliveredSlaHours: number;
  status: 'OPTIMIZED' | 'PROCESSING' | 'SHIPPED';
}

export interface NetworkBottleneck {
  id: string;
  nodeId: string;
  nodeName: string;
  severity: 'CRITICAL' | 'HIGH' | 'MODERATE';
  title: string;
  description: string;
  impactedSkus: string[];
  financialRiskAmount: number;
  suggestedAction: string;
  category: 'CAPACITY' | 'STOCKOUT' | 'LEAD_TIME' | 'SPLIT_SHIPMENT';
}

export interface AICopilotMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  structuredInsight?: {
    summary: string;
    keyMetrics?: { label: string; value: string; change?: string }[];
    actionPlan?: string[];
    recommendedTransfers?: Partial<StockTransferRecommendation>[];
  };
}

export type IndustryPreset = 'RETAIL' | 'ELECTRONICS' | 'PHARMA';
