#!/usr/bin/env node
// Runs the test suite the way FlakeGuard does in CI:
//  1. run every test once, with coverage, saving a JUnit report;
//  2. rerun only the files that had failures, up to MAX_RERUNS times, keeping every attempt;
//  3. classify each test: passed, flaky (failed then passed) or failed (failed every time);
//  4. write a Markdown report to the job summary and to one pull request comment, updated in place;
//  5. block only on real failures, low coverage or a crashed run. Flaky tests stay visible.
//
// Usage: node scripts/ci-tests.mjs        (MAX_RERUNS=2 by default)
import { spawnSync } from "node:child_process";
import { appendFileSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { classify, checkCoverage, decide, parseJUnit, renderReport, REPORT_MARKER } from "./test-report.mjs";

const MAX_RERUNS = Number(process.env.MAX_RERUNS ?? 2);
const OUT = "reports";
const thresholds = JSON.parse(readFileSync("coverage-thresholds.json", "utf8"));

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });

function runVitest(attempt, files, withCoverage) {
  const junit = `${OUT}/attempt-${attempt}.xml`;
  const args = ["vitest", "run", ...files, "--reporter=default", "--reporter=junit", `--outputFile.junit=${junit}`];
  if (withCoverage) args.push("--coverage", "--coverage.reportsDirectory=coverage");
  console.log(`\n── Attempt ${attempt}${files.length ? `: rerunning ${files.join(", ")}` : ": full suite"} ──`);
  const res = spawnSync("npx", args, { stdio: "inherit", shell: process.platform === "win32" });
  const cases = existsSync(junit) ? parseJUnit(readFileSync(junit, "utf8")) : [];
  return { code: res.status ?? 1, cases };
}

const attempts = [];
const first = runVitest(1, [], true);
attempts.push(first.cases);
// A non-zero exit with no failing test means the run broke (syntax error, crash) or coverage failed;
// coverage is judged separately below, so only "no results at all" counts as a crash here.
const crashed = first.cases.length === 0;

let failingFiles = [...new Set(first.cases.filter((c) => c.status === "failed").map((c) => c.file))];
for (let n = 1; n <= MAX_RERUNS && failingFiles.length; n++) {
  const rerun = runVitest(n + 1, failingFiles, false);
  attempts.push(rerun.cases);
  const stillFailing = new Set(rerun.cases.filter((c) => c.status === "failed").map((c) => c.file));
  failingFiles = failingFiles.filter((f) => stillFailing.has(f));
}

const summaryFile = "coverage/coverage-summary.json";
const coverageTotal = existsSync(summaryFile) ? JSON.parse(readFileSync(summaryFile, "utf8")).total : null;
const coverage = checkCoverage(coverageTotal, thresholds);
const result = classify(attempts);
const decision = decide({ result, coverage, crashed });
const report = renderReport({ result, coverage, attempts: attempts.length, decision, maxReruns: MAX_RERUNS });

writeFileSync(`${OUT}/test-report.md`, report);
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, report + "\n");
console.log("\n" + report);

await commentOnPullRequest(report).catch((e) => console.warn(`Could not post the pull request comment: ${e.message}`));
process.exit(decision.blocked ? 1 : 0);

/** One comment per pull request, found by its marker and edited in place on later runs. */
async function commentOnPullRequest(body) {
  const { GITHUB_TOKEN, GITHUB_REPOSITORY, GITHUB_EVENT_PATH, GITHUB_API_URL = "https://api.github.com" } = process.env;
  if (!GITHUB_TOKEN || !GITHUB_REPOSITORY || !GITHUB_EVENT_PATH) return;
  const event = JSON.parse(readFileSync(GITHUB_EVENT_PATH, "utf8"));
  const pr = event.pull_request?.number;
  if (!pr) return;
  const headers = {
    Authorization: `Bearer ${GITHUB_TOKEN}`,
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  const base = `${GITHUB_API_URL}/repos/${GITHUB_REPOSITORY}/issues`;
  const list = await fetch(`${base}/${pr}/comments?per_page=100`, { headers });
  if (!list.ok) throw new Error(`listing comments: HTTP ${list.status}`);
  const existing = (await list.json()).find((c) => c.body?.includes(REPORT_MARKER));
  const res = await fetch(existing ? `${base}/comments/${existing.id}` : `${base}/${pr}/comments`, {
    method: existing ? "PATCH" : "POST",
    headers,
    body: JSON.stringify({ body }),
  });
  if (!res.ok) throw new Error(`${existing ? "updating" : "creating"} the comment: HTTP ${res.status}`);
  console.log(`${existing ? "Updated" : "Posted"} the test report on pull request #${pr}.`);
}
