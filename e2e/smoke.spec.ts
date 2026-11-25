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
