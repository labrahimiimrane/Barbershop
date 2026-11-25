import { expect, test, type Page } from "@playwright/test";

async function heroState(page: Page) {
  await page.goto("/");
  const h1 = page.getByRole("heading", { level: 1, name: "Brass & Blade" });
  await expect(h1).toBeVisible();
  const animations = await h1.evaluate((el) => el.getAnimations().length);
  // Let any entrance animation settle before checking the final state.
  await h1.evaluate((el) => Promise.all(el.getAnimations().map((animation) => animation.finished)));
  const opacity = await h1.evaluate((el) => getComputedStyle(el).opacity);
  const scrollBehavior = await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior);
  return { animations, opacity, scrollBehavior };
}

test.describe("motion allowed", () => {
  test.use({ reducedMotion: "no-preference" });

  test("smooth scrolling and hero entrance animation", async ({ page }) => {
    const state = await heroState(page);
    expect(state.scrollBehavior).toBe("smooth");
    expect(state.animations).toBeGreaterThan(0);
    expect(state.opacity).toBe("1");
  });
});

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" });

  test("no smooth scrolling and no hero animation", async ({ page }) => {
    const state = await heroState(page);
    expect(state.scrollBehavior).toBe("auto");
    expect(state.animations).toBe(0);
    expect(state.opacity).toBe("1");
  });
});
