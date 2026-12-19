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

// The tools are driven from the keyboard: focus a button, press Enter. This proves they work without a
// mouse, and it doesn't depend on where a button sits on screen. Pointer clicks were timing-sensitive on
// CI's phone run, where scroll-linked animation kept moving the recommender between Playwright measuring
// a button and clicking it, so the click landed on the heading above. Once the page settles nothing
// overlaps the buttons (checked at phone and desktop size).
test.describe("interactive tools, used from the keyboard", () => {
  test("the recommender suggests a permissioned design for a known validator set", async ({ page }) => {
    await openHome(page);
    const recommender = page.locator("#recommender");
    await recommender.getByRole("button", { name: /No single point of control/ }).press("Enter");
    await recommender.getByRole("button", { name: /A known, vetted set/ }).press("Enter");
    await recommender.getByRole("button", { name: /Doesn't matter/ }).press("Enter");
    const match = recommender.locator("h3").filter({ hasText: /\(/ }).first();
    await expect(match).toBeVisible();
    const permissionedNames = PERMISSIONED_DESIGNS.map((k) => ALGOS[k].name);
    expect(permissionedNames).toContain((await match.innerText()).trim());
  });

  test("the pairwise comparator opens on Bitcoin vs Ethereum", async ({ page }) => {
    await openHome(page);
    const matrix = page.locator("#matrix");
    await matrix.getByRole("button", { name: /Pairwise Comparator/ }).press("Enter");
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
