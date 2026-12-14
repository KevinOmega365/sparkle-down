#!/usr/bin/env node
// Helper for the sparkle-down skill. Commands:
//   node sparkle.mjs copy <source.md>                      -> writes <source>.clean.md, prints its path
//   node sparkle.mjs configs <source.md>                   -> prints Project configs (JSON array), source dir up to git root
//   node sparkle.mjs lint <file.md> [--fix] [--config <p>] -> prints {"count", "violations":[...]} as JSON
// Linting runs on a temporary copy in an isolated folder, so no Project config is picked up by accident.
// With --fix, the fixed text is written back to <file.md>.

import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const CLI = "markdownlint-cli2@0.24.2";
const HERE = path.dirname(fileURLToPath(import.meta.url));
const BUNDLED = path.join(HERE, ".markdownlint-cli2.jsonc");
const CONFIG_NAMES = [
  ".markdownlint-cli2.jsonc", ".markdownlint-cli2.yaml", ".markdownlint-cli2.cjs", ".markdownlint-cli2.mjs",
  ".markdownlint.jsonc", ".markdownlint.json", ".markdownlint.yaml", ".markdownlint.yml",
  ".markdownlint.cjs", ".markdownlint.mjs",
];

const die = (msg) => { console.error(msg); process.exit(2); };

function cleanPath(source) {
  const { dir, name } = path.parse(path.resolve(source));
  return path.join(dir, `${name}.clean.md`);
}

function findConfigs(source) {
  const found = [];
  let dir = path.dirname(path.resolve(source));
  for (;;) {
    for (const n of CONFIG_NAMES) {
      const p = path.join(dir, n);
      if (fs.existsSync(p)) found.push(p);
    }
    if (fs.existsSync(path.join(dir, ".git"))) break;
    const parent = path.dirname(dir);
    if (parent === dir) break;
    dir = parent;
  }
  return found;
}

function lint(file, { fix, config }) {
  const abs = path.resolve(file);
  if (!fs.existsSync(abs)) die(`No such file: ${abs}`);
  const cfg = path.resolve(config ?? BUNDLED);
  if (!fs.existsSync(cfg)) die(`No such config: ${cfg}`);

  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "sparkle-down-"));
  const name = "doc.md";
  const tmpFile = path.join(tmp, name);
  fs.copyFileSync(abs, tmpFile);

  const args = ["-y", CLI, `":${name}"`, "--config", `"${cfg}"`];
  if (fix) args.push("--fix");
  const r = spawnSync(`npx ${args.join(" ")}`, { cwd: tmp, shell: true, encoding: "utf8" });
  if (r.error) die(`Could not run npx: ${r.error.message}`);

  if (fix) fs.copyFileSync(tmpFile, abs);
  fs.rmSync(tmp, { recursive: true, force: true });

  const out = `${r.stdout}\n${r.stderr}`;
  const re = /^doc\.md:(\d+)(?::(\d+))?\s+(?:error|warning)\s+(MD\d+)\/(\S+)\s+(.*)$/gm;
  const violations = [...out.matchAll(re)].map((m) => ({
    line: Number(m[1]), column: m[2] ? Number(m[2]) : null, rule: m[3], alias: m[4], message: m[5],
  }));
  if (r.status > 1 || (r.status === 1 && violations.length === 0)) die(`markdownlint-cli2 failed:\n${out}`);
  return { count: violations.length, violations };
}

const [cmd, target, ...rest] = process.argv.slice(2);
if (!cmd || !target) die("Usage: sparkle.mjs <copy|configs|lint> <file.md> [--fix] [--config <path>]");

if (cmd === "copy") {
  const dest = cleanPath(target);
  fs.copyFileSync(path.resolve(target), dest);
  console.log(dest);
} else if (cmd === "configs") {
  console.log(JSON.stringify(findConfigs(target), null, 2));
} else if (cmd === "lint") {
  const i = rest.indexOf("--config");
  const config = i >= 0 ? rest[i + 1] : undefined;
  console.log(JSON.stringify(lint(target, { fix: rest.includes("--fix"), config }), null, 2));
} else {
  die(`Unknown command: ${cmd}`);
}
