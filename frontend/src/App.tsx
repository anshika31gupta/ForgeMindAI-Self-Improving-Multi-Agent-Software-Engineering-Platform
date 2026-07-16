import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, GitBranch, History, Cpu, Terminal, Sparkles, 
  Settings, LogOut, Bell, ShieldAlert, ChevronRight, X, Layers
} from 'lucide-react';
import TerminalAccess from './components/TerminalAccess';
import Dashboard from './components/Dashboard';
import WorkflowCanvas from './components/WorkflowCanvas';
import TimelineView from './components/TimelineView';
import MemoryExplorer from './components/MemoryExplorer';
import SessionTrace from './components/SessionTrace';
import PitchMode from './components/PitchMode';
import { ViewType } from './types';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [uid, setUid] = useState('');
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [notification, setNotification] = useState<string>('');
  const [promptSimulationActive, setPromptSimulationActive] = useState(false);

  // Auto-authenticate in development or for quick review if wanted,
  // but let's keep the beautiful Terminal key page as a gate with an easy skip option!
  const handleAuthenticate = (enteredUid: string) => {
    setUid(enteredUid || 'engineering-id-742');
    setIsAuthenticated(true);
    triggerNotification('Authentication verified. Welcome back, Engineer.');
  };

  const triggerNotification = (message: string) => {
    setNotification(message);
  };

  // Automatically fade notification after 4 seconds
  useEffect(() => {
    if (!notification) return;
    const timer = setTimeout(() => {
      setNotification('');
    }, 4000);
    return () => clearTimeout(timer);
  }, [notification]);

  if (!isAuthenticated) {
    return <TerminalAccess onAuthenticate={handleAuthenticate} />;
  }

  return (
    <div className="h-screen w-screen flex bg-[#05080f] text-slate-100 overflow-hidden font-sans">
      {/* Sidebar Navigation */}
      <aside className="w-64 bg-[#080d19] border-r border-slate-800/80 flex flex-col justify-between shrink-0 z-20">
        
        {/* Brand Header */}
        <div className="p-6 border-b border-slate-800/60">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 bg-indigo-600/10 border border-indigo-500/30 rounded-lg flex items-center justify-center text-indigo-400 shadow-[0_0_10px_rgba(99,102,241,0.15)]">
              <Layers className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h1 className="text-md font-bold font-display tracking-tight text-white leading-none">ForgeMind AI</h1>
              <span className="text-[9px] uppercase tracking-widest font-mono text-indigo-400 font-semibold block mt-1">Autonomous Ops</span>
            </div>
          </div>
        </div>

        {/* Navigation list */}
        <nav className="flex-1 py-6 px-4 space-y-1.5 overflow-y-auto">
          <span className="px-3 text-[9px] uppercase font-mono tracking-widest text-slate-500 block mb-2 font-bold">
            Development Cockpit
          </span>

          <button
            id="tab-dashboard"
            onClick={() => {
              setActiveTab('dashboard');
              setPromptSimulationActive(false);
            }}
            className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl text-xs font-mono transition-all duration-150 cursor-pointer ${
              activeTab === 'dashboard' 
                ? 'bg-indigo-600 text-white shadow-md font-semibold' 
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/30'
            }`}
          >
            <LayoutDashboard className="w-4 h-4" />
            <span>Dashboard</span>
          </button>

          <button
            id="tab-workflow"
            onClick={() => {
              setActiveTab('workflow');
              setPromptSimulationActive(false);
            }}
            className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl text-xs font-mono transition-all duration-150 cursor-pointer ${
              activeTab === 'workflow' 
                ? 'bg-indigo-600 text-white shadow-md font-semibold' 
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/30'
            }`}
          >
            <GitBranch className="w-4 h-4" />
            <span>Workflow Graph</span>
          </button>

          <button
            id="tab-timeline"
            onClick={() => {
              setActiveTab('timeline');
              setPromptSimulationActive(false);
            }}
            className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl text-xs font-mono transition-all duration-150 cursor-pointer ${
              activeTab === 'timeline' 
                ? 'bg-indigo-600 text-white shadow-md font-semibold' 
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/30'
            }`}
          >
            <History className="w-4 h-4" />
            <span>Execution Timeline</span>
          </button>

          <button
            id="tab-memory"
            onClick={() => {
              setActiveTab('memory');
              setPromptSimulationActive(false);
            }}
            className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl text-xs font-mono transition-all duration-150 cursor-pointer ${
              activeTab === 'memory' 
                ? 'bg-indigo-600 text-white shadow-md font-semibold' 
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/30'
            }`}
          >
            <Cpu className="w-4 h-4" />
            <span>Memory Explorer</span>
          </button>

          <button
            id="tab-logs"
            onClick={() => {
              setActiveTab('logs');
              setPromptSimulationActive(false);
            }}
            className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl text-xs font-mono transition-all duration-150 cursor-pointer ${
              activeTab === 'logs' 
                ? 'bg-indigo-600 text-white shadow-md font-semibold' 
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/30'
            }`}
          >
            <Terminal className="w-4 h-4" />
            <span>Session Trace</span>
          </button>

          <div className="pt-4 border-t border-slate-800/60 mt-4 space-y-1.5">
            <span className="px-3 text-[9px] uppercase font-mono tracking-widest text-slate-500 block mb-2 font-bold">
              Hackathon Presenter
            </span>

            <button
              id="tab-pitch"
              onClick={() => {
                setActiveTab('pitch');
                setPromptSimulationActive(false);
              }}
              className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl text-xs font-mono transition-all duration-150 cursor-pointer ${
                activeTab === 'pitch' 
                  ? 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white shadow-lg font-semibold border border-indigo-500/20' 
                  : 'text-indigo-400/80 hover:text-indigo-300 hover:bg-indigo-950/20 border border-transparent'
              }`}
            >
              <Sparkles className="w-4 h-4 animate-pulse" />
              <span>Pitch & Script Helper</span>
            </button>
          </div>
        </nav>

        {/* Sidebar Footer Info */}
        <div className="p-4 border-t border-slate-800/60 space-y-3 bg-[#060b14]/50">
          <div className="bg-slate-950/40 p-3 rounded-xl border border-slate-900 flex items-start space-x-2.5">
            <div className="w-2 h-2 rounded-full bg-indigo-500 mt-1 animate-pulse" />
            <div className="text-[10px] text-slate-400 font-mono">
              <span className="font-semibold text-slate-300 block">K8s Status Check</span>
              Staging pods: operational. No memory leaks detected.
            </div>
          </div>

          {/* User Profile Info card */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-lg bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-xs font-bold text-indigo-400 font-mono">
                EN
              </div>
              <div>
                <span className="text-xs font-semibold text-white block truncate max-w-[110px] font-mono">
                  {uid || 'engineering-id-742'}
                </span>
                <span className="text-[9px] uppercase text-emerald-400 font-mono font-bold block">
                  SOC2 Certified
                </span>
              </div>
            </div>
            <button
              id="btn-logout"
              onClick={() => {
                setIsAuthenticated(false);
                setUid('');
              }}
              className="p-1.5 hover:bg-slate-900 rounded-lg text-slate-500 hover:text-slate-300 transition-colors cursor-pointer"
              title="Lock System Terminal"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col overflow-hidden relative">
        
        {/* Dynamic Global Notification Toast Banner */}
        {notification && (
          <div className="absolute top-6 right-6 z-50 bg-[#0e1629] border border-indigo-500/30 px-4 py-3 rounded-xl shadow-[0_10px_25px_rgba(0,0,0,0.5)] flex items-center space-x-3 max-w-sm animate-fade-in font-mono text-xs text-indigo-300">
            <span className="w-2 h-2 rounded-full bg-indigo-400 animate-ping" />
            <div className="flex-1">{notification}</div>
            <button 
              id="btn-close-toast" 
              onClick={() => setNotification('')} 
              className="text-slate-500 hover:text-slate-300 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Dynamic Content View Rendering */}
        {activeTab === 'dashboard' && (
          <Dashboard 
            onNavigateToTab={(tab) => setActiveTab(tab)} 
            promptSimulationActive={promptSimulationActive}
            onSimulationStep={(step) => {
              if (step === 1) triggerNotification('Thought pipeline received. Resolving constraints...');
              if (step === 3) triggerNotification('OpenClaw workspace successfully configured security files.');
              if (step === 5) triggerNotification('Continuous Deployment protocol merged and live!');
            }}
          />
        )}
        {activeTab === 'workflow' && <WorkflowCanvas onNotify={triggerNotification} />}
        {activeTab === 'timeline' && <TimelineView onNotify={triggerNotification} />}
        {activeTab === 'memory' && <MemoryExplorer onNotify={triggerNotification} />}
        {activeTab === 'logs' && <SessionTrace onNotify={triggerNotification} />}
        {activeTab === 'pitch' && (
          <PitchMode 
            onNotify={triggerNotification} 
            onSelectTab={(tab) => setActiveTab(tab)}
            onSetSimulationState={(state) => setPromptSimulationActive(state)}
          />
        )}
      </main>
    </div>
  );
}
