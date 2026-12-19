// Pure helpers for scripts/ci-tests.mjs: read JUnit XML, classify every test across all of its
// attempts, check coverage and write the Markdown report. No I/O here, so it is unit-tested.

export const REPORT_MARKER = "<!-- consensus-explorer-test-report -->";

const ENTITIES = { "&lt;": "<", "&gt;": ">", "&quot;": '"', "&apos;": "'", "&amp;": "&" };
const decode = (s) => s.replace(/&(lt|gt|quot|apos|amp);/g, (m) => ENTITIES[m]);

function attr(tag, name) {
  const m = tag.match(new RegExp(`\\b${name}="([^"]*)"`));
  return m ? decode(m[1]) : "";
}

/** Every <testcase> in a JUnit report as { id, file, name, time, status, message }. */
export function parseJUnit(xml) {
  const cases = [];
  const re = /<testcase\b([^>]*?)(\/>|>([\s\S]*?)<\/testcase>)/g;
  for (const m of xml.matchAll(re)) {
    const tag = m[1];
    const body = m[3] ?? "";
    const file = attr(tag, "classname");
    const name = attr(tag, "name");
    const failure = body.match(/<(failure|error)\b([^>]*)>/);
    let status = "passed";
    let message = "";
    if (failure) {
      status = "failed";
      message = attr(failure[2], "message") || failure[1];
    } else if (/<skipped\b/.test(body)) {
      status = "skipped";
    }
    cases.push({ id: `${file} › ${name}`, file, name, time: Number(attr(tag, "time")) || 0, status, message });
  }
  return cases;
}

/**
 * Groups failures by the kind of error: the first line of the message with numbers and
 * memory addresses removed, so the same problem on different values counts once.
 */
export function fingerprint(message) {
  return (message.split("\n")[0] || "")
    .replace(/0x[0-9a-f]+/gi, "0x…")
    .replace(/\d+(\.\d+)?/g, "N")
    .trim();
}

/**
 * Classifies each test from every attempt it ran in.
 *  - failed: failed in every attempt (blocking)
 *  - flaky:  failed at least once and passed at least once (shown, not blocking)
 *  - passed / skipped: as reported
 * `attempts` is a list of parseJUnit results, first attempt first.
 */
export function classify(attempts) {
  const byId = new Map();
  attempts.forEach((cases, attempt) => {
    for (const c of cases) {
      if (!byId.has(c.id)) byId.set(c.id, { id: c.id, file: c.file, name: c.name, runs: [], time: 0, message: "" });
      const t = byId.get(c.id);
      t.runs.push({ attempt: attempt + 1, status: c.status });
      t.time = Math.max(t.time, c.time);
      if (c.status === "failed" && !t.message) t.message = c.message;
    }
  });
  const result = { passed: [], flaky: [], failed: [], skipped: [] };
  for (const t of byId.values()) {
    const statuses = t.runs.map((r) => r.status);
    if (statuses.every((s) => s === "skipped")) result.skipped.push(t);
    else if (!statuses.includes("failed")) result.passed.push(t);
    else if (statuses.includes("passed")) result.flaky.push(t);
    else result.failed.push(t);
  }
  return result;
}

/** Compares a coverage-summary.json "total" block with the thresholds. */
export function checkCoverage(total, thresholds) {
  if (!total) return { ok: false, rows: [], missing: true };
  const rows = Object.entries(thresholds).map(([metric, min]) => {
    const pct = total[metric]?.pct ?? 0;
    return { metric, pct, min, ok: pct >= min };
  });
  return { ok: rows.every((r) => r.ok), rows, missing: false };
}

const mark = (runs) => runs.map((r) => (r.status === "failed" ? "✗" : r.status === "passed" ? "✓" : "–")).join(" ");
const cell = (s) => String(s).replace(/\|/g, "\\|").replace(/\n/g, " ").slice(0, 160);

/** Decides whether CI should block, and why. */
export function decide({ result, coverage, crashed }) {
  const reasons = [];
  if (crashed) reasons.push("the test run itself failed before reporting results");
  if (result.failed.length) reasons.push(`${result.failed.length} test(s) failed on every attempt`);
  if (!coverage.ok) reasons.push(coverage.missing ? "no coverage report was produced" : "coverage is below the minimum");
  return { blocked: reasons.length > 0, reasons };
}

export function renderReport({ result, coverage, attempts, decision, maxReruns }) {
  const total = result.passed.length + result.flaky.length + result.failed.length;
  const lines = [REPORT_MARKER, "## Test report", ""];
  lines.push(
    decision.blocked
      ? `**❌ Blocked:** ${decision.reasons.join("; ")}.`
      : result.flaky.length
        ? `**✅ Passing, with ${result.flaky.length} flaky test(s).** They failed and then passed on a rerun, so they don't block this change, but they are listed below so they get fixed.`
        : "**✅ Passing.** Every test passed on the first attempt."
  );
  lines.push("", "| Result | Tests |", "|---|---|");
  lines.push(`| ✅ Passed | ${result.passed.length} |`);
  lines.push(`| ⚠️ Flaky (failed, then passed on a rerun) | ${result.flaky.length} |`);
  lines.push(`| ❌ Failed on every attempt | ${result.failed.length} |`);
  if (result.skipped.length) lines.push(`| ⏭️ Skipped | ${result.skipped.length} |`);
  lines.push(`| Attempts run | ${attempts} (up to ${maxReruns} rerun(s) of failing files) |`, "");

  if (result.failed.length) {
    lines.push("### ❌ Failing tests", "", "| Test | Attempts | Error |", "|---|---|---|");
    for (const t of result.failed) lines.push(`| ${cell(t.id)} | ${mark(t.runs)} | ${cell(t.message)} |`);
    lines.push("");
  }
  if (result.flaky.length) {
    lines.push("### ⚠️ Flaky tests", "", "| Test | Attempts | First error |", "|---|---|---|");
    for (const t of result.flaky) lines.push(`| ${cell(t.id)} | ${mark(t.runs)} | ${cell(t.message)} |`);
    lines.push("");
  }
  const failing = [...result.failed, ...result.flaky];
  const kinds = new Map();
  for (const t of failing) kinds.set(fingerprint(t.message), (kinds.get(fingerprint(t.message)) ?? 0) + 1);
  if ([...kinds.values()].some((n) => n > 1)) {
    lines.push("### Errors shared by several tests", "", "| Error | Tests |", "|---|---|");
    for (const [k, n] of [...kinds].sort((a, b) => b[1] - a[1])) if (n > 1) lines.push(`| ${cell(k)} | ${n} |`);
    lines.push("");
  }

  lines.push("### Coverage", "");
  if (coverage.missing) lines.push("No coverage report was produced.", "");
  else {
    lines.push("| Metric | Covered | Minimum | |", "|---|---|---|---|");
    for (const r of coverage.rows) lines.push(`| ${r.metric} | ${r.pct.toFixed(1)}% | ${r.min}% | ${r.ok ? "✅" : "❌"} |`);
    lines.push("");
  }

  const slowest = [...result.passed, ...result.flaky, ...result.failed].sort((a, b) => b.time - a.time).slice(0, 5);
  if (total) {
    lines.push("<details><summary>Slowest tests</summary>", "", "| Test | Time |", "|---|---|");
    for (const t of slowest) lines.push(`| ${cell(t.id)} | ${(t.time * 1000).toFixed(1)} ms |`);
    lines.push("", "</details>", "");
  }
  return lines.join("\n");
}
