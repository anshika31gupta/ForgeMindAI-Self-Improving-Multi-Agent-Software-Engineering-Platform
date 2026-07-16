import React, { useState } from 'react';
import { 
  Terminal, ShieldAlert, Cpu, Layers, RefreshCw, AlertCircle, PlaySquare, ChevronRight, Activity, ArrowLeftRight
} from 'lucide-react';

interface SessionTraceProps {
  onNotify: (message: string) => void;
}

export default function SessionTrace({ onNotify }: SessionTraceProps) {
  const [pods, setPods] = useState([
    { name: 'helios-service-abc12', status: 'Running', restarts: 4, cpu: '12%', memory: '512MB' },
    { name: 'helios-service-xyz88', status: 'CrashLoopBackOff', restarts: 12, cpu: '0%', memory: '64MB' },
    { name: 'helios-db-pool-v4', status: 'Running', restarts: 0, cpu: '24%', memory: '1.2GB' }
  ]);

  const [isRunningDiagnostics, setIsRunningDiagnostics] = useState(false);

  const handleRunDiagnostics = () => {
    setIsRunningDiagnostics(true);
    onNotify('Querying Kubernetes cluster telemetry API on production-west-01...');
    setTimeout(() => {
      setIsRunningDiagnostics(false);
      setPods(prev => prev.map(p => {
        if (p.name === 'helios-service-xyz88') {
          return { ...p, status: 'Recovering', restarts: p.restarts + 1, cpu: '5%' };
        }
        return p;
      }));
      onNotify('Diagnostic pass complete: Connection pool recycling triggered. Pod starting handshake protocol.');
    }, 2500);
  };

  return (
    <div className="flex-1 overflow-y-auto bg-[#070b13] text-slate-100 font-sans p-6 space-y-6">
      {/* Top Session Header Details */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <span className="text-xs text-indigo-400 font-mono uppercase tracking-widest block mb-1">Observability Traces</span>
          <h2 className="text-2xl font-bold font-display text-white">Session Trace #FM-88219-X</h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 font-mono text-xs">
          <div className="bg-[#0a0f19] border border-slate-800/80 rounded-xl px-4 py-2">
            <span className="text-slate-500 text-[9px] uppercase tracking-wider block">Timestamp</span>
            <span className="text-white font-semibold block mt-0.5">2026-07-16 10:45</span>
          </div>
          <div className="bg-[#0a0f19] border border-slate-800/80 rounded-xl px-4 py-2">
            <span className="text-slate-500 text-[9px] uppercase tracking-wider block">Duration</span>
            <span className="text-indigo-400 font-semibold block mt-0.5">12.4s</span>
          </div>
          <div className="bg-[#0a0f19] border border-slate-800/80 rounded-xl px-4 py-2">
            <span className="text-slate-500 text-[9px] uppercase tracking-wider block">Cost</span>
            <span className="text-emerald-400 font-semibold block mt-0.5">$0.024</span>
          </div>
        </div>
      </div>

      {/* Main Grid: Left traces timeline, Right diagnostics table */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Trace Timeline (Phases 1-4) */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Phase 1: Agent Thought */}
          <div className="flex items-start space-x-4 relative">
            <div className="z-10 w-8 h-8 rounded-full bg-indigo-950/50 border border-indigo-900 flex items-center justify-center shrink-0 text-indigo-400 font-bold font-mono text-xs mt-1">
              1
            </div>
            <div className="absolute left-4 top-10 bottom-0 w-[1.5px] bg-slate-800/80 -mb-10" />

            <div className="flex-1 bg-[#0a0f19] border border-slate-800/80 rounded-2xl p-5 shadow-sm">
              <span className="text-[10px] font-mono uppercase tracking-wider text-indigo-400 font-semibold block mb-2">
                Agent Thought (Aura-4)
              </span>
              <p className="text-xs text-slate-300 font-mono leading-relaxed bg-slate-950/40 border border-slate-900 rounded-lg p-3">
                "Goal: Resolve continuous integration container vulnerability warning. Running cluster probe validation checks to locate unhealthy nodes."
              </p>
            </div>
          </div>

          {/* Phase 2: Tool Execution */}
          <div className="flex items-start space-x-4 relative">
            <div className="z-10 w-8 h-8 rounded-full bg-cyan-950/50 border border-cyan-900 flex items-center justify-center shrink-0 text-cyan-400 font-bold font-mono text-xs mt-1">
              2
            </div>
            <div className="absolute left-4 top-10 bottom-0 w-[1.5px] bg-slate-800/80 -mb-10" />

            <div className="flex-1 bg-[#0a0f19] border border-slate-800/80 rounded-2xl p-5 shadow-sm">
              <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-400 font-semibold block mb-2">
                Tool Execution (kubectl client)
              </span>
              
              {/* Shell output mockup */}
              <div className="bg-slate-950 border border-slate-900 rounded-xl p-4 font-mono text-[11px] text-slate-400 leading-relaxed space-y-1">
                <div className="text-slate-500">$ kubectl get pods -n production</div>
                <div className="grid grid-cols-4 gap-2 text-slate-300 border-b border-slate-900 pb-1 font-semibold">
                  <span>NAME</span>
                  <span>READY</span>
                  <span>STATUS</span>
                  <span>AGE</span>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  <span>helios-service-abc12</span>
                  <span className="text-emerald-400">1/1</span>
                  <span className="text-emerald-400">Running</span>
                  <span>12h</span>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  <span className="text-red-400">helios-service-xyz88</span>
                  <span className="text-red-400">0/1</span>
                  <span className="text-red-400">Error</span>
                  <span>2m</span>
                </div>
              </div>
            </div>
          </div>

          {/* Phase 3: System Exception Detected */}
          <div className="flex items-start space-x-4 relative">
            <div className="z-10 w-8 h-8 rounded-full bg-red-950/50 border border-red-900 flex items-center justify-center shrink-0 text-red-400 font-bold font-mono text-xs mt-1">
              3
            </div>
            <div className="absolute left-4 top-10 bottom-0 w-[1.5px] bg-slate-800/80 -mb-10" />

            <div className="flex-1 bg-[#0a0f19] border border-slate-800/80 rounded-2xl p-5 shadow-sm">
              <span className="text-[10px] font-mono uppercase tracking-wider text-red-400 font-semibold block mb-2">
                System Exception Detected (Pod Failure)
              </span>

              <div className="bg-[#1c0d11] border border-red-900/40 rounded-xl p-4 flex items-start space-x-3 shadow-[0_5px_15px_rgba(239,68,68,0.05)]">
                <ShieldAlert className="w-5 h-5 text-red-500 shrink-0 mt-0.5 animate-pulse" />
                <div className="font-mono text-xs">
                  <h4 className="font-bold text-white mb-1">CrashLoopBackOff Exceptions</h4>
                  <p className="text-[10px] text-red-300 leading-normal">
                    helios-service-xyz88 crashed due to failed connection pool handshake. Host 'db-cluster. Helios' was unreachable during the socket connect phase.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Phase 4: Scaling Response */}
          <div className="flex items-start space-x-4">
            <div className="z-10 w-8 h-8 rounded-full bg-emerald-950/50 border border-emerald-900 flex items-center justify-center shrink-0 text-emerald-400 font-bold font-mono text-xs mt-1">
              4
            </div>

            <div className="flex-1 bg-[#0a0f19] border border-slate-800/80 rounded-2xl p-5 shadow-sm">
              <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-400 font-semibold block mb-2">
                Decision Engine Scaling Response
              </span>
              <p className="text-xs text-slate-300 font-mono leading-relaxed bg-slate-950/40 border border-slate-900 rounded-lg p-3">
                "Triggered autonomous self-healing rolling policy. Recycled broken connection slots in pooling cluster, verified secure SSL Handshake, and successfully re-routed healthy staging traffic to hash <span className="text-indigo-400">#fm-8818</span>."
              </p>
            </div>
          </div>

        </div>

        {/* Right side diagnostics panel */}
        <div className="space-y-6">
          
          {/* Diagnostic Control Card */}
          <div className="bg-[#0a0f19] border border-slate-800/80 rounded-2xl p-5 shadow-sm">
            <h3 className="text-xs font-bold uppercase tracking-wider font-display text-slate-400 border-b border-slate-800/60 pb-3 mb-4">
              Real-time Diagnostic Center
            </h3>

            <p className="text-xs text-slate-400 font-mono mb-4 leading-relaxed">
              Scan, verify, and restart pods manually within the cluster environment.
            </p>

            <button
              id="btn-run-diagnostics"
              onClick={handleRunDiagnostics}
              disabled={isRunningDiagnostics}
              className={`w-full py-2.5 px-4 rounded-xl font-semibold text-xs transition-all duration-200 active:scale-95 flex items-center justify-center space-x-2 cursor-pointer ${
                isRunningDiagnostics 
                  ? 'bg-slate-800 text-slate-500 cursor-not-allowed' 
                  : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-[0_4px_12px_rgba(99,102,241,0.25)]'
              }`}
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isRunningDiagnostics ? 'animate-spin' : ''}`} />
              <span>RUN DIAGNOSTICS</span>
            </button>
          </div>

          {/* Pod Status Table Card */}
          <div className="bg-[#0a0f19] border border-slate-800/80 rounded-2xl p-5 shadow-sm">
            <h3 className="text-xs font-bold uppercase tracking-wider font-display text-slate-400 border-b border-slate-800/60 pb-3 mb-4">
              Cluster Pods Diagnostics
            </h3>

            <div className="space-y-3 font-mono text-[11px]">
              {pods.map((pod, idx) => (
                <div key={idx} className="p-3 bg-slate-950/40 border border-slate-900 rounded-xl space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-white">{pod.name}</span>
                    <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold uppercase ${
                      pod.status === 'Running' ? 'bg-emerald-950 text-emerald-400' :
                      pod.status === 'Recovering' ? 'bg-cyan-950 text-cyan-400 animate-pulse' :
                      'bg-red-950 text-red-400'
                    }`}>
                      {pod.status}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-slate-500 text-[10px]">
                    <div>
                      <span className="block uppercase text-[8px]">Restarts</span>
                      <span className="text-slate-300">{pod.restarts}</span>
                    </div>
                    <div>
                      <span className="block uppercase text-[8px]">CPU</span>
                      <span className="text-slate-300">{pod.cpu}</span>
                    </div>
                    <div>
                      <span className="block uppercase text-[8px]">Memory</span>
                      <span className="text-slate-300">{pod.memory}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
