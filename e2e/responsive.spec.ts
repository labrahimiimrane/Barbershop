import { expect, test, type Locator, type Page } from "@playwright/test";

const PAGES = [
  { slug: "home", path: "/" },
  { slug: "services", path: "/services" },
  { slug: "barbers", path: "/barbers" },
  { slug: "gallery", path: "/gallery" },
  { slug: "book", path: "/book" },
  { slug: "contact", path: "/contact" },
  { slug: "privacy", path: "/privacy" },
] as const;

const VIEWPORTS = [
  { name: "mobile", width: 375, height: 812 },
  { name: "tablet", width: 768, height: 1024 },
  { name: "desktop", width: 1280, height: 800 },
] as const;

const CONTROL_MIN = 44; // buttons, form controls, button-styled links
const LINK_MIN = 24; // WCAG 2.2 target-size minimum for text links

/** Scroll through the page so lazy images load, then wait for every image to finish. */
async function loadAllImages(page: Page) {
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += window.innerHeight) {
      // "instant" overrides the site's smooth anchor scrolling so each step lands immediately.
      window.scrollTo({ top: y, behavior: "instant" });
      await new Promise((resolve) => setTimeout(resolve, 50));
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  });
  await page.waitForFunction(() => Array.from(document.images).every((img) => img.complete));
}

async function gotoReady(page: Page, path: string) {
  await page.goto(path);
  await expect(page.locator("h1")).toBeVisible();
  if (path === "/book") await expect(page.locator("#service")).toBeVisible();
}

/** Short, readable description of an element for failure messages. */
async function describe(el: Locator): Promise<string> {
  return el.evaluate((node) => {
    const label = node.getAttribute("aria-label") || node.textContent?.trim().replace(/\s+/g, " ").slice(0, 40) || "";
    const id = node.id ? `#${node.id}` : "";
    return `${node.tagName.toLowerCase()}${id} "${label}"`;
  });
}

/** Elements under `min` px tall (or wide, when checkWidth), with their size. */
async function undersized(elements: Locator[], min: number, checkWidth = false): Promise<string[]> {
  const offenders: string[] = [];
  for (const el of elements) {
    if (!(await el.isVisible())) continue;
    const box = await el.boundingBox();
    if (!box || box.width === 0 || box.height === 0) continue;
    if (box.height < min || (checkWidth && box.width < min)) {
      offenders.push(`${await describe(el)} ${Math.round(box.width)}x${Math.round(box.height)}`);
    }
  }
  return offenders;
}

for (const viewport of VIEWPORTS) {
  test.describe(`${viewport.name} ${viewport.width}px`, () => {
    test.use({ viewport: { width: viewport.width, height: viewport.height } });

    for (const { slug, path } of PAGES) {
      test(`${slug}: no sideways overflow`, async ({ page }) => {
        await gotoReady(page, path);
        const { scrollWidth, innerWidth } = await page.evaluate(() => ({
          scrollWidth: document.documentElement.scrollWidth,
          innerWidth: window.innerWidth,
        }));
        await loadAllImages(page);
        await page.screenshot({ path: `test-results/responsive/${slug}-${viewport.width}.png`, fullPage: true });
        expect(scrollWidth, `${path} overflows by ${scrollWidth - innerWidth}px`).toBeLessThanOrEqual(innerWidth);
      });

      if (viewport.width === 375) {
        test(`${slug}: tap targets`, async ({ page }) => {
          await gotoReady(page, path);
          const controls = await page
            .locator('button, select, input, a[class*="group/button"]')
            .all();
          // Text links in header/main/footer, excluding the visually hidden skip link and links inside sentences.
          const links = await page
            .locator(
              ':is(header, main, footer) a:not([class*="group/button"]):not([href="#main"]):not(p a)',
            )
            .all();
          const offenders = [
            ...(await undersized(controls, CONTROL_MIN)).map((o) => `control ${o}`),
            ...(await undersized(links, LINK_MIN)).map((o) => `link ${o}`),
          ];
          expect(offenders, `${path} undersized tap targets`).toEqual([]);
        });
      }
    }
  });
}

test.describe("overlay controls at 375px", () => {
  test.use({ viewport: { width: 375, height: 812 } });

  test("mobile menu trigger and close button", async ({ page }) => {
    await gotoReady(page, "/");
    const trigger = page.getByRole("button", { name: "Open menu" });
    const offenders = await undersized([trigger], CONTROL_MIN, true);
    await trigger.click();
    const sheet = page.getByRole("dialog");
    await expect(sheet).toBeVisible();
    offenders.push(...(await undersized([sheet.getByRole("button", { name: "Close" })], CONTROL_MIN, true)));
    expect(offenders, "mobile menu controls").toEqual([]);
  });

  test("gallery lightbox controls", async ({ page }) => {
    await gotoReady(page, "/gallery");
    await page.locator("main").getByRole("button", { name: /^View larger:/ }).first().click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    // The dialog zooms in from 95%; measure only after its open animation settles.
    await dialog.evaluate((el) => Promise.all(el.getAnimations().map((animation) => animation.finished)));
    const offenders = await undersized(
      [
        dialog.getByRole("button", { name: "Previous image" }),
        dialog.getByRole("button", { name: "Next image" }),
        dialog.getByRole("button", { name: "Close" }),
      ],
      CONTROL_MIN,
      true,
    );
    expect(offenders, "lightbox controls").toEqual([]);
  });
});
