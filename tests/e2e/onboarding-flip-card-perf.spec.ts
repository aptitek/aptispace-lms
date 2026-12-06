import { expect, test, type Page } from "@playwright/test";

interface OnboardingPerfSnapshot {
  readonly frameCount: number;
  readonly fps: number;
  readonly p95Ms: number;
  readonly setPropertyCount: number;
  readonly hoveringAttrWrites: number;
  readonly frontGuillocheDraws: number;
  readonly backGuillocheDraws: number;
}

interface OnboardingProbeCounters {
  props: number;
  hover: number;
  front: number;
  back: number;
  active: boolean;
}

declare global {
  interface Window {
    __obState?: OnboardingProbeCounters;
    __onboardingPerf?: {
      start: () => void;
      stop: () => OnboardingPerfSnapshot;
    };
  }
}

function installDomHooks(): void {
  const c: OnboardingProbeCounters = {
    props: 0,
    hover: 0,
    front: 0,
    back: 0,
    active: false,
  };
  window.__obState = c;
  const origProp = CSSStyleDeclaration.prototype.setProperty;
  CSSStyleDeclaration.prototype.setProperty = function (p, v, prio) {
    if (c.active) c.props += 1;
    return origProp.call(this, p, v, prio);
  };
  const origAttr = Element.prototype.setAttribute;
  Element.prototype.setAttribute = function (n, v) {
    if (c.active && n === "data-hovering") c.hover += 1;
    return origAttr.call(this, n, v);
  };
  const origClear = CanvasRenderingContext2D.prototype.clearRect;
  CanvasRenderingContext2D.prototype.clearRect = function (x, y, w, h) {
    const tid = c.active ? this.canvas?.getAttribute("data-testid") : "";
    if (tid === "id-card-guilloche-front") c.front += 1;
    if (tid === "id-card-guilloche-back") c.back += 1;
    return origClear.call(this, x, y, w, h);
  };
}

function installRafSampler(): void {
  const deltas: number[] = [];
  let rafId = 0;
  let lastTs = 0;
  const fallback: OnboardingProbeCounters = {
    props: 0,
    hover: 0,
    front: 0,
    back: 0,
    active: false,
  };
  const tick = (now: number) => {
    if (!(window.__obState ?? fallback).active) return;
    if (lastTs > 0) deltas.push(now - lastTs);
    lastTs = now;
    rafId = requestAnimationFrame(tick);
  };
  window.__onboardingPerf = {
    start() {
      deltas.length = 0;
      lastTs = 0;
      const st = window.__obState ?? fallback;
      Object.assign(st, { props: 0, hover: 0, front: 0, back: 0, active: true });
      rafId = requestAnimationFrame(tick);
    },
    stop() {
      const st = window.__obState ?? fallback;
      st.active = false;
      if (rafId) cancelAnimationFrame(rafId);
      const sorted = [...deltas].sort((a, b) => a - b);
      const sum = sorted.reduce((acc, v) => acc + v, 0);
      const p95 = sorted[Math.floor(sorted.length * 0.95)] ?? 0;
      return {
        frameCount: sorted.length,
        fps: sum > 0 ? Math.round((sorted.length * 10000) / sum) / 10 : 0,
        p95Ms: Math.round(p95 * 100) / 100,
        setPropertyCount: st.props,
        hoveringAttrWrites: st.hover,
        frontGuillocheDraws: st.front,
        backGuillocheDraws: st.back,
      };
    },
  };
}

async function sweepCard(
  page: Page,
  box: {
    readonly x: number;
    readonly y: number;
    readonly width: number;
    readonly height: number;
  },
): Promise<void> {
  const steps = 60;
  for (let i = 0; i <= steps; i += 1) {
    const t = i / steps;
    const px = box.x + box.width * (0.2 + 0.6 * t);
    const py = box.y + box.height * (0.2 + 0.6 * (1 - t));
    await page.mouse.move(px, py);
    if (i % 4 === 0) {
      await page.evaluate(() => new Promise(requestAnimationFrame));
    }
  }
}

test.describe("Onboarding EditableIdentityCard Performance & Render Parity", () => {
  test("profiles tilt, flip, and typing without canvas redraws or attribute churn", async ({
    page,
    browserName,
  }, testInfo) => {
    const isBaseline =
      process.env["PERF_BASELINE"] === "1" ||
      testInfo.config.metadata["baseline"] === true;

    await page.addInitScript(installDomHooks);
    await page.addInitScript(installRafSampler);
    await page.goto("/onboarding");
    const card = page.locator('[data-testid="identity-flip-card"]');
    await expect(card).toBeVisible();
    await page.waitForTimeout(350);

    const box = await card.boundingBox();
    expect(box).not.toBeNull();
    if (!box) return;

    await testInfo.attach(`onboarding-front-${browserName}`, {
      body: await card.screenshot(),
      contentType: "image/png",
    });

    await page.evaluate(() => window.__onboardingPerf?.start());
    await sweepCard(page, box);
    const tiltMetrics = await page.evaluate(() =>
      window.__onboardingPerf?.stop(),
    );

    const firstNameField = page.locator('[data-testid="id-card-first-name"]');
    await firstNameField.click();
    await page.evaluate(() => window.__onboardingPerf?.start());
    await page.keyboard.type("AdaLovelace", { delay: 12 });
    const typingMetrics = await page.evaluate(() =>
      window.__onboardingPerf?.stop(),
    );

    await page.locator('[data-testid="identity-card-flip-btn"]').click();
    await expect(card).toHaveAttribute("data-flipped", "true");
    await page.waitForTimeout(650);

    await testInfo.attach(`onboarding-back-${browserName}`, {
      body: await card.screenshot(),
      contentType: "image/png",
    });
    await testInfo.attach(`onboarding-perf-${browserName}`, {
      body: JSON.stringify({ browserName, tiltMetrics, typingMetrics }, null, 2),
      contentType: "application/json",
    });

    expect(tiltMetrics?.frontGuillocheDraws).toBe(0);
    expect(typingMetrics?.frontGuillocheDraws).toBe(0);
    if (!isBaseline) {
      expect(tiltMetrics?.hoveringAttrWrites ?? 999).toBeLessThanOrEqual(2);
      expect(tiltMetrics?.setPropertyCount ?? 9999).toBeLessThanOrEqual(320);
    }
  });
});
