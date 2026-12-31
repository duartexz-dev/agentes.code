import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { spawnSync } from "node:child_process";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const catalog = JSON.parse(readFileSync(path.join(root, "catalog", "agents.json"), "utf8"));
const categories = new Set(catalog.categories.map((category) => category.id));
const allowedStatuses = new Set(["draft", "available", "archived"]);

function collectAgentFiles(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) return collectAgentFiles(fullPath);
    return entry.isFile() && entry.name.endsWith(".agent.md") ? [fullPath] : [];
  });
}

test("catalogue metadata has unique IDs and valid categories and statuses", () => {
  assert.equal(catalog.schemaVersion, 1);
  assert.ok(Array.isArray(catalog.categories) && categories.size === catalog.categories.length);
  assert.ok(Array.isArray(catalog.agents));
  assert.equal(new Set(catalog.agents.map((agent) => agent.id)).size, catalog.agents.length);

  for (const agent of catalog.agents) {
    assert.ok(agent.id && agent.name && agent.description && agent.file);
    assert.ok(categories.has(agent.category), agent.id + " uses an unknown category");
    assert.ok(allowedStatuses.has(agent.status), agent.id + " uses an unknown status");
    assert.equal(agent.format, "agent.md", agent.id + " uses an unsupported format");
    assert.ok(agent.platform && agent.origin);
    assert.ok(Array.isArray(agent.tags));
    assert.equal(path.isAbsolute(agent.file), false);
    assert.equal(agent.file.split("/").includes(".."), false);
    assert.ok(agent.file.startsWith("agents/" + agent.category + "/"));
    assert.ok(existsSync(path.resolve(root, agent.file)), agent.id + " points to a missing file");
  }
});

test("every agent definition is represented exactly once in the catalogue", () => {
  const definitions = collectAgentFiles(path.join(root, "agents"))
    .map((file) => path.relative(root, file).split(path.sep).join("/"))
    .sort();
  const entries = catalog.agents.map((agent) => agent.file).sort();

  assert.deepEqual(entries, definitions);
  assert.equal(new Set(entries).size, entries.length);
});

test("repository-wide Copilot instructions use the supported path", () => {
  assert.ok(existsSync(path.join(root, ".github", "copilot-instructions.md")));
  assert.equal(existsSync(path.join(root, "github", "copilot-instructions.md")), false);
});

test("the agent architect uses recognized tool aliases", () => {
  const profile = readFileSync(path.join(root, "agents/automations/arquiteto-de-agentes.agent.md"), "utf8");
  assert.ok(profile.includes('tools: ["read", "edit", "search", "web", "github/*"]'));
});

test("copy command shows draft status and refuses to install a draft agent", () => {
  const script = path.join(root, "scripts", "copy-agent.mjs");
  const draftAgent = catalog.agents.find((agent) => agent.status === "draft");
  assert.ok(draftAgent, "a draft agent is expected for this validation");

  const list = spawnSync(process.execPath, [script, "--list"], { cwd: root, encoding: "utf8" });
  assert.equal(list.status, 0, list.stderr);
  assert.ok(list.stdout.includes("[draft]") && list.stdout.includes(draftAgent.id));

  const destination = mkdtempSync(path.join(os.tmpdir(), "agentes-code-test-"));
  try {
    const result = spawnSync(process.execPath, [script, draftAgent.id, destination], {
      cwd: root,
      encoding: "utf8"
    });
    assert.equal(result.status, 1);
    assert.match(result.stderr, /not marked as available/);
  } finally {
    rmSync(destination, { recursive: true, force: true });
  }
});
