import { expect, test, type Page } from "@playwright/test";

const RESPONSIVE_MATRIX = [
  { name: "mobile-xs", width: 320, height: 568, timeline: "vertical" },
  { name: "mobile-sm", width: 390, height: 844, timeline: "vertical" },
  { name: "tablet", width: 768, height: 1024, timeline: "horizontal" },
  { name: "desktop", width: 1280, height: 800, timeline: "horizontal" },
  { name: "desktop-wide", width: 1440, height: 900, timeline: "horizontal" },
] as const;

async function assertNoHorizontalOverflow(page: Page): Promise<void> {
  const metrics = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
  }));
  expect(metrics.scrollWidth).toBeLessThanOrEqual(metrics.innerWidth + 1);
}

test.describe("Schools Directory, Dev Login & Teacher Onboarding", () => {
  test("navigates from rail schools button, switches schools & cohorts, collapses accordion, and shows toasts", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/login");

    await page.getByTestId("landing-pill-nav-rail-item-schools").click();
    await expect(page).toHaveURL(/\/schools$/);
    await expect(page.getByTestId("schools-workspace")).toBeVisible();
    await assertNoHorizontalOverflow(page);

    await page.getByTestId("school-tile-school-nova-tech").click();
    await expect(page.getByTestId("app-toast-snackbar")).toContainText(
      "Nova Tech Institute",
    );

    await page.getByTestId("cohort-chip-nova-26-m1").click();
    await expect(page.getByTestId("app-toast-snackbar")).toContainText(
      "M1 Distributed Web",
    );

    await page.getByTestId("add-school-btn").click();
    await expect(page.getByTestId("app-toast-snackbar")).toContainText(
      "Add school action triggered",
    );

    await page.getByTestId("add-cohort-btn-2026-2027").click();
    await expect(page.getByTestId("app-toast-snackbar")).toContainText(
      "Add cohort to 2026-2027",
    );

    await page.getByTestId("accordion-schools-filter-trigger").click();
    await expect(page.getByTestId("accordion-schools-filter-panel")).toBeHidden();
    await expect(
      page.getByTestId("accordion-schools-filter-summary"),
    ).toHaveCount(0);
    await expect(
      page.getByTestId("accordion-schools-timeline-summary"),
    ).toContainText("M1 Distributed Web");
  });

  test("dev red button signs in with Aptitek Dev Account and New Teacher opens cohort-free onboarding", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/login");

    await expect(page.getByTestId("dev-aptitek-login-btn")).toBeVisible();
    await page.getByTestId("dev-aptitek-login-btn").click();
    await expect(page).toHaveURL(/\/schools$/);
    await expect(page.getByTestId("app-toast-snackbar")).toContainText(
      "Aptitek Dev Account",
    );

    await page.goto("/login");
    await page.getByTestId("dev-new-teacher-btn").click();
    await expect(page).toHaveURL(/\/onboarding\?role=instructor$/);
    await expect(page.getByTestId("editable-identity-card")).toBeVisible();
    await expect(page.getByTestId("profile-cohort-chip")).toHaveCount(0);
    await expect(page.getByTestId("profile-all-cohorts-chip")).toBeVisible();
  });

  for (const vp of RESPONSIVE_MATRIX) {
    test(`/schools adapts cleanly at ${vp.name} (${vp.width}x${vp.height}) with ${vp.timeline} timeline`, async ({
      page,
    }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto("/schools");

      await expect(page.getByTestId("schools-workspace")).toBeVisible();
      await expect(page.getByTestId("schools-item-grid")).toHaveAttribute(
        "data-orientation",
        "horizontal",
      );
      await expect(page.getByTestId("schools-cohort-timeline")).toHaveAttribute(
        "data-orientation",
        vp.timeline,
      );
      await assertNoHorizontalOverflow(page);
    });
  }
});
