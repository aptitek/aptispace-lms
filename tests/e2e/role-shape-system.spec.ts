import { expect, test } from "@playwright/test";

test.describe("Role shape system across onboarding card and PillNavRail", () => {
  test("renders expressive student avatar and asymmetric role chip in onboarding card and pillrail", async ({
    page,
    browserName,
  }, testInfo) => {
    await page.goto("/onboarding");

    const cardAvatarShape = page.locator(
      '[data-testid="profile-card-editable-avatar-shape"]',
    );
    await expect(cardAvatarShape).toBeVisible();
    await expect(cardAvatarShape).toHaveAttribute("data-shape", "pill");

    const roleChip = page.locator('[data-testid="profile-role-chip"]');
    await expect(roleChip).toBeVisible();
    await expect(roleChip).toHaveAttribute("data-shape", "asymmetric");

    const roleSegment = page.locator(
      '[data-testid="profile-role-chip-segment-role"]',
    );
    const radii = await roleSegment.evaluate((el) => {
      const s = getComputedStyle(el);
      return {
        tl: s.borderTopLeftRadius,
        tr: s.borderTopRightRadius,
        br: s.borderBottomRightRadius,
        bl: s.borderBottomLeftRadius,
      };
    });
    expect(radii.tl).toBe(radii.br);
    expect(radii.tr).toBe(radii.bl);
    expect(radii.tl).not.toBe(radii.tr);

    const railAvatar = page.locator('[data-testid="rail-user-avatar"]');
    await expect(railAvatar).toBeVisible();
    await expect(railAvatar).toHaveAttribute("data-shape", "pill");
    await expect(railAvatar).toHaveAttribute("data-tone", "primary");

    const railShape = page.locator('[data-testid="rail-user-avatar-shape"]');
    await expect(railShape).toHaveAttribute("data-shape", "pill");

    await testInfo.attach(`role-shapes-onboarding-${browserName}`, {
      body: await page.screenshot({ fullPage: false }),
      contentType: "image/png",
    });
  });
});
