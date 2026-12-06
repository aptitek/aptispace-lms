import { useEffect, type RefObject } from "react";

const DOC_OBSERVERS = new WeakMap<
  Document,
  {
    readonly listeners: Set<() => void>;
    readonly observer: MutationObserver | null;
  }
>();

function getOrCreateThemeEntry(doc: Document) {
  const existing = DOC_OBSERVERS.get(doc);
  if (existing) return existing;
  const listeners = new Set<() => void>();
  const observer =
    typeof MutationObserver === "undefined"
      ? null
      : new MutationObserver(() => {
          for (const fn of listeners) fn();
        });
  observer?.observe(doc.documentElement, {
    attributes: true,
    attributeFilter: ["data-color-mode", "data-theme"],
  });
  const created = { listeners, observer };
  DOC_OBSERVERS.set(doc, created);
  return created;
}

function subscribeThemeChanges(doc: Document, listener: () => void): () => void {
  const entry = getOrCreateThemeEntry(doc);
  entry.listeners.add(listener);
  return () => {
    entry.listeners.delete(listener);
    if (entry.listeners.size === 0) {
      entry.observer?.disconnect();
      DOC_OBSERVERS.delete(doc);
    }
  };
}

export function useThemeCanvasEffect(
  canvasRef: RefObject<HTMLCanvasElement | null>,
  draw: (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement) => void,
) {
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const renderFrame = () => {
      const ctx = canvas.getContext("2d", {
        alpha: true,
        willReadFrequently: false,
      });
      if (ctx) draw(ctx, canvas);
    };
    renderFrame();
    return subscribeThemeChanges(canvas.ownerDocument, renderFrame);
  }, [canvasRef, draw]);
}
