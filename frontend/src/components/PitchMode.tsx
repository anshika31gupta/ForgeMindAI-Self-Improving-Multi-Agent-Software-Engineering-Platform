import React, { useState, useEffect } from 'react';
import { 
  Play, Pause, Sliders, ChevronRight, Volume2, Sparkles, Monitor, Speech, Clock, HelpCircle, ArrowRight
} from 'lucide-react';

interface PitchScene {
  id: string;
  name: string;
  tab: string;
  duration: string;
  focusElement: string;
  narration: string;
  visualCues: string;
}

interface PitchModeProps {
  onNotify: (message: string) => void;
  onSelectTab: (tab: string) => void;
  onSetSimulationState: (state: boolean) => void;
}

export default function PitchMode({ onNotify, onSelectTab, onSetSimulationState }: PitchModeProps) {
  const [currentSceneIndex, setCurrentSceneIndex] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [secondsElapsed, setSecondsElapsed] = useState(0);
  const [speechRate, setSpeechRate] = useState<'normal' | 'fast' | 'slow'>('normal');

  const scenes: PitchScene[] = [
    {
      id: 'scene-1',
      name: 'Scene 1: Introduction & Security Gateway',
      tab: 'terminal',
      duration: '25s',
      focusElement: 'Terminal key entry: engineering-id-742',
      narration: "Hey everyone, we're building ForgeMind AI, the next-generation autonomous engineering platform designed to handle complex codebase deployment operations. When you first login to the ForgeMind platform, our SOC2 compliant terminal gate ensures SOC2 Level 3 safety and strictly authenticated dev credentials before any autonomous agent handles get dispatched.",
      visualCues: "Start on the login/terminal key page. Point out the 'Engineering Protocol Compliance' notice at the bottom. Type 'engineering-id-742' and hit AUTHENTICATE PROTOCOL to unlock."
    },
    {
      id: 'scene-2',
      name: 'Scene 2: Main Dashboard & Agent Broker',
      tab: 'dashboard',
      duration: '40s',
      focusElement: 'Hermes Trace simulator panel',
      narration: "Welcome to Project Helios. Once inside, you meet the Hermes Execution Trace—our central orchestrator designed to dispatch sub-agents in real-time. Instead of static mock panels, you can type any user instruct direct into our terminal—like optimizing scaling or compiling configurations. Watch as Hermes decomposes the prompt, allocates resources, and tracks active token prices dynamically.",
      visualCues: "Point to the system status cards. Enter a prompt like 'Deploy secure authentication API' in the Interactive Protocol Executor box and click DISPATCH. Point to the streaming steps and CPU/Memory loads."
    },
    {
      id: 'scene-3',
      name: 'Scene 3: Autonomous Workflow Graph Editor',
      tab: 'workflow',
      duration: '35s',
      focusElement: 'Workflow canvas & inspector',
      narration: "But how does ForgeMind reason? Here in the Workflow graph builder, engineers visually construct logic pipelines. When an entry trigger fires from a webhook, condition nodes route requests. Click on the AGENT REASONER node—engineers can inject custom system prompts directly into the compiler, set precise token limits, and view live stdout lines in the execution trace.",
      visualCues: "Click on the AGENT_REASONER card to open the Node Inspector. Modify the system prompt slightly, then click 'Save Changes' to show off the visual notification alert."
    },
    {
      id: 'scene-4',
      name: 'Scene 4: High-Dimensional Semantic memory explorer',
      tab: 'memory',
      duration: '30s',
      focusElement: 'Semantic Clusters explorer clusters',
      narration: "As agents deploy, they continuously learn. ForgeMind processes and persists multidimensional embeddings in our Semantic Cluster memory database. Here, you see vector groups like Exception Trace or Logic Synthesis plotted across the canvas. Selecting a node reveals its raw context logs, similarity weights, and related entries—enabling engineers to easily invalidate bad memory paths.",
      visualCues: "Click on the different nodes (Exception Trace, Logic Synthesis, System Schema) to show the inspector values updating. Click 'Invalidate Entry' to show the node disappearing."
    },
    {
      id: 'scene-5',
      name: 'Scene 5: Deep Session Observability & Tracing',
      tab: 'logs',
      duration: '30s',
      focusElement: 'Kubernetes diagnostic logs & exception panel',
      narration: "When things break, traditional logging leaves you searching. ForgeMind traces sessions step-by-step. In Session Trace FM-88219, we observe a real container exception crash. Instead of manual debugging, our autonomous self-healing scaling rollback automatically recovered healthy pods. Click 'Run Diagnostics' to run real-time cluster health scans on demand.",
      visualCues: "Point out the numbered timeline. Click the 'RUN DIAGNOSTICS' button, watch it load, and observe the broken cluster pod status update to 'Recovering' and healthy."
    },
    {
      id: 'scene-6',
      name: 'Scene 6: Conclusion / Outro',
      tab: 'dashboard',
      duration: '20s',
      focusElement: 'Main dashboard telemetry',
      narration: "ForgeMind AI doesn't just write code—it visually orchestrates, tracks memory, and heals infrastructure in real-time. By bridging natural language command prompt systems and kubernetes container configurations, we are defining the future of continuous deployment. Thank you so much, and we look forward to your questions!",
      visualCues: "Navigate back to the main dashboard. Let the automated simulation run in the background. End with a confident smile!"
    }
  ];

  // Timer effects
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isTimerRunning) {
      interval = setInterval(() => {
        setSecondsElapsed(prev => prev + 1);
      }, 1000);
    } else if (!isTimerRunning && secondsElapsed !== 0) {
      if (interval) clearInterval(interval);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isTimerRunning]);

  const handleSelectScene = (index: number) => {
    setCurrentSceneIndex(index);
    const scene = scenes[index];
    onSelectTab(scene.tab);
    
    // Automatically trigger dispatch/simulation if on Dashboard
    if (scene.tab === 'dashboard' && index === 1) {
      onSetSimulationState(true);
    } else {
      onSetSimulationState(false);
    }
    
    onNotify(`Pitch Mode: Activated ${scene.name}`);
  };

  const handleNextScene = () => {
    if (currentSceneIndex < scenes.length - 1) {
      handleSelectScene(currentSceneIndex + 1);
    }
  };

  const formatTime = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-[#070b13] text-slate-100 font-sans p-6 space-y-6 relative">
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />

      {/* Header Info */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-800 pb-4 z-10">
        <div>
          <div className="flex items-center space-x-2 text-xs text-indigo-400 font-mono uppercase tracking-widest mb-1">
            <Sparkles className="w-4 h-4 text-indigo-400" />
            <span>Hackathon Pitch Helper</span>
          </div>
          <h2 className="text-2xl font-bold font-display text-white">Winning Video Presenter & Pitch Script</h2>
          <p className="text-sm text-slate-400">Walk scene-by-scene with a synchronized teleprompter to record your pitch.</p>
        </div>

        {/* Presenter Countdown Timer */}
        <div className="flex items-center space-x-4 bg-slate-900/60 border border-slate-800 rounded-xl p-3 font-mono">
          <div className="flex items-center space-x-2">
            <Clock className="w-4 h-4 text-indigo-400" />
            <span className="text-sm font-bold text-white">{formatTime(secondsElapsed)}</span>
          </div>
          <button
            id="btn-pitch-timer"
            onClick={() => {
              setIsTimerRunning(!isTimerRunning);
              if (!isTimerRunning && secondsElapsed === 0) setSecondsElapsed(0);
            }}
            className="px-3 py-1 bg-indigo-600 hover:bg-indigo-500 rounded text-xs font-semibold text-white cursor-pointer transition-colors"
          >
            {isTimerRunning ? 'PAUSE' : 'START TIMER'}
          </button>
          <button
            id="btn-pitch-reset"
            onClick={() => {
              setIsTimerRunning(false);
              setSecondsElapsed(0);
            }}
            className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 rounded text-xs text-slate-400 cursor-pointer"
          >
            RESET
          </button>
        </div>
      </div>

      {/* Scenes Navigator Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 z-10">
        {scenes.map((scene, idx) => (
          <button
            key={scene.id}
            id={`btn-scene-${idx + 1}`}
            onClick={() => handleSelectScene(idx)}
            className={`p-3.5 rounded-xl border text-left transition-all duration-200 cursor-pointer flex flex-col justify-between h-[100px] ${
              currentSceneIndex === idx 
                ? 'bg-indigo-600/10 border-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.25)]' 
                : 'bg-slate-900/30 border-slate-800/60 hover:border-slate-700 text-slate-400 hover:text-slate-200'
            }`}
          >
            <div className="text-[10px] uppercase font-mono tracking-wider font-bold text-indigo-400">
              {scene.duration}
            </div>
            <div className="text-[11px] font-semibold text-slate-200 line-clamp-2 mt-1 leading-snug">
              {scene.name.split(':')[1]}
            </div>
          </button>
        ))}
      </div>

      {/* Core Teleprompter Content Split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 z-10 flex-1 overflow-hidden">
        
        {/* Teleprompter Script Card */}
        <div className="lg:col-span-2 bg-[#0a0f19] border border-slate-800/80 rounded-2xl p-6 flex flex-col justify-between shadow-sm overflow-hidden">
          <div className="overflow-y-auto space-y-4 pr-2 flex-1">
            <div className="flex items-center space-x-2 text-xs font-mono text-slate-400 border-b border-slate-800/60 pb-3">
              <Speech className="w-4 h-4 text-indigo-400" />
              <span>DYNAMIC TELEPROMPTER NARRATION (READ ALOUD)</span>
            </div>

            {/* Narration script displayed with styled custom sizing */}
            <p className={`font-display font-medium leading-relaxed tracking-tight text-white transition-all duration-300 ${
              speechRate === 'fast' ? 'text-lg' :
              speechRate === 'slow' ? 'text-2xl font-bold' :
              'text-xl'
            }`}>
              {scenes[currentSceneIndex].narration}
            </p>
          </div>

          {/* Prompt controls */}
          <div className="border-t border-slate-800/60 pt-4 flex items-center justify-between mt-4">
            <div className="flex items-center space-x-2 text-xs font-mono text-slate-500">
              <span>Font Size:</span>
              <button
                id="btn-rate-slow"
                onClick={() => setSpeechRate('slow')}
                className={`px-2 py-1 rounded cursor-pointer ${speechRate === 'slow' ? 'bg-indigo-600 text-white' : 'hover:bg-slate-900 text-slate-400'}`}
              >
                Large
              </button>
              <button
                id="btn-rate-normal"
                onClick={() => setSpeechRate('normal')}
                className={`px-2 py-1 rounded cursor-pointer ${speechRate === 'normal' ? 'bg-indigo-600 text-white' : 'hover:bg-slate-900 text-slate-400'}`}
              >
                Medium
              </button>
              <button
                id="btn-rate-fast"
                onClick={() => setSpeechRate('fast')}
                className={`px-2 py-1 rounded cursor-pointer ${speechRate === 'fast' ? 'bg-indigo-600 text-white' : 'hover:bg-slate-900 text-slate-400'}`}
              >
                Small
              </button>
            </div>

            {currentSceneIndex < scenes.length - 1 && (
              <button
                id="btn-next-scene"
                onClick={handleNextScene}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs rounded-lg flex items-center space-x-1.5 transition-all duration-200 active:scale-95 cursor-pointer shadow-[0_4px_12px_rgba(99,102,241,0.25)]"
              >
                <span>NEXT SCENE</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Visual Cues & Guidelines Sidebar Card */}
        <div className="bg-[#0a0f19] border border-slate-800/80 rounded-2xl p-5 shadow-sm flex flex-col justify-between">
          <div className="space-y-5">
            <div className="flex items-center space-x-2 text-xs font-mono text-slate-400 border-b border-slate-800/60 pb-3">
              <Monitor className="w-4 h-4 text-cyan-400" />
              <span>VISUAL ACTIONS & CAMERA DIRECTIVES</span>
            </div>

            <div className="bg-slate-950/60 border border-slate-900 rounded-xl p-4 font-mono text-xs text-slate-300 leading-relaxed">
              <span className="text-slate-500 text-[9px] uppercase tracking-wider block mb-1">Visual Actions to Perform</span>
              {scenes[currentSceneIndex].visualCues}
            </div>

            <div className="bg-slate-950/40 p-4 border border-slate-900 rounded-xl space-y-2">
              <span className="text-slate-500 text-[9px] uppercase tracking-wider block font-mono">Demo Guidelines</span>
              <ul className="text-[11px] text-slate-400 font-mono list-disc pl-4 space-y-1">
                <li>Speak slowly and confidently.</li>
                <li>Your speech timer runs top-right.</li>
                <li>The scene buttons automatically switch tabs!</li>
                <li>Practice 2-3 times before recording.</li>
              </ul>
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-slate-500 border-t border-slate-800/60 pt-4 mt-4">
            <span className="flex items-center">
              <Volume2 className="w-3.5 h-3.5 text-indigo-400 mr-1.5" />
              Speak confidently!
            </span>
            <span>ForgeMind Pitch v1.0</span>
          </div>
        </div>

      </div>
    </div>
  );
}
