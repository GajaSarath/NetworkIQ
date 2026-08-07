import React, { useState } from 'react';
import { AICopilotMessage, NetworkNode, DemandScenario } from '../types';
import { Sparkles, Send, Bot, User, X, CheckCircle2, TrendingUp, Cpu, RefreshCw } from 'lucide-react';

interface AICopilotDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  messages: AICopilotMessage[];
  onSendMessage: (text: string) => void;
  loading: boolean;
  nodes: NetworkNode[];
  activeScenario: DemandScenario;
}

export const AICopilotDrawer: React.FC<AICopilotDrawerProps> = ({
  isOpen,
  onClose,
  messages,
  onSendMessage,
  loading,
  nodes,
  activeScenario
}) => {
  const [inputText, setInputText] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || loading) return;
    onSendMessage(inputText.trim());
    setInputText('');
  };

  const handleQuickPrompt = (prompt: string) => {
    if (loading) return;
    onSendMessage(prompt);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-zinc-900/30 backdrop-blur-sm animate-fade-in flex justify-end">
      <div className="w-full max-w-xl bg-white border-l border-zinc-200/90 h-full flex flex-col shadow-2xl">
        {/* Copilot Header */}
        <div className="p-5 bg-white border-b border-zinc-100 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-zinc-900 rounded-2xl shadow-sm text-white">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="font-bold text-sm text-zinc-900">NetworkIQ AI Copilot</h3>
                <span className="px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider rounded-full bg-zinc-100 text-zinc-700 border border-zinc-200">
                  Gemini 3.6 Flash
                </span>
              </div>
              <p className="text-[11px] text-zinc-500">Chief Supply Chain Officer AI Reasoning Engine</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-zinc-400 hover:text-zinc-900 bg-zinc-50 hover:bg-zinc-100 rounded-xl transition-colors text-xs font-semibold border border-zinc-200"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Quick Prompts Bar */}
        <div className="bg-zinc-50/80 border-b border-zinc-200/80 p-3 overflow-x-auto scrollbar-none flex space-x-2 text-xs">
          {[
            "Analyze RFC Atlanta Stockout Risk",
            "How to survive +40% Surge?",
            "Calculate ROI for CDC Reno",
            "Minimize Split-Shipments"
          ].map((prompt, idx) => (
            <button
              key={idx}
              onClick={() => handleQuickPrompt(prompt)}
              className="px-3 py-1.5 bg-white hover:bg-zinc-100 text-zinc-800 border border-zinc-200/80 rounded-xl whitespace-nowrap text-[11px] font-medium transition-colors shadow-sm"
            >
              ✨ {prompt}
            </button>
          ))}
        </div>

        {/* Messages Stream */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {messages.map((msg) => {
            const isAI = msg.sender === 'ai';
            return (
              <div
                key={msg.id}
                className={`flex items-start space-x-3 ${isAI ? 'justify-start' : 'justify-end'}`}
              >
                {isAI && (
                  <div className="p-2 bg-zinc-100 text-zinc-900 border border-zinc-200 rounded-xl flex-shrink-0">
                    <Bot className="w-4 h-4" />
                  </div>
                )}

                <div
                  className={`max-w-[85%] rounded-2xl p-4 text-xs leading-relaxed ${
                    isAI
                      ? 'bg-zinc-50 border border-zinc-200/80 text-zinc-900 shadow-sm'
                      : 'bg-zinc-900 text-white font-medium shadow-sm'
                  }`}
                >
                  <p className="whitespace-pre-line">{msg.text}</p>

                  {/* Structured Insight Card if available */}
                  {msg.structuredInsight && (
                    <div className="mt-3 pt-3 border-t border-zinc-200 space-y-3 font-sans">
                      {msg.structuredInsight.keyMetrics && (
                        <div className="grid grid-cols-3 gap-2">
                          {msg.structuredInsight.keyMetrics.map((km, i) => (
                            <div key={i} className="bg-white p-2 rounded-xl border border-zinc-200 text-center font-sans shadow-sm">
                              <span className="text-[10px] text-zinc-400 block uppercase font-bold">{km.label}</span>
                              <span className="text-sm font-bold text-emerald-600">{km.value}</span>
                            </div>
                          ))}
                        </div>
                      )}

                      {msg.structuredInsight.actionPlan && (
                        <div className="bg-white p-3 rounded-xl border border-zinc-200 space-y-1 text-[11px] shadow-sm">
                          <span className="font-bold text-zinc-900 block">AI Recommended Actions:</span>
                          {msg.structuredInsight.actionPlan.map((ap, i) => (
                            <div key={i} className="flex items-start space-x-1.5 text-zinc-700">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 mt-0.5 flex-shrink-0" />
                              <span>{ap}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  <span className="text-[9px] opacity-50 mt-1 block text-right font-sans">
                    {msg.timestamp}
                  </span>
                </div>

                {!isAI && (
                  <div className="p-2 bg-zinc-200 text-zinc-800 rounded-xl flex-shrink-0">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>
            );
          })}

          {loading && (
            <div className="flex items-center space-x-3 text-zinc-500 text-xs py-2 animate-pulse">
              <Cpu className="w-4 h-4 text-zinc-800 animate-spin" />
              <span>NetworkIQ AI Agent is reasoning over multi-echelon telemetry...</span>
            </div>
          )}
        </div>

        {/* Input Bar */}
        <div className="p-4 bg-white border-t border-zinc-100">
          <form onSubmit={handleSubmit} className="flex items-center space-x-2">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Ask NetworkIQ Copilot about inventory, delays, margins..."
              className="flex-1 bg-zinc-50 border border-zinc-200 rounded-2xl px-4 py-2.5 text-xs text-zinc-900 focus:outline-none focus:border-zinc-400"
            />
            <button
              type="submit"
              disabled={loading || !inputText.trim()}
              className="p-2.5 bg-zinc-900 hover:bg-black text-white rounded-2xl shadow-sm transition-all disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
