import { test, expect } from "@playwright/test";

test.describe("Navigation", () => {
  test("homepage loads with correct title", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/Shrikant Havale/);
  });

  test("logo/name links back to homepage", async ({ page }) => {
    await page.goto("/journey");
    await page.locator('a').filter({ hasText: 'Home' }).first().click();
    await expect(page).not.toHaveURL(/journey/);
  });

  test("Projects nav link is visible on homepage", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator('nav a[href="#projects"]')).toBeVisible();
  });

  test("Blog nav link is visible on homepage", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator('nav a[href="#blog"]')).toBeVisible();
  });

  test("Contact nav link is visible on homepage", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator('nav a[href="#contact"]')).toBeVisible();
  });

  test("'Let's talk' button is visible", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator('a[href="#contact"]').filter({ hasText: /let.s talk/i })).toBeVisible();
  });
});

test.describe("Resume download", () => {
  test("hero shows a resume download link that serves the PDF", async ({ page, request }) => {
    await page.goto("/");
    const link = page.locator('#hero a[download][href="/Havale_Shrikant.pdf"]:visible');
    await expect(link).toHaveCount(1);

    const response = await request.get("/Havale_Shrikant.pdf");
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toContain("application/pdf");
  });
});
