import JSZip from "jszip";
import { getRepositoryFiles } from "../data/repositoryFiles";

export const generateAndDownloadZip = async (
  projectName: string,
  pythonVersion: string,
  authorName: string,
  selectedAgents: string[]
): Promise<void> => {
  const zip = new JSZip();

  // Retrieve base files
  const baseFiles = getRepositoryFiles(pythonVersion, authorName);

  // Define full list of target directories to ensure they exist (even if empty, with a placeholder .gitkeep)
  const allDirectories = [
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

  // Also add agent-specific directories
  const agentList = [
    "hermes",
    "planner",
    "openclaw",
    "reviewer",
    "security",
    "testing",
    "documentation",
    "deployment",
    "memory",
    "github",
    "slack"
  ];

  // We only include directories that match selected agents (or always include core ones if desired)
  agentList.forEach(agent => {
    if (selectedAgents.includes(agent)) {
      allDirectories.push(`backend/app/agents/${agent}`);
    }
  });

  // 1. Create directory structures and add a .gitkeep file
  allDirectories.forEach(dir => {
    const dirRef = zip.folder(dir);
    if (dirRef) {
      dirRef.file(".gitkeep", "");
    }
  });

  // 2. Add real files to the ZIP
  baseFiles.forEach(file => {
    // Check if the file is an agent file, and check if it's selected
    const isAgentPath = file.path.includes("backend/app/agents/");
    if (isAgentPath) {
      const agentMatch = file.path.match(/backend\/app\/agents\/([^/]+)/);
      if (agentMatch && agentMatch[1]) {
        const agentName = agentMatch[1];
        if (!selectedAgents.includes(agentName)) {
          // Skip if this agent is unselected
          return;
        }
      }
    }

    // Replace placeholders with customized values if needed
    let customContent = file.content;
    if (file.path === "pyproject.toml" || file.path === "Makefile") {
      customContent = file.content
        .replace(/forgemind-backend/g, `${projectName.toLowerCase()}-backend`)
        .replace(/3\.13/g, pythonVersion)
        .replace(/Google DeepMind Staff/g, authorName);
    }
    if (file.path === ".env.example") {
      customContent = file.content
        .replace(/forgemind_admin/g, `${projectName.toLowerCase()}_admin`)
        .replace(/forgemind_prod/g, `${projectName.toLowerCase()}_prod`);
    }

    zip.file(file.path, customContent);
  });

  // Generate the zip content
  const content = await zip.generateAsync({ type: "blob" });

  // Create an anchor element to trigger the browser download
  const link = document.createElement("a");
  link.href = URL.createObjectURL(content);
  link.download = `${projectName.toLowerCase()}-scaffold.zip`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
