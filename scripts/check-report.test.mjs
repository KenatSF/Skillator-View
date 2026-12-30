// Run: node --test scripts/check-report.test.mjs
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const CHECKER = join(dirname(fileURLToPath(import.meta.url)), "../plugins/market-research/skills/market-research/scripts/check-report.mjs");
const TODAY = "2026-12-30";

const row = (id, lane, extra = {}) => ({ id, lane, kind: "observation", url: "https://example.com/page", date: "2026-12-01", seen: TODAY, text: "algo visto", note: "", ...extra });
const REVIEW = "Muy buen café. [Editado] Ya no lo recomiendo, el wifi es inútil para trabajar.";
const ROWS = [row("E1", "demand"), row("E2", "content"), row("E3", "ads"), row("E4", "complaints", { kind: "quote", text: REVIEW }), row("E5", "demand", { date: "2025-01-05" })];

const report = ({ summary = "- Falta buen wifi [E4]", extra = "", ads = "- Signal: promos 2x1 [E3]", quote = '> "Ya no lo recomiendo" [E4]', opportunities = "- Mesas para trabajar [E4]", gaps = "" } = {}) => `# Market report: cafetería, México

## Summary

${summary}

## Findings

### Demand
- Pattern: buscan café frío [E1]
${extra}

### Content
- Signal: el latte art funciona [E2]

### Ads
${ads}

### Complaints
${quote}

## Opportunities

${opportunities}

## Gaps

${gaps}
`;

function check(text, { rows = ROWS, args = ["--today", TODAY], env = {} } = {}) {
  const dir = mkdtempSync(join(tmpdir(), "check-report-"));
  try {
    writeFileSync(join(dir, "r.md"), text);
    writeFileSync(join(dir, "e.jsonl"), rows.map((r) => JSON.stringify(r)).join("\n"));
    const run = spawnSync(process.execPath, [CHECKER, "r.md", "e.jsonl", ...args], { cwd: dir, encoding: "utf8", env: { ...process.env, ...env } });
    return { ok: run.status === 0, output: run.stdout + run.stderr };
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

const accepts = (name, parts, options) => test(`accepts ${name}`, () => {
  const { ok, output } = check(report(parts), options);
  assert.ok(ok, output);
});
const rejects = (name, parts, message, options) => test(`rejects ${name}`, () => {
  const { ok, output } = check(report(parts), options);
  assert.ok(!ok, "the report passed");
  assert.match(output, message);
});

accepts("a complete report", {});
accepts("a finding wrapped over two lines", { extra: "- Signal: el wifi no sirve\n  por la tarde [E4]" });
accepts("a table whose rows cite evidence", { extra: "\n| Tema | Fuente |\n|---|---|\n| café frío | [E1] |" });
accepts("a quote with a bracketed word", { quote: `> "${REVIEW}" [E4]` });
accepts("a quote nested in a finding", { quote: '- Signal: se van [E4]\n  > "Ya no lo recomiendo" [E4]' });
accepts("a translation under a quote", { quote: '> "Ya no lo recomiendo" [E4]\nI no longer recommend it.' });
accepts("a partial quote in a language without spaces", { quote: '> "咖啡很冷" [E6]' }, { rows: [...ROWS, row("E6", "complaints", { kind: "quote", text: "这里的咖啡很冷而且很贵" })] });
for (const lane of ["ads", "`ads`", "**ads**"]) accepts(`a gap written as ${lane}`, { ads: "", gaps: `- ${lane}: respondió 403` });
accepts("a horizontal rule after a section", { summary: "- Falta buen wifi [E4]\n\n---" });
accepts("old evidence under Changes", { gaps: "\n## Changes\n\n- Ya no aparece [E5]" });

rejects("an uncited paragraph", { extra: "\nEl 80% regala postres." }, /finding without evidence: El 80%/);
rejects("an uncited + item", { extra: "+ El 80% regala postres" }, /finding without evidence/);
rejects("an uncited 1) item", { extra: "1) El 80% regala postres" }, /finding without evidence/);
rejects("an uncited table row", { extra: "\n| Tema | Fuente |\n|---|---|\n| la demanda se duplicó | |" }, /finding without evidence/);
rejects("an altered quote", { quote: '> "Es el peor café" [E4]' }, /not an exact quote/);
rejects("an altered indented quote", { quote: '- Signal: se van [E4]\n  > "Es el peor café" [E4]' }, /not an exact quote/);
rejects("a quote cut inside a word", { quote: '> "útil para trabajar" [E4]' }, /not an exact quote/);
rejects("words added in brackets", { quote: '> "Ya no [En serio] lo recomiendo" [E4]' }, /not an exact quote/);
rejects("an uncited summary item", { summary: "- Falta wifi [E4]\n- El 80% regala postres" }, /summary item without evidence/);
rejects("old evidence in the summary", { summary: "- Queja vieja [E5]" }, /E5: 2025-01-05 is older/);
rejects("old evidence in opportunities", { opportunities: "- Idea vieja [E5]" }, /E5: 2025-01-05 is older/);
rejects("a lane with no evidence and no gap", { ads: "" }, /ads has no evidence/);
rejects("an empty evidence file", {}, /no rows/, { rows: [] });

for (const TZ of ["Pacific/Kiritimati", "Pacific/Pago_Pago"])
  test(`uses the local date in ${TZ}`, () => {
    const day = (offset) => new Intl.DateTimeFormat("en-CA", { timeZone: TZ }).format(Date.now() + offset * 86_400_000);
    const dated = (date) => ROWS.map((r) => ({ ...r, date, seen: day(0) }));
    const run = (date) => check(report(), { rows: dated(date), args: [], env: { TZ } });
    assert.ok(run(day(0)).ok, run(day(0)).output);
    assert.ok(run(day(-60)).ok, run(day(-60)).output);
    assert.match(run(day(1)).output, /in the future/);
    assert.match(run(day(-61)).output, /older than 60 days/);
  });
