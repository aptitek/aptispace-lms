import { expect, test, type Page } from "@playwright/test";

async function assertNoHorizontalOverflow(page: Page): Promise<void> {
  const metrics = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
  }));
  expect(metrics.scrollWidth).toBeLessThanOrEqual(metrics.innerWidth + 1);
}

test.describe("Schools & Cohorts Directory (Desktop & Mobile)", () => {
  test("navigates from rail schools button, switches schools & cohorts, collapses accordion, and shows toasts", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/login");

    await page.getByTestId("landing-pill-nav-rail-item-schools").click();
    await expect(page).toHaveURL(/\/schools$/);
    await expect(page.getByTestId("schools-workspace")).toBeVisible();
    await assertNoHorizontalOverflow(page);

    const grid = page.getByTestId("schools-item-grid");
    await expect(grid).toHaveAttribute("data-orientation", "horizontal");

    const timeline = page.getByTestId("schools-cohort-timeline");
    await expect(timeline).toHaveAttribute("data-orientation", "horizontal");
    await expect(timeline).toContainText("2026-2027");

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
    ).toContainText("Nova Tech Institute");
  });

  test("switches timeline to vertical orientation on mobile with zero overflow", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/schools");

    await expect(page.getByTestId("schools-workspace")).toBeVisible();
    await expect(page.getByTestId("schools-item-grid")).toHaveAttribute(
      "data-orientation",
      "horizontal",
    );
    await expect(page.getByTestId("schools-cohort-timeline")).toHaveAttribute(
      "data-orientation",
      "vertical",
    );
    await assertNoHorizontalOverflow(page);
  });
});
