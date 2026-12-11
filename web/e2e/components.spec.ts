import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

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
    const results = await new AxeBuilder({ page }).analyze();
    const blocking = results.violations.filter(
      (violation) =>
        violation.impact === "critical" || violation.impact === "serious",
    );
    expect(
      blocking.map(
        (violation) =>
          `${violation.id} x${violation.nodes.length}: ${violation.nodes
            .slice(0, 3)
            .map((node) => node.target.join(" "))
            .join(" | ")}`,
      ),
    ).toEqual([]);
  });
});
