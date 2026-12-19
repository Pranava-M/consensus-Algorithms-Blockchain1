// Tests for the CI runner's report logic (scripts/test-report.mjs).
import { describe, expect, it } from "vitest";
import {
  REPORT_MARKER,
  checkCoverage,
  classify,
  decide,
  fingerprint,
  parseJUnit,
  renderReport,
} from "../scripts/test-report.mjs";

const xml = (cases) => `<?xml version="1.0"?><testsuites><testsuite name="t">${cases}</testsuite></testsuites>`;
const pass = (name, time = "0.001") => `<testcase classname="tests/a.test.ts" name="${name}" time="${time}"></testcase>`;
const fail = (name, message) =>
  `<testcase classname="tests/a.test.ts" name="${name}" time="0.002"><failure message="${message}" type="AssertionError">stack</failure></testcase>`;
const skip = (name) => `<testcase classname="tests/a.test.ts" name="${name}" time="0"><skipped/></testcase>`;

const COVERAGE_OK = { ok: true, rows: [{ metric: "lines", pct: 100, min: 90, ok: true }], missing: false };

describe("parseJUnit", () => {
  it("reads passes, failures, skips and self-closing test cases", () => {
    const cases = parseJUnit(
      xml(pass("a &gt; works") + fail("b", "boom &amp; &quot;bang&quot;") + skip("c") + `<testcase classname="f" name="d" time="1"/>`)
    );
    expect(cases.map((c) => [c.name, c.status])).toEqual([
      ["a > works", "passed"],
      ["b", "failed"],
      ["c", "skipped"],
      ["d", "passed"],
    ]);
    expect(cases[1].message).toBe('boom & "bang"');
    expect(cases[0].id).toBe("tests/a.test.ts › a > works");
  });

  it("returns nothing for a report with no tests", () => {
    expect(parseJUnit("")).toEqual([]);
  });
});

describe("classify", () => {
  it("separates passed, flaky, failed and skipped tests across attempts", () => {
    const first = parseJUnit(xml(pass("ok") + fail("flaky", "timeout") + fail("broken", "bad") + skip("later")));
    const second = parseJUnit(xml(pass("flaky") + fail("broken", "bad")));
    const third = parseJUnit(xml(fail("broken", "bad")));
    const r = classify([first, second, third]);
    expect(r.passed.map((t) => t.name)).toEqual(["ok"]);
    expect(r.flaky.map((t) => t.name)).toEqual(["flaky"]);
    expect(r.failed.map((t) => t.name)).toEqual(["broken"]);
    expect(r.skipped.map((t) => t.name)).toEqual(["later"]);
    expect(r.failed[0].runs.map((x) => x.status)).toEqual(["failed", "failed", "failed"]);
    expect(r.flaky[0].message).toBe("timeout");
  });

  it("treats a test that passes first and fails on a rerun as flaky", () => {
    const r = classify([parseJUnit(xml(pass("x"))), parseJUnit(xml(fail("x", "late")))]);
    expect(r.flaky.map((t) => t.name)).toEqual(["x"]);
  });
});

describe("fingerprint", () => {
  it("groups the same error with different numbers and addresses", () => {
    expect(fingerprint("value 17 at 0x7ff3 took 2.5s\nstack")).toBe(fingerprint("value 99 at 0xab12 took 10s"));
    expect(fingerprint("")).toBe("");
  });
});

describe("coverage and the gate", () => {
  it("checks every metric against its minimum", () => {
    const total = { lines: { pct: 95 }, branches: { pct: 80 } };
    const c = checkCoverage(total, { lines: 90, branches: 85, functions: 90 });
    expect(c.ok).toBe(false);
    expect(c.rows.map((r) => [r.metric, r.ok])).toEqual([["lines", true], ["branches", false], ["functions", false]]);
    expect(checkCoverage(null, { lines: 90 })).toEqual({ ok: false, rows: [], missing: true });
  });

  it("blocks only on real failures, low coverage or a crash", () => {
    const flakyOnly = { passed: [], flaky: [{}], failed: [], skipped: [] };
    expect(decide({ result: flakyOnly, coverage: COVERAGE_OK, crashed: false }).blocked).toBe(false);
    const broken = { ...flakyOnly, failed: [{}] };
    expect(decide({ result: broken, coverage: COVERAGE_OK, crashed: false }).reasons).toEqual([
      "1 test(s) failed on every attempt",
    ]);
    expect(decide({ result: flakyOnly, coverage: { ok: false, missing: true }, crashed: true }).reasons).toEqual([
      "the test run itself failed before reporting results",
      "no coverage report was produced",
    ]);
    expect(decide({ result: flakyOnly, coverage: { ok: false, missing: false }, crashed: false }).reasons).toEqual([
      "coverage is below the minimum",
    ]);
  });
});

describe("renderReport", () => {
  const attempts = [
    parseJUnit(xml(pass("ok", "0.5") + fail("flaky", "port 3001 busy") + fail("b1", "value 1 | wrong") + fail("b2", "value 2 | wrong"))),
    parseJUnit(xml(pass("flaky") + fail("b1", "value 1 | wrong") + fail("b2", "value 2 | wrong"))),
  ];
  const result = classify(attempts);

  it("shows failures, flaky tests, shared errors, coverage and the slowest tests", () => {
    const decision = decide({ result, coverage: COVERAGE_OK, crashed: false });
    const md = renderReport({ result, coverage: COVERAGE_OK, attempts: 2, decision, maxReruns: 2 });
    expect(md.startsWith(REPORT_MARKER)).toBe(true);
    expect(md).toContain("**❌ Blocked:** 2 test(s) failed on every attempt.");
    expect(md).toContain("| ⚠️ Flaky (failed, then passed on a rerun) | 1 |");
    expect(md).toContain("| tests/a.test.ts › flaky | ✗ ✓ | port 3001 busy |");
    expect(md).toContain("| tests/a.test.ts › b1 | ✗ ✗ | value 1 \\| wrong |"); // pipes escaped for tables
    expect(md).toContain("| value N \\| wrong | 2 |");
    expect(md).toContain("| lines | 100.0% | 90% | ✅ |");
    expect(md).toContain("| tests/a.test.ts › ok | 500.0 ms |");
  });

  it("says when everything passed first time, or passed with flaky tests", () => {
    const clean = classify([parseJUnit(xml(pass("ok")))]);
    const ok = { blocked: false, reasons: [] };
    expect(renderReport({ result: clean, coverage: COVERAGE_OK, attempts: 1, decision: ok, maxReruns: 2 })).toContain(
      "Every test passed on the first attempt."
    );
    const flaky = classify([parseJUnit(xml(fail("x", "e"))), parseJUnit(xml(pass("x")))]);
    expect(renderReport({ result: flaky, coverage: COVERAGE_OK, attempts: 2, decision: ok, maxReruns: 2 })).toContain(
      "Passing, with 1 flaky test(s)."
    );
    const none = classify([]);
    const missing = { ok: false, rows: [], missing: true };
    expect(renderReport({ result: none, coverage: missing, attempts: 1, decision: ok, maxReruns: 2 })).toContain(
      "No coverage report was produced."
    );
  });
});
