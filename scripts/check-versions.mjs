import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (path) => readFileSync(join(root, path), "utf8");
const json = (path) => JSON.parse(read(path));
const expected = json("package.json").version;

const versioned = [
  "package.json",
  "package-lock.json",
  ".codex-plugin/plugin.json",
  "server.json",
  "mcp-server.card.json",
  ".well-known/hol-plugin-card.json"
];

for (const path of versioned) {
  const actual = json(path).version;
  if (actual !== expected) {
    throw new Error(`${path}: expected version ${expected}, found ${actual}`);
  }
}

const lock = json("package-lock.json");
if (lock.packages?.[""]?.version !== expected) {
  throw new Error(`package-lock.json packages[""]: expected version ${expected}, found ${lock.packages?.[""]?.version}`);
}

const docs = [
  ["README.md", `- Version: \`${expected}\``],
  ["PROVENANCE.md", `- Version: \`${expected}\``],
  ["SECURITY.md", `- \`${expected}\`: supported`]
];

for (const [path, text] of docs) {
  if (!read(path).includes(text)) {
    throw new Error(`${path}: missing ${text}`);
  }
}

console.log(`Version consistency passed for ${expected}.`);
