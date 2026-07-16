import React, { useState } from 'react';
import { Terminal, Lock, ShieldCheck, Github, ArrowRight, Server } from 'lucide-react';

interface TerminalAccessProps {
  onAuthenticate: (uid: string) => void;
}

export default function TerminalAccess({ onAuthenticate }: TerminalAccessProps) {
  const [uid, setUid] = useState('engineering-id-742');
  const [accessKey, setAccessKey] = useState('••••••••••••');
  const [maintainSession, setMaintainSession] = useState(true);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!uid.trim()) {
      setError('Identifier UID is required');
      return;
    }
    onAuthenticate(uid);
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-[#05070e] text-slate-100 font-sans px-4 relative overflow-hidden">
      {/* Absolute ambient grid background overlay */}
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Main Container */}
      <div className="w-full max-w-[500px] z-10 flex flex-col items-center">
        {/* Brand Header */}
        <div className="flex flex-col items-center mb-8 text-center">
          <div className="w-14 h-14 bg-indigo-600/20 border border-indigo-500/30 rounded-xl flex items-center justify-center mb-4 shadow-[0_0_15px_rgba(99,102,241,0.2)]">
            <Terminal className="w-7 h-7 text-indigo-400 animate-pulse" />
          </div>
          <h1 className="text-3xl font-bold font-display tracking-tight text-white">ForgeMind AI</h1>
          <p className="text-xs text-indigo-400/80 uppercase tracking-widest mt-1 font-mono">Autonomous Engineering Protocol</p>
        </div>

        {/* Login Box */}
        <div className="w-full bg-[#0d1222]/80 border border-slate-800/80 rounded-2xl p-8 shadow-[0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-md">
          <h2 className="text-xl font-semibold text-white mb-2 font-display">Terminal Access</h2>
          <p className="text-sm text-slate-400 mb-6">Initialize developer credentials to access workspace.</p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 font-mono">
                Identity UID
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500">
                  <Terminal className="w-4 h-4" />
                </span>
                <input
                  id="identity-uid"
                  type="text"
                  value={uid}
                  onChange={(e) => setUid(e.target.value)}
                  className="w-full bg-slate-900/60 border border-slate-800 rounded-lg pl-10 pr-4 py-3 text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all font-mono"
                  placeholder="e.g. engineering-id-742"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 font-mono">
                Access Key
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500">
                  <Lock className="w-4 h-4" />
                </span>
                <input
                  id="access-key"
                  type="password"
                  value={accessKey}
                  onChange={(e) => setAccessKey(e.target.value)}
                  className="w-full bg-slate-900/60 border border-slate-800 rounded-lg pl-10 pr-4 py-3 text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all font-mono"
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  id="maintain-session"
                  type="checkbox"
                  checked={maintainSession}
                  onChange={(e) => setMaintainSession(e.target.checked)}
                  className="rounded border-slate-800 bg-slate-950 text-indigo-600 focus:ring-0 focus:ring-offset-0"
                />
                <span>Maintain Session</span>
              </label>
              <button type="button" className="hover:text-indigo-400 transition-colors">
                Lost Key?
              </button>
            </div>

            {error && (
              <p className="text-xs text-red-400 font-mono mt-1">{error}</p>
            )}

            <button
              id="btn-auth-protocol"
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-medium py-3 px-4 rounded-lg flex items-center justify-center space-x-2 transition-all duration-200 active:scale-[0.98] cursor-pointer shadow-[0_4px_12px_rgba(99,102,241,0.3)] mt-2"
            >
              <span>AUTHENTICATE PROTOCOL</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* External Gateways Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-800/80"></div>
            </div>
            <div className="relative flex justify-center text-xs uppercase font-mono">
              <span className="bg-[#0d1222] px-3 text-slate-500">External Gateways</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 font-mono text-xs">
            <button
              id="btn-gate-github"
              onClick={() => onAuthenticate('engineering-github')}
              className="flex items-center justify-center space-x-2 py-2.5 px-4 bg-slate-900/40 hover:bg-slate-900/80 border border-slate-800/80 rounded-lg transition-colors cursor-pointer text-slate-300"
            >
              <Github className="w-4 h-4" />
              <span>GitHub</span>
            </button>
            <button
              id="btn-gate-enterprise"
              onClick={() => onAuthenticate('engineering-enterprise')}
              className="flex items-center justify-center space-x-2 py-2.5 px-4 bg-slate-900/40 hover:bg-slate-900/80 border border-slate-800/80 rounded-lg transition-colors cursor-pointer text-slate-300"
            >
              <Server className="w-4 h-4" />
              <span>Enterprise</span>
            </button>
          </div>
        </div>

        {/* Security warning card */}
        <div className="w-full mt-6 bg-[#0c1619]/60 border border-emerald-950/40 rounded-xl p-4 flex items-start space-x-3">
          <ShieldCheck className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
          <div className="text-xs text-slate-400">
            <span className="font-semibold text-emerald-400 uppercase tracking-wider block mb-1 font-mono">
              ENGINEERING PROTOCOL COMPLIANCE
            </span>
            Session monitoring active. Access subject to SOC2 Level 3 data persistence guidelines. Unauthorized probes will trigger immediate kernel lockdown.
          </div>
        </div>

        {/* Footer info */}
        <span className="text-[10px] text-slate-600 font-mono mt-8">
          © 2026 ForgeMind AI. Privacy • Terms
        </span>
      </div>
    </div>
  );
}
