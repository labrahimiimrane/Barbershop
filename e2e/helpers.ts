import path from "node:path";
import { expect, type Page } from "@playwright/test";

/** Navigate and wait until the page's main content (and the client booking form) is rendered. */
export async function gotoReady(page: Page, url: string) {
  await page.goto(url);
  await expect(page.locator("h1")).toBeVisible();
  if (url.startsWith("/book")) await expect(page.locator("#service")).toBeVisible();
}

/** Wait for any running CSS animations on the element (e.g. dialog zoom-in) to finish. */
export async function settleAnimations(page: Page, selector: string) {
  await page
    .locator(selector)
    .first()
    .evaluate((el) => Promise.all(el.getAnimations({ subtree: true }).map((a) => a.finished)));
}

/** A YYYY-MM-DD date for the next Friday (always open, 09:00–21:00). */
export function nextFridayIso(): string {
  const d = new Date();
  d.setDate(d.getDate() + ((5 - d.getDay() + 7) % 7 || 7));
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

/** Fill the booking form with valid values. */
export async function fillValidBooking(page: Page) {
  await page.selectOption("#service", "skin-fade");
  await page.fill("#date", nextFridayIso());
  await page.selectOption("#time", { index: 1 });
  await page.fill("#customerName", "Sam Example");
  await page.fill("#phone", "07700 900123");
}

export const AXE_PATH = path.join(process.cwd(), "node_modules/axe-core/axe.min.js");
