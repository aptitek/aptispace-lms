import { expect, test, type Page } from "@playwright/test";

const VIEWPORTS = [
  { name: "mobile-xs", width: 320, height: 568 },
  { name: "mobile-sm", width: 375, height: 812 },
  { name: "mobile-landscape", width: 667, height: 375 },
  { name: "tablet-portrait", width: 768, height: 1024 },
  { name: "desktop", width: 1440, height: 900 },
] as const;

async function assertNoHorizontalOverflow(page: Page): Promise<void> {
  const metrics = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
  }));
  expect(metrics.scrollWidth).toBeLessThanOrEqual(metrics.innerWidth + 1);
}

test.describe("Responsive Layout & Adaptive UI Regression Suite", () => {
  for (const vp of VIEWPORTS) {
    test(`/login has zero horizontal overflow, unclipped CTA, and fixed diagnostic drawer at ${vp.name} (${vp.width}x${vp.height})`, async ({
      page,
    }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto("/login");

      const card = page.getByTestId("login-card");
      await expect(card).toBeVisible();
      await assertNoHorizontalOverflow(page);

      const blackholeBox = await page
        .getByTestId("landing-blackhole")
        .boundingBox();
      const cardBox = await card.boundingBox();
      expect(blackholeBox).not.toBeNull();
      expect(cardBox).not.toBeNull();
      if (blackholeBox && cardBox) {
        expect(blackholeBox.width).toBeLessThanOrEqual(cardBox.width + 1);
      }

      const iconBox = await page
        .getByTestId("github-signin-icon")
        .boundingBox();
      expect(iconBox?.width ?? 0).toBeGreaterThanOrEqual(20);

      await page.getByTestId("landing-effects-switch").click({ force: true });
      await expect(page.getByTestId("aptitek-footer-chip")).toContainText(
        "JWST",
      );
      await assertNoHorizontalOverflow(page);

      const diagTrigger = page.getByTestId("rail-diagnostic-trigger");
      const diagTriggerBox = await diagTrigger.boundingBox();
      expect(diagTriggerBox?.width ?? 0).toBeGreaterThanOrEqual(47);
      expect(diagTriggerBox?.height ?? 0).toBeGreaterThanOrEqual(47);

      await diagTrigger.click();
      const dialog = page.locator("#diagnostic-center-dialog");
      await expect(dialog).toBeVisible();
      const dialogBox = await dialog.boundingBox();
      expect(dialogBox?.y ?? 9999).toBeLessThan(vp.height);
      await page.keyboard.press("Escape");
      await expect(dialog).toBeHidden();
    });

    test(`/onboarding keeps all identity fields reachable, dock unclipped, and MRZ non-overlapping at ${vp.name} (${vp.width}x${vp.height})`, async ({
      page,
    }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto("/onboarding");

      await expect(page.getByTestId("identity-flip-card")).toBeVisible();
      await assertNoHorizontalOverflow(page);

      const emailValue = page.locator(
        '[data-testid="id-card-email"] .etf_value',
      );
      await expect(emailValue).toBeVisible();
      await emailValue.click();
      await page.keyboard.press("Escape");

      const dockBox = await page
        .getByTestId("onboarding-requirements-dock")
        .boundingBox();
      expect(dockBox).not.toBeNull();
      if (dockBox) {
        expect(dockBox.x).toBeGreaterThanOrEqual(0);
        expect(dockBox.x + dockBox.width).toBeLessThanOrEqual(vp.width + 1);
      }

      await page.getByTestId("identity-card-flip-btn").click();
      await expect(page.getByTestId("identity-flip-card")).toHaveAttribute(
        "data-flipped",
        "true",
      );
      const mrzCodeBox = await page
        .getByTestId("mrz-zone-code")
        .boundingBox();
      const mrzPillBox = await page
        .locator('[data-testid="mrz-valid-pill"], [data-testid="mrz-invalid-pill"]')
        .boundingBox();
      expect(mrzCodeBox).not.toBeNull();
      expect(mrzPillBox).not.toBeNull();
      if (mrzCodeBox && mrzPillBox) {
        expect(mrzPillBox.y + mrzPillBox.height).toBeLessThanOrEqual(
          mrzCodeBox.y + 2,
        );
      }
    });
  }
});
