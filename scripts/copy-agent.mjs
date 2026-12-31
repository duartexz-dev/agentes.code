#!/usr/bin/env node
import { copyFile, mkdir, readFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(SCRIPT_DIR, "..");
const CATALOG_PATH = path.join(REPO_ROOT, "catalog", "agents.json");

function printHelp() {
  console.log(`
agentes.code — copy agent

Usage:
  node scripts/copy-agent.mjs --list
  node scripts/copy-agent.mjs <agent-id> [project-path] [--force]

Examples:
  node scripts/copy-agent.mjs <agent-id> ../my-project
  node scripts/copy-agent.mjs <agent-id> . --force

The agent is copied to <project-path>/.github/agents/.
`);
}

function isInside(parent, candidate) {
  const relative = path.relative(parent, candidate);
  return relative !== "" && !relative.startsWith("..") && !path.isAbsolute(relative);
}

async function loadCatalog() {
  let raw;
  try {
    raw = await readFile(CATALOG_PATH, "utf8");
  } catch (error) {
    throw new Error(`Could not read catalog: ${error.message}`);
  }

  let catalog;
  try {
    catalog = JSON.parse(raw);
  } catch (error) {
    throw new Error(`Catalog JSON is invalid: ${error.message}`);
  }

  if (!Array.isArray(catalog.agents)) {
    throw new Error("Catalog must contain an agents array.");
  }

  return catalog.agents;
}

async function main() {
  const args = process.argv.slice(2);
  const force = args.includes("--force");
  const positional = args.filter((arg) => arg !== "--force");

  if (positional.length === 0 || positional[0] === "--help" || positional[0] === "-h") {
    printHelp();
    return;
  }

  const agents = await loadCatalog();

  if (positional[0] === "--list") {
    if (agents.length === 0) {
      console.log("No agents are currently registered in catalog/agents.json.");
      return;
    }
    for (const agent of agents) {
      console.log(`[${agent.status}] ${agent.id.padEnd(28)} ${agent.category.padEnd(12)} ${agent.name}`);
    }
    return;
  }

  const [agentId, projectPath = "."] = positional;
  const agent = agents.find((item) => item.id === agentId);

  if (!agent) {
    throw new Error(`Agent "${agentId}" was not found. Run --list to see available IDs.`);
  }
  if (agent.status !== "available") {
    throw new Error(`Agent "${agentId}" is not marked as available.`);
  }
  if (agent.format !== "agent.md") {
    throw new Error(`Unsupported format: ${agent.format}. This installer only copies .agent.md files.`);
  }

  const sourcePath = path.resolve(REPO_ROOT, agent.file);
  if (!isInside(REPO_ROOT, sourcePath)) {
    throw new Error("The agent source path is outside the repository.");
  }

  const sourceInfo = await stat(sourcePath).catch(() => null);
  if (!sourceInfo?.isFile()) {
    throw new Error(`Agent file does not exist: ${agent.file}`);
  }

  const projectRoot = path.resolve(process.cwd(), projectPath);
  const projectInfo = await stat(projectRoot).catch(() => null);
  if (!projectInfo?.isDirectory()) {
    throw new Error(`Project directory does not exist: ${projectRoot}`);
  }

  const destinationDirectory = path.join(projectRoot, ".github", "agents");
  await mkdir(destinationDirectory, { recursive: true });

  const destinationPath = path.join(destinationDirectory, path.basename(sourcePath));
  const destinationInfo = await stat(destinationPath).catch(() => null);
  if (destinationInfo && !force) {
    throw new Error(`Destination already exists: ${destinationPath}. Use --force to replace it.`);
  }

  await copyFile(sourcePath, destinationPath);
  console.log(`Copied ${agent.name} to ${destinationPath}`);
}

main().catch((error) => {
  console.error(`Error: ${error.message}`);
  process.exitCode = 1;
});
