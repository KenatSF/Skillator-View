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
  options: { days: { type: "string" }, today: { type: "string" } },
});
const time = (date) => {
  const ms = /^\d{4}-\d{2}-\d{2}$/.test(date) ? Date.parse(date) : NaN;
  return !Number.isNaN(ms) && new Date(ms).toISOString().startsWith(date) ? ms : NaN;
};
const now = new Date();
const localDate = new Date(now.getTime() - now.getTimezoneOffset() * 60_000).toISOString().slice(0, 10);
const days = Number(values.days ?? 60);
const today = time(values.today ?? localDate);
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

const CITATION = /\[(E\d+(?:\s*,\s*E\d+)*)\]/g;
const ITEM = /^\s*(?:[-*+]|\d+[.)])\s/;
const QUOTE = /^\s*(?:(?:[-*+]|\d+[.)])\s+)?>/;
const TABLE_RULE = /^\s*\|?\s*:?-+:?\s*(?:\|\s*:?-+:?\s*)*\|?\s*$/;
const RULE = /^\s*([-*_])(?:\s*\1){2,}\s*$/;
const cited = (text) => [...text.matchAll(CITATION)].flatMap(([, ids]) => ids.split(/\s*,\s*/));
const plain = (text) => text.normalize("NFC").replace(/[“”«»"]/g, "").replace(/[‘’]/g, "'").replace(/\s+/g, " ").trim().toLowerCase();

for (const id of new Set(cited(report))) if (!rows.has(id)) errors.push(`report: ${id} is not in the evidence file`);

// Splits a section into list items, quotes, table rows and paragraphs, each with its continuation lines.
function blocks(section) {
  const found = [];
  let open = false;
  const lines = section.split(/\r?\n/);
  lines.forEach((line, index) => {
    const row = /^\s*\|/.test(line);
    if (!line.trim() || RULE.test(line) || /^#{1,6}\s/.test(line) || (row && (TABLE_RULE.test(line) || TABLE_RULE.test(lines[index + 1] ?? "")))) open = false;
    else if (open && !row && !ITEM.test(line) && !QUOTE.test(line)) found[found.length - 1] += `\n${line}`;
    else {
      found.push(line);
      open = !row;
    }
  });
  return found;
}

const findings = sections.get("Findings") ?? "";
const summary = sections.get("Summary") ?? "";
for (const [label, section] of [["finding", findings], ["summary item", summary]])
  for (const block of blocks(section)) if (!cited(block).length) errors.push(`report: ${label} without evidence: ${block.trim()}`);

if (!cited(summary).length) errors.push("report: the Summary cites no evidence");

const current = new Set(cited(findings).map((id) => rows.get(id)?.lane));
for (const id of new Set(cited([summary, findings, sections.get("Opportunities") ?? ""].join("\n")))) {
  const row = rows.get(id);
  if (!row) continue;
  if (row.date === null) warnings.push(`${id}: no date, so say in the report that it is undated`);
  const at = time(row.date ?? row.seen);
  if (at > today) errors.push(`${id}: ${row.date ?? row.seen} is in the future`);
  if (at < today - days * DAY) errors.push(`${id}: ${row.date ?? row.seen} is older than ${days} days`);
}

// Latin, Cyrillic, Greek and digits only: other scripts may not put spaces between words.
const LETTER = "[\\p{Script=Latin}\\p{Script=Cyrillic}\\p{Script=Greek}\\p{N}]";
const contains = (text, quote) =>
  new RegExp(`(?<!${LETTER}(?=${LETTER}))${quote.replace(/[\\^$.*+?()[\]{}|/]/g, "\\$&")}(?!(?<=${LETTER})${LETTER})`, "u").test(text);

for (const line of report.split(/\r?\n/)) {
  if (!QUOTE.test(line)) continue;
  const quote = plain(line.replace(QUOTE, "").replace(CITATION, ""));
  const sources = cited(line).map((id) => rows.get(id)).filter((row) => row?.kind === "quote" && typeof row.text === "string");
  if (!quote || !sources.some((row) => contains(plain(row.text), quote))) errors.push(`report: not an exact quote of its evidence: ${line}`);
}

const gaps = sections.get("Gaps") ?? "";
for (const lane of LANES) if (!current.has(lane) && !new RegExp(`^\\s*[-*+]\\s+[*\`]*${lane}\\b`, "im").test(gaps)) errors.push(`report: ${lane} has no evidence and is not under Gaps`);

for (const warning of warnings) console.log(`WARNING: ${warning}`);
for (const error of errors) console.error(`ERROR: ${error}`);
console.log(`${rows.size} evidence rows, ${errors.length} errors, ${warnings.length} warnings`);
process.exit(errors.length ? 1 : 0);
