import React, { useState, useEffect } from 'react';
import { 
  CheckCircle2, AlertTriangle, RefreshCw, Eye, Terminal, Play, PlaySquare, Sliders, Settings, 
  Activity, Zap, Compass, AlertCircle, Cpu, ShieldAlert, Check
} from 'lucide-react';

interface TimelineViewProps {
  onNotify: (message: string) => void;
}

export default function TimelineView({ onNotify }: TimelineViewProps) {
  const [compilingPercent, setCompilingPercent] = useState(84);
  const [retryActive, setRetryActive] = useState(false);
  const [isLinterPassed, setIsLinterPassed] = useState(true);

  // Auto increment staging compilation logs for realistic look
  useEffect(() => {
    const interval = setInterval(() => {
      setCompilingPercent(prev => {
        if (prev >= 100) {
          onNotify('Autonomous staging deployment v2.4.0-neural-patch compiled successfully!');
          return 100;
        }
        return prev + 4;
      });
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const handleRetryOverride = () => {
    setRetryActive(true);
    onNotify('Injecting environment override variable FM_SECRET_KEY into target pod...');
    setTimeout(() => {
      setRetryActive(false);
      onNotify('Override successful! Hotfix build initialized with secure credential injections.');
    }, 2500);
  };

  return (
    <div className="flex-1 overflow-y-auto bg-[#070b13] text-slate-100 font-sans p-6 space-y-6">
      {/* Header section */}
      <div>
        <h2 className="text-2xl font-bold font-display text-white">Execution Timeline</h2>
        <p className="text-sm text-slate-400">Real-time observability of autonomous deployment protocols.</p>
      </div>

      {/* Metrics Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 font-mono text-xs">
        <div className="bg-[#0a0f19] border border-slate-800/80 rounded-2xl p-5 shadow-sm">
          <span className="text-slate-500 uppercase tracking-wider text-[10px] block mb-1">Total Deployments</span>
          <span className="text-2xl font-bold text-white block font-display">1,248</span>
        </div>
        <div className="bg-[#0a0f19] border border-slate-800/80 rounded-2xl p-5 shadow-sm">
          <span className="text-slate-500 uppercase tracking-wider text-[10px] block mb-1">Success Rate</span>
          <span className="text-2xl font-bold text-emerald-400 block font-display">99.4%</span>
        </div>
        <div className="bg-[#0a0f19] border border-slate-800/80 rounded-2xl p-5 shadow-sm">
          <span className="text-slate-500 uppercase tracking-wider text-[10px] block mb-1">Avg Build Time</span>
          <span className="text-2xl font-bold text-indigo-400 block font-display">42s</span>
        </div>
      </div>

      {/* Main Grid Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Timeline Flow Column */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Item 1: v2.4.0-release */}
          <div className="flex items-start space-x-4 relative">
            <div className="z-10 w-9 h-9 rounded-full bg-emerald-950/40 border border-emerald-900/60 flex items-center justify-center shrink-0 text-emerald-400 mt-1">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            {/* Thread Connector Line */}
            <div className="absolute left-[18px] top-11 bottom-0 w-[1.5px] bg-slate-800/80 -mb-10" />

            <div className="flex-1 bg-[#0a0f19] border border-slate-800/80 rounded-2xl p-5 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/60 pb-3 mb-4">
                <div className="flex items-center space-x-2">
                  <span className="text-[9px] font-bold font-mono tracking-wider uppercase px-2 py-0.5 bg-indigo-950 text-indigo-400 border border-indigo-900/50 rounded">
                    PROD
                  </span>
                  <span className="text-sm font-bold font-display text-white">v2.4.0-release</span>
                  <span className="text-xs font-mono text-slate-500">#fm-8821</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs font-mono mb-4 text-slate-400">
                <div>
                  <span className="text-slate-500 block text-[9px] uppercase tracking-wider mb-1">Branch</span>
                  <span className="flex items-center text-slate-200">
                    <Compass className="w-3.5 h-3.5 mr-1.5 text-indigo-400" />
                    main
                  </span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[9px] uppercase tracking-wider mb-1">Trigger</span>
                  <span className="flex items-center text-slate-200">
                    <Cpu className="w-3.5 h-3.5 mr-1.5 text-indigo-400" />
                    Autonomous Agent (X-12)
                  </span>
                </div>
              </div>

              <div className="flex items-center space-x-3 text-xs font-mono">
                <button
                  id="btn-preview-url"
                  onClick={() => onNotify('Launching secure deployment sandbox container...')}
                  className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-slate-300 rounded border border-slate-800/80 transition-colors flex items-center space-x-1.5 cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>PREVIEW URL</span>
                </button>
                <button
                  id="btn-view-logs-1"
                  className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-slate-300 rounded border border-slate-800/80 transition-colors flex items-center space-x-1.5 cursor-pointer"
                >
                  <Terminal className="w-3.5 h-3.5" />
                  <span>VIEW LOGS</span>
                </button>
              </div>
            </div>
          </div>

          {/* Item 2: feature/neural-patch */}
          <div className="flex items-start space-x-4 relative">
            <div className="z-10 w-9 h-9 rounded-full bg-indigo-950/40 border border-indigo-900/60 flex items-center justify-center shrink-0 text-indigo-400 mt-1">
              <RefreshCw className="w-4 h-4 animate-spin" />
            </div>
            {/* Thread Connector Line */}
            <div className="absolute left-[18px] top-11 bottom-0 w-[1.5px] bg-slate-800/80 -mb-10" />

            <div className="flex-1 bg-[#0a0f19] border border-slate-800/80 rounded-2xl p-5 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/60 pb-3 mb-4">
                <div className="flex items-center space-x-2">
                  <span className="text-[9px] font-bold font-mono tracking-wider uppercase px-2 py-0.5 bg-cyan-950 text-cyan-400 border border-cyan-900/50 rounded">
                    STAGING
                  </span>
                  <span className="text-sm font-bold font-display text-white">feature/neural-patch</span>
                  <span className="text-xs font-mono text-slate-500">#fm-8820</span>
                </div>
              </div>

              {/* Log Console Container */}
              <div className="bg-slate-950/80 border border-slate-900 rounded-xl p-4 font-mono text-[11px] leading-relaxed mb-4 text-slate-400">
                <div>[14:02:11] Injecting dependency graph for context-engine...</div>
                <div>[14:02:12] Running static analysis on branch <span className="text-indigo-400">neural-patch</span></div>
                <div className="text-emerald-400 flex items-center mt-0.5">
                  <Check className="w-3 h-3 mr-1" />
                  [14:02:15] Linter passed (0 warnings)
                </div>
                <div className="flex items-center space-x-2 mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
                  <span>[14:02:18] Compiling assets... {compilingPercent}%</span>
                </div>
              </div>

              <div className="flex items-center space-x-3 text-xs font-mono">
                <button
                  id="btn-cancel-build"
                  onClick={() => onNotify('Aborting autonomous build flow. Cleaning environment handles.')}
                  className="px-3 py-1.5 bg-[#1e0f0f] hover:bg-[#2c1212] text-red-400 border border-red-950 rounded transition-colors cursor-pointer"
                >
                  CANCEL BUILD
                </button>
                <button
                  id="btn-open-terminal"
                  className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-slate-300 rounded border border-slate-800/80 transition-colors cursor-pointer"
                >
                  OPEN TERMINAL
                </button>
              </div>
            </div>
          </div>

          {/* Item 3: hotfix/token-leak */}
          <div className="flex items-start space-x-4 relative">
            <div className="z-10 w-9 h-9 rounded-full bg-red-950/40 border border-red-900/60 flex items-center justify-center shrink-0 text-red-400 mt-1">
              <AlertTriangle className="w-4 h-4 animate-bounce" />
            </div>
            {/* Thread Connector Line */}
            <div className="absolute left-[18px] top-11 bottom-0 w-[1.5px] bg-slate-800/80 -mb-10" />

            <div className="flex-1 bg-[#0a0f19] border border-slate-800/80 rounded-2xl p-5 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/60 pb-3 mb-4">
                <div className="flex items-center space-x-2">
                  <span className="text-[9px] font-bold font-mono tracking-wider uppercase px-2 py-0.5 bg-indigo-950 text-indigo-400 border border-indigo-900/50 rounded">
                    PROD
                  </span>
                  <span className="text-sm font-bold font-display text-white">hotfix/token-leak</span>
                  <span className="text-xs font-mono text-slate-500">#fm-8819</span>
                </div>
              </div>

              {/* Crimson Error Panel */}
              <div className="bg-[#1c0d11] border-l-4 border-red-500 rounded-r-xl p-4 flex items-start space-x-3 mb-4 shadow-[0_5px_15px_rgba(239,68,68,0.05)]">
                <ShieldAlert className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-semibold text-white font-mono">Runtime Configuration Error</h4>
                  <p className="text-[10px] text-red-300/80 mt-1 font-mono">
                    Env variable <span className="font-bold text-red-400 font-mono">FM_SECRET_KEY</span> missing in target environment.
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-3 text-xs font-mono">
                <button
                  id="btn-retry-override"
                  onClick={handleRetryOverride}
                  disabled={retryActive}
                  className={`px-3 py-1.5 rounded transition-all duration-200 text-xs font-semibold flex items-center space-x-1.5 cursor-pointer ${
                    retryActive 
                      ? 'bg-slate-800 text-slate-500' 
                      : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-[0_4px_12px_rgba(99,102,241,0.25)]'
                  }`}
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${retryActive ? 'animate-spin' : ''}`} />
                  <span>RETRY WITH OVERRIDE</span>
                </button>
                <button
                  id="btn-debug-console"
                  className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-slate-300 rounded border border-slate-800/80 transition-colors flex items-center space-x-1.5 cursor-pointer"
                >
                  <Sliders className="w-3.5 h-3.5" />
                  <span>DEBUG IN CONSOLE</span>
                </button>
              </div>
            </div>
          </div>

          {/* Item 4: refactor/logic-gates */}
          <div className="flex items-start space-x-4 relative">
            <div className="z-10 w-9 h-9 rounded-full bg-emerald-950/40 border border-emerald-900/60 flex items-center justify-center shrink-0 text-emerald-400 mt-1">
              <CheckCircle2 className="w-5 h-5" />
            </div>

            <div className="flex-1 bg-[#0a0f19] border border-slate-800/80 rounded-2xl p-5 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/60 pb-3 mb-4">
                <div className="flex items-center space-x-2">
                  <span className="text-[9px] font-bold font-mono tracking-wider uppercase px-2 py-0.5 bg-cyan-950 text-cyan-400 border border-cyan-900/50 rounded">
                    STAGING
                  </span>
                  <span className="text-sm font-bold font-display text-white">refactor/logic-gates</span>
                  <span className="text-xs font-mono text-slate-500">#fm-8818</span>
                </div>
              </div>

              <div className="flex items-center space-x-3 text-xs font-mono">
                <button
                  id="btn-view-logs-4"
                  className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-slate-300 rounded border border-slate-800/80 transition-colors flex items-center space-x-1.5 cursor-pointer"
                >
                  <Terminal className="w-3.5 h-3.5" />
                  <span>VIEW LOGS</span>
                </button>
              </div>
            </div>
          </div>

          {/* Bottom load more */}
          <div className="flex justify-center pt-2">
            <button
              id="btn-load-more"
              onClick={() => onNotify('Loading archived execution commits from PostgreSQL partition database...')}
              className="px-5 py-2 bg-[#0d1221] hover:bg-slate-900 border border-slate-800/80 text-xs font-semibold text-slate-400 hover:text-slate-200 rounded-xl transition-all font-mono cursor-pointer"
            >
              LOAD MORE EXECUTION HISTORY
            </button>
          </div>
        </div>

        {/* Right Sidebar Section */}
        <div className="space-y-6">
          {/* Agent Activity Card */}
          <div className="bg-[#0a0f19] border border-slate-800/80 rounded-2xl p-5 shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-800/60 pb-3 mb-4">
              <span className="text-xs font-bold uppercase tracking-wider font-display text-slate-400">Agent Activity</span>
              <span className="text-slate-500 cursor-pointer hover:text-slate-300 font-mono">•••</span>
            </div>

            <div className="space-y-4">
              <div className="border-l-4 border-indigo-500 pl-4 py-1.5 bg-slate-950/40 rounded-r-xl p-3 border border-slate-900/60">
                <h4 className="text-xs font-bold text-white font-mono flex items-center space-x-1.5">
                  <Zap className="w-3.5 h-3.5 text-indigo-400 animate-bounce" />
                  <span>Agent NeuroCore-9</span>
                </h4>
                <p className="text-[10px] text-slate-400 mt-1.5 font-mono leading-relaxed">
                  Optimizing build sequence for FM-8821. Estimated reduction: <span className="text-emerald-400 font-semibold">4.2s</span>.
                </p>
                <div className="flex items-center text-[9px] font-mono font-bold text-indigo-400 uppercase tracking-widest mt-2.5 space-x-1">
                  <span className="w-1 h-1 rounded-full bg-indigo-400 animate-ping" />
                  <span>Running optimization...</span>
                </div>
              </div>
            </div>
          </div>

          {/* Active Environments */}
          <div className="bg-[#0a0f19] border border-slate-800/80 rounded-2xl p-5 shadow-sm">
            <div className="border-b border-slate-800/60 pb-3 mb-4">
              <span className="text-xs font-bold uppercase tracking-wider font-display text-slate-400">Active Environments</span>
            </div>

            <div className="space-y-3 font-mono text-xs">
              <div className="flex items-center justify-between p-3 bg-slate-950/40 border border-slate-900 rounded-xl">
                <div>
                  <span className="font-semibold text-white block">prod-west-01</span>
                  <span className="text-[10px] text-slate-500">Uptime: 482d 12h</span>
                </div>
                <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
              </div>

              <div className="flex items-center justify-between p-3 bg-slate-950/40 border border-slate-900 rounded-xl">
                <div>
                  <span className="font-semibold text-slate-300 block">staging-core</span>
                  <span className="text-[10px] text-slate-500">Branch: main</span>
                </div>
                <span className="w-2 h-2 rounded-full bg-cyan-400" />
              </div>
            </div>
          </div>

          {/* Recent Events */}
          <div className="bg-[#0a0f19] border border-slate-800/80 rounded-2xl p-5 shadow-sm">
            <div className="border-b border-slate-800/60 pb-3 mb-4">
              <span className="text-xs font-bold uppercase tracking-wider font-display text-slate-400">Recent Events</span>
            </div>

            <div className="space-y-3 font-mono text-[11px] text-slate-400">
              <div className="flex items-start justify-between space-x-2">
                <span className="text-slate-600 shrink-0">12:44</span>
                <span className="text-slate-300 text-right">Manual trigger by admin@forgemind.ai</span>
              </div>
              <div className="flex items-start justify-between space-x-2">
                <span className="text-slate-600 shrink-0">11:32</span>
                <span className="text-slate-300 text-right">Auto-scaling group: increased to 12 nodes</span>
              </div>
              <div className="flex items-start justify-between space-x-2">
                <span className="text-slate-600 shrink-0">10:15</span>
                <span className="text-red-400 text-right font-semibold">Alert: Database latency spike detected</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
