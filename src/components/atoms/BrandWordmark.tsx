const BRAND_PREFIX = "Apti";
const BRAND_SUFFIX = "Space";

export function BrandWordmark(props: { readonly dataTestId?: string }) {
  return (
    <span
      className="brand-wordmark"
      data-testid={props.dataTestId ?? "brand-wordmark"}
    >
      <span className="brand-wordmark-apti">{BRAND_PREFIX}</span>
      <span className="brand-wordmark-space">{BRAND_SUFFIX}</span>
    </span>
  );
}
