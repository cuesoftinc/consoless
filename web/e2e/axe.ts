import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";

type Impact = "critical" | "serious";

/**
 * Waits until every finite animation and transition on the page has finished.
 * axe reads the colours as painted: a dialog, toast or button caught mid-fade
 * fails color-contrast although its settled colours pass (consoless main CI,
 * 23 Dec 2026: a different test failed on each run). Endless animations, such
 * as spinners, never finish and are skipped.
 */
export async function settleAnimations(page: Page): Promise<void> {
  await page.evaluate(async () => {
    const nextFrame = () =>
      new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
    // Two rounds: an animation that ends can start another (a toast that slides in, then fades its text).
    for (let round = 0; round < 2; round += 1) {
      await nextFrame();
      const finite = document
        .getAnimations()
        .filter(
          (animation) =>
            animation.effect?.getComputedTiming().iterations !== Infinity,
        );
      await Promise.all(
        finite.map((animation) => animation.finished.catch(() => undefined)),
      );
    }
  });
}

/** Fails when axe finds a violation at one of the given impacts, after the page has settled. */
export async function expectNoViolations(
  page: Page,
  impacts: Impact[] = ["critical", "serious"],
): Promise<void> {
  await settleAnimations(page);
  const results = await new AxeBuilder({ page }).analyze();
  const found = results.violations.filter((violation) =>
    impacts.includes(violation.impact as Impact),
  );
  expect(
    found.map(
      (violation) =>
        `${violation.id} x${violation.nodes.length}: ${violation.nodes
          .slice(0, 3)
          .map((node) => node.target.join(" "))
          .join(" | ")}`,
    ),
  ).toEqual([]);
}
