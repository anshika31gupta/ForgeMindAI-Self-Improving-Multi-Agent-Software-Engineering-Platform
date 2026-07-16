import React, { useState, useEffect } from 'react';
import { 
  Rocket, Server, Activity, ShieldCheck, RefreshCw, Layers, Cpu, 
  MessageSquare, ChevronRight, Play, Sliders, CheckCircle2, AlertCircle, Sparkles
} from 'lucide-react';
import { TraceStep } from '../types';

interface DashboardProps {
  onNavigateToTab: (tab: string) => void;
  promptSimulationActive: boolean;
  onSimulationStep?: (step: number) => void;
}

export default function Dashboard({ onNavigateToTab, promptSimulationActive, onSimulationStep }: DashboardProps) {
  const [activeTab, setActiveTab] = useState<'slack' | 'github' | 'deployments'>('slack');
  const [promptInput, setPromptInput] = useState('Build a secure authentication system.');
  const [isRunningSim, setIsRunningSim] = useState(false);
  const [simSteps, setSimSteps] = useState<TraceStep[]>([
    {
      timestamp: '14:20:01.23',
      type: 'Thought',
      label: 'Thought: Intent Analysis',
      content: "Parsed user query for 'Infrastructure scaling patterns'. Identifying cluster metrics..."
    },
    {
      timestamp: '14:20:01.45',
      type: 'Action',
      label: 'Action: API Call (Metabase)',
      content: 'GET /v1/metrics?type=latency&interval=1h'
    },
    {
      timestamp: '14:20:01.89',
      type: 'Response',
      label: 'Response: Success (200 OK)',
      content: 'Data received. Initializing reasoning block for optimization strategies.'
    }
  ]);
  const [isThinking, setIsThinking] = useState(true);

  // Auto-simulation trigger for pitch video integration
  useEffect(() => {
    if (promptSimulationActive) {
      handleRunSimulation();
    }
  }, [promptSimulationActive]);

  const handleRunSimulation = () => {
    if (isRunningSim) return;
    setIsRunningSim(true);
    setIsThinking(true);
    setSimSteps([]);

    const timeline = [
      {
        delay: 800,
        step: {
          timestamp: '10:45:02.10',
          type: 'Thought' as const,
          label: 'Thought: Decomposing User Intent',
          content: `Analyzing prompt: "${promptInput}". Dispatching to sub-agents via Hermes Broker.`
        }
      },
      {
        delay: 2000,
        step: {
          timestamp: '10:45:03.45',
          type: 'Action' as const,
          label: 'Action: Planner Agent routing',
          content: 'Creating visual task breakdown & execution order in PostgreSQL task table.'
        }
      },
      {
        delay: 3800,
        step: {
          timestamp: '10:45:05.15',
          type: 'Action' as const,
          label: 'Action: OpenClaw workspace init',
          content: 'Checking out repository branch feature/security-auth. Generating secure JWT authentication service module.'
        }
      },
      {
        delay: 5500,
        step: {
          timestamp: '10:45:07.80',
          type: 'Response' as const,
          label: 'Response: Reviewer Code Validation',
          content: 'Linter passed. Static analysis completed. 0 safety vulnerabilities. Cryptographic key strength verified.'
        }
      },
      {
        delay: 7200,
        step: {
          timestamp: '10:45:09.92',
          type: 'System' as const,
          label: 'System: Executor Finalizing',
          content: 'Merging code to features, deploying mock development container preview successfully on Port 3000.'
        }
      }
    ];

    timeline.forEach(({ delay, step }, index) => {
      setTimeout(() => {
        setSimSteps(prev => [...prev, step]);
        if (onSimulationStep) {
          onSimulationStep(index + 1);
        }
        if (index === timeline.length - 1) {
          setIsThinking(false);
          setIsRunningSim(false);
        }
      }, delay);
    });
  };

  return (
    <div className="flex-1 overflow-y-auto bg-[#070b13] text-slate-100 font-sans p-6 space-y-6">
      {/* Top Info Bar */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <div className="text-xs text-indigo-400 font-mono tracking-widest uppercase mb-1">Project Selector</div>
          <div className="flex items-center space-x-3">
            <h2 className="text-2xl font-bold font-display text-white">Project Helios</h2>
            <div className="w-8 h-8 bg-indigo-600/10 border border-indigo-500/20 rounded-lg flex items-center justify-center text-indigo-400">
              <Rocket className="w-4 h-4 animate-pulse" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 md:gap-8 font-mono text-xs">
          <div className="bg-slate-900/30 border border-slate-800/50 rounded-xl px-4 py-2">
            <span className="text-slate-500 block text-[10px] uppercase tracking-wider">System Status</span>
            <span className="flex items-center text-emerald-400 font-semibold mt-0.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping mr-2" />
              Operational
            </span>
          </div>

          <div className="bg-slate-900/30 border border-slate-800/50 rounded-xl px-4 py-2">
            <span className="text-slate-500 block text-[10px] uppercase tracking-wider">Uptime</span>
            <span className="text-white font-semibold block mt-0.5">99.99%</span>
          </div>

          <div className="bg-slate-900/30 border border-slate-800/50 rounded-xl px-4 py-2">
            <span className="text-slate-500 block text-[10px] uppercase tracking-wider">Active Agents</span>
            <span className="text-white font-semibold block mt-0.5">12 <span className="text-slate-500 text-[10px]">/ 15 fleet</span></span>
          </div>

          <div className="bg-slate-900/30 border border-slate-800/50 rounded-xl px-4 py-2">
            <span className="text-slate-500 block text-[10px] uppercase tracking-wider">Queue Length</span>
            <span className="text-indigo-400 font-semibold block mt-0.5">4 <span className="text-slate-500 text-[10px]">tasks</span></span>
          </div>
        </div>
      </div>

      {/* Interactive Command Prompt */}
      <div className="bg-gradient-to-r from-[#0a1224] to-[#0d162d] border border-indigo-500/15 rounded-2xl p-5 shadow-[0_10px_30px_rgba(0,0,0,0.3)]">
        <div className="flex items-center space-x-2 text-xs font-mono text-indigo-400 uppercase tracking-widest mb-3">
          <Sparkles className="w-4 h-4" />
          <span>Interactive Protocol Executor</span>
        </div>
        <div className="flex flex-col sm:flex-row items-stretch gap-3">
          <input
            id="prompt-sim-input"
            type="text"
            value={promptInput}
            onChange={(e) => setPromptInput(e.target.value)}
            disabled={isRunningSim}
            className="flex-1 bg-slate-950/80 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-indigo-500 transition-colors font-mono"
            placeholder="Instruct Hermes Broker (e.g. Build API, run docker validation)..."
          />
          <button
            id="btn-run-sim"
            onClick={handleRunSimulation}
            disabled={isRunningSim}
            className={`px-5 py-3 rounded-xl flex items-center justify-center space-x-2 font-semibold text-sm transition-all duration-200 active:scale-95 cursor-pointer ${
              isRunningSim 
                ? 'bg-slate-800 text-slate-500 cursor-not-allowed' 
                : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-[0_4px_12px_rgba(99,102,241,0.3)]'
            }`}
          >
            <Play className="w-4 h-4 fill-current" />
            <span>DISPATCH</span>
          </button>
        </div>
      </div>

      {/* Main Core Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Core Panel (Hermes Trace) */}
        <div className="lg:col-span-2 bg-[#0a0f19] border border-slate-800/80 rounded-2xl p-6 flex flex-col justify-between shadow-sm min-h-[400px]">
          <div>
            <div className="flex items-center justify-between border-b border-slate-800/60 pb-4 mb-4">
              <div className="flex items-center space-x-2">
                <Layers className="w-5 h-5 text-indigo-400" />
                <h3 className="text-md font-bold font-display text-white">Hermes Trace – Real-time Execution</h3>
              </div>
              <div className="flex items-center space-x-2">
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <span className="text-[10px] text-emerald-400 font-mono tracking-widest uppercase">Live</span>
              </div>
            </div>

            {/* Trace Steps List */}
            <div className="space-y-4">
              {simSteps.map((step, idx) => (
                <div key={idx} className="flex items-start space-x-4 border-l border-slate-800 pl-4 py-1 relative">
                  {/* Glowing Node Point */}
                  <div className={`absolute -left-[5px] top-2.5 w-2 h-2 rounded-full ${
                    step.type === 'Thought' ? 'bg-indigo-400 shadow-[0_0_8px_rgba(129,140,248,0.5)]' :
                    step.type === 'Action' ? 'bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.5)]' :
                    step.type === 'Response' ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.5)]' :
                    'bg-slate-400'
                  }`} />
                  
                  <div className="flex-1 font-mono text-xs">
                    <div className="flex items-center justify-between mb-1">
                      <span className={`font-semibold ${
                        step.type === 'Thought' ? 'text-indigo-400' :
                        step.type === 'Action' ? 'text-cyan-400' :
                        step.type === 'Response' ? 'text-emerald-400' :
                        'text-slate-300'
                      }`}>
                        {step.label}
                      </span>
                      <span className="text-slate-600 text-[10px]">{step.timestamp}</span>
                    </div>
                    <p className="text-slate-400 bg-slate-950/40 border border-slate-900 rounded px-3 py-1.5 leading-relaxed mt-1">
                      {step.content}
                    </p>
                  </div>
                </div>
              ))}

              {isThinking && (
                <div className="flex items-start space-x-4 border-l border-slate-800 pl-4 py-2 relative">
                  <div className="absolute -left-[5px] top-4 w-2 h-2 rounded-full bg-slate-600 animate-pulse" />
                  <div className="flex-1 font-mono text-xs">
                    <div className="text-slate-500 flex items-center space-x-2">
                      <span>Thinking</span>
                      <span className="flex space-x-1">
                        <span className="w-1 h-1 bg-slate-500 rounded-full animate-bounce [animation-delay:-0.3s]" />
                        <span className="w-1 h-1 bg-slate-500 rounded-full animate-bounce [animation-delay:-0.15s]" />
                        <span className="w-1 h-1 bg-slate-500 rounded-full animate-bounce" />
                      </span>
                    </div>
                    <span className="text-[10px] text-slate-600">In progress</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Core Panel (Execution Graph & Errors) */}
        <div className="space-y-6">
          {/* Execution Graph Visualizer */}
          <div className="bg-[#0a0f19] border border-slate-800/80 rounded-2xl p-5 shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-800/60 pb-3 mb-4">
              <h4 className="text-xs font-bold uppercase tracking-wider font-display text-slate-400">Execution Graph</h4>
              <RefreshCw className="w-3.5 h-3.5 text-slate-500 animate-spin" />
            </div>
            
            {/* Visualizer Stage Container */}
            <div className="relative h-[180px] bg-slate-950/60 border border-slate-900 rounded-xl flex flex-col items-center justify-center overflow-hidden">
              <div className="absolute inset-0 grid-bg opacity-40" />
              
              {/* Dynamic neural node mock representation */}
              <div className="w-12 h-12 rounded-full border border-indigo-500/40 bg-indigo-600/10 flex items-center justify-center animate-pulse z-10 shadow-[0_0_20px_rgba(99,102,241,0.2)]">
                <Cpu className="w-5 h-5 text-indigo-400" />
              </div>
              
              {/* Orbiting rings */}
              <div className="absolute w-24 h-24 rounded-full border border-dashed border-indigo-500/20 animate-[spin_8s_linear_infinite]" />
              <div className="absolute w-36 h-36 rounded-full border border-slate-800/60 animate-[spin_12s_linear_infinite_reverse]" />
              
              <div className="mt-4 font-mono text-[10px] text-slate-400 z-10 flex items-center space-x-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-ping" />
                <span>Analyzing topology...</span>
              </div>
            </div>
          </div>

          {/* Recent Errors Panel */}
          <div className="bg-[#0a0f19] border border-slate-800/80 rounded-2xl p-5 shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-800/60 pb-3 mb-4">
              <h4 className="text-xs font-bold uppercase tracking-wider font-display text-slate-400">Recent Errors</h4>
              <span className="text-[9px] font-mono bg-red-950/40 text-red-400 border border-red-900/40 px-1.5 py-0.5 rounded">
                Strict Guard
              </span>
            </div>

            <div className="flex flex-col items-center justify-center py-4 text-center">
              <div className="w-10 h-10 rounded-full bg-emerald-950/30 border border-emerald-900/40 flex items-center justify-center mb-2">
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
              </div>
              <p className="text-xs font-mono text-slate-300 font-semibold">No errors detected</p>
              <p className="text-[10px] font-mono text-slate-500 mt-1">Checked on cluster pods 2m ago</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section: Metrics & Tabs */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Token Usage & Infrastructure */}
        <div className="bg-[#0a0f19] border border-slate-800/80 rounded-2xl p-5 shadow-sm space-y-5">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold uppercase tracking-wider font-display text-slate-400">Token Usage (Today)</span>
              <span className="text-md font-bold font-mono text-indigo-400">$142.10</span>
            </div>
            {/* Simple CSS-based bar chart */}
            <div className="flex items-end justify-between h-20 px-2 pt-2 bg-slate-950/40 border border-slate-900 rounded-xl">
              <div className="w-4 bg-slate-800 rounded-t-sm h-[35%]" />
              <div className="w-4 bg-slate-800 rounded-t-sm h-[48%]" />
              <div className="w-4 bg-indigo-600/40 border border-indigo-500/30 rounded-t-sm h-[65%]" />
              <div className="w-4 bg-slate-800 rounded-t-sm h-[20%]" />
              <div className="w-4 bg-indigo-500/80 rounded-t-sm h-[80%]" />
              <div className="w-4 bg-slate-800 rounded-t-sm h-[30%]" />
              <div className="w-4 bg-indigo-400 rounded-t-sm h-[95%]" />
            </div>
            <div className="flex justify-between text-[9px] font-mono text-slate-600 mt-2 px-1">
              <span>00:00</span>
              <span>Now</span>
            </div>
          </div>

          <div className="border-t border-slate-800/60 pt-4 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider font-display text-slate-400">Infrastructure Metrics</h4>
            <div>
              <div className="flex justify-between text-[10px] font-mono mb-1.5">
                <span className="text-slate-400">Memory Usage</span>
                <span className="text-indigo-400">6.4GB / 12GB</span>
              </div>
              <div className="w-full bg-slate-950 rounded-full h-1.5 overflow-hidden border border-slate-900">
                <div className="bg-indigo-500 h-full rounded-full" style={{ width: '53.3%' }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-[10px] font-mono mb-1.5">
                <span className="text-slate-400">CPU Load</span>
                <span className="text-cyan-400">42%</span>
              </div>
              <div className="w-full bg-slate-950 rounded-full h-1.5 overflow-hidden border border-slate-900">
                <div className="bg-cyan-500 h-full rounded-full" style={{ width: '42%' }} />
              </div>
            </div>
          </div>
        </div>

        {/* Tabs: Slack, GitHub, Deployments */}
        <div className="bg-[#0a0f19] border border-slate-800/80 rounded-2xl p-5 shadow-sm lg:col-span-2 flex flex-col">
          <div className="flex border-b border-slate-800/80 mb-4 font-mono text-xs">
            <button
              onClick={() => setActiveTab('slack')}
              className={`py-2 px-4 border-b-2 font-medium transition-colors cursor-pointer ${
                activeTab === 'slack' ? 'border-indigo-500 text-white' : 'border-transparent text-slate-500 hover:text-slate-300'
              }`}
            >
              Slack Feed
            </button>
            <button
              onClick={() => setActiveTab('github')}
              className={`py-2 px-4 border-b-2 font-medium transition-colors cursor-pointer ${
                activeTab === 'github' ? 'border-indigo-500 text-white' : 'border-transparent text-slate-500 hover:text-slate-300'
              }`}
            >
              GitHub Activity
            </button>
            <button
              onClick={() => setActiveTab('deployments')}
              className={`py-2 px-4 border-b-2 font-medium transition-colors cursor-pointer ${
                activeTab === 'deployments' ? 'border-indigo-500 text-white' : 'border-transparent text-slate-500 hover:text-slate-300'
              }`}
            >
              Prompt Library
            </button>
          </div>

          <div className="flex-1 overflow-y-auto space-y-3 pr-1 max-h-[220px]">
            {activeTab === 'slack' && (
              <>
                {/* Slack Approval card */}
                <div className="bg-[#0e1629] border border-indigo-950/40 rounded-xl p-4 flex items-start justify-between space-x-3">
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 rounded-lg bg-indigo-950/60 border border-indigo-900/50 flex items-center justify-center text-indigo-400 font-mono text-xs font-semibold shrink-0">
                      #ap
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="text-xs font-semibold text-white font-mono">#approvals-prod</span>
                        <span className="text-[10px] text-slate-500 font-mono">2m ago</span>
                      </div>
                      <p className="text-xs text-slate-300 mt-1">
                        Agent <span className="text-indigo-400 font-mono font-medium">Aura-4</span> requesting DB migration approval for Project Helios.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 shrink-0 font-mono">
                    <button
                      id="btn-slack-approve"
                      onClick={() => alert('Database migration approved inside simulated Slack channel.')}
                      className="px-2.5 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded text-[10px] font-semibold transition-colors cursor-pointer"
                    >
                      Approve
                    </button>
                    <button
                      id="btn-slack-details"
                      className="px-2.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-slate-300 rounded text-[10px] border border-slate-800 transition-colors"
                    >
                      Details
                    </button>
                  </div>
                </div>

                <div className="bg-[#0d1221]/40 border border-slate-900 rounded-xl p-4 flex items-start space-x-3">
                  <div className="w-8 h-8 rounded-lg bg-slate-900/60 border border-slate-800/60 flex items-center justify-center text-slate-500 font-mono text-xs font-semibold shrink-0">
                    #ap
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="text-xs font-semibold text-slate-300 font-mono">#approvals-prod</span>
                      <span className="text-[10px] text-slate-500 font-mono">14m ago</span>
                    </div>
                    <p className="text-xs text-slate-400 mt-1">
                      Agent <span className="text-indigo-400 font-mono font-medium">Hermes-2</span> generated PR #204: "Optimization of Vector Indices"
                    </p>
                  </div>
                </div>

                <div className="bg-[#0d1221]/40 border border-slate-900 rounded-xl p-4 flex items-start space-x-3">
                  <div className="w-8 h-8 rounded-lg bg-slate-900/60 border border-slate-800/60 flex items-center justify-center text-slate-500 font-mono text-xs font-semibold shrink-0">
                    #al
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="text-xs font-semibold text-slate-300 font-mono">#alerts-high</span>
                      <span className="text-[10px] text-slate-500 font-mono">1h ago</span>
                    </div>
                    <p className="text-xs text-slate-400 mt-1">
                      Infrastructure scale-up successful. Node count: 8.
                    </p>
                  </div>
                </div>
              </>
            )}

            {activeTab === 'github' && (
              <>
                <div className="bg-[#0d1221]/40 border border-slate-900 rounded-xl p-4 flex items-start space-x-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-950/20 border border-emerald-900/30 flex items-center justify-center text-emerald-400 shrink-0">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="text-xs font-semibold text-white font-mono">Merged Commit #f2b842</span>
                      <span className="text-[10px] text-slate-500 font-mono">12m ago</span>
                    </div>
                    <p className="text-xs text-slate-300 mt-1">
                      "feat(auth): add Argon2 hashing protocol to security layers" merged to branch <span className="text-indigo-400">main</span>.
                    </p>
                  </div>
                </div>

                <div className="bg-[#0d1221]/40 border border-slate-900 rounded-xl p-4 flex items-start space-x-3">
                  <div className="w-8 h-8 rounded-lg bg-indigo-950/30 border border-indigo-900/40 flex items-center justify-center text-indigo-400 shrink-0">
                    <MessageSquare className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="text-xs font-semibold text-slate-300 font-mono">Pull Request Opened #206</span>
                      <span className="text-[10px] text-slate-500 font-mono">42m ago</span>
                    </div>
                    <p className="text-xs text-slate-400 mt-1">
                      "refactor(db): implement pooling optimizations for SQLAlchemy" created by Agent OpenClaw.
                    </p>
                  </div>
                </div>
              </>
            )}

            {activeTab === 'deployments' && (
              <>
                <div className="bg-[#0e1629] border border-indigo-950/40 rounded-xl p-4 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-semibold text-white font-mono">v2.4.1 (Active)</span>
                    <p className="text-[10px] text-slate-400 mt-1">Active deployment version using stable Hermes pipeline models.</p>
                  </div>
                  <span className="text-[9px] uppercase font-mono px-2 py-0.5 bg-emerald-950 text-emerald-400 border border-emerald-900/40 rounded">
                    Operational
                  </span>
                </div>

                <div className="bg-[#0d1221]/40 border border-slate-900 rounded-xl p-4 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-semibold text-slate-300 font-mono">v2.5.0-beta.2 (Staged)</span>
                    <p className="text-[10px] text-slate-500 mt-1">Staged in Sandbox cluster for stress-testing and safety verifications.</p>
                  </div>
                  <button
                    onClick={() => onNavigateToTab('timeline')}
                    className="flex items-center space-x-1.5 text-xs text-indigo-400 hover:text-indigo-300 transition-colors font-mono cursor-pointer"
                  >
                    <span>View Staging</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
