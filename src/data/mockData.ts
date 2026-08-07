import { NetworkNode, TransitRoute, StockTransferRecommendation, DemandScenario, NetworkBottleneck, FulfillmentOrder, IndustryPreset } from '../types';

export const INDUSTRY_PRESETS: Record<IndustryPreset, {
  name: string;
  tagline: string;
  nodes: NetworkNode[];
  routes: TransitRoute[];
  transfers: StockTransferRecommendation[];
  bottlenecks: NetworkBottleneck[];
  scenarios: DemandScenario[];
  orders: FulfillmentOrder[];
}> = {
  RETAIL: {
    name: 'Omnichannel Fast-Retail',
    tagline: 'High-velocity apparel & consumer goods network across US East, Central, and West regions.',
    nodes: [
      {
        id: 'CDC-WEST',
        name: 'CDC Reno (West DC)',
        tier: 'CDC',
        location: { x: 18, y: 35, lat: 39.5296, lng: -119.8138, city: 'Reno', region: 'West' },
        status: 'HEALTHY',
        totalCapacity: 500000,
        usedCapacity: 385000,
        processingCostPerUnit: 1.2,
        fulfillmentSlaHours: 48,
        connectedNodeIds: ['RFC-CALI', 'RFC-PACIFIC', 'LMF-SEATTLE'],
        skus: [
          { skuId: 'SKU-A101', skuName: 'Eco-Dry Performance Hoodie', category: 'Apparel', unitCost: 18, unitPrice: 65, onHand: 42000, allocated: 8000, safetyStock: 10000, maxCapacity: 80000, reorderPoint: 15000, leadTimeDays: 5, dailyDemand: 1200, predictedDemand30d: 42000 },
          { skuId: 'SKU-A102', skuName: 'Ultra-Comfort Trail Sneakers', category: 'Footwear', unitCost: 32, unitPrice: 110, onHand: 28000, allocated: 6000, safetyStock: 8000, maxCapacity: 50000, reorderPoint: 10000, leadTimeDays: 7, dailyDemand: 900, predictedDemand30d: 31000 },
          { skuId: 'SKU-A103', skuName: 'Smart-Fit Compression Tights', category: 'Apparel', unitCost: 12, unitPrice: 48, onHand: 15000, allocated: 5000, safetyStock: 6000, maxCapacity: 40000, reorderPoint: 8000, leadTimeDays: 4, dailyDemand: 800, predictedDemand30d: 26000 },
          { skuId: 'SKU-A104', skuName: 'Waterproof Thermal Parka', category: 'Outerwear', unitCost: 55, unitPrice: 189, onHand: 8500, allocated: 2000, safetyStock: 3000, maxCapacity: 20000, reorderPoint: 4000, leadTimeDays: 10, dailyDemand: 350, predictedDemand30d: 12000 }
        ]
      },
      {
        id: 'CDC-EAST',
        name: 'CDC Memphis (East DC)',
        tier: 'CDC',
        location: { x: 62, y: 55, lat: 35.1495, lng: -90.049, city: 'Memphis', region: 'Central-East' },
        status: 'WARNING',
        totalCapacity: 650000,
        usedCapacity: 590000,
        processingCostPerUnit: 1.1,
        fulfillmentSlaHours: 36,
        connectedNodeIds: ['RFC-ATL', 'RFC-NY', 'LMF-CHI', 'RETAIL-MIA'],
        skus: [
          { skuId: 'SKU-A101', skuName: 'Eco-Dry Performance Hoodie', category: 'Apparel', unitCost: 18, unitPrice: 65, onHand: 8200, allocated: 7500, safetyStock: 12000, maxCapacity: 90000, reorderPoint: 18000, leadTimeDays: 6, dailyDemand: 2100, predictedDemand30d: 68000 },
          { skuId: 'SKU-A102', skuName: 'Ultra-Comfort Trail Sneakers', category: 'Footwear', unitCost: 32, unitPrice: 110, onHand: 19000, allocated: 8000, safetyStock: 10000, maxCapacity: 60000, reorderPoint: 12000, leadTimeDays: 7, dailyDemand: 1400, predictedDemand30d: 45000 },
          { skuId: 'SKU-A103', skuName: 'Smart-Fit Compression Tights', category: 'Apparel', unitCost: 12, unitPrice: 48, onHand: 34000, allocated: 6000, safetyStock: 7000, maxCapacity: 50000, reorderPoint: 9000, leadTimeDays: 4, dailyDemand: 1100, predictedDemand30d: 36000 },
          { skuId: 'SKU-A104', skuName: 'Waterproof Thermal Parka', category: 'Outerwear', unitCost: 55, unitPrice: 189, onHand: 2400, allocated: 2100, safetyStock: 3500, maxCapacity: 25000, reorderPoint: 5000, leadTimeDays: 9, dailyDemand: 550, predictedDemand30d: 18000 }
        ]
      },
      {
        id: 'RFC-CALI',
        name: 'RFC Ontario (SoCal Hub)',
        tier: 'RFC',
        location: { x: 22, y: 58, lat: 34.0633, lng: -117.6509, city: 'Ontario', region: 'West' },
        status: 'HEALTHY',
        totalCapacity: 180000,
        usedCapacity: 125000,
        processingCostPerUnit: 1.8,
        fulfillmentSlaHours: 24,
        connectedNodeIds: ['LMF-LAX', 'RETAIL-SD'],
        skus: [
          { skuId: 'SKU-A101', skuName: 'Eco-Dry Performance Hoodie', category: 'Apparel', unitCost: 18, unitPrice: 65, onHand: 14500, allocated: 3200, safetyStock: 4000, maxCapacity: 25000, reorderPoint: 5000, leadTimeDays: 2, dailyDemand: 650, predictedDemand30d: 21000 },
          { skuId: 'SKU-A102', skuName: 'Ultra-Comfort Trail Sneakers', category: 'Footwear', unitCost: 32, unitPrice: 110, onHand: 9200, allocated: 2100, safetyStock: 3000, maxCapacity: 18000, reorderPoint: 4000, leadTimeDays: 3, dailyDemand: 450, predictedDemand30d: 14000 },
          { skuId: 'SKU-A103', skuName: 'Smart-Fit Compression Tights', category: 'Apparel', unitCost: 12, unitPrice: 48, onHand: 8100, allocated: 1500, safetyStock: 2500, maxCapacity: 15000, reorderPoint: 3000, leadTimeDays: 2, dailyDemand: 380, predictedDemand30d: 12000 },
          { skuId: 'SKU-A104', skuName: 'Waterproof Thermal Parka', category: 'Outerwear', unitCost: 55, unitPrice: 189, onHand: 1800, allocated: 400, safetyStock: 800, maxCapacity: 6000, reorderPoint: 1000, leadTimeDays: 4, dailyDemand: 90, predictedDemand30d: 3000 }
        ]
      },
      {
        id: 'RFC-ATL',
        name: 'RFC Atlanta (Southeast Hub)',
        tier: 'RFC',
        location: { x: 74, y: 68, lat: 33.749, lng: -84.388, city: 'Atlanta', region: 'Southeast' },
        status: 'CRITICAL',
        totalCapacity: 220000,
        usedCapacity: 215000,
        processingCostPerUnit: 1.6,
        fulfillmentSlaHours: 24,
        connectedNodeIds: ['LMF-ATL-URBAN', 'RETAIL-MIA'],
        skus: [
          { skuId: 'SKU-A101', skuName: 'Eco-Dry Performance Hoodie', category: 'Apparel', unitCost: 18, unitPrice: 65, onHand: 1100, allocated: 1050, safetyStock: 5000, maxCapacity: 30000, reorderPoint: 6000, leadTimeDays: 3, dailyDemand: 850, predictedDemand30d: 27000 },
          { skuId: 'SKU-A102', skuName: 'Ultra-Comfort Trail Sneakers', category: 'Footwear', unitCost: 32, unitPrice: 110, onHand: 3100, allocated: 2800, safetyStock: 4000, maxCapacity: 20000, reorderPoint: 5000, leadTimeDays: 3, dailyDemand: 520, predictedDemand30d: 17000 },
          { skuId: 'SKU-A103', skuName: 'Smart-Fit Compression Tights', category: 'Apparel', unitCost: 12, unitPrice: 48, onHand: 18500, allocated: 2000, safetyStock: 3000, maxCapacity: 20000, reorderPoint: 4000, leadTimeDays: 2, dailyDemand: 420, predictedDemand30d: 13500 },
          { skuId: 'SKU-A104', skuName: 'Waterproof Thermal Parka', category: 'Outerwear', unitCost: 55, unitPrice: 189, onHand: 420, allocated: 390, safetyStock: 1000, maxCapacity: 8000, reorderPoint: 1500, leadTimeDays: 5, dailyDemand: 180, predictedDemand30d: 5800 }
        ]
      },
      {
        id: 'LMF-CHI',
        name: 'LMF Chicago Metro Hub',
        tier: 'LMF',
        location: { x: 58, y: 38, lat: 41.8781, lng: -87.6298, city: 'Chicago', region: 'Midwest' },
        status: 'HEALTHY',
        totalCapacity: 60000,
        usedCapacity: 41000,
        processingCostPerUnit: 2.8,
        fulfillmentSlaHours: 4,
        connectedNodeIds: ['RETAIL-CHI-FLAGSHIP'],
        skus: [
          { skuId: 'SKU-A101', skuName: 'Eco-Dry Performance Hoodie', category: 'Apparel', unitCost: 18, unitPrice: 65, onHand: 4800, allocated: 1200, safetyStock: 1500, maxCapacity: 10000, reorderPoint: 2000, leadTimeDays: 1, dailyDemand: 310, predictedDemand30d: 9500 },
          { skuId: 'SKU-A102', skuName: 'Ultra-Comfort Trail Sneakers', category: 'Footwear', unitCost: 32, unitPrice: 110, onHand: 3200, allocated: 800, safetyStock: 1000, maxCapacity: 8000, reorderPoint: 1500, leadTimeDays: 1, dailyDemand: 220, predictedDemand30d: 6800 },
          { skuId: 'SKU-A103', skuName: 'Smart-Fit Compression Tights', category: 'Apparel', unitCost: 12, unitPrice: 48, onHand: 5100, allocated: 900, safetyStock: 1200, maxCapacity: 9000, reorderPoint: 1800, leadTimeDays: 1, dailyDemand: 240, predictedDemand30d: 7400 },
          { skuId: 'SKU-A104', skuName: 'Waterproof Thermal Parka', category: 'Outerwear', unitCost: 55, unitPrice: 189, onHand: 1100, allocated: 300, safetyStock: 400, maxCapacity: 3000, reorderPoint: 500, leadTimeDays: 2, dailyDemand: 80, predictedDemand30d: 2500 }
        ]
      },
      {
        id: 'LMF-NYC',
        name: 'LMF Brooklyn Urban Hub',
        tier: 'LMF',
        location: { x: 86, y: 36, lat: 40.6782, lng: -73.9442, city: 'New York', region: 'Northeast' },
        status: 'WARNING',
        totalCapacity: 80000,
        usedCapacity: 76000,
        processingCostPerUnit: 3.4,
        fulfillmentSlaHours: 2,
        connectedNodeIds: ['RETAIL-NYC-5TH'],
        skus: [
          { skuId: 'SKU-A101', skuName: 'Eco-Dry Performance Hoodie', category: 'Apparel', unitCost: 18, unitPrice: 65, onHand: 1200, allocated: 1150, safetyStock: 2500, maxCapacity: 15000, reorderPoint: 3000, leadTimeDays: 1, dailyDemand: 520, predictedDemand30d: 16500 },
          { skuId: 'SKU-A102', skuName: 'Ultra-Comfort Trail Sneakers', category: 'Footwear', unitCost: 32, unitPrice: 110, onHand: 2100, allocated: 1800, safetyStock: 2000, maxCapacity: 12000, reorderPoint: 2500, leadTimeDays: 1, dailyDemand: 380, predictedDemand30d: 12000 },
          { skuId: 'SKU-A103', skuName: 'Smart-Fit Compression Tights', category: 'Apparel', unitCost: 12, unitPrice: 48, onHand: 6400, allocated: 1200, safetyStock: 1800, maxCapacity: 12000, reorderPoint: 2200, leadTimeDays: 1, dailyDemand: 310, predictedDemand30d: 9600 },
          { skuId: 'SKU-A104', skuName: 'Waterproof Thermal Parka', category: 'Outerwear', unitCost: 55, unitPrice: 189, onHand: 850, allocated: 720, safetyStock: 800, maxCapacity: 4000, reorderPoint: 1000, leadTimeDays: 2, dailyDemand: 140, predictedDemand30d: 4500 }
        ]
      }
    ],
    routes: [
      { id: 'R1', sourceNodeId: 'CDC-WEST', targetNodeId: 'RFC-CALI', distanceKm: 820, standardLeadDays: 2, expressLeadDays: 1, standardCostPerUnit: 1.4, expressCostPerUnit: 3.2, co2PerUnitKm: 0.00012, activeShipmentsCount: 4, riskLevel: 'LOW' },
      { id: 'R2', sourceNodeId: 'CDC-WEST', targetNodeId: 'RFC-ATL', distanceKm: 3400, standardLeadDays: 5, expressLeadDays: 2, standardCostPerUnit: 3.8, expressCostPerUnit: 9.5, co2PerUnitKm: 0.00048, activeShipmentsCount: 8, riskLevel: 'HIGH' },
      { id: 'R3', sourceNodeId: 'CDC-EAST', targetNodeId: 'RFC-ATL', distanceKm: 620, standardLeadDays: 1, expressLeadDays: 1, standardCostPerUnit: 0.9, expressCostPerUnit: 2.1, co2PerUnitKm: 0.00009, activeShipmentsCount: 6, riskLevel: 'LOW' },
      { id: 'R4', sourceNodeId: 'CDC-EAST', targetNodeId: 'LMF-CHI', distanceKm: 850, standardLeadDays: 2, expressLeadDays: 1, standardCostPerUnit: 1.2, expressCostPerUnit: 2.8, co2PerUnitKm: 0.00011, activeShipmentsCount: 3, riskLevel: 'LOW' },
      { id: 'R5', sourceNodeId: 'CDC-EAST', targetNodeId: 'LMF-NYC', distanceKm: 1520, standardLeadDays: 3, expressLeadDays: 1, standardCostPerUnit: 2.1, expressCostPerUnit: 5.4, co2PerUnitKm: 0.00021, activeShipmentsCount: 7, riskLevel: 'MEDIUM' },
      { id: 'R6', sourceNodeId: 'RFC-CALI', targetNodeId: 'LMF-NYC', distanceKm: 4200, standardLeadDays: 6, expressLeadDays: 2, standardCostPerUnit: 4.5, expressCostPerUnit: 11.2, co2PerUnitKm: 0.00055, activeShipmentsCount: 2, riskLevel: 'HIGH' }
    ],
    transfers: [
      {
        id: 'TR-101',
        skuId: 'SKU-A101',
        skuName: 'Eco-Dry Performance Hoodie',
        sourceNodeId: 'CDC-WEST',
        sourceNodeName: 'CDC Reno (West DC)',
        targetNodeId: 'RFC-ATL',
        targetNodeName: 'RFC Atlanta (Southeast Hub)',
        recommendedUnits: 6500,
        priority: 'URGENT',
        reason: 'RFC Atlanta on-hand inventory (1,100 units) will breach zero stock in 1.3 days due to 850 daily demand surge.',
        estimatedCost: 14300,
        estimatedMarginSaved: 182000,
        co2ImpactKg: 312,
        daysToStockoutWithoutTransfer: 1.3,
        status: 'PENDING'
      },
      {
        id: 'TR-102',
        skuId: 'SKU-A101',
        skuName: 'Eco-Dry Performance Hoodie',
        sourceNodeId: 'CDC-WEST',
        sourceNodeName: 'CDC Reno (West DC)',
        targetNodeId: 'LMF-NYC',
        targetNodeName: 'LMF Brooklyn Urban Hub',
        recommendedUnits: 3500,
        priority: 'HIGH',
        reason: 'NYC urban hub stockout risk within 2.3 days due to high local delivery velocity.',
        estimatedCost: 7350,
        estimatedMarginSaved: 98000,
        co2ImpactKg: 245,
        daysToStockoutWithoutTransfer: 2.3,
        status: 'PENDING'
      },
      {
        id: 'TR-103',
        skuId: 'SKU-A104',
        skuName: 'Waterproof Thermal Parka',
        sourceNodeId: 'CDC-WEST',
        sourceNodeName: 'CDC Reno (West DC)',
        targetNodeId: 'CDC-EAST',
        targetNodeName: 'CDC Memphis (East DC)',
        recommendedUnits: 2000,
        priority: 'HIGH',
        reason: 'CDC Memphis is 87% allocated for Parkas; Eastern cold wave incoming.',
        estimatedCost: 6800,
        estimatedMarginSaved: 124000,
        co2ImpactKg: 190,
        daysToStockoutWithoutTransfer: 4.1,
        status: 'PENDING'
      }
    ],
    bottlenecks: [
      {
        id: 'BNK-01',
        nodeId: 'RFC-ATL',
        nodeName: 'RFC Atlanta (Southeast Hub)',
        severity: 'CRITICAL',
        title: 'Severe Stock Imbalance on Core SKU-A101',
        description: 'On-hand quantity (1,100) is 78% below safety stock (5,000) with 1,050 units already allocated to open orders.',
        impactedSkus: ['SKU-A101', 'SKU-A104'],
        financialRiskAmount: 268000,
        suggestedAction: 'Execute urgent cross-echelon transfer of 6,500 units from CDC Reno via 2-day Express Freight.',
        category: 'STOCKOUT'
      },
      {
        id: 'BNK-02',
        nodeId: 'CDC-EAST',
        nodeName: 'CDC Memphis (East DC)',
        severity: 'HIGH',
        title: 'Capacity Crunch & Backlog at Inbound Bay',
        description: 'Facility storage usage is at 90.7% max threshold. Unloading delays adding +2.5 days to inbound processing.',
        impactedSkus: ['SKU-A101', 'SKU-A102', 'SKU-A103', 'SKU-A104'],
        financialRiskAmount: 145000,
        suggestedAction: 'Re-route 15% of regional inbound shipments directly to RFC Ontario or LMF Chicago.',
        category: 'CAPACITY'
      },
      {
        id: 'BNK-03',
        nodeId: 'LMF-NYC',
        nodeName: 'LMF Brooklyn Urban Hub',
        severity: 'MODERATE',
        title: 'High Split-Shipment Rate in Northeast Orders',
        description: '34.2% of multi-item orders in NYC are split into 2 packages due to local stock gaps on footwear.',
        impactedSkus: ['SKU-A102'],
        financialRiskAmount: 82000,
        suggestedAction: 'Store bundled footwear & apparel safety sets directly in LMF Brooklyn.',
        category: 'SPLIT_SHIPMENT'
      }
    ],
    scenarios: [
      {
        id: 'SCN-BASE',
        name: 'Baseline Operational Demand',
        description: 'Standard historical demand velocity with standard 5-day supplier lead times.',
        promoBoostPercent: 0,
        leadTimeVarianceDays: 0,
        macroInflationPercent: 2.5,
        supplierDisruptionProb: 10,
        weatherDisruption: false,
        projectedRevenue: 4850000,
        projectedHoldingCost: 320000,
        projectedStockoutLoss: 95000
      },
      {
        id: 'SCN-PROMO',
        name: 'Black Friday / Cyber Week Surge (+40% Demand)',
        description: '40% demand surge across apparel & footwear with 2-day lead time delays at major hubs.',
        promoBoostPercent: 40,
        leadTimeVarianceDays: 2,
        macroInflationPercent: 3.0,
        supplierDisruptionProb: 25,
        weatherDisruption: false,
        projectedRevenue: 6420000,
        projectedHoldingCost: 410000,
        projectedStockoutLoss: 580000
      },
      {
        id: 'SCN-DISRUPT',
        name: 'Port Strike & East Coast Storm Crisis',
        description: 'East Coast transit delays (+5 days) and 60% probability of supplier stock hold-ups.',
        promoBoostPercent: -10,
        leadTimeVarianceDays: 5,
        macroInflationPercent: 5.5,
        supplierDisruptionProb: 60,
        weatherDisruption: true,
        projectedRevenue: 3910000,
        projectedHoldingCost: 510000,
        projectedStockoutLoss: 940000
      }
    ],
    orders: [
      {
        id: 'ORD-9081',
        customerZip: '10001',
        customerRegion: 'New York, NY',
        orderDate: '2026-08-07 10:14',
        items: [
          { skuId: 'SKU-A101', skuName: 'Eco-Dry Performance Hoodie', quantity: 2 },
          { skuId: 'SKU-A102', skuName: 'Ultra-Comfort Trail Sneakers', quantity: 1 }
        ],
        fulfilledByNodes: [
          { nodeId: 'LMF-NYC', nodeName: 'LMF Brooklyn Urban Hub', skuId: 'SKU-A101', quantity: 2 },
          { nodeId: 'CDC-EAST', nodeName: 'CDC Memphis (East DC)', skuId: 'SKU-A102', quantity: 1 }
        ],
        isSplitShipment: true,
        totalDistanceKm: 1520,
        totalCost: 14.80,
        deliveredSlaHours: 36,
        status: 'OPTIMIZED'
      },
      {
        id: 'ORD-9082',
        customerZip: '90210',
        customerRegion: 'Los Angeles, CA',
        orderDate: '2026-08-07 10:22',
        items: [
          { skuId: 'SKU-A101', skuName: 'Eco-Dry Performance Hoodie', quantity: 1 },
          { skuId: 'SKU-A103', skuName: 'Smart-Fit Compression Tights', quantity: 2 }
        ],
        fulfilledByNodes: [
          { nodeId: 'RFC-CALI', nodeName: 'RFC Ontario (SoCal Hub)', skuId: 'SKU-A101', quantity: 1 },
          { nodeId: 'RFC-CALI', nodeName: 'RFC Ontario (SoCal Hub)', skuId: 'SKU-A103', quantity: 2 }
        ],
        isSplitShipment: false,
        totalDistanceKm: 75,
        totalCost: 5.20,
        deliveredSlaHours: 24,
        status: 'SHIPPED'
      },
      {
        id: 'ORD-9083',
        customerZip: '30301',
        customerRegion: 'Atlanta, GA',
        orderDate: '2026-08-07 10:35',
        items: [
          { skuId: 'SKU-A101', skuName: 'Eco-Dry Performance Hoodie', quantity: 3 }
        ],
        fulfilledByNodes: [
          { nodeId: 'CDC-EAST', nodeName: 'CDC Memphis (East DC)', skuId: 'SKU-A101', quantity: 3 }
        ],
        isSplitShipment: false,
        totalDistanceKm: 620,
        totalCost: 8.40,
        deliveredSlaHours: 36,
        status: 'PROCESSING'
      }
    ]
  },
  ELECTRONICS: {
    name: 'High-Tech Consumer Electronics',
    tagline: 'High-value component distribution with stringent serial tracking & fast turnover.',
    nodes: [
      {
        id: 'CDC-TAIWAN-IMPORT',
        name: 'CDC Silicon Valley Depot',
        tier: 'CDC',
        location: { x: 20, y: 45, lat: 37.3875, lng: -122.0575, city: 'San Jose', region: 'West Coast' },
        status: 'HEALTHY',
        totalCapacity: 300000,
        usedCapacity: 210000,
        processingCostPerUnit: 3.5,
        fulfillmentSlaHours: 24,
        connectedNodeIds: ['RFC-TEXAS', 'RFC-OHIO'],
        skus: [
          { skuId: 'SKU-E201', skuName: 'Quantum-X M2 Pro Chipset', category: 'Semiconductors', unitCost: 220, unitPrice: 650, onHand: 12000, allocated: 3000, safetyStock: 4000, maxCapacity: 25000, reorderPoint: 5000, leadTimeDays: 12, dailyDemand: 300, predictedDemand30d: 9500 },
          { skuId: 'SKU-E202', skuName: '14" OLED Ultra-Display Panel', category: 'Displays', unitCost: 140, unitPrice: 380, onHand: 8500, allocated: 2200, safetyStock: 3000, maxCapacity: 20000, reorderPoint: 4000, leadTimeDays: 14, dailyDemand: 220, predictedDemand30d: 7000 }
        ]
      },
      {
        id: 'RFC-TEXAS',
        name: 'RFC Austin Tech Hub',
        tier: 'RFC',
        location: { x: 48, y: 72, lat: 30.2672, lng: -97.7431, city: 'Austin', region: 'South' },
        status: 'WARNING',
        totalCapacity: 150000,
        usedCapacity: 138000,
        processingCostPerUnit: 2.9,
        fulfillmentSlaHours: 12,
        connectedNodeIds: [],
        skus: [
          { skuId: 'SKU-E201', skuName: 'Quantum-X M2 Pro Chipset', category: 'Semiconductors', unitCost: 220, unitPrice: 650, onHand: 950, allocated: 900, safetyStock: 2500, maxCapacity: 10000, reorderPoint: 3000, leadTimeDays: 5, dailyDemand: 280, predictedDemand30d: 8800 },
          { skuId: 'SKU-E202', skuName: '14" OLED Ultra-Display Panel', category: 'Displays', unitCost: 140, unitPrice: 380, onHand: 3400, allocated: 1100, safetyStock: 1500, maxCapacity: 8000, reorderPoint: 2000, leadTimeDays: 6, dailyDemand: 150, predictedDemand30d: 4800 }
        ]
      }
    ],
    routes: [
      { id: 'RE1', sourceNodeId: 'CDC-TAIWAN-IMPORT', targetNodeId: 'RFC-TEXAS', distanceKm: 2700, standardLeadDays: 3, expressLeadDays: 1, standardCostPerUnit: 6.5, expressCostPerUnit: 18.0, co2PerUnitKm: 0.0003, activeShipmentsCount: 5, riskLevel: 'MEDIUM' }
    ],
    transfers: [
      {
        id: 'TR-201',
        skuId: 'SKU-E201',
        skuName: 'Quantum-X M2 Pro Chipset',
        sourceNodeId: 'CDC-TAIWAN-IMPORT',
        sourceNodeName: 'CDC Silicon Valley Depot',
        targetNodeId: 'RFC-TEXAS',
        targetNodeName: 'RFC Austin Tech Hub',
        recommendedUnits: 2500,
        priority: 'URGENT',
        reason: 'RFC Austin on-hand chip inventory is 62% below safety threshold with active enterprise manufacturing commitments.',
        estimatedCost: 16250,
        estimatedMarginSaved: 1075000,
        co2ImpactKg: 180,
        daysToStockoutWithoutTransfer: 0.8,
        status: 'PENDING'
      }
    ],
    bottlenecks: [
      {
        id: 'BNK-E1',
        nodeId: 'RFC-TEXAS',
        nodeName: 'RFC Austin Tech Hub',
        severity: 'CRITICAL',
        title: 'Microprocessor Supply Shortage Risk',
        description: 'On-hand stock is 950 units against 900 open order allocations.',
        impactedSkus: ['SKU-E201'],
        financialRiskAmount: 387000,
        suggestedAction: 'Air-freight 2,500 units immediately from Silicon Valley CDC.',
        category: 'STOCKOUT'
      }
    ],
    scenarios: [
      {
        id: 'SCN-E-BASE',
        name: 'Tech Standard Production Cycle',
        description: 'Baseline electronics demand with stable silicon supply chain.',
        promoBoostPercent: 0,
        leadTimeVarianceDays: 0,
        macroInflationPercent: 1.8,
        supplierDisruptionProb: 5,
        weatherDisruption: false,
        projectedRevenue: 8900000,
        projectedHoldingCost: 450000,
        projectedStockoutLoss: 120000
      }
    ],
    orders: [
      {
        id: 'ORD-E101',
        customerZip: '78701',
        customerRegion: 'Austin, TX',
        orderDate: '2026-08-07 09:30',
        items: [
          { skuId: 'SKU-E201', skuName: 'Quantum-X M2 Pro Chipset', quantity: 50 }
        ],
        fulfilledByNodes: [
          { nodeId: 'RFC-TEXAS', nodeName: 'RFC Austin Tech Hub', skuId: 'SKU-E201', quantity: 50 }
        ],
        isSplitShipment: false,
        totalDistanceKm: 15,
        totalCost: 45.00,
        deliveredSlaHours: 12,
        status: 'SHIPPED'
      }
    ]
  },
  PHARMA: {
    name: 'Cold-Chain Pharmaceutical Logistics',
    tagline: 'Temperature-sensitive medical logistics with strict SLA enforcement & zero-tolerance stockouts.',
    nodes: [
      {
        id: 'CDC-PHARMA-MIDWEST',
        name: 'CDC Indianapolis Cold-Hub (2°C - 8°C)',
        tier: 'CDC',
        location: { x: 55, y: 45, lat: 39.7684, lng: -86.1581, city: 'Indianapolis', region: 'Midwest' },
        status: 'HEALTHY',
        totalCapacity: 200000,
        usedCapacity: 140000,
        processingCostPerUnit: 5.2,
        fulfillmentSlaHours: 12,
        connectedNodeIds: ['LMF-PHARMA-BOS'],
        skus: [
          { skuId: 'SKU-P301', skuName: 'Vax-Shield Ultra Biologic (10ml)', category: 'Vaccines', unitCost: 150, unitPrice: 420, onHand: 25000, allocated: 4000, safetyStock: 8000, maxCapacity: 50000, reorderPoint: 10000, leadTimeDays: 2, dailyDemand: 1200, predictedDemand30d: 38000 },
          { skuId: 'SKU-P302', skuName: 'Insulin-Max Cold Pen 5-Pack', category: 'Endocrine', unitCost: 85, unitPrice: 260, onHand: 18000, allocated: 3000, safetyStock: 5000, maxCapacity: 40000, reorderPoint: 7000, leadTimeDays: 2, dailyDemand: 900, predictedDemand30d: 28000 }
        ]
      },
      {
        id: 'LMF-PHARMA-BOS',
        name: 'LMF Boston Medical Depot',
        tier: 'LMF',
        location: { x: 88, y: 30, lat: 42.3601, lng: -71.0589, city: 'Boston', region: 'Northeast' },
        status: 'WARNING',
        totalCapacity: 40000,
        usedCapacity: 38000,
        processingCostPerUnit: 8.5,
        fulfillmentSlaHours: 2,
        connectedNodeIds: [],
        skus: [
          { skuId: 'SKU-P301', skuName: 'Vax-Shield Ultra Biologic (10ml)', category: 'Vaccines', unitCost: 150, unitPrice: 420, onHand: 1200, allocated: 1100, safetyStock: 3000, maxCapacity: 8000, reorderPoint: 3500, leadTimeDays: 1, dailyDemand: 650, predictedDemand30d: 20000 }
        ]
      }
    ],
    routes: [
      { id: 'RP1', sourceNodeId: 'CDC-PHARMA-MIDWEST', targetNodeId: 'LMF-PHARMA-BOS', distanceKm: 1300, standardLeadDays: 1, expressLeadDays: 1, standardCostPerUnit: 12.0, expressCostPerUnit: 24.0, co2PerUnitKm: 0.0004, activeShipmentsCount: 3, riskLevel: 'LOW' }
    ],
    transfers: [
      {
        id: 'TR-301',
        skuId: 'SKU-P301',
        skuName: 'Vax-Shield Ultra Biologic (10ml)',
        sourceNodeId: 'CDC-PHARMA-MIDWEST',
        sourceNodeName: 'CDC Indianapolis Cold-Hub',
        targetNodeId: 'LMF-PHARMA-BOS',
        targetNodeName: 'LMF Boston Medical Depot',
        recommendedUnits: 3000,
        priority: 'URGENT',
        reason: 'Boston regional medical center orders surge. Local stock will deplete in 0.5 days.',
        estimatedCost: 36000,
        estimatedMarginSaved: 810000,
        co2ImpactKg: 150,
        daysToStockoutWithoutTransfer: 0.5,
        status: 'PENDING'
      }
    ],
    bottlenecks: [
      {
        id: 'BNK-P1',
        nodeId: 'LMF-PHARMA-BOS',
        nodeName: 'LMF Boston Medical Depot',
        severity: 'CRITICAL',
        title: 'Critical Cold-Chain Biologic Stockout Risk',
        description: 'Only 100 unallocated units remaining for Boston hospital network.',
        impactedSkus: ['SKU-P301'],
        financialRiskAmount: 540000,
        suggestedAction: 'Dispatch expedited temperature-controlled van from Indianapolis hub.',
        category: 'STOCKOUT'
      }
    ],
    scenarios: [
      {
        id: 'SCN-P-BASE',
        name: 'Standard Clinical Demand',
        description: 'Baseline healthcare distribution with guaranteed 24h SLA delivery.',
        promoBoostPercent: 0,
        leadTimeVarianceDays: 0,
        macroInflationPercent: 2.0,
        supplierDisruptionProb: 2,
        weatherDisruption: false,
        projectedRevenue: 12500000,
        projectedHoldingCost: 890000,
        projectedStockoutLoss: 45000
      }
    ],
    orders: [
      {
        id: 'ORD-P001',
        customerZip: '02108',
        customerRegion: 'Boston General Hospital, MA',
        orderDate: '2026-08-07 11:00',
        items: [
          { skuId: 'SKU-P301', skuName: 'Vax-Shield Ultra Biologic (10ml)', quantity: 200 }
        ],
        fulfilledByNodes: [
          { nodeId: 'LMF-PHARMA-BOS', nodeName: 'LMF Boston Medical Depot', skuId: 'SKU-P301', quantity: 200 }
        ],
        isSplitShipment: false,
        totalDistanceKm: 12,
        totalCost: 120.00,
        deliveredSlaHours: 2,
        status: 'PROCESSING'
      }
    ]
  }
};
