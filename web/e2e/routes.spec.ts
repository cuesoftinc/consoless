import { expect, test, type Page } from "@playwright/test";

import { expectNoViolations } from "./axe";

const DEMO_NOTICE =
  "This is a demo. Prompts do not make real games yet, games cannot be played yet, and nothing is published to a public link.";

async function signIn(page: Page): Promise<void> {
  await page.goto("/signin");
  await page.getByRole("button", { name: "Continue with Google" }).click();
  await page.waitForURL("**/dashboard");
}

test("home renders and has zero critical axe violations", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "Describe it. Play it. Share it.",
    }),
  ).toBeVisible();
  await expectNoViolations(page, ["critical"]);
});

for (const path of ["/", "/arcade", "/signin"]) {
  test(`${path} says that this is a demo`, async ({ page }) => {
    await page.goto(path);
    await expect(page.getByTestId("demo-notice")).toHaveText(DEMO_NOTICE);
  });
}

test("the dashboard sends signed-out visitors to sign in", async ({ page }) => {
  await page.goto("/dashboard/settings");
  await page.waitForURL((url) => url.pathname === "/signin");
  await expect(
    page.getByRole("heading", { level: 1, name: "Sign in to start building" }),
  ).toBeVisible();
});

const dashboardRoutes = [
  { path: "/dashboard", heading: "My Games" },
  { path: "/dashboard/settings", heading: "Settings" },
  { path: "/dashboard/settings/appearance", heading: "Settings" },
  { path: "/dashboard/settings/data-privacy", heading: "Settings" },
];

for (const route of dashboardRoutes) {
  test(`${route.path} renders and has zero critical axe violations`, async ({
    page,
  }) => {
    await signIn(page);
    await page.goto(route.path);
    await expect(
      page.getByRole("heading", { level: 1, name: route.heading }),
    ).toBeVisible();
    await expect(page.getByRole("navigation", { name: "App" })).toBeVisible();
    await expect(page.getByTestId("demo-notice")).toHaveText(DEMO_NOTICE);
    await expectNoViolations(page, ["critical"]);
  });
}
