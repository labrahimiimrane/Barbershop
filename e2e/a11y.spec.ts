import { expect, test, type Page } from "@playwright/test";
import { AXE_PATH, fillValidBooking, gotoReady, settleAnimations } from "./helpers";

const PAGES = ["/", "/services", "/barbers", "/gallery", "/book", "/contact", "/privacy"];
const TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

type AxeViolation = { id: string; impact: string | null; nodes: { target: string[] }[] };

/** Run axe-core on the current page state and return a readable violation list. */
async function axeViolations(page: Page): Promise<string[]> {
  await page.addScriptTag({ path: AXE_PATH });
  const violations: AxeViolation[] = await page.evaluate(async (tags) => {
    // @ts-expect-error axe is injected as a global by the script tag above.
    const result = await window.axe.run(document, { runOnly: { type: "tag", values: tags } });
    return result.violations;
  }, TAGS);
  return violations.map(
    (v) => `${v.id} (${v.impact}): ${v.nodes.map((n) => n.target.join(" ")).slice(0, 5).join(" | ")}`,
  );
}

for (const width of [1280, 375]) {
  test.describe(`axe ${width}px`, () => {
    test.use({ viewport: { width, height: width === 375 ? 812 : 800 } });
    for (const url of PAGES) {
      test(`${url} has no WCAG A/AA violations`, async ({ page }) => {
        await gotoReady(page, url);
        // Scan the final state, not mid-way through the hero entrance animation.
        await settleAnimations(page, "main");
        expect(await axeViolations(page), `${url} at ${width}px`).toEqual([]);
      });
    }
  });
}

test.describe("axe interactive states", () => {
  test("404 page", async ({ page }) => {
    await page.goto("/this-page-does-not-exist");
    await expect(page.getByRole("heading", { level: 1, name: "Page not found" })).toBeVisible();
    await settleAnimations(page, "main");
    expect(await axeViolations(page), "404 page").toEqual([]);
  });

  test("mobile menu open (375px)", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await gotoReady(page, "/");
    // Let the hero entrance animation finish so the page behind the menu is in its final state.
    await settleAnimations(page, "main");
    await page.getByRole("button", { name: "Open menu" }).click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await settleAnimations(page, '[role="dialog"]');
    expect(await axeViolations(page), "mobile menu").toEqual([]);
  });

  test("gallery lightbox open", async ({ page }) => {
    await gotoReady(page, "/gallery");
    await page.locator("main").getByRole("button", { name: /^View larger:/ }).first().click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await settleAnimations(page, '[role="dialog"]');
    expect(await axeViolations(page), "lightbox").toEqual([]);
  });

  test("/book with validation errors shown", async ({ page }) => {
    await gotoReady(page, "/book");
    await page.getByRole("button", { name: "Continue" }).click();
    // Next.js also renders a hidden role="alert" route announcer, so match the summary by its text.
    await expect(page.getByRole("alert").filter({ hasText: "Please fix" })).toBeVisible();
    expect(await axeViolations(page), "/book errors").toEqual([]);
  });

  test("/book with a locked barber", async ({ page }) => {
    await gotoReady(page, "/book?barber=marco-vitale");
    await expect(page.locator("#barber")).toHaveAttribute("readonly", "");
    expect(await axeViolations(page), "/book locked barber").toEqual([]);
  });

  test("/book review step", async ({ page }) => {
    await gotoReady(page, "/book");
    await fillValidBooking(page);
    await page.getByRole("button", { name: "Continue" }).click();
    await expect(page.getByRole("heading", { name: "Review your request" })).toBeVisible();
    await settleAnimations(page, "section[aria-labelledby=review-title]");
    expect(await axeViolations(page), "/book review").toEqual([]);
  });
});
