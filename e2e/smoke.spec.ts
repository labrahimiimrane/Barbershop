import { expect, test } from "@playwright/test";
import { fillValidBooking } from "./helpers";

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

test("booking from a barber card locks that barber", async ({ page }) => {
  // Keep the WhatsApp tab from opening; the sent screen still exposes the same link.
  await page.addInitScript(() => {
    window.open = () => null;
  });
  await page.goto("/barbers");
  const firstName = (await page.locator("main article h2").first().textContent())?.trim() ?? "";
  await page.getByRole("link", { name: `Book with ${firstName}` }).click();

  await expect(page).toHaveURL(/\/book\?barber=/);
  const barber = page.locator("#barber");
  await expect(barber).toHaveValue(firstName);
  await expect(barber).toHaveAttribute("readonly", "");
  await expect(page.locator("select#barber")).toHaveCount(0);
  await expect(page.locator("#barber-help")).toContainText(`You chose ${firstName}`);

  await fillValidBooking(page);
  await page.getByRole("button", { name: "Continue" }).click();
  const review = page.locator("section[aria-labelledby=review-title]");
  await expect(review).toContainText(firstName);

  await page.getByRole("button", { name: "Edit details" }).click();
  await expect(page.locator("#barber")).toHaveValue(firstName);
  await expect(page.locator("select#barber")).toHaveCount(0);

  await page.getByRole("button", { name: "Continue" }).click();
  await page.getByRole("button", { name: /Send on WhatsApp/ }).click();
  const href = await page.getByRole("link", { name: /Open WhatsApp again/ }).getAttribute("href");
  expect(decodeURIComponent(href ?? "")).toContain(`Barber: ${firstName}`);

  await page.getByRole("button", { name: "Make another booking" }).click();
  await expect(page.locator("#barber")).toHaveValue(firstName);
  await expect(page.locator("select#barber")).toHaveCount(0);

  await page.getByRole("link", { name: "start a new booking" }).click();
  await expect(page).toHaveURL(/\/book$/);
  await expect(page.locator("select#barber")).toHaveValue("");
});

test("an unknown barber in the link keeps the barber choice editable", async ({ page }) => {
  await page.goto("/book?barber=not-a-barber");
  await expect(page.locator("select#barber")).toBeVisible();
  await expect(page.locator("select#barber")).toHaveValue("");
});
