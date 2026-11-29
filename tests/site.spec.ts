import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { site } from "../site.config";

const caseStudies = ["/work/prefix", "/work/keep", "/work/neurelo", "/work/padel-deuce"];
const routes = ["/", ...caseStudies, "/notes"];

test.describe("routes render", () => {
  for (const route of routes) {
    test(`${route} has a heading and no console errors`, async ({ page }) => {
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(e.message));
      page.on("console", (m) => m.type() === "error" && errors.push(m.text()));

      const response = await page.goto(route);
      expect(response?.status()).toBe(200);
      await expect(page.locator("h1")).toBeVisible();
      expect(errors).toEqual([]);
    });
  }
});

test("unknown routes 404", async ({ page }) => {
  const response = await page.goto("/work/does-not-exist");
  expect(response?.status()).toBe(404);
});

test.describe("accessibility", () => {
  for (const route of routes) {
    test(`${route} has no axe violations`, async ({ page }) => {
      await page.goto(route);
      const { violations } = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();

      expect(violations.map((v) => `${v.id}: ${v.nodes.length} node(s)`)).toEqual([]);
    });
  }
});

test.describe("nothing unfinished ships", () => {
  for (const route of routes) {
    test(`${route} has no drafts or TODOs`, async ({ page }) => {
      await page.goto(route);
      await expect(page.locator("[data-draft]")).toHaveCount(0);
      await expect(page.locator("body")).not.toContainText(/\bTODO\b/);
    });
  }

  test("draft notes are not published", async ({ page }) => {
    const response = await page.goto("/notes/how-i-build-with-ai");
    // Flip this expectation (or delete the test) when the note is published.
    expect(response?.status()).toBe(404);
  });
});

test.describe("performance budget", () => {
  test.skip(({ isMobile }) => isMobile, "measured once, on desktop");

  test(`the landing page transfers under ${site.pageWeightBudgetKb} KB`, async ({ page }) => {
    const sizes: Promise<number>[] = [];
    page.on("requestfinished", (request) =>
      sizes.push(request.sizes().then((s) => s.responseBodySize + s.responseHeadersSize)),
    );

    await page.goto("/", { waitUntil: "networkidle" });
    const totalKb = (await Promise.all(sizes)).reduce((a, b) => a + b, 0) / 1024;

    console.log(`Landing page weight: ${totalKb.toFixed(1)} KB (budget ${site.pageWeightBudgetKb} KB)`);
    expect(totalKb).toBeLessThan(site.pageWeightBudgetKb);
  });
});

test.describe("landing page content", () => {
  test("work rows with case studies link to them", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: /Prefix.*Case study/s }).first().click();
    await expect(page).toHaveURL(/\/work\/prefix$/);
    await expect(page.locator("h1")).toContainText("Eight seconds");
  });

  test("projects with case studies link to them", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: /Padel Deuce.*Case study/s }).click();
    await expect(page).toHaveURL(/\/work\/padel-deuce$/);
  });

  test("roles without a case study do not link to one", async ({ page }) => {
    await page.goto("/");
    const shiphero = page.getByRole("link", { name: /ShipHero/ });
    await expect(shiphero).toHaveAttribute("href", /shiphero\.com/);
  });

  test("work descriptions render lists, not literal hyphens", async ({ page }) => {
    await page.goto("/");
    const keep = page.getByRole("link", { name: /Keep.*Case study/s });
    await expect(keep.locator("li")).toHaveCount(4);
    await expect(keep).not.toContainText(/(^|\s)- /);
  });

  test("the CV is downloadable", async ({ page }) => {
    const response = await page.request.get(site.cv);
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toContain("pdf");
  });

  test("no availability signal is published while employed", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByText(/open to (senior|conversations)/i)).toHaveCount(0);
  });

  test("the social card renders", async ({ page }) => {
    const response = await page.request.get("/opengraph-image");
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toContain("image/png");
  });

  test("case studies have their own social card", async ({ page }) => {
    await page.goto("/work/keep");
    const og = await page.locator('meta[property="og:image"]').getAttribute("content");
    expect(og).toContain("/work/keep/opengraph-image");
  });
});

test.describe("mobile", () => {
  test.skip(({ isMobile }) => !isMobile, "mobile only");

  test("the sticky bar appears on scroll and tracks the section", async ({ page }) => {
    await page.goto("/");
    const bar = page.getByTestId("mobile-bar");
    await expect(bar).toBeHidden();

    await page.locator("#projects").scrollIntoViewIfNeeded();
    await expect(bar).toBeVisible();
    await expect(bar).toContainText("Projects");
  });

  test("the sidebar nav is not rendered", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("navigation", { name: "Sections" })).toBeHidden();
  });
});
