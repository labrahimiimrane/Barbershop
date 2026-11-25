import { expect, test } from "@playwright/test";

test("homepage loads and the header navigates to Services", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1, name: "Brass & Blade" })).toBeVisible();

  await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Services" }).click();

  await expect(page).toHaveURL(/\/services$/);
  await expect(page.getByRole("heading", { level: 1, name: "Services & Pricing" })).toBeVisible();
});

test("unknown URLs show the branded 404 with a way home", async ({ page }) => {
  const response = await page.goto("/this-page-does-not-exist");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1, name: "Page not found" })).toBeVisible();

  await page.locator("main").getByRole("link", { name: "Back to home" }).click();

  await expect(page).toHaveURL(/\/$/);
  await expect(page.getByRole("heading", { level: 1, name: "Brass & Blade" })).toBeVisible();
});

test("the footer links to the privacy policy", async ({ page }) => {
  await page.goto("/services");
  await page.getByRole("contentinfo").getByRole("link", { name: "Privacy Policy" }).click();

  await expect(page).toHaveURL(/\/privacy$/);
  await expect(page.getByRole("heading", { level: 1, name: "Privacy Policy" })).toBeVisible();
});

for (const url of ["/", "/contact"]) {
  test(`${url}: call links and WhatsApp links use the same number`, async ({ page }) => {
    await page.goto(url);
    const digits = (hrefs: string[], prefix: RegExp) => hrefs.map((href) => href.replace(prefix, "").replace(/\D/g, ""));
    const tel = digits(await page.locator('a[href^="tel:"]').evaluateAll((els) => els.map((el) => el.getAttribute("href") ?? "")), /^tel:/);
    const wa = digits(
      await page.locator('a[href^="https://wa.me/"]').evaluateAll((els) => els.map((el) => (el.getAttribute("href") ?? "").split("?")[0])),
      /^https:\/\/wa\.me\//,
    );
    expect(tel.length).toBeGreaterThan(0);
    expect(wa.length).toBeGreaterThan(0);
    expect(new Set([...tel, ...wa])).toEqual(new Set([tel[0]]));
  });
}
