export const MILKSHAKE_FONT_URL = "/fonts/milkshake.ttf";
export const GOOGLE_FONTS_LINK_ID = "aptispace-google-fonts";
export const GOOGLE_FONTS_HREF =
  "https://fonts.googleapis.com/css2?family=Recursive:wght@400..800&family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@20..48,400,0..1,0&display=swap";

const LOADED_DOCS = new WeakSet<Document>();

function registerMilkshakeFontFace(doc: Document): void {
  if (typeof FontFace === "undefined" || !doc.fonts) return;
  const face = new FontFace(
    "Milkshake",
    `url(${MILKSHAKE_FONT_URL}) format('truetype')`,
    { weight: "400", style: "normal", display: "swap" },
  );
  doc.fonts.add(face);
  void face.load().catch(() => {});
}

function appendGoogleFontsStylesheet(doc: Document): void {
  if (!doc.head) return;
  const existing = doc.head.querySelector(
    `link[data-font-id="${GOOGLE_FONTS_LINK_ID}"]`,
  );
  if (existing) return;

  const link = doc.createElement("link");
  link.rel = "stylesheet";
  link.href = GOOGLE_FONTS_HREF;
  link.setAttribute("data-font-id", GOOGLE_FONTS_LINK_ID);
  doc.head.appendChild(link);
}

export function loadBrandFonts(
  targetDoc: Document | null = typeof document !== "undefined"
    ? document
    : null,
): boolean {
  if (!targetDoc || LOADED_DOCS.has(targetDoc)) {
    return false;
  }
  LOADED_DOCS.add(targetDoc);
  registerMilkshakeFontFace(targetDoc);
  appendGoogleFontsStylesheet(targetDoc);
  return true;
}
