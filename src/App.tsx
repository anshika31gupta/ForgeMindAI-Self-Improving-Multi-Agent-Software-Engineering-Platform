import React, { useState, useEffect } from "react";
import {
  Folder,
  File,
  ChevronDown,
  ChevronRight,
  Download,
  Copy,
  Check,
  Search,
  BookOpen,
  Settings2,
  Terminal,
  Cpu,
  Shield,
  Layers,
  HelpCircle,
  FileText,
  Workflow,
  ExternalLink,
  Code
} from "lucide-react";
import { handbookSections, HandbookSection } from "./data/handbookSections";
import { getRepositoryFiles, RepoFile } from "./data/repositoryFiles";
import { generateAndDownloadZip } from "./utils/zipGenerator";

// Define recursive tree representation
interface FileNode {
  name: string;
  path: string;
  type: "file" | "directory";
  children?: FileNode[];
  repoFileRef?: RepoFile;
}

export default function App() {
  // Handbooks
  const [activeHandbookTab, setActiveHandbookTab] = useState<string>("part-1");
  const [handbookSearchQuery, setHandbookSearchQuery] = useState<string>("");

  // Scaffold variables
  const [projectName, setProjectName] = useState<string>("forgemind-ai");
  const [pythonVersion, setPythonVersion] = useState<string>("3.13");
  const [authorName, setAuthorName] = useState<string>("Google DeepMind Staff");
  
  const allAvailableAgents = [
    { id: "hermes", name: "Hermes (Core Orchestrator)", desc: "Central task broker and state manager" },
    { id: "planner", name: "Planner Worker", desc: "Task partitioner and planner" },
    { id: "openclaw", name: "OpenClaw Worker", desc: "Code modifier and patch writer" },
    { id: "reviewer", name: "Reviewer Worker", desc: "LLM code auditing & reviewing" },
    { id: "security", name: "Security Worker", desc: "Vulnerability and credentials scanner" },
    { id: "testing", name: "Testing Worker", desc: "Automated unit and integration test writer" },
    { id: "documentation", name: "Documentation Worker", desc: "API documentation generator" },
    { id: "deployment", name: "Deployment Worker", desc: "Day-0 cloud build coordinator" },
    { id: "memory", name: "Memory Worker", desc: "Semantic search and long-term storage indexer" },
    { id: "github", name: "GitHub integration", desc: "PR creation & issue webhook broker" },
    { id: "slack", name: "Slack channel interface", desc: "WebSocket mode communication stream" }
  ];
  
  const [selectedAgents, setSelectedAgents] = useState<string[]>([
    "hermes",
    "planner",
    "openclaw",
    "reviewer",
    "security",
    "testing",
    "documentation",
    "memory",
    "github",
    "slack"
  ]);

  // File explorer states
  const [selectedFilePath, setSelectedFilePath] = useState<string>("README.md");
  const [fileSearchQuery, setFileSearchQuery] = useState<string>("");
  const [expandedDirs, setExpandedDirs] = useState<Record<string, boolean>>({
    "root": true,
    "root/.github": false,
    "root/.github/workflows": false,
    "root/backend": true,
    "root/backend/app": true,
    "root/backend/app/api": false,
    "root/backend/app/core": false,
    "root/backend/app/logging": false,
    "root/backend/app/database": false,
    "root/backend/app/agents": true,
    "root/frontend": true,
    "root/frontend/app": false,
    "root/frontend/styles": false,
    "root/docker": true
  });

  const [copied, setCopied] = useState<boolean>(false);
  const [isDownloading, setIsDownloading] = useState<boolean>(false);
  const [downloadSuccess, setDownloadSuccess] = useState<boolean>(false);

  // Filter handbook sections based on query
  const filteredHandbook = handbookSections.filter(
    (sec) =>
      sec.title.toLowerCase().includes(handbookSearchQuery.toLowerCase()) ||
      sec.subtitle.toLowerCase().includes(handbookSearchQuery.toLowerCase()) ||
      sec.content.toLowerCase().includes(handbookSearchQuery.toLowerCase())
  );

  // Trigger copy to clipboard
  const handleCopyCode = (content: string) => {
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Trigger dynamic ZIP download
  const handleDownloadScaffold = async () => {
    setIsDownloading(true);
    setDownloadSuccess(false);
    try {
      await generateAndDownloadZip(projectName, pythonVersion, authorName, selectedAgents);
      setDownloadSuccess(true);
      setTimeout(() => setDownloadSuccess(false), 4000);
    } catch (err) {
      console.error("ZIP Generation error:", err);
    } finally {
      setIsDownloading(false);
    }
  };

  // Toggle agent selection
  const toggleAgent = (agentId: string) => {
    if (selectedAgents.includes(agentId)) {
      setSelectedAgents(selectedAgents.filter((a) => a !== agentId));
    } else {
      setSelectedAgents([...selectedAgents, agentId]);
    }
  };

  // Retrieve current active files array (including replacements)
  const repoFiles = getRepositoryFiles(pythonVersion, authorName);
  const activeFile = repoFiles.find((f) => f.path === selectedFilePath) || repoFiles[0];

  // Helper to construct hierarchy tree from files array
  const buildFileTree = (): FileNode => {
    const root: FileNode = {
      name: projectName,
      path: "root",
      type: "directory",
      children: []
    };

    // Include dummy directories requested by user to show complete scaffolding structure
    const foldersToShow = [
      ".github",
      ".github/workflows",
      ".github/ISSUE_TEMPLATE",
      "backend",
      "backend/app",
      "backend/app/api",
      "backend/app/api/v1",
      "backend/app/core",
      "backend/app/config",
      "backend/app/logging",
      "backend/app/dependencies",
      "backend/app/database",
      "backend/app/models",
      "backend/app/schemas",
      "backend/app/services",
      "backend/app/events",
      "backend/app/orchestrator",
      "backend/app/agents",
      "backend/app/health",
      "backend/app/utils",
      "backend/tests",
      "frontend",
      "frontend/app",
      "frontend/components",
      "frontend/components/ui",
      "frontend/components/dashboard",
      "frontend/lib",
      "frontend/hooks",
      "frontend/providers",
      "frontend/services",
      "frontend/styles",
      "frontend/types",
      "frontend/public",
      "docker",
      "infra",
      "monitoring",
      "configs",
      "docs",
      "scripts",
      "tests"
    ];

    // Build directory nodes first
    const pathMap: Record<string, FileNode> = { "root": root };

    foldersToShow.forEach(dirPath => {
      const parts = dirPath.split("/");
      let currentPath = "root";
      
      parts.forEach((part, index) => {
        const parentPath = currentPath;
        currentPath = currentPath + "/" + part;

        if (!pathMap[currentPath]) {
          const newNode: FileNode = {
            name: part,
            path: currentPath,
            type: "directory",
            children: []
          };
          pathMap[currentPath] = newNode;
          pathMap[parentPath].children!.push(newNode);
        }
      });
    });

    // Append agent folders depending on selection
    allAvailableAgents.forEach(agent => {
      if (selectedAgents.includes(agent.id)) {
        const path = `root/backend/app/agents/${agent.id}`;
        if (!pathMap[path]) {
          const parentNode = pathMap["root/backend/app/agents"];
          const newNode: FileNode = {
            name: agent.id,
            path: path,
            type: "directory",
            children: []
          };
          pathMap[path] = newNode;
          if (parentNode) {
            parentNode.children!.push(newNode);
          }
        }
      }
    });

    // Place actual file objects into their respective directories
    repoFiles.forEach(file => {
      const isAgentPath = file.path.includes("backend/app/agents/");
      if (isAgentPath) {
        const agentMatch = file.path.match(/backend\/app\/agents\/([^/]+)/);
        if (agentMatch && agentMatch[1]) {
          const agentName = agentMatch[1];
          if (!selectedAgents.includes(agentName)) {
            return; // Skip if agent is deselected
          }
        }
      }

      const parts = file.path.split("/");
      const fileName = parts[parts.length - 1];
      const dirParts = parts.slice(0, parts.length - 1);
      const parentDirPath = dirParts.length > 0 ? "root/" + dirParts.join("/") : "root";

      const fileNode: FileNode = {
        name: fileName,
        path: file.path,
        type: "file",
        repoFileRef: file
      };

      const parentNode = pathMap[parentDirPath];
      if (parentNode) {
        parentNode.children!.push(fileNode);
      } else {
        // Fallback directly to root
        root.children!.push(fileNode);
      }
    });

    // Recursive sorting helper: directories first, then files alphabetically
    const sortTree = (node: FileNode) => {
      if (node.children) {
        node.children.sort((a, b) => {
          if (a.type !== b.type) {
            return a.type === "directory" ? -1 : 1;
          }
          return a.name.localeCompare(b.name);
        });
        node.children.forEach(sortTree);
      }
    };
    sortTree(root);

    return root;
  };

  const fileTree = buildFileTree();

  const toggleDir = (dirPath: string) => {
    setExpandedDirs(prev => ({
      ...prev,
      [dirPath]: !prev[dirPath]
    }));
  };

  // Render tree node recursively
  const renderTreeNode = (node: FileNode, depth = 0) => {
    const isDir = node.type === "directory";
    const isExpanded = expandedDirs[node.path];
    const hasChildren = node.children && node.children.length > 0;
    const isSelected = selectedFilePath === node.path;

    // Filter file search query if present
    if (fileSearchQuery && !isDir) {
      if (!node.name.toLowerCase().includes(fileSearchQuery.toLowerCase())) {
        return null;
      }
    }

    return (
      <div key={node.path} className="select-none">
        <div
          style={{ paddingLeft: `${depth * 12 + 6}px` }}
          className={`flex items-center py-1.5 px-2 rounded-md transition-colors cursor-pointer group ${
            isSelected 
              ? "bg-[#1d4ed8]/20 text-[#45f3ff] border-l-2 border-[#45f3ff]" 
              : "text-[#c5c6c7] hover:bg-[#1f2833]/50"
          }`}
          onClick={() => {
            if (isDir) {
              toggleDir(node.path);
            } else {
              setSelectedFilePath(node.path);
            }
          }}
        >
          <span className="mr-1.5 text-gray-500">
            {isDir ? (
              isExpanded ? <ChevronDown size={14} className="text-[#45f3ff]" /> : <ChevronRight size={14} />
            ) : (
              <span className="w-[14px]" />
            )}
          </span>

          <span className="mr-2">
            {isDir ? (
              <Folder size={15} className="text-[#e2b544]" />
            ) : (
              <File size={15} className={isSelected ? "text-[#45f3ff]" : "text-[#8f9cae]"} />
            )}
          </span>

          <span className="text-xs font-mono truncate">{node.name}</span>
          
          {!isDir && node.repoFileRef && (
            <span className="ml-auto opacity-0 group-hover:opacity-100 bg-[#0f1115] text-[10px] text-gray-400 px-1.5 py-0.5 rounded border border-[#1f2833] font-sans">
              View
            </span>
          )}
        </div>

        {isDir && isExpanded && hasChildren && (
          <div className="mt-0.5">
            {node.children!.map(child => renderTreeNode(child, depth + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="h-screen w-screen bg-[#02040a] text-slate-300 flex flex-col font-sans selection:bg-blue-500/20 selection:text-blue-400 relative overflow-hidden p-6 gap-6">
      
      {/* Mesh Gradient Backgrounds */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-900/15 rounded-full blur-[120px] pointer-events-none z-0"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-indigo-900/15 rounded-full blur-[120px] pointer-events-none z-0"></div>
      <div className="absolute top-[40%] left-[30%] w-[300px] h-[300px] bg-purple-900/10 rounded-full blur-[80px] pointer-events-none z-0"></div>

      {/* Dynamic Upper Control Dashboard Banner */}
      <header className="relative z-10 flex items-center justify-between bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl px-6 py-4 shadow-2xl shrink-0">
        <div className="flex items-center gap-4">
          <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
            <Cpu size={22} className="animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-lg md:text-xl font-bold text-white tracking-tight font-sans">
                ForgeMind AI
              </h1>
              <span className="bg-blue-500/10 text-blue-400 text-[10px] font-mono px-2.5 py-0.5 rounded-full border border-blue-500/20">
                ARCHITECTURE CONSOLE
              </span>
              <span className="hidden sm:inline-flex bg-emerald-500/10 text-emerald-400 text-[10px] font-mono px-2.5 py-0.5 rounded-full border border-emerald-500/20">
                ACTIVE STATE
              </span>
            </div>
            <p className="text-[11px] text-slate-400 mt-0.5 font-mono">
              Production-grade Multi-Agent Software Engineering Scaffold Generator
            </p>
          </div>
        </div>

        {/* Action Button: Download Instantly */}
        <div className="flex items-center gap-3 self-start md:self-auto">
          <button
            onClick={handleDownloadScaffold}
            disabled={isDownloading}
            id="download-scaffold-btn"
            className="flex items-center gap-2 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 disabled:bg-[#1f2833] text-white font-semibold text-xs py-2.5 px-4 rounded-lg shadow-lg shadow-blue-500/15 hover:shadow-blue-500/25 transition-all cursor-pointer disabled:cursor-not-allowed disabled:text-gray-500 font-mono"
          >
            {isDownloading ? (
              <>
                <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Compiling ZIP...
              </>
            ) : downloadSuccess ? (
              <>
                <Check size={14} className="text-white" />
                ZIP Downloaded!
              </>
            ) : (
              <>
                <Download size={14} />
                Download Scaffold (.ZIP)
              </>
            )}
          </button>
          
          <a
            href="#scaffold-settings"
            className="p-2.5 bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white rounded-lg transition-colors text-xs flex items-center gap-1 font-mono"
            title="Configure Project Settings"
          >
            <Settings2 size={15} />
            <span className="hidden lg:inline">Configure</span>
          </a>
        </div>
      </header>

      {/* Main Core View Area */}
      <div className="relative z-10 flex-1 grid grid-cols-1 lg:grid-cols-12 overflow-hidden gap-6 min-h-0">
        
        {/* LEFT COLUMN: Deep-Dive Internal Engineering Handbook (Tabs Part 1-10) */}
        <section className="lg:col-span-5 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl flex flex-col overflow-hidden shadow-2xl">
          <div className="p-4 border-b border-white/5 bg-white/5 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-300 flex items-center gap-1.5 uppercase tracking-wider font-mono">
                <BookOpen size={14} className="text-blue-400" />
                Internal Handbook (Parts 1-10)
              </span>
              <span className="text-[10px] font-mono text-slate-500">
                Google DeepMind Standards
              </span>
            </div>
            
            {/* Handbook Search Filter */}
            <div className="relative">
              <Search size={14} className="absolute left-3 top-2.5 text-slate-500" />
              <input
                type="text"
                placeholder="Search across all 10 handbook parts..."
                value={handbookSearchQuery}
                onChange={(e) => setHandbookSearchQuery(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-lg pl-9 pr-4 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20 transition-all font-sans"
              />
            </div>
          </div>

          {/* Handbook Vertical Tabs Grid */}
          <div className="flex flex-row overflow-x-auto lg:flex-col lg:overflow-y-auto border-b lg:border-b-0 lg:border-r border-white/5 bg-white/5 shrink-0 lg:shrink max-h-24 lg:max-h-none scrollbar-none">
            <div className="flex lg:flex-col p-2 gap-1 min-w-max lg:min-w-0">
              {filteredHandbook.length === 0 ? (
                <div className="text-xs text-slate-500 p-4 font-mono">No matching chapters found.</div>
              ) : (
                filteredHandbook.map((sec) => (
                  <button
                    key={sec.id}
                    onClick={() => setActiveHandbookTab(sec.id)}
                    className={`flex items-center gap-3 text-left p-2.5 rounded-lg transition-all cursor-pointer ${
                      activeHandbookTab === sec.id
                        ? "bg-white/10 border-l-2 border-blue-500 text-blue-400 shadow-md"
                        : "text-slate-400 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    <div className="hidden sm:flex h-6 w-6 rounded bg-[#02040a]/40 items-center justify-center text-xs font-mono font-bold shrink-0 border border-white/5">
                      {sec.id.split("-")[1]}
                    </div>
                    <div className="truncate">
                      <p className="text-xs font-semibold leading-none">{sec.title.substring(3)}</p>
                      <p className="text-[10px] text-slate-500 mt-1 truncate max-w-[280px] font-sans">{sec.subtitle}</p>
                    </div>
                  </button>
                ))
              )}
            </div>
          </div>

          {/* Handbook Markdown Content Panel */}
          <div className="flex-1 overflow-y-auto p-6 bg-white/5">
            {handbookSections.find((sec) => sec.id === activeHandbookTab) && (
              <div className="prose prose-invert max-w-none text-sm text-slate-300">
                {/* Active section meta */}
                <div className="mb-6 pb-4 border-b border-white/5 flex items-center justify-between">
                  <span className="text-[10px] font-mono bg-white/10 text-slate-300 px-2 py-0.5 rounded">
                    CHAPTER {activeHandbookTab.toUpperCase().replace("-", " ")}
                  </span>
                  <span className="text-[10px] font-mono text-slate-500">
                    Day-0 Scaffolding
                  </span>
                </div>
                
                <h2 className="text-xl font-bold text-white mb-2 leading-tight">
                  {handbookSections.find((sec) => sec.id === activeHandbookTab)?.title}
                </h2>
                <p className="text-xs text-blue-400 font-mono uppercase tracking-wider mb-6">
                  {handbookSections.find((sec) => sec.id === activeHandbookTab)?.subtitle}
                </p>

                {/* Render the markdown parsed into basic React tags safely */}
                <div className="space-y-4 leading-relaxed font-sans font-light">
                  {handbookSections.find((sec) => sec.id === activeHandbookTab)?.content.split("\n\n").map((block, i) => {
                    const trimmed = block.trim();
                    if (!trimmed) return null;

                    // Header 3
                    if (trimmed.startsWith("### ")) {
                      return <h4 key={i} className="text-sm font-bold text-white mt-4 pt-2 border-l-2 border-white/10 pl-2 font-mono">{trimmed.replace("### ", "")}</h4>;
                    }
                    // Header 2
                    if (trimmed.startsWith("## ")) {
                      return <h3 key={i} className="text-base font-bold text-blue-400 mt-6 mb-2 font-mono">{trimmed.replace("## ", "")}</h3>;
                    }
                    // Bullet list item
                    if (trimmed.startsWith("- ")) {
                      return (
                        <ul key={i} className="list-disc list-inside space-y-1.5 text-xs text-slate-300 pl-4 font-sans">
                          {trimmed.split("\n").map((li, j) => (
                            <li key={j} className="leading-relaxed">
                              {li.replace("- ", "").replace(/\*\*/g, "")}
                            </li>
                          ))}
                        </ul>
                      );
                    }
                    // Code block
                    if (trimmed.startsWith("```")) {
                      const cleanCode = trimmed.replace(/```[a-z]*\n?/g, "").replace(/```$/g, "");
                      return (
                        <pre key={i} className="bg-[#02040a]/60 border border-white/5 rounded-lg p-4 font-mono text-[11px] text-slate-300 overflow-x-auto whitespace-pre leading-relaxed shadow-inner">
                          {cleanCode}
                        </pre>
                      );
                    }
                    // Table rendering
                    if (trimmed.startsWith("|")) {
                      const rows = trimmed.split("\n").filter(r => !r.includes("---"));
                      return (
                        <div key={i} className="overflow-x-auto my-4">
                          <table className="w-full text-xs text-left text-slate-400 border border-white/10">
                            <tbody>
                              {rows.map((row, rIdx) => {
                                const cells = row.split("|").map(c => c.trim()).filter(c => c !== "");
                                return (
                                  <tr key={rIdx} className={rIdx === 0 ? "bg-white/5 text-white font-bold border-b border-white/10" : "border-b border-white/10"}>
                                    {cells.map((cell, cIdx) => (
                                      <td key={cIdx} className="px-3 py-2 font-sans">{cell}</td>
                                    ))}
                                  </tr>
                                );
                              })}
                            </tbody>
                          </table>
                        </div>
                      );
                    }

                    // Render default paragraph with simple inline formatting replacements (like bold markdown)
                    return (
                      <p key={i} className="text-xs text-slate-300 leading-relaxed font-sans">
                        {trimmed.split("**").map((chunk, chunkIdx) => {
                          if (chunkIdx % 2 === 1) {
                            return <strong key={chunkIdx} className="text-white font-semibold font-sans">{chunk}</strong>;
                          }
                          // Handle inline code `code`
                          return chunk.split("`").map((subChunk, subIdx) => {
                            if (subIdx % 2 === 1) {
                              return <code key={subIdx} className="bg-white/10 text-blue-400 px-1.5 py-0.5 rounded font-mono text-[10px]">{subChunk}</code>;
                            }
                            return subChunk;
                          });
                        })}
                      </p>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* RIGHT COLUMN: Interactive File Explorer, Code Editor, and Parameter Settings */}
        <section className="lg:col-span-7 flex flex-col gap-6 overflow-hidden min-h-0">
          
          {/* Sub-grid: File Tree Explorer (Left) & Active Code Viewer (Right) */}
          <div className="flex-1 grid grid-cols-1 md:grid-cols-12 overflow-hidden bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl min-h-0">
            
            {/* File Tree Explorer (md:col-span-4) */}
            <div className="md:col-span-4 border-r border-white/5 flex flex-col bg-white/5 overflow-hidden">
              <div className="p-3 border-b border-white/5 bg-white/5 flex items-center justify-between">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono flex items-center gap-1.5">
                  <Terminal size={12} className="text-yellow-500" />
                  Files Grid Explorer
                </span>
                <span className="text-[10px] bg-white/10 text-slate-400 px-2 py-0.5 rounded font-mono">
                  {projectName.toLowerCase()}
                </span>
              </div>

              {/* File Search */}
              <div className="p-2 border-b border-white/5 bg-white/5">
                <div className="relative">
                  <Search size={12} className="absolute left-2.5 top-2 text-slate-500" />
                  <input
                    type="text"
                    placeholder="Filter project files..."
                    value={fileSearchQuery}
                    onChange={(e) => setFileSearchQuery(e.target.value)}
                    className="w-full bg-[#02040a]/40 border border-white/10 rounded-md pl-7 pr-3 py-1 text-[11px] text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 font-mono"
                  />
                </div>
              </div>

              {/* Tree Container */}
              <div className="flex-1 overflow-y-auto p-2">
                {renderTreeNode(fileTree)}
              </div>
            </div>

            {/* Code Editor view (md:col-span-8) */}
            <div className="md:col-span-8 flex flex-col bg-[#02040a]/20 overflow-hidden">
              
              {/* Code Editor Header tabs / details */}
              <div className="p-3 border-b border-white/5 bg-white/5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-blue-500 shadow-[0_0_8px_#3b82f6]" />
                  <span className="text-xs font-mono text-blue-400 tracking-tight">{activeFile.path}</span>
                </div>
                
                <button
                  onClick={() => handleCopyCode(activeFile.content)}
                  className="flex items-center gap-1.5 text-[10px] font-mono text-slate-400 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 hover:border-blue-500 px-2.5 py-1.5 rounded transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check size={11} className="text-emerald-400" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy size={11} />
                      Copy Content
                    </>
                  )}
                </button>
              </div>

              {/* Architectural context overlay */}
              <div className="p-3 bg-blue-500/10 border-b border-white/5 text-xs text-slate-300 flex items-start gap-2.5">
                <HelpCircle size={14} className="text-blue-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-mono text-[10px] text-blue-400 uppercase font-bold mr-1">[Architect Tip]:</span>
                  <span className="text-slate-400">{activeFile.description}</span>
                </div>
              </div>

              {/* Code window with line numbers */}
              <div className="flex-1 overflow-auto bg-[#02040a]/40 p-4 font-mono text-[11px] leading-relaxed relative">
                <div className="absolute top-0 left-0 w-[42px] h-full bg-white/5 border-r border-white/5 text-right pr-3 select-none pointer-events-none pt-4 text-slate-600">
                  {activeFile.content.split("\n").map((_, idx) => (
                    <div key={idx} className="h-5">{idx + 1}</div>
                  ))}
                </div>
                <pre className="pl-11 text-slate-300 select-text">
                  {activeFile.content.split("\n").map((line, idx) => (
                    <div key={idx} className="h-5 whitespace-pre">
                      {/* Very basic synthetic syntax highlighting for representation */}
                      {line.startsWith("#") ? (
                        <span className="text-slate-500 font-normal">{line}</span>
                      ) : line.includes("import ") || line.includes("from ") ? (
                        <span className="text-pink-400 font-semibold">
                          {line.split(" ").map((w, wIdx) => {
                            if (w === "import" || w === "from" || w === "as") {
                              return <span key={wIdx} className="text-blue-400 font-semibold">{w} </span>;
                            }
                            return w + " ";
                          })}
                        </span>
                      ) : line.includes("def ") || line.includes("class ") ? (
                        <span className="text-sky-400">
                          {line.replace("def ", "def ✦").split("✦").map((chunk, cIdx) => {
                            if (cIdx === 1) {
                              return <span key={cIdx} className="text-white font-bold">{chunk}</span>;
                            }
                            return chunk;
                          })}
                        </span>
                      ) : (
                        line
                      )}
                    </div>
                  ))}
                </pre>
              </div>
            </div>
          </div>

          {/* Scaffold Configurations / Settings Panel */}
          <div id="scaffold-settings" className="h-[35%] bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5 overflow-y-auto shadow-2xl shrink-0">
            <div className="flex items-center gap-2 mb-4 border-b border-white/5 pb-2">
              <Settings2 size={16} className="text-blue-400" />
              <h3 className="text-xs font-bold uppercase tracking-wider text-white font-mono">
                Scaffold Parameters Configuration
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {/* Field: Project name */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">Project Descriptor</label>
                <input
                  type="text"
                  value={projectName}
                  onChange={(e) => setProjectName(e.target.value.replace(/[^a-zA-Z0-9_-]/g, ""))}
                  className="w-full bg-[#02040a]/40 border border-white/10 rounded px-3 py-1.5 text-xs text-blue-400 font-mono focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20"
                />
                <p className="text-[9px] text-slate-500 font-mono">Standard lower kebab casing</p>
              </div>

              {/* Field: Python engine */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">Python Runtime Engine</label>
                <select
                  value={pythonVersion}
                  onChange={(e) => setPythonVersion(e.target.value)}
                  className="w-full bg-[#131722] border border-white/10 rounded px-3 py-1.5 text-xs text-white font-mono focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20"
                >
                  <option value="3.13">Python 3.13 (New Standard)</option>
                  <option value="3.12">Python 3.12 (Legacy LTS)</option>
                  <option value="3.11">Python 3.11 (Deprecated Base)</option>
                </select>
                <p className="text-[9px] text-slate-500 font-mono">Locks constraints in project.toml</p>
              </div>

              {/* Field: Architect signature */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">Architect Signature</label>
                <input
                  type="text"
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  className="w-full bg-[#02040a]/40 border border-white/10 rounded px-3 py-1.5 text-xs text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20"
                />
                <p className="text-[9px] text-slate-500 font-mono">Sets project.toml author metadata</p>
              </div>
            </div>

            {/* Sub-agents selection checkboxes */}
            <div className="mt-5 space-y-2">
              <label className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">
                Active Hermes Worker Scaffold Packages
              </label>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {allAvailableAgents.map((agent) => {
                  const isChecked = selectedAgents.includes(agent.id);
                  return (
                    <div
                      key={agent.id}
                      onClick={() => toggleAgent(agent.id)}
                      className={`p-2.5 rounded-lg border transition-all cursor-pointer select-none flex flex-col justify-between ${
                        isChecked
                          ? "bg-blue-500/10 border-blue-500/30 text-white"
                          : "bg-white/5 border-white/5 text-slate-500 hover:border-slate-700"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <div className={`h-3.5 w-3.5 rounded border flex items-center justify-center shrink-0 ${
                          isChecked ? "bg-blue-500 border-blue-500" : "border-white/10"
                        }`}>
                          {isChecked && <Check size={10} className="text-white stroke-[3]" />}
                        </div>
                        <span className="text-[10px] font-mono font-bold leading-none truncate">{agent.name.split(" ")[0]}</span>
                      </div>
                      <span className="text-[9px] text-slate-500 mt-1 line-clamp-1 leading-snug">{agent.desc}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Mini prompt reminder */}
            <div className="mt-4 p-3 bg-[#02040a]/40 border border-white/5 rounded flex items-center justify-between">
              <span className="text-[10px] text-slate-400 font-mono">
                Clicking "Download Scaffold" triggers JSZip to compile these files locally in your browser session.
              </span>
              <button
                onClick={handleDownloadScaffold}
                disabled={isDownloading}
                className="text-xs bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/20 text-blue-400 py-1.5 px-3 rounded font-mono transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <Download size={12} />
                Generate ZIP
              </button>
            </div>

          </div>
        </section>

      </div>
    </div>
  );
}
