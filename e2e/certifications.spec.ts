import { test, expect } from "@playwright/test";

test.describe("Certifications page", () => {
  test("shows all certifications by default", async ({ page }) => {
    await page.goto("/certifications");
    const summary = page.getByText(/Showing \d+ of \d+ certifications/);
    const [, shown, total] = (await summary.textContent())!.match(/Showing (\d+) of (\d+)/)!;
    expect(shown).toBe(total);
    await expect(page.locator("main article")).toHaveCount(Number(total));
  });

  test("cards stay visible after switching filters", async ({ page }) => {
    await page.goto("/certifications");
    const filter = page.getByLabel("Filter by featured");
    await filter.selectOption("featured");
    await filter.selectOption("all");

    const cards = page.locator("main article");
    const count = await cards.count();
    expect(count).toBeGreaterThan(1);
    for (let i = 0; i < count; i++) {
      await expect(cards.nth(i)).toHaveCSS("opacity", "1");
    }
  });
});
