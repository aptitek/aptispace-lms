export function installElementInternalsPolyfill(
  proto: { attachInternals?: unknown } | undefined,
): boolean {
  if (!proto || typeof proto.attachInternals === "function") {
    return false;
  }
  Reflect.set(
    proto,
    "attachInternals",
    function attachInternalsPolyfill(this: { readonly shadowRoot?: ShadowRoot | null }) {
      return {
        states: new Set<string>(),
        form: null,
        labels: [],
        shadowRoot: this.shadowRoot ?? null,
        validationMessage: "",
        validity: {
          badInput: false,
          customError: false,
          patternMismatch: false,
          rangeOverflow: false,
          rangeUnderflow: false,
          stepMismatch: false,
          tooLong: false,
          tooShort: false,
          typeMismatch: false,
          valid: true,
          valueMissing: false,
        },
        willValidate: false,
        checkValidity: () => true,
        reportValidity: () => true,
        setFormValue: () => {},
        setValidity: () => {},
      };
    },
  );
  return true;
}

if (typeof HTMLElement !== "undefined") {
  installElementInternalsPolyfill(HTMLElement.prototype);
}
