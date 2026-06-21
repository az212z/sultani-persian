import { test, expect } from "@playwright/test";

test.describe("مطعم سلطاني — الموقع", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/index.html");
  });

  test("RTL + lang + title", async ({ page }) => {
    await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
    await expect(page.locator("html")).toHaveAttribute("lang", "ar");
    await expect(page).toHaveTitle(/سلطاني/);
  });

  test("preloader hides", async ({ page }) => {
    await expect(page.locator("#preloader")).toBeHidden({ timeout: 3000 });
  });

  test("hero content visible", async ({ page }) => {
    await expect(page.locator(".hero__title")).toBeVisible();
    await expect(page.locator('.hero__cta a[href="#reserve"]')).toBeVisible();
  });

  test("all images have alt + dimensions", async ({ page }) => {
    const imgs = page.locator("main img");
    const count = await imgs.count();
    expect(count).toBeGreaterThan(0);
    for (let i = 0; i < count; i++) {
      const img = imgs.nth(i);
      await expect(img).toHaveAttribute("alt", /.+/);
      await expect(img).toHaveAttribute("width", /\d+/);
      await expect(img).toHaveAttribute("height", /\d+/);
    }
  });

  test("menu section has dishes", async ({ page }) => {
    await expect(page.locator("#menu .dish")).toHaveCount(6);
  });

  test("no invented prices — uses حسب القائمة", async ({ page }) => {
    const prices = page.locator(".dish__price");
    const n = await prices.count();
    for (let i = 0; i < n; i++) {
      await expect(prices.nth(i)).toHaveText(/حسب القائمة/);
    }
  });

  test("mobile menu opens full screen with visible close", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.locator("#burger").click();
    const menu = page.locator("#mobileMenu");
    await expect(menu).toHaveClass(/open/);
    await expect(page.locator("#menuClose")).toBeVisible();
    const box = await menu.boundingBox();
    expect(box!.width).toBeGreaterThanOrEqual(380);
    await page.locator("#menuClose").click();
    await expect(menu).not.toHaveClass(/open/);
  });

  test("reservation form validates and builds wa link", async ({ page }) => {
    await page.locator("#reserveSubmit").click();
    await expect(page.locator('.field__error[data-for="r-name"]')).not.toHaveText("");

    await page.fill("#r-name", "أحمد");
    await page.fill("#r-phone", "0512345678");
    await page.fill("#r-date", "2026-07-01");
    await page.selectOption("#r-guests", { index: 2 });
    await page.locator("#reserveSubmit").click();
    await expect(page.locator("#toast")).toHaveClass(/show/);
  });

  test("gallery lightbox opens", async ({ page }) => {
    await page.locator(".shot").first().click();
    await expect(page.locator("#lightbox")).toHaveClass(/open/);
  });

  test("floating FABs present", async ({ page }) => {
    await expect(page.locator(".fab--wa")).toHaveAttribute("href", /wa\.me\/966505188282/);
    await expect(page.locator(".fab--call")).toHaveAttribute("href", "tel:0505188282");
    await expect(page.locator(".fab--map")).toBeVisible();
  });

  test("no horizontal scroll at 390px", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 1
    );
    expect(overflow).toBeFalsy();
  });

  test("JSON-LD Restaurant with rating", async ({ page }) => {
    const ld = await page.locator('script[type="application/ld+json"]').textContent();
    const data = JSON.parse(ld!);
    expect(data["@type"]).toBe("Restaurant");
    expect(data.servesCuisine).toBe("Persian");
    expect(data.aggregateRating.ratingValue).toBe("4.5");
    expect(data.aggregateRating.reviewCount).toBe("2247");
  });
});
