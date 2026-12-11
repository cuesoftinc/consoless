import { expect, test } from "@playwright/test";

// No stored preference = light, the design default (P-04).
test.describe("theme boot", () => {
  test("boots light when no preference is stored", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  });
});
