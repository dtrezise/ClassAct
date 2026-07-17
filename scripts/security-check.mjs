import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

const root = path.resolve(new URL("../", import.meta.url).pathname);
const excluded = new Set([".git", ".next", ".vinext", ".wrangler", "dist", "node_modules", "outputs", "work"]);
const textExtensions = new Set([".css", ".js", ".json", ".md", ".mjs", ".ts", ".tsx", ".yaml", ".yml"]);
const findings = [];

async function walk(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (excluded.has(entry.name)) continue;
    const absolute = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      await walk(absolute);
      continue;
    }
    if (!textExtensions.has(path.extname(entry.name))) continue;
    const text = await readFile(absolute, "utf8");
    if (/-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/.test(text)) findings.push(`${entry.name}: private key material`);
    if (/\bsk-[A-Za-z0-9_-]{24,}\b/.test(text)) findings.push(`${entry.name}: API credential pattern`);
    if (/\bAKIA[0-9A-Z]{16}\b/.test(text)) findings.push(`${entry.name}: cloud credential pattern`);
  }
}

await walk(root);
assert.deepEqual(findings, [], findings.join("\n"));

const hosting = JSON.parse(await readFile(path.join(root, ".openai/hosting.json"), "utf8"));
assert.ok(!hosting.project_id, "local-only prototype must not have a hosted project ID");
console.log("Security check passed: no credential patterns and no hosted project binding detected.");
