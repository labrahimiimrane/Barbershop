import { expect, test } from "@playwright/test";
import { gotoReady } from "./helpers";

test("only the hero image loads eagerly with high priority", async ({ page }) => {
  for (const url of ["/", "/barbers", "/gallery"]) {
    await gotoReady(page, url);
    const images = await page.locator("img").evaluateAll((imgs) =>
      imgs.map((img) => ({
        // Optimized images are served as /_next/image?url=%2Fimages%2F..., so decode before matching.
        src: decodeURIComponent(img.getAttribute("src") ?? ""),
        loading: img.getAttribute("loading"),
        priority: img.getAttribute("fetchpriority"),
      })),
    );
    for (const img of images) {
      if (url === "/" && img.src.includes("/images/hero")) {
        expect(img.priority, "hero fetchpriority").toBe("high");
        expect(img.loading, "hero loading").not.toBe("lazy");
      } else {
        expect(img.loading, `${url} ${img.src} should be lazy`).toBe("lazy");
      }
    }
  }
});

test.describe("layout stability at 375px", () => {
  test.use({ viewport: { width: 375, height: 812 } });

  for (const url of ["/", "/services", "/barbers", "/gallery", "/book", "/contact", "/privacy"]) {
    test(`${url} cumulative layout shift < 0.1`, async ({ page }) => {
      await gotoReady(page, url);
      await page.waitForTimeout(500);
      const cls = await page.evaluate(
        () =>
          new Promise<number>((resolve) => {
            let total = 0;
            new PerformanceObserver((list) => {
              for (const entry of list.getEntries() as (PerformanceEntry & { value: number; hadRecentInput: boolean })[]) {
                if (!entry.hadRecentInput) total += entry.value;
              }
            }).observe({ type: "layout-shift", buffered: true });
            setTimeout(() => resolve(total), 100);
          }),
      );
      expect(cls, `${url} CLS`).toBeLessThan(0.1);
    });
  }
});
