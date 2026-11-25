import { expect, test, type Page } from "@playwright/test";
import { gotoReady } from "./helpers";

/** Describe the focused element: id, else accessible-ish label. */
async function focused(page: Page): Promise<string> {
  return page.evaluate(() => {
    const el = document.activeElement as HTMLElement | null;
    if (!el || el === document.body) return "body";
    return el.id || el.getAttribute("aria-label") || el.textContent?.trim().replace(/\s+/g, " ") || el.tagName;
  });
}

/** Whether the focused element shows a visible focus indicator (outline or ring shadow). */
async function hasFocusIndicator(page: Page): Promise<boolean> {
  return page.evaluate(() => {
    const el = document.activeElement as HTMLElement;
    const s = getComputedStyle(el);
    return (s.outlineStyle !== "none" && parseFloat(s.outlineWidth) > 0) || s.boxShadow !== "none";
  });
}

test("skip link is first and moves focus to main", async ({ page }) => {
  await gotoReady(page, "/");
  await page.keyboard.press("Tab");
  expect(await focused(page)).toBe("Skip to content");
  await page.keyboard.press("Enter");
  await expect(page.locator("#main")).toBeFocused();
});

test("header nav is reachable in order with visible focus (1280px)", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await gotoReady(page, "/");
  const seen: string[] = [];
  for (let i = 0; i < 8; i++) {
    await page.keyboard.press("Tab");
    seen.push(await focused(page));
    expect(await hasFocusIndicator(page), `focus indicator on "${seen.at(-1)}"`).toBe(true);
  }
  expect(seen).toEqual([
    "Skip to content",
    "Brass & Blade",
    "Home",
    "Services",
    "Barbers",
    "Gallery",
    "Contact",
    "Book appointment",
  ]);
});

test("mobile menu opens by keyboard, traps focus inside, and returns it on Escape (375px)", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await gotoReady(page, "/");
  await page.getByRole("button", { name: "Open menu" }).focus();
  await page.keyboard.press("Enter");
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  expect(await dialog.evaluate((d) => d.contains(document.activeElement))).toBe(true);
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(page.getByRole("button", { name: "Open menu" })).toBeFocused();
});

test("gallery lightbox works by keyboard and returns focus", async ({ page }) => {
  await gotoReady(page, "/gallery");
  const firstTile = page.locator("main").getByRole("button", { name: /^View larger:/ }).first();
  await firstTile.focus();
  await page.keyboard.press("Enter");
  const dialog = page.getByRole("dialog");
  await expect(dialog).toContainText("1 of 6");
  await page.keyboard.press("ArrowRight");
  await expect(dialog).toContainText("2 of 6");
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(firstTile).toBeFocused();
});

test("booking form tab order and keyboard submit", async ({ page }) => {
  await gotoReady(page, "/book");
  await page.locator("#service").focus();
  const order = ["service"];
  for (let i = 0; i < 12 && order.at(-1) !== "Continue"; i++) {
    await page.keyboard.press("Tab");
    const now = await focused(page);
    if (now !== order.at(-1)) order.push(now);
  }
  // The date input exposes several sub-fields in Chromium; they collapse to one "date" entry above.
  expect(order).toEqual(["service", "barber", "date", "customerName", "phone", "Continue"]);
  await page.keyboard.press("Enter");
  await expect(page.locator("#service")).toBeFocused();
  // Next.js also renders a hidden role="alert" route announcer, so match the summary by its text.
  await expect(page.getByRole("alert").filter({ hasText: "Please fix" })).toBeVisible();
});
