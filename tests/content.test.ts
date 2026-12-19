import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  ATTACKS,
  CASE_STUDIES,
  FAQ,
  GLOSSARY,
  L1_CHAINS,
  L2_CHAINS,
  NAV_LINKS,
  REFERENCES,
  SCALING_TECHNIQUES,
  TRILEMMA_DEFS,
  VARIANTS,
} from "@/data/content";
import { cn } from "@/lib/utils";

/** Every id="..." written in a component, so nav links can be checked against real sections. */
function sectionIds(): Set<string> {
  const ids = new Set<string>();
  const walk = (dir: string) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const path = join(dir, entry.name);
      if (entry.isDirectory()) walk(path);
      else if (path.endsWith(".tsx"))
        for (const m of readFileSync(path, "utf8").matchAll(/\bid="([^"]+)"/g)) ids.add(m[1]);
    }
  };
  walk("components");
  walk("app");
  return ids;
}

const nonEmpty = (values: string[]) => values.every((v) => typeof v === "string" && v.trim().length > 0);

describe("navigation", () => {
  it("links only to sections that exist on the page", () => {
    const ids = sectionIds();
    for (const link of NAV_LINKS) {
      expect(link.href.startsWith("#"), link.href).toBe(true);
      expect(ids.has(link.href.slice(1)), `${link.label} links to ${link.href}, which no section has`).toBe(true);
    }
  });

  it("has no duplicate links or labels", () => {
    expect(new Set(NAV_LINKS.map((l) => l.href)).size).toBe(NAV_LINKS.length);
    expect(new Set(NAV_LINKS.map((l) => l.label)).size).toBe(NAV_LINKS.length);
  });
});

describe("content", () => {
  it("covers the three sides of the trilemma", () => {
    expect(TRILEMMA_DEFS.map((d) => d.title)).toEqual(["Scalability", "Security", "Decentralisation"]);
    expect(nonEmpty(TRILEMMA_DEFS.map((d) => d.body))).toBe(true);
  });

  it("explains the attacks the site advertises", () => {
    const names = ATTACKS.map((a) => a.name);
    for (const attack of ["51% Attack", "Sybil Attack", "Eclipse Attack"]) expect(names).toContain(attack);
    expect(nonEmpty(ATTACKS.map((a) => a.body))).toBe(true);
  });

  it("has complete case studies, including The DAO and The Merge", () => {
    const titles = CASE_STUDIES.map((c) => c.title).join(" | ");
    expect(titles).toMatch(/DAO/);
    expect(titles).toMatch(/Merge/);
    for (const c of CASE_STUDIES) expect(nonEmpty([c.title, c.tag, c.role, c.quote, c.detail]), c.title).toBe(true);
  });

  it("has unique glossary terms and FAQ questions with answers", () => {
    const terms = GLOSSARY.map((g) => g.term.toLowerCase());
    expect(new Set(terms).size).toBe(terms.length);
    expect(nonEmpty(GLOSSARY.map((g) => g.def))).toBe(true);
    const questions = FAQ.map((f) => f.q);
    expect(new Set(questions).size).toBe(questions.length);
    expect(nonEmpty(FAQ.map((f) => f.a))).toBe(true);
  });

  it("fills every list a section renders", () => {
    for (const list of [VARIANTS, L1_CHAINS, L2_CHAINS, SCALING_TECHNIQUES, REFERENCES]) expect(list.length).toBeGreaterThan(0);
    expect(nonEmpty(REFERENCES)).toBe(true);
    expect(nonEmpty(L1_CHAINS)).toBe(true);
    for (const v of VARIANTS) expect(nonEmpty([v.cat, v.desc, v.ex]), v.cat).toBe(true);
  });
});

describe("cn", () => {
  it("joins classes and lets later Tailwind classes win", () => {
    expect(cn("px-2 py-1", false && "hidden", "px-4")).toBe("py-1 px-4");
  });
});
