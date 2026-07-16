import React, { useState, useEffect, useRef } from 'react';
import { 
  Navigation, Hand, Plus, ZoomIn, ZoomOut, Maximize2, X, Play, Pause, Save, Trash2, CheckSquare
} from 'lucide-react';

interface WorkflowCanvasProps {
  onNotify: (message: string) => void;
}

interface Node {
  id: string;
  name: string;
  type: 'trigger' | 'condition' | 'agent';
  x: number;
  y: number;
  width: number;
  height: number;
  active: boolean;
  data: Record<string, any>;
}

export default function WorkflowCanvas({ onNotify }: WorkflowCanvasProps) {
  const [nodes, setNodes] = useState<Node[]>([
    {
      id: 'node_trigger',
      name: 'TRIGGER_ENTRY',
      type: 'trigger',
      x: 60,
      y: 120,
      width: 200,
      height: 120,
      active: false,
      data: { source_protocol: 'webhook_v1', active_dot: true }
    },
    {
      id: 'node_condition',
      name: 'CONDITION_ROUTER',
      type: 'condition',
      x: 320,
      y: 100,
      width: 180,
      height: 140,
      active: false,
      data: { criteria: 'score > 0.85', true_branch: 'Slack', false_branch: 'Logs' }
    },
    {
      id: 'node_x882_a',
      name: 'AGENT_REASONER',
      type: 'agent',
      x: 560,
      y: 140,
      width: 220,
      height: 160,
      active: true,
      data: {
        id: 'node_x882_a',
        system_prompt: 'You are a senior engineer managing a complex deployment...\nAnalyze performance telemetry and approve autonomous scaling triggers.',
        channels: { slack: true, logs: true },
        max_tokens: 4096,
        timeout: '30s'
      }
    }
  ]);

  const [selectedNodeId, setSelectedNodeId] = useState<string>('node_x882_a');
  const [isPlayingTrace, setIsPlayingTrace] = useState(true);
  const [traceLogs, setTraceLogs] = useState<string[]>([
    'INIT Protocol initialization sequence started...',
    'FETCH Retrieved payload from 127.0.0.1:9000 (webhook_v1)',
    'THINK Agent [node_x882_a] analyzing risk score...',
    'PASS Condition score (0.94) exceeds threshold (0.85).'
  ]);
  const [runtime, setRuntime] = useState<number>(12.4);
  const [activeTool, setActiveTool] = useState<'select' | 'pan' | 'add'>('select');

  // Node Inspector Editing State
  const selectedNode = nodes.find(n => n.id === selectedNodeId);
  const [promptInput, setPromptInput] = useState(selectedNode?.data.system_prompt || '');
  const [slackChecked, setSlackChecked] = useState(selectedNode?.data.channels?.slack ?? true);
  const [logsChecked, setLogsChecked] = useState(selectedNode?.data.channels?.logs ?? true);
  const [maxTokens, setMaxTokens] = useState(selectedNode?.data.max_tokens ?? 4096);
  const [timeoutLimit, setTimeoutLimit] = useState(selectedNode?.data.timeout ?? '30s');

  useEffect(() => {
    if (selectedNode) {
      setPromptInput(selectedNode.data.system_prompt || '');
      setSlackChecked(selectedNode.data.channels?.slack ?? true);
      setLogsChecked(selectedNode.data.channels?.logs ?? true);
      setMaxTokens(selectedNode.data.max_tokens ?? 4096);
      setTimeoutLimit(selectedNode.data.timeout ?? '30s');
    }
  }, [selectedNodeId]);

  // Handle Log generation interval
  useEffect(() => {
    if (!isPlayingTrace) return;
    const interval = setInterval(() => {
      setRuntime(prev => parseFloat((prev + 0.4).toFixed(1)));
      const extraLogs = [
        'DISPATCH Routing request to Slack channel #approvals-prod',
        'PERSIST Archiving current execution state to logs database',
        'CLEANUP Releasing workspace active worker handles',
        'HEARTBEAT Keeping connection pool warm'
      ];
      const randomLog = extraLogs[Math.floor(Math.random() * extraLogs.length)];
      const now = new Date();
      const timeStr = now.toTimeString().split(' ')[0];
      setTraceLogs(prev => [...prev, `${timeStr} ${randomLog}`]);
    }, 3500);
    return () => clearInterval(interval);
  }, [isPlayingTrace]);

  const handleSaveNodeChanges = () => {
    setNodes(prev => prev.map(n => {
      if (n.id === selectedNodeId) {
        return {
          ...n,
          data: {
            ...n.data,
            system_prompt: promptInput,
            channels: { slack: slackChecked, logs: logsChecked },
            max_tokens: maxTokens,
            timeout: timeoutLimit
          }
        };
      }
      return n;
    }));
    onNotify('Saved changes for node: ' + (selectedNode?.name || 'AGENT_REASONER'));
  };

  const handleNodeSelect = (id: string) => {
    setSelectedNodeId(id);
    setNodes(prev => prev.map(n => ({ ...n, active: n.id === id })));
  };

  return (
    <div className="flex-1 flex overflow-hidden bg-[#070b13] text-slate-100 font-sans relative">
      {/* Absolute background grid */}
      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />

      {/* Main Graph Canvas Area */}
      <div className="flex-1 flex flex-col justify-between relative overflow-hidden">
        {/* Top Breadcrumb */}
        <div className="p-4 border-b border-slate-800/60 bg-[#070b13]/80 z-10 flex items-center justify-between">
          <div className="text-xs font-mono text-slate-400">
            Projects &gt; <span className="text-indigo-400 font-semibold">v2.4_autonomous_core</span>
          </div>
        </div>

        {/* Toolbar Overlay */}
        <div className="absolute top-16 left-6 z-20 flex flex-col space-y-2 bg-[#090f1d]/90 border border-slate-800/80 p-2 rounded-xl shadow-[0_4px_12px_rgba(0,0,0,0.5)]">
          <button
            id="tool-select"
            onClick={() => setActiveTool('select')}
            className={`p-2 rounded-lg transition-colors cursor-pointer ${
              activeTool === 'select' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'
            }`}
            title="Selection cursor"
          >
            <Navigation className="w-4 h-4 rotate-[270deg]" />
          </button>
          <button
            id="tool-pan"
            onClick={() => setActiveTool('pan')}
            className={`p-2 rounded-lg transition-colors cursor-pointer ${
              activeTool === 'pan' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'
            }`}
            title="Pan Hand"
          >
            <Hand className="w-4 h-4" />
          </button>
          <button
            id="tool-add"
            onClick={() => {
              setActiveTool('add');
              onNotify('Click on the canvas to place a new logic block');
            }}
            className={`p-2 rounded-lg transition-colors cursor-pointer ${
              activeTool === 'add' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'
            }`}
            title="Add Block"
          >
            <Plus className="w-4 h-4" />
          </button>
          <div className="h-[1px] bg-slate-800" />
          <button id="zoom-in" className="p-2 rounded-lg text-slate-400 hover:text-slate-200 cursor-pointer" title="Zoom In">
            <ZoomIn className="w-4 h-4" />
          </button>
          <button id="zoom-out" className="p-2 rounded-lg text-slate-400 hover:text-slate-200 cursor-pointer" title="Zoom Out">
            <ZoomOut className="w-4 h-4" />
          </button>
          <button id="zoom-fit" className="p-2 rounded-lg text-slate-400 hover:text-slate-200 cursor-pointer" title="Reset Zoom">
            <Maximize2 className="w-4 h-4" />
          </button>
        </div>

        {/* Dynamic Connected Node Canvas Wrapper */}
        <div className="flex-1 relative cursor-grab active:cursor-grabbing select-none" style={{ height: 'calc(100% - 240px)' }}>
          {/* Node 1: TRIGGER_ENTRY */}
          <div
            id="node-trigger-entry"
            onClick={() => handleNodeSelect('node_trigger')}
            style={{ left: `${nodes[0].x}px`, top: `${nodes[0].y}px` }}
            className={`absolute w-[220px] rounded-xl border p-4 bg-[#0d152a]/95 text-slate-100 shadow-[0_10px_25px_rgba(0,0,0,0.5)] cursor-pointer transition-all ${
              selectedNodeId === 'node_trigger' ? 'border-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.25)] ring-1 ring-indigo-500' : 'border-slate-800 hover:border-slate-700'
            }`}
          >
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-2 mb-3">
              <span className="text-[10px] uppercase font-mono tracking-wider text-indigo-400 font-semibold">TRIGGER_ENTRY</span>
              <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)]" />
            </div>
            <div className="space-y-2">
              <div className="bg-slate-950/60 border border-slate-900 rounded p-2 text-[11px] font-mono">
                <span className="text-slate-500 block uppercase tracking-wider text-[8px] mb-1">SOURCE_PROTOCOL</span>
                <span className="text-cyan-400">webhook_v1</span>
              </div>
              <div className="flex items-center justify-between text-[10px] font-mono text-slate-500 pt-1">
                <span>Output Data</span>
                <span className="w-2.5 h-2.5 rounded-full bg-slate-800 border border-slate-700 -mr-5 flex items-center justify-center">
                  <span className="w-1 h-1 rounded-full bg-indigo-400" />
                </span>
              </div>
            </div>
          </div>

          {/* Connected SVG lines */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
            <path
              d="M 280,180 C 310,180 300,160 320,160"
              fill="none"
              stroke="#6366f1"
              strokeWidth="1.5"
              strokeDasharray="4,4"
              className="animate-[dash_2s_linear_infinite]"
            />
            <path
              d="M 500,160 C 530,160 520,200 560,200"
              fill="none"
              stroke="#22d3ee"
              strokeWidth="1.5"
              strokeDasharray="4,4"
            />
          </svg>

          {/* Node 2: CONDITION_ROUTER */}
          <div
            id="node-condition-router"
            onClick={() => handleNodeSelect('node_condition')}
            style={{ left: `${nodes[1].x}px`, top: `${nodes[1].y}px` }}
            className={`absolute w-[200px] rounded-xl border p-4 bg-[#0c1222]/95 text-slate-100 shadow-[0_10px_25px_rgba(0,0,0,0.5)] cursor-pointer transition-all ${
              selectedNodeId === 'node_condition' ? 'border-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.25)] ring-1 ring-indigo-500' : 'border-slate-800 hover:border-slate-700'
            }`}
          >
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-2 mb-3">
              <span className="text-[10px] uppercase font-mono tracking-wider text-amber-400 font-semibold">CONDITION_ROUTER</span>
              <span className="w-2 h-2 rounded-full bg-amber-500" />
            </div>
            <div className="space-y-2 font-mono text-[11px]">
              <div className="bg-slate-950/60 border border-slate-900 rounded p-2">
                <span className="text-slate-500 block uppercase tracking-wider text-[8px] mb-1">EVAL_LOGIC</span>
                <span className="text-amber-400">score &gt; 0.85</span>
              </div>
              <div className="flex justify-between text-[10px] text-slate-500 pt-1">
                <span className="text-emerald-400">TRUE</span>
                <span className="text-red-400">FALSE</span>
              </div>
            </div>
          </div>

          {/* Node 3: AGENT_REASONER */}
          <div
            id="node-agent-reasoner"
            onClick={() => handleNodeSelect('node_x882_a')}
            style={{ left: `${nodes[2].x}px`, top: `${nodes[2].y}px` }}
            className={`absolute w-[240px] rounded-xl border p-4 bg-[#0e1629]/95 text-slate-100 shadow-[0_10px_25px_rgba(0,0,0,0.5)] cursor-pointer transition-all ${
              selectedNodeId === 'node_x882_a' ? 'border-indigo-500 shadow-[0_0_20px_rgba(99,102,241,0.3)] ring-1 ring-indigo-500' : 'border-slate-800 hover:border-slate-700'
            }`}
          >
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-2 mb-3">
              <span className="text-[10px] uppercase font-mono tracking-wider text-cyan-400 font-semibold">AGENT_REASONER</span>
              <span className="w-2.5 h-2.5 rounded-full bg-indigo-500 animate-ping" />
            </div>
            <div className="space-y-2">
              <div className="bg-slate-950/60 border border-slate-900 rounded p-2 text-[10px] font-mono space-y-1">
                <span className="text-slate-500 block uppercase tracking-wider text-[8px]">ACTIVE_PROMPT</span>
                <span className="text-slate-300 block truncate">{promptInput}</span>
              </div>
              <div className="grid grid-cols-2 gap-1.5 text-[10px] font-mono">
                <div className="bg-slate-950/40 p-1 rounded text-center border border-slate-900/60">
                  <span className="text-slate-500 block text-[7px]">MAX TOKENS</span>
                  <span className="text-white">{maxTokens}</span>
                </div>
                <div className="bg-slate-950/40 p-1 rounded text-center border border-slate-900/60">
                  <span className="text-slate-500 block text-[7px]">TIMEOUT</span>
                  <span className="text-white">{timeoutLimit}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Console: Live Execution Trace */}
        <div className="h-[220px] bg-[#05080f] border-t border-slate-800/80 p-5 flex flex-col justify-between z-10 font-mono">
          <div className="flex items-center justify-between border-b border-slate-800/60 pb-3 mb-2 text-xs">
            <div className="flex items-center space-x-3">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span className="font-semibold text-white uppercase tracking-wider">Live Execution Trace</span>
              <span className="text-slate-500">|</span>
              <span className="text-slate-400">Runtime: <span className="text-white">{runtime}s</span></span>
            </div>
            <div className="flex items-center space-x-2">
              <button
                id="btn-trace-play"
                onClick={() => setIsPlayingTrace(true)}
                className={`p-1.5 rounded hover:bg-slate-900 transition-colors cursor-pointer ${isPlayingTrace ? 'text-indigo-400' : 'text-slate-500'}`}
              >
                <Play className="w-3.5 h-3.5 fill-current" />
              </button>
              <button
                id="btn-trace-pause"
                onClick={() => setIsPlayingTrace(false)}
                className={`p-1.5 rounded hover:bg-slate-900 transition-colors cursor-pointer ${!isPlayingTrace ? 'text-indigo-400' : 'text-slate-500'}`}
              >
                <Pause className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto font-mono text-[11px] leading-relaxed space-y-1.5 text-slate-400 pr-2">
            {traceLogs.map((log, idx) => {
              const time = log.substring(0, 10);
              const message = log.substring(10);
              return (
                <div key={idx} className="flex items-start">
                  <span className="text-slate-600 mr-2 shrink-0">{time || '[14:02:11]'}</span>
                  <span className="text-slate-300">{message || log}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Right Side: Node Inspector Panel */}
      <div className="w-[320px] bg-[#080d1a] border-l border-slate-800/80 flex flex-col z-10">
        {selectedNode ? (
          <>
            {/* Inspector Header */}
            <div className="p-5 border-b border-slate-800/80 flex items-center justify-between">
              <div>
                <h3 className="text-md font-bold font-display text-white">Node Inspector</h3>
                <span className="text-[10px] text-slate-500 font-mono">ID: {selectedNode.data.id || selectedNode.id}</span>
              </div>
              <button
                id="btn-close-inspector"
                onClick={() => setSelectedNodeId('')}
                className="p-1.5 rounded-lg hover:bg-slate-900 text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Inspector Body */}
            <div className="flex-1 overflow-y-auto p-5 space-y-6">
              {/* Type tag */}
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-lg bg-indigo-950/60 border border-indigo-900/50 flex items-center justify-center">
                  <CheckSquare className="w-4 h-4 text-indigo-400" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-white font-mono">{selectedNode.name}</div>
                  <span className="text-[9px] uppercase tracking-wider font-mono text-indigo-400 font-bold">
                    {selectedNode.type} Node
                  </span>
                </div>
              </div>

              {selectedNode.type === 'agent' && (
                <>
                  {/* Prompt Textarea */}
                  <div className="space-y-2">
                    <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider font-mono">
                      Prompt System Message
                    </label>
                    <textarea
                      id="system-prompt-textarea"
                      value={promptInput}
                      onChange={(e) => setPromptInput(e.target.value)}
                      rows={6}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-xs text-slate-200 font-mono focus:outline-none focus:border-indigo-500 leading-normal"
                    />
                  </div>

                  {/* Output channels checkboxes */}
                  <div className="space-y-3">
                    <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider font-mono">
                      Output Channels
                    </label>
                    <div className="space-y-2 font-mono text-xs">
                      <label className="flex items-center justify-between p-2.5 bg-slate-950/40 border border-slate-900 rounded-lg cursor-pointer hover:border-slate-800 transition-colors">
                        <span className="text-slate-300">Slack Deployment</span>
                        <input
                          id="chk-slack"
                          type="checkbox"
                          checked={slackChecked}
                          onChange={(e) => setSlackChecked(e.target.checked)}
                          className="rounded border-slate-800 bg-slate-950 text-indigo-600 focus:ring-0"
                        />
                      </label>
                      <label className="flex items-center justify-between p-2.5 bg-slate-950/40 border border-slate-900 rounded-lg cursor-pointer hover:border-slate-800 transition-colors">
                        <span className="text-slate-300">Log Persistence</span>
                        <input
                          id="chk-logs"
                          type="checkbox"
                          checked={logsChecked}
                          onChange={(e) => setLogsChecked(e.target.checked)}
                          className="rounded border-slate-800 bg-slate-950 text-indigo-600 focus:ring-0"
                        />
                      </label>
                    </div>
                  </div>

                  {/* Limits Parameters Grid */}
                  <div className="space-y-3">
                    <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider font-mono">
                      Resource Limits
                    </label>
                    <div className="grid grid-cols-2 gap-3 text-center">
                      <div className="bg-slate-950/40 border border-slate-900 rounded-lg p-3">
                        <span className="text-slate-500 block text-[9px] font-mono uppercase tracking-wider mb-1">Max Tokens</span>
                        <input
                          id="num-max-tokens"
                          type="number"
                          value={maxTokens}
                          onChange={(e) => setMaxTokens(parseInt(e.target.value) || 4096)}
                          className="w-full bg-transparent text-center font-bold text-white focus:outline-none text-md font-mono"
                        />
                      </div>
                      <div className="bg-slate-950/40 border border-slate-900 rounded-lg p-3">
                        <span className="text-slate-500 block text-[9px] font-mono uppercase tracking-wider mb-1">Timeout</span>
                        <input
                          id="str-timeout"
                          type="text"
                          value={timeoutLimit}
                          onChange={(e) => setTimeoutLimit(e.target.value)}
                          className="w-full bg-transparent text-center font-bold text-white focus:outline-none text-md font-mono"
                        />
                      </div>
                    </div>
                  </div>
                </>
              )}

              {selectedNode.type === 'trigger' && (
                <div className="space-y-3">
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider font-mono">
                    Trigger configuration
                  </label>
                  <div className="bg-slate-950/60 border border-slate-900 rounded-lg p-3 font-mono text-xs text-slate-300 space-y-1.5">
                    <div>
                      <span className="text-slate-500 text-[9px] block">Source Code Branch</span>
                      <span className="text-indigo-400">refs/heads/main</span>
                    </div>
                    <div>
                      <span className="text-slate-500 text-[9px] block">Method Endpoint</span>
                      <span>POST /v1/webhook_v1</span>
                    </div>
                  </div>
                </div>
              )}

              {selectedNode.type === 'condition' && (
                <div className="space-y-3">
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider font-mono">
                    Evaluation Routing Formula
                  </label>
                  <input
                    id="input-criteria"
                    type="text"
                    value={selectedNode.data.criteria}
                    disabled
                    className="w-full bg-slate-950 border border-slate-900 rounded-lg p-3 text-xs text-amber-400 font-mono focus:outline-none"
                  />
                </div>
              )}
            </div>

            {/* Inspector Footer Actions */}
            <div className="p-5 border-t border-slate-800/80 grid grid-cols-2 gap-3 bg-[#070b13]/40">
              <button
                id="btn-delete-node"
                onClick={() => {
                  onNotify('Node deletion is locked in Demo Sandbox');
                }}
                className="flex items-center justify-center space-x-1.5 py-2 px-3 bg-red-950/40 hover:bg-red-900/30 text-red-400 border border-red-900/40 rounded-lg text-xs font-semibold transition-colors cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete</span>
              </button>
              <button
                id="btn-save-node"
                onClick={handleSaveNodeChanges}
                className="flex items-center justify-center space-x-1.5 py-2 px-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold transition-all duration-200 active:scale-95 cursor-pointer shadow-[0_4px_12px_rgba(99,102,241,0.25)]"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Save Changes</span>
              </button>
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-6">
            <CheckSquare className="w-8 h-8 text-slate-600 mb-2" />
            <p className="text-xs text-slate-400 font-mono">Select any workflow node to inspect or configure its system message prompt.</p>
          </div>
        )}
      </div>
    </div>
  );
}
