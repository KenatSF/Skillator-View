#!/usr/bin/env node
// Checks a market report against its evidence file.
//   node check-report.mjs market-report.md market-evidence.jsonl [--days 60] [--today YYYY-MM-DD]
import { readFileSync } from "node:fs";
import { parseArgs } from "node:util";

const LANES = ["demand", "content", "ads", "complaints"];
const KINDS = ["quote", "observation"];
const DAY = 86_400_000;

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: { days: { type: "string", default: "60" }, today: { type: "string", default: new Date().toISOString().slice(0, 10) } },
});
const time = (date) => {
  const ms = /^\d{4}-\d{2}-\d{2}$/.test(date) ? Date.parse(date) : NaN;
  return !Number.isNaN(ms) && new Date(ms).toISOString().startsWith(date) ? ms : NaN;
};
const days = Number(values.days);
const today = time(values.today);
if (positionals.length !== 2 || !(days > 0) || Number.isNaN(today)) {
  console.error("usage: check-report.mjs <report.md> <evidence.jsonl> [--days 60] [--today YYYY-MM-DD]");
  process.exit(2);
}
const [report, evidence] = positionals.map((path) => readFileSync(path, "utf8"));
const errors = [];
const warnings = [];

const rows = new Map();
evidence.split("\n").forEach((line, index) => {
  if (!line.trim()) return;
  const where = `evidence line ${index + 1}`;
  let row;
  try {
    row = JSON.parse(line);
  } catch {
    errors.push(`${where}: not valid JSON`);
    return;
  }
  if (!/^E\d+$/.test(row?.id)) {
    errors.push(`${where}: id must look like E1`);
    return;
  }
  if (rows.has(row.id)) errors.push(`${where}: ${row.id} is repeated`);
  if (!LANES.includes(row.lane)) errors.push(`${row.id}: lane must be ${LANES.join(", ")}`);
  if (!KINDS.includes(row.kind)) errors.push(`${row.id}: kind must be ${KINDS.join(" or ")}`);
  if (!/^https?:\/\/[^\s/]+\.[^\s/]+/.test(row.url)) errors.push(`${row.id}: url is not a web address`);
  if (typeof row.text !== "string" || !row.text.trim()) errors.push(`${row.id}: text is empty`);
  if (Number.isNaN(time(row.seen))) errors.push(`${row.id}: seen must be YYYY-MM-DD`);
  if (row.date !== null && Number.isNaN(time(row.date))) errors.push(`${row.id}: date must be YYYY-MM-DD or null`);
  rows.set(row.id, row);
});

if (!rows.size) errors.push("evidence: the file has no rows, so there is nothing to report");

const sections = new Map(report.split(/^## /m).slice(1).map((part) => [part.split("\n")[0].trim(), part.slice(part.indexOf("\n"))]));
for (const title of ["Summary", "Findings", "Opportunities", "Gaps"]) if (!sections.has(title)) errors.push(`report: no "## ${title}" section`);

const cited = (text) => [...text.matchAll(/\[(E\d+(?:\s*,\s*E\d+)*)\]/g)].flatMap(([, ids]) => ids.split(/\s*,\s*/));
const plain = (text) => text.replace(/[“”«»"]/g, "").replace(/[‘’]/g, "'").replace(/\s+/g, " ").trim().toLowerCase();

for (const id of new Set(cited(report))) if (!rows.has(id)) errors.push(`report: ${id} is not in the evidence file`);

const findings = sections.get("Findings") ?? "";
for (const line of findings.split("\n")) if (/^\s*([-*]|\d+\.)\s/.test(line) && !cited(line).length) errors.push(`report: finding without evidence: ${line.trim()}`);

if (!cited(sections.get("Summary") ?? "").length) errors.push("report: the Summary cites no evidence");

const current = new Set();
for (const id of new Set(cited(findings))) {
  const row = rows.get(id);
  if (!row) continue;
  current.add(row.lane);
  if (row.date === null) warnings.push(`${id}: no date, so say in the report that it is undated`);
  const at = time(row.date ?? row.seen);
  if (at > today) errors.push(`${id}: ${row.date ?? row.seen} is in the future`);
  if (at < today - days * DAY) errors.push(`${id}: ${row.date ?? row.seen} is older than ${days} days`);
}

for (const line of report.split("\n")) {
  if (!line.startsWith(">")) continue;
  const quote = plain(line.slice(1).replace(/\[E[^\]]*\]/g, ""));
  const sources = cited(line).map((id) => rows.get(id)).filter((row) => row?.kind === "quote" && typeof row.text === "string");
  if (!quote || !sources.some((row) => plain(row.text).includes(quote))) errors.push(`report: not an exact quote of its evidence: ${line}`);
}

const gaps = sections.get("Gaps") ?? "";
for (const lane of LANES) if (!current.has(lane) && !new RegExp(`^[-*]\\s+\\**${lane}\\b`, "im").test(gaps)) errors.push(`report: ${lane} has no evidence and is not under Gaps`);

for (const warning of warnings) console.log(`WARNING: ${warning}`);
for (const error of errors) console.error(`ERROR: ${error}`);
console.log(`${rows.size} evidence rows, ${errors.length} errors, ${warnings.length} warnings`);
process.exit(errors.length ? 1 : 0);
