import { expect, test } from "@playwright/test";

import { expectNoViolations } from "./axe";

const GALLERY = "/dev/components";

test.describe("component gallery", () => {
  test("the modal opens, traps Escape and returns focus", async ({ page }) => {
    await page.goto(GALLERY);
    const trigger = page.getByRole("button", { name: "Open the modal" });
    await trigger.click();
    const dialog = page.getByRole("dialog", { name: "Delete Block Drop?" });
    await expect(dialog).toBeVisible();
    await page.keyboard.press("Tab");
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(trigger).toBeFocused();
  });

  test("has zero critical or serious axe violations", async ({ page }) => {
    await page.goto(GALLERY);
    await expectNoViolations(page);
  });
});
