#!/usr/bin/env node
// Checks what pstack's "Authoring a skill" playbook asks for: frontmatter, links and cross-skill references.
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const json = (path) => JSON.parse(readFileSync(join(ROOT, path), "utf8"));
const errors = [];
const skills = new Map();

const plugins = readdirSync(join(ROOT, "plugins")).sort();
for (const plugin of plugins) {
  const dir = join(ROOT, "plugins", plugin);
  for (const tool of [".claude-plugin", ".cursor-plugin"]) {
    const manifest = join("plugins", plugin, tool, "plugin.json");
    if (!existsSync(join(ROOT, manifest))) errors.push(`${manifest} is missing`);
    else if (json(manifest).name !== plugin) errors.push(`${manifest}: name is not ${plugin}`);
  }
  if (!existsSync(join(dir, "LICENSE"))) errors.push(`plugins/${plugin}/LICENSE is missing`);

  for (const skill of readdirSync(join(dir, "skills"))) {
    const folder = join(dir, "skills", skill);
    const path = join(folder, "SKILL.md");
    const where = relative(ROOT, path);
    if (!existsSync(path)) {
      errors.push(`${where} is missing`);
      continue;
    }
    const text = readFileSync(path, "utf8");
    const front = text.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? "";
    const name = front.match(/^name:\s*(\S+)/m)?.[1];
    if (name !== skill) errors.push(`${where}: name "${name}" is not the folder name`);
    if (!/^description:\s*\S/m.test(front)) errors.push(`${where}: no description`);
    skills.set(`${plugin}:${skill}`, /^disable-model-invocation:\s*true/m.test(front));

    const body = text.replace(/```[\s\S]*?```/g, "");
    for (const [, target] of body.matchAll(/\]\(([^)\s#]+)(?:#[^)]*)?\)/g)) {
      if (/^[a-z]+:/i.test(target) || !/\.\w+$/.test(target)) continue;
      if (!existsSync(join(folder, target))) errors.push(`${where}: broken link ${target}`);
    }
  }
}

const { linked } = json("sources.json");
for (const { name, skills: ids } of linked) for (const id of ids) skills.set(`${name}:${id}`, false);
const available = [...plugins, ...linked.map((p) => p.name)].sort();
for (const [file, expected] of [[".claude-plugin/marketplace.json", available], [".cursor-plugin/marketplace.json", plugins]]) {
  const listed = json(file).plugins.map((p) => p.name).sort();
  if (listed.join() !== expected.join()) errors.push(`${file} does not list the plugins in plugins/ and sources.json`);
}
for (const { name, repo, commit, skills: ids } of linked) {
  const entry = json(".claude-plugin/marketplace.json").plugins.find((p) => p.name === name);
  if (entry?.source.repo !== repo || entry.source.sha !== commit || entry.skills.join() !== ids.map((id) => `./${id}`).join())
    errors.push(`.claude-plugin/marketplace.json: ${name} does not match sources.json, run scripts/sync.mjs ${name}`);
}

const router = "plugins/skillator/skills/skillator/SKILL.md";
const text = readFileSync(join(ROOT, router), "utf8");
const pluginNames = available.join("|");
for (const [, id] of text.matchAll(new RegExp("`((?:" + pluginNames + "):[a-z0-9-]+)`", "g")))
  if (!skills.has(id)) errors.push(`${router}: ${id} does not exist`);
const reserved = text.split("\n").find((line) => line.includes("reserved for the user")) ?? "";
for (const [id, userOnly] of skills) {
  if (!userOnly) continue;
  if (text.includes(`\`${id}\``)) errors.push(`${router}: routes to ${id}, which only the user can start`);
  if (!reserved.includes(`\`/${id}\``)) errors.push(`${router}: does not list /${id} as reserved for the user`);
}

const guide = join(ROOT, "docs/GUIA.md");
if (existsSync(guide)) {
  const guideText = readFileSync(guide, "utf8");
  for (const id of skills.keys()) if (!guideText.includes(`\`${id}\``)) errors.push(`docs/GUIA.md does not cover ${id}`);
  for (const plugin of available)
    if (!guideText.includes(`claude plugin install ${plugin}@skillator-view`)) errors.push(`docs/GUIA.md has no install command for ${plugin}`);

  const section = (title) => guideText.split(/^## /m).find((part) => part.startsWith(`${title}\n`)) ?? "";
  const rows = (title) => section(title).split("\n").filter((line) => line.startsWith("| ")).slice(1).map((line) => line.split("|").map((cell) => cell.trim()));
  const named = (text) => [...text.matchAll(/`([a-z0-9-]+)`/g)].map(([, name]) => name).filter((name) => available.includes(name));

  const noSetup = new Set(rows("Preparación, una sola vez").filter((row) => row[2].startsWith("Nada")).flatMap((row) => named(row[1])));
  for (const [, want, plugin, before] of rows("Quiero...")) {
    const [name] = named(plugin);
    if (!before || (before === "Nada") !== noSetup.has(name)) errors.push(`docs/GUIA.md: "${want}" does not match the setup of ${name}`);
  }

  const recipes = section("Recetas").split(/^### /m).slice(1);
  if (!recipes.length) errors.push("docs/GUIA.md: no recipes found under Recetas");
  for (const recipe of recipes) {
    const title = recipe.split("\n")[0];
    const needs = named(recipe.match(/^Necesitas .*$/m)?.[0] ?? "");
    const used = available.filter((plugin) => new RegExp(`(?:Usa |/)${plugin}\\b`).test(recipe));
    for (const plugin of used) if (!needs.includes(plugin)) errors.push(`docs/GUIA.md: recipe "${title}" does not say it needs ${plugin}`);
  }
}

const withoutCode = (path) => readFileSync(join(ROOT, path), "utf8").replace(/```[\s\S]*?```/g, "");
const anchors = (path) =>
  [...withoutCode(path).matchAll(/^#+ (.+)$/gm)].map(([, title]) =>
    title.toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, "").replace(/\s/g, "-"));
for (const file of ["README.md", "docs/GUIA.md", "docs/REPORTE.md"]) {
  for (const [, target, anchor] of withoutCode(file).matchAll(/\]\((?![a-z]+:)([^)\s#]*)(?:#([^)]*))?\)/gi)) {
    const path = target ? join(dirname(file), target) : file;
    if (!existsSync(join(ROOT, path))) errors.push(`${file}: broken link ${target}`);
    else if (anchor && !anchors(path).includes(anchor)) errors.push(`${file}: no heading for #${anchor} in ${path}`);
  }
}

const bareNames = new Set([...skills.keys()].map((id) => id.split(":")[1]).concat(available).filter((name) => !skills.has(`${name}:${name}`)));
for (const file of ["README.md", "docs/GUIA.md"])
  for (const [, name] of readFileSync(join(ROOT, file), "utf8").matchAll(/\bUsa (?:[a-z0-9-]+ y )?([a-z0-9-]+)(?![a-z0-9:-])/g))
    if (bareNames.has(name)) errors.push(`${file}: "Usa ${name}" has no plugin prefix`);

for (const e of errors) console.error(`ERROR: ${e}`);
console.log(`${available.length} plugins, ${skills.size} skills, ${errors.length} errors`);
process.exit(errors.length ? 1 : 0);
