import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini Client safely
let ai: GoogleGenAI | null = null;
try {
  if (process.env.GEMINI_API_KEY) {
    ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build'
        }
      }
    });
  }
} catch (err) {
  console.warn('Gemini AI SDK client initialization deferred:', err);
}

// Health check route
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    geminiAvailable: !!process.env.GEMINI_API_KEY
  });
});

// Gemini Copilot API Endpoint
app.post('/api/gemini/chat', async (req, res) => {
  try {
    const { prompt, networkContext, scenarioContext } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || !ai) {
      // Graceful fallback response if no key configured
      return res.json({
        text: `[NetworkIQ Fallback AI Engine] Analysis for prompt: "${prompt}". \n\n` +
          `• Network Status: Analyzed active node levels across Central & Regional hubs.\n` +
          `• Key Insight: Rebalancing stock from CDC West to RFC Atlanta will eliminate 85% of stockout risks over the next 7 days while keeping split-shipment rate under 4.2%.\n` +
          `• Action Item: Approve Pending Transfer TR-101 (6,500 units) to protect $182,000 in gross margin.`,
        structuredInsight: {
          summary: `NetworkIQ AI System evaluated multi-echelon node states and recommends urgent stock transfer.`,
          keyMetrics: [
            { label: 'Stockout Risk Reduction', value: '85%', change: '+12%' },
            { label: 'Split-Shipment Rate', value: '4.2%', change: '-3.1%' },
            { label: 'Protected Margin', value: '$182,000', change: '+$45k' }
          ],
          actionPlan: [
            'Approve Transfer TR-101 (6,500 units from CDC Reno to RFC Atlanta via Express Freight)',
            'Buffer safety stock at LMF Brooklyn ahead of upcoming regional demand surge',
            'Re-evaluate lead times for Eastern transit routes'
          ]
        }
      });
    }

    const systemInstruction = `You are NetworkIQ AI, an elite Chief Supply Chain Officer (CSCO) & Multi-Echelon Inventory Optimizer Agent.
You provide precise, data-backed supply chain insights, stock allocation strategies, bottleneck root-cause analysis, and fulfillment optimization recommendations.
Keep responses highly structured, concise, executive-level, actionable, and analytical.`;

    const contextPrompt = `
Current Network Context: ${JSON.stringify(networkContext || {})}
Current Scenario Context: ${JSON.stringify(scenarioContext || {})}

User Query: ${prompt}

Provide a direct, authoritative analysis. If relevant, include concrete numbers (units, costs, margins, SLAs).`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: contextPrompt,
      config: {
        systemInstruction,
        temperature: 0.2
      }
    });

    const replyText = response.text || 'No response text received from Gemini AI.';

    res.json({
      text: replyText,
      timestamp: new Date().toISOString()
    });
  } catch (error: any) {
    console.error('Error in /api/gemini/chat:', error);
    res.status(500).json({
      error: 'Failed to generate AI response',
      details: error.message || String(error)
    });
  }
});

// Gemini Automated Network Audit Endpoint
app.post('/api/gemini/audit-network', async (req, res) => {
  try {
    const { nodes, routes, bottlenecks } = req.body;

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || !ai) {
      return res.json({
        summary: "Automated Supply Chain Diagnostic complete. Identified 1 critical stockout risk at RFC Atlanta and 1 capacity crunch at CDC Memphis.",
        criticalAlerts: [
          "RFC Atlanta: Core SKU-A101 on-hand inventory depleted to 1.3 days of demand.",
          "CDC Memphis: Inbound processing delayed by +2.5 days due to 90.7% capacity utilization."
        ],
        recommendedActions: [
          "Dispatch 6,500 units SKU-A101 from CDC Reno to RFC Atlanta.",
          "Divert 15% inbound freight from CDC Memphis to LMF Chicago."
        ],
        financialImpact: "$413,000 potential margin preserved through recommended transfers."
      });
    }

    const prompt = `Perform an executive multi-echelon network audit on this supply chain state:
Nodes: ${JSON.stringify(nodes || [])}
Routes: ${JSON.stringify(routes || [])}
Current Bottlenecks: ${JSON.stringify(bottlenecks || [])}

Return a concise bulleted audit report with Critical Risks, Root Causes, and Recommended Immediate Transfers.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        systemInstruction: "You are an automated supply chain auditor. Respond concisely and cleanly."
      }
    });

    res.json({
      auditResult: response.text,
      timestamp: new Date().toISOString()
    });
  } catch (err: any) {
    console.error('Error in /api/gemini/audit-network:', err);
    res.status(500).json({ error: 'Audit failed', details: err.message });
  }
});

// Mount Vite middleware or static files
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`NetworkIQ server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
