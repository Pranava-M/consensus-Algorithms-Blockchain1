import { expect, test, type Page } from "@playwright/test";
import { ALGOS, ORDER } from "../../data/algorithms";
import { NAV_LINKS } from "../../data/content";
import { PERMISSIONED_DESIGNS } from "../../lib/recommend";

/** Opens the home page and collects every script error and failed request while it is open. */
async function openHome(page: Page) {
  const problems: string[] = [];
  page.on("pageerror", (e) => problems.push(`script error: ${e.message}`));
  page.on("console", (m) => {
    if (m.type() === "error") problems.push(`console error: ${m.text()}`);
  });
  page.on("response", (r) => {
    if (r.status() >= 400 && new URL(r.url()).origin === new URL(page.url() || r.url()).origin)
      problems.push(`HTTP ${r.status()} for ${r.url()}`);
  });
  const response = await page.goto("/", { waitUntil: "load" });
  expect(response?.status()).toBe(200);
  await page.waitForTimeout(1500); // let the intro loader finish
  return problems;
}

test("the home page loads without errors and shows all nine algorithms", async ({ page }) => {
  const problems = await openHome(page);
  const text = await page.locator("body").innerText();
  for (const key of ORDER) expect(text, ALGOS[key].short).toContain(ALGOS[key].short);
  expect(problems).toEqual([]);
});

test("every navigation link has a section to scroll to", async ({ page }) => {
  await openHome(page);
  for (const link of NAV_LINKS) await expect(page.locator(link.href), link.label).toHaveCount(1);
});

test("the page never scrolls sideways", async ({ page }) => {
  await openHome(page);
  const sideways = await page.evaluate(() => {
    window.scrollTo(5000, window.scrollY);
    return window.scrollX;
  });
  expect(sideways).toBe(0);
});

// The click-through checks run with reduced motion, which the site honours by turning off Lenis smooth
// scrolling. With it on, Lenis can move the page between Playwright scrolling a button into view and
// clicking it, which made the phone run click the Pricing card above the recommender on slower CI
// machines. Real visitors aren't affected (they scroll by touch or wheel, which Lenis handles), and the
// page-load check above still runs with full motion.
test.describe("interactive tools", () => {
  test.use({ reducedMotion: "reduce" });

  test("the recommender suggests a permissioned design for a known validator set", async ({ page }) => {
    await openHome(page);
    const recommender = page.locator("#recommender");
    await recommender.scrollIntoViewIfNeeded();
    await recommender.getByRole("button", { name: /No single point of control/ }).click();
    await recommender.getByRole("button", { name: /A known, vetted set/ }).click();
    await recommender.getByRole("button", { name: /Doesn't matter/ }).click();
    const match = recommender.locator("h3").filter({ hasText: /\(/ }).first();
    await expect(match).toBeVisible();
    const permissionedNames = PERMISSIONED_DESIGNS.map((k) => ALGOS[k].name);
    expect(permissionedNames).toContain((await match.innerText()).trim());
  });

  test("the pairwise comparator opens on Bitcoin vs Ethereum", async ({ page }) => {
    await openHome(page);
    const matrix = page.locator("#matrix");
    await matrix.scrollIntoViewIfNeeded();
    await matrix.getByRole("button", { name: /Pairwise Comparator/ }).click();
    const selects = matrix.locator("select");
    await expect(selects.nth(0).locator("option:checked")).toHaveText(/^Bitcoin \(BTC\)/);
    await expect(selects.nth(1).locator("option:checked")).toHaveText(/^Ethereum \(ETH\)/);
  });
});

test("robots.txt, the sitemap and the share image are served", async ({ request }) => {
  const robots = await request.get("/robots.txt");
  expect(robots.status()).toBe(200);
  expect(await robots.text()).toContain("Sitemap:");
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.status()).toBe(200);
  expect(await sitemap.text()).toContain("<urlset");
  const image = await request.get("/opengraph-image");
  expect(image.status()).toBe(200);
  expect(image.headers()["content-type"]).toContain("image/png");
});
