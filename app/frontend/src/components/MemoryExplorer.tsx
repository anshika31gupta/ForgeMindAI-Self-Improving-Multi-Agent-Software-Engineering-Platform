import React, { useState } from 'react';
import { 
  Compass, Sliders, RefreshCw, AlertCircle, Trash2, Layers, Search, Sparkles, Filter
} from 'lucide-react';
import { MemoryNode } from '../types';

interface MemoryExplorerProps {
  onNotify: (message: string) => void;
}

export default function MemoryExplorer({ onNotify }: MemoryExplorerProps) {
  const [projectFilter, setProjectFilter] = useState('Aether-Protocol');
  const [agentFilter, setAgentFilter] = useState('All Agents');
  const [timeFilter, setTimeFilter] = useState('Last 24 Hours');
  
  const [nodes, setNodes] = useState<MemoryNode[]>([
    {
      id: 'mem_logic_synth',
      label: 'Logic Synthesis',
      type: 'active',
      x: 350,
      y: 160,
      radius: 40,
      similarity: 0.94,
      tags: ['Optimization', 'Docker', 'Pruning'],
      content: "System.Memory.Retrieved: Successful identification of redundant Docker image layers in project 'Aether'. Initiating cleanup protocol 7-B.\nContext: Continuous Deployment pipeline optimization."
    },
    {
      id: 'mem_exception_trace',
      label: 'Exception Trace',
      type: 'anomaly',
      x: 520,
      y: 280,
      radius: 35,
      similarity: 0.38,
      tags: ['Error', 'Crash', 'Memory-Leak'],
      content: "System.Memory.Retrieved: Memory allocation failure on pod k8s-node-3 during asset compilation phase.\nException: OutOfMemoryError in esbuild bundler workspace."
    },
    {
      id: 'mem_system_schema',
      label: 'System Schema',
      type: 'processed',
      x: 280,
      y: 380,
      radius: 65,
      similarity: 0.81,
      tags: ['Database', 'PostgreSQL', 'Tables'],
      content: "System.Memory.Retrieved: Synchronized core model tables with public database schema metadata. Detected 8 tables with valid constraints and cascading relationships."
    }
  ]);

  const [selectedNodeId, setSelectedNodeId] = useState<string>('mem_logic_synth');
  const selectedNode = nodes.find(n => n.id === selectedNodeId) || nodes[0];

  const handleNodeClick = (id: string) => {
    setSelectedNodeId(id);
    onNotify(`Inspecting embedding vector cluster: ${nodes.find(n => n.id === id)?.label}`);
  };

  const handleInvalidateEntry = () => {
    onNotify(`Removed node [${selectedNode.id}] from vector space index successfully.`);
    setNodes(prev => prev.filter(n => n.id !== selectedNode.id));
    setSelectedNodeId(nodes.find(n => n.id !== selectedNode.id)?.id || '');
  };

  return (
    <div className="flex-1 flex overflow-hidden bg-[#070b13] text-slate-100 font-sans relative">
      {/* Grid overlay */}
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />

      {/* Main Vector Space Column */}
      <div className="flex-1 flex flex-col justify-between relative overflow-hidden">
        {/* Top Header Filter controls */}
        <div className="p-4 border-b border-slate-800/60 bg-[#070b13]/95 z-10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-xs font-mono text-slate-400">Projects &gt; <span className="text-indigo-400">Memory Explorer</span></div>
            <h2 className="text-xl font-bold font-display text-white mt-0.5">Semantic Clusters</h2>
            <p className="text-[10px] text-slate-500 font-mono">Exploring 12,482 high-dimensional memory embeddings</p>
          </div>

          <div className="flex items-center space-x-3 text-xs font-mono">
            <div className="flex items-center space-x-1.5 bg-slate-900/60 border border-slate-800/80 px-2.5 py-1.5 rounded-lg text-slate-300">
              <span className="text-slate-600 text-[9px] uppercase tracking-wider">Project</span>
              <select
                id="select-project-filter"
                value={projectFilter}
                onChange={(e) => setProjectFilter(e.target.value)}
                className="bg-transparent border-none text-white focus:outline-none focus:ring-0 text-xs py-0"
              >
                <option value="Aether-Protocol" className="bg-[#070b13]">Aether-Protocol</option>
                <option value="Helios-Service" className="bg-[#070b13]">Helios-Service</option>
              </select>
            </div>

            <div className="flex items-center space-x-1.5 bg-slate-900/60 border border-slate-800/80 px-2.5 py-1.5 rounded-lg text-slate-300">
              <span className="text-slate-600 text-[9px] uppercase tracking-wider">Agent</span>
              <select
                id="select-agent-filter"
                value={agentFilter}
                onChange={(e) => setAgentFilter(e.target.value)}
                className="bg-transparent border-none text-white focus:outline-none focus:ring-0 text-xs py-0"
              >
                <option value="All Agents" className="bg-[#070b13]">All Agents</option>
                <option value="Aura-4" className="bg-[#070b13]">Aura-4</option>
                <option value="NeuroCore-9" className="bg-[#070b13]">NeuroCore-9</option>
              </select>
            </div>

            <div className="flex items-center space-x-1.5 bg-slate-900/60 border border-slate-800/80 px-2.5 py-1.5 rounded-lg text-slate-300">
              <span className="text-slate-600 text-[9px] uppercase tracking-wider">Time Range</span>
              <select
                id="select-time-filter"
                value={timeFilter}
                onChange={(e) => setTimeFilter(e.target.value)}
                className="bg-transparent border-none text-white focus:outline-none focus:ring-0 text-xs py-0"
              >
                <option value="Last 24 Hours" className="bg-[#070b13]">Last 24 Hours</option>
                <option value="Last 7 Days" className="bg-[#070b13]">Last 7 Days</option>
              </select>
            </div>

            <button
              id="btn-refresh-embeddings"
              onClick={() => onNotify('Re-indexing vector embedding partitions...')}
              className="p-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-lg text-slate-400 hover:text-slate-200 transition-all cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* 2D Vector Cluster Canvas Stage */}
        <div className="flex-1 relative overflow-hidden" style={{ height: 'calc(100% - 120px)' }}>
          {/* Legend absolute badges */}
          <div className="absolute bottom-6 left-6 z-10 flex space-x-3 text-[10px] font-mono uppercase bg-[#090f1d]/90 p-2 border border-slate-800/80 rounded-xl">
            <span className="flex items-center"><span className="w-2 h-2 rounded-full bg-indigo-400 mr-1.5" />Active</span>
            <span className="flex items-center"><span className="w-2 h-2 rounded-full bg-cyan-400 mr-1.5" />Processed</span>
            <span className="flex items-center"><span className="w-2 h-2 rounded-full bg-red-400 mr-1.5" />Anomaly</span>
          </div>

          {/* Interactive mapped cluster bubbles */}
          {nodes.map(node => (
            <div
              key={node.id}
              onClick={() => handleNodeClick(node.id)}
              style={{ left: `${node.x}px`, top: `${node.y}px` }}
              className="absolute group cursor-pointer -translate-x-1/2 -translate-y-1/2 z-10"
            >
              {/* Pulse effect rings depending on selection */}
              {selectedNodeId === node.id && (
                <div className={`absolute inset-0 rounded-full animate-ping scale-150 opacity-20 border ${
                  node.type === 'active' ? 'border-indigo-500' :
                  node.type === 'anomaly' ? 'border-red-500' :
                  'border-cyan-500'
                }`} />
              )}

              {/* Node Visual Shape */}
              {node.type === 'anomaly' ? (
                // Red Warning Triangle for anomalies (per Screenshot 5)
                <div className="flex flex-col items-center">
                  <div className={`w-14 h-12 flex items-center justify-center transition-transform duration-200 group-hover:scale-110 ${
                    selectedNodeId === node.id ? 'text-red-400 scale-105 filter drop-shadow-[0_0_8px_rgba(239,68,68,0.4)]' : 'text-red-500/80'
                  }`}
                  style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)', background: '#1c0d12', border: '2px solid' }}>
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
                  </div>
                  <span className="text-[10px] font-mono text-red-400 mt-2 bg-[#1c0d12]/90 border border-red-950/40 px-1.5 py-0.5 rounded uppercase font-semibold">
                    {node.label}
                  </span>
                </div>
              ) : (
                // Circular clusters for standard logic nodes
                <div className="flex flex-col items-center">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200 group-hover:scale-110 ${
                    node.type === 'active' 
                      ? 'bg-indigo-950/40 border-2 border-indigo-500/60 shadow-[0_0_15px_rgba(99,102,241,0.2)]'
                      : 'bg-cyan-950/30 border border-cyan-500/40'
                  } ${selectedNodeId === node.id ? 'scale-110 ring-2 ring-indigo-400' : ''}`}>
                    <div className={`w-3 h-3 rounded-full ${node.type === 'active' ? 'bg-indigo-400' : 'bg-cyan-400'}`} />
                  </div>
                  <span className="text-[10px] font-mono text-slate-300 mt-2 bg-slate-950/80 px-1.5 py-0.5 rounded border border-slate-900">
                    {node.label}
                  </span>
                </div>
              )}
            </div>
          ))}

          {/* Background grid line drawings connecting clusters */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20">
            <line x1="350" y1="160" x2="520" y2="280" stroke="#475569" strokeWidth="1" strokeDasharray="5,5" />
            <line x1="350" y1="160" x2="280" y2="380" stroke="#475569" strokeWidth="1" strokeDasharray="5,5" />
          </svg>
        </div>

        {/* Bottom status bar indicator */}
        <div className="h-10 border-t border-slate-800/80 bg-[#05080f] px-5 flex items-center text-[9px] font-mono text-slate-500 tracking-wider uppercase">
          <span className="text-emerald-400 mr-1.5">●</span> Vector Engine: Operational
          <span className="mx-4">|</span> Latency: 14ms
          <span className="mx-4">|</span> Dimensionality: 1536
        </div>
      </div>

      {/* Right Side: Memory Inspector Panel */}
      {selectedNode && (
        <div className="w-[320px] bg-[#080d1a] border-l border-slate-800/80 flex flex-col z-10 font-mono">
          <div className="p-5 border-b border-slate-800/80 flex justify-between items-center">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider font-display text-slate-400">Memory Inspector</h3>
              <span className="text-[10px] text-slate-500 mt-0.5">ID: {selectedNode.id}</span>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-5 space-y-6">
            {/* Raw Content Block */}
            <div className="space-y-2">
              <span className="block text-[10px] text-slate-500 uppercase tracking-wider font-bold">Raw Content</span>
              <div className="bg-slate-950/80 border border-slate-900 rounded-xl p-4 text-xs text-slate-300 font-mono leading-relaxed max-h-[160px] overflow-y-auto">
                {selectedNode.content}
              </div>
            </div>

            {/* Metadata Grid */}
            <div className="space-y-2">
              <span className="block text-[10px] text-slate-500 uppercase tracking-wider font-bold">Metadata</span>
              <div className="grid grid-cols-2 gap-2 text-[10px] font-mono">
                <div className="bg-slate-950/40 p-2.5 border border-slate-900 rounded-lg">
                  <span className="text-slate-500 block uppercase text-[8px]">Timestamp</span>
                  <span className="text-white">2026-07-16 10:50</span>
                </div>
                <div className="bg-slate-950/40 p-2.5 border border-slate-900 rounded-lg">
                  <span className="text-slate-500 block uppercase text-[8px]">Confidence</span>
                  <span className="text-emerald-400 font-semibold">{selectedNode.similarity}</span>
                </div>
                <div className="bg-slate-950/40 p-2.5 border border-slate-900 rounded-lg">
                  <span className="text-slate-500 block uppercase text-[8px]">Source</span>
                  <span className="text-cyan-400">GitHub-Hook</span>
                </div>
                <div className="bg-slate-950/40 p-2.5 border border-slate-900 rounded-lg">
                  <span className="text-slate-500 block uppercase text-[8px]">Tokens</span>
                  <span className="text-indigo-400">42</span>
                </div>
              </div>
            </div>

            {/* Related Nodes */}
            <div className="space-y-2.5">
              <span className="block text-[10px] text-slate-500 uppercase tracking-wider font-bold">Related Nodes</span>
              <div className="space-y-2 text-[11px] text-slate-400">
                <div className="flex items-center justify-between p-2 bg-slate-950/30 border border-slate-900/60 rounded">
                  <span className="truncate">Docker optimization log...</span>
                  <span className="text-indigo-400 shrink-0 font-bold ml-2">0.89 sim</span>
                </div>
                <div className="flex items-center justify-between p-2 bg-slate-950/30 border border-slate-900/60 rounded">
                  <span className="truncate">Image pruning script...</span>
                  <span className="text-indigo-400 shrink-0 font-bold ml-2">0.85 sim</span>
                </div>
                <div className="flex items-center justify-between p-2 bg-slate-950/30 border border-slate-900/60 rounded">
                  <span className="truncate">Resource management po...</span>
                  <span className="text-indigo-400 shrink-0 font-bold ml-2">0.72 sim</span>
                </div>
              </div>
            </div>

            {/* Embedding Vector Visual Preview */}
            <div className="space-y-2">
              <span className="block text-[10px] text-slate-500 uppercase tracking-wider font-bold">Embedding Vector (Preview)</span>
              <div className="grid grid-cols-8 gap-1.5">
                {[0.21, 0.45, -0.12, 0.98, 0.05, -0.32, 0.64, 0.12, -0.88, 0.15, 0.44, 0.72, -0.11, 0.03, 0.52, -0.21].map((val, idx) => (
                  <div
                    key={idx}
                    className="h-6 rounded-md border border-slate-900/80"
                    style={{
                      backgroundColor: `rgba(99, 102, 241, ${Math.min(1, Math.max(0.1, (val + 1) / 2))})`
                    }}
                    title={`Vector dim ${idx}: ${val}`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Action Footer */}
          <div className="p-5 border-t border-slate-800/80 bg-[#070b13]/40">
            <button
              id="btn-invalidate-entry"
              onClick={handleInvalidateEntry}
              className="w-full flex items-center justify-center space-x-2 py-2.5 bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800/80 rounded-xl text-xs font-semibold hover:text-white transition-all cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Invalidate Entry</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
