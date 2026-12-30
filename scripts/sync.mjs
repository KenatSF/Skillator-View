#!/usr/bin/env node
// Rebuilds plugins/ from the commits pinned in sources.json.
//   node scripts/sync.mjs [plugin...]           rebuild
//   node scripts/sync.mjs --latest [plugin...]  move the pin to upstream HEAD, then rebuild
import { execFileSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { basename, dirname, join, posix, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const CACHE = join(ROOT, ".cache");
const SOURCES = join(ROOT, "sources.json");
const MARKETPLACE = "skillator-view";
const OWNER = { name: "KenatSF" };
const SUMMARY = "Agent skills extracted from public repositories, ready to run beside pstack";
const REPOSITORY = "https://github.com/KenatSF/Skillator-View";

const args = process.argv.slice(2);
const latest = args.includes("--latest");
const names = args.filter((a) => !a.startsWith("--"));
const sources = JSON.parse(readFileSync(SOURCES, "utf8"));
const unknown = names.filter((n) => ![...sources.plugins, ...sources.linked].some((p) => p.name === n));
if (unknown.length) throw new Error(`not in sources.json: ${unknown.join(", ")}`);

const writeJSON = (path, value) => {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, JSON.stringify(value, null, 2) + "\n");
};
const git = (dir, ...a) => execFileSync("git", ["-C", dir, ...a], { encoding: "utf8", env: { ...process.env, GIT_LFS_SKIP_SMUDGE: "1" } }).trim();

function checkout(plugin) {
  const dir = join(CACHE, plugin.repo.replace("/", "__"));
  if (!existsSync(join(dir, ".git"))) {
    mkdirSync(dir, { recursive: true });
    git(dir, "init", "-q");
    git(dir, "remote", "add", "origin", `https://github.com/${plugin.repo}`);
  }
  git(dir, "fetch", "-q", "--depth", "1", "origin", latest ? "HEAD" : plugin.commit);
  git(dir, "checkout", "-q", "--force", "FETCH_HEAD");
  plugin.commit = git(dir, "rev-parse", "HEAD");
  return dir;
}

const excluded = (path, patterns = []) =>
  patterns.some((p) => (p.startsWith("*") ? path.endsWith(p.slice(1)) : path === p || path.startsWith(p + "/")));

function copy(from, to, exclude) {
  if (!existsSync(from)) throw new Error(`upstream no longer has ${from}`);
  rmSync(to, { recursive: true, force: true });
  mkdirSync(dirname(to), { recursive: true });
  cpSync(from, to, {
    recursive: true,
    filter: (src) => basename(src) !== "__pycache__" && !excluded(relative(from, src).split(sep).join("/"), exclude),
  });
}

function buildDesignLibrary(repo, out, { from, readme, to }) {
  const library = join(out, to);
  rmSync(library, { recursive: true, force: true });
  mkdirSync(library, { recursive: true });
  const blurbs = new Map(
    [...readFileSync(join(repo, readme), "utf8").matchAll(/^- \[\*\*(.+?)\*\*\]\(\S+?\/([^/]+)\/design-md\) - (.+)$/gm)].map((m) => [m[2], `${m[1]}. ${m[3]}`]),
  );
  const rows = [];
  for (const slug of readdirSync(join(repo, from)).sort()) {
    const text = readFileSync(join(repo, from, slug, "DESIGN.md"), "utf8");
    writeFileSync(join(library, `${slug}.md`), text);
    const fallback = text.match(/^description:\s*(.+)$/m)?.[1].replace(/^["']|["']$/g, "").slice(0, 160);
    rows.push(`- [${slug}](${slug}.md): ${blurbs.get(slug) ?? fallback ?? slug}`);
  }
  writeFileSync(join(library, "index.md"), `# Index\n\n${rows.join("\n")}\n`);
}

// Copies guides and turns each "npx ... retrieve <id>" lookup into a link to the local file, so no guide asks the agent to run a package.
function buildGuideLibrary(repo, out, { from, readme, to }) {
  const source = join(repo, from);
  const library = join(out, to);
  rmSync(library, { recursive: true, force: true });
  const guides = readdirSync(source, { recursive: true }).map((f) => f.split(sep).join("/")).filter((f) => f.endsWith(".md")).sort();
  const byId = new Map(guides.map((guide) => [basename(guide, ".md"), guide]));
  if (byId.size !== guides.length) throw new Error(`two guides share a file name under ${from}`);
  const blurbs = new Map(
    [...readFileSync(join(repo, readme), "utf8").matchAll(/^- \*\*\[([^\]]+)\]\([^)\s]+\/guides\/[^)\s]+\.md\)\*\*: (.+)$/gm)].map((m) => [m[1], m[2]]),
  );
  const rows = guides.map((guide) => {
    const text = readFileSync(join(source, guide), "utf8").replace(/`npx -y modern-web-guidance@latest retrieve "([a-z0-9-]+)"`/g, (_, id) => {
      const target = byId.get(id);
      if (!target) throw new Error(`${guide} points to the unknown guide ${id}`);
      return `[${id}.md](${posix.relative(posix.dirname(guide), target)})`;
    });
    if (/npx[^\n]*modern-web-guidance/.test(text)) throw new Error(`${guide} still asks to run the upstream package`);
    mkdirSync(dirname(join(library, guide)), { recursive: true });
    writeFileSync(join(library, guide), text);
    const id = basename(guide, ".md");
    return `- [${id}](${guide}): ${blurbs.get(id) ?? text.match(/^# (.+)$/m)?.[1] ?? id}`;
  });
  writeFileSync(join(library, "index.md"), `# Index\n\n${rows.join("\n")}\n`);
}

// Turns relative links to files the plugin does not carry into their plain label.
function unlink(out, files) {
  for (const file of files) {
    const path = join(out, file);
    let removed = 0;
    const text = readFileSync(path, "utf8").replace(/\[([^\]]*)\]\(([^)\s#:]+)(?:#[^)]*)?\)/g, (link, label, target) => {
      if (existsSync(join(dirname(path), target))) return link;
      removed += 1;
      return label;
    });
    if (!removed) throw new Error(`${file} has no broken link left: drop it from unlink in sources.json`);
    writeFileSync(path, text);
  }
}

function manifests(plugin, out) {
  const base = {
    name: plugin.name,
    description: plugin.description,
    author: { name: plugin.author ?? OWNER.name },
    ...(plugin.repo && { homepage: `https://github.com/${plugin.repo}` }),
    repository: REPOSITORY,
    license: plugin.license,
  };
  writeJSON(join(out, ".claude-plugin/plugin.json"), base);
  const agents = plugin.cursorAgents ?? (existsSync(join(out, "agents")) ? "./agents/" : undefined);
  writeJSON(join(out, ".cursor-plugin/plugin.json"), { ...base, skills: "./skills/", ...(agents && { agents }) });
}

for (const plugin of sources.plugins) {
  if (names.length && !names.includes(plugin.name)) continue;
  const repo = checkout(plugin);
  const out = join(ROOT, "plugins", plugin.name);
  for (const { from, to, exclude } of plugin.copy) copy(join(repo, from), join(out, to), exclude);
  if (plugin.designMd) buildDesignLibrary(repo, out, plugin.designMd);
  if (plugin.guideLibrary) buildGuideLibrary(repo, out, plugin.guideLibrary);
  if (plugin.unlink) unlink(out, plugin.unlink);
  writeJSON(join(out, "UPSTREAM.json"), {
    repository: `https://github.com/${plugin.repo}`,
    commit: plugin.commit,
    license: plugin.license,
    omitted: plugin.omitted ?? [],
  });
  manifests(plugin, out);
  console.log(`${plugin.name} @ ${plugin.commit.slice(0, 7)}`);
}
for (const plugin of sources.linked) {
  if (names.length && !names.includes(plugin.name)) continue;
  const repo = checkout(plugin);
  for (const skill of plugin.skills)
    if (!existsSync(join(repo, skill, "SKILL.md"))) throw new Error(`upstream no longer has ${skill}`);
  console.log(`${plugin.name} @ ${plugin.commit.slice(0, 7)} (linked)`);
}
for (const plugin of sources.own) manifests(plugin, join(ROOT, "plugins", plugin.name));

const listed = [...sources.own, ...sources.plugins];
const entries = (prefix) => listed.map(({ name, description }) => ({ name, source: `${prefix}plugins/${name}`, description }));
const links = sources.linked.map(({ name, repo, commit, author, description, skills }) => ({
  name,
  source: { source: "github", repo, sha: commit },
  description,
  author: { name: author },
  homepage: `https://github.com/${repo}`,
  skills: skills.map((skill) => `./${skill}`),
}));
writeJSON(join(ROOT, ".claude-plugin/marketplace.json"), { name: MARKETPLACE, owner: OWNER, description: SUMMARY, plugins: [...entries("./"), ...links] });
writeJSON(join(ROOT, ".cursor-plugin/marketplace.json"), {
  name: MARKETPLACE,
  owner: OWNER,
  metadata: { description: SUMMARY },
  plugins: entries(""),
});
if (latest) writeJSON(SOURCES, sources);
