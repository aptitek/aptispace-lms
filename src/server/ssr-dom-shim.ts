class SsrNodeShim {
  addEventListener(): void {}
  removeEventListener(): void {}
  dispatchEvent(): boolean {
    return true;
  }
}

class SsrElementShim extends SsrNodeShim {
  readonly style = {
    setProperty(): void {},
    removeProperty(): void {},
    getPropertyValue(): string {
      return "";
    },
  };
  lang = "en";
  setAttribute(): void {}
  getAttribute(): string | null {
    return null;
  }
  removeAttribute(): void {}
  hasAttribute(): boolean {
    return false;
  }
  attachShadow(): object {
    return { adoptedStyleSheets: [] };
  }
  attachInternals(): object {
    return { states: new Set<string>() };
  }
}

class SsrDocumentShim extends SsrNodeShim {
  readonly adoptedStyleSheets: unknown[] = [];
  readonly documentElement = new SsrElementShim();
  readonly head = new SsrElementShim();
  readonly body = new SsrElementShim();
  createElement(): SsrElementShim {
    return new SsrElementShim();
  }
  createElementNS(): SsrElementShim {
    return new SsrElementShim();
  }
  createTextNode(): SsrNodeShim {
    return new SsrNodeShim();
  }
  createComment(): SsrNodeShim {
    return new SsrNodeShim();
  }
  createTreeWalker(): { readonly nextNode: () => null } {
    return { nextNode: () => null };
  }
  querySelector(): null {
    return null;
  }
  querySelectorAll(): readonly never[] {
    return [];
  }
}

class SsrDocumentFragmentShim extends SsrNodeShim {}
class SsrShadowRootShim extends SsrDocumentFragmentShim {}

class SsrCssStyleSheetShim {
  replaceSync(): void {}
  replace(): Promise<this> {
    return Promise.resolve(this);
  }
}

class SsrObserverShim {
  observe(): void {}
  unobserve(): void {}
  disconnect(): void {}
}

function createCustomElementsShim() {
  const registry = new Map<string, CustomElementConstructor>();
  return {
    define(name: string, ctor: CustomElementConstructor): void {
      if (!registry.has(name)) {
        registry.set(name, ctor);
      }
    },
    get(name: string): CustomElementConstructor | undefined {
      return registry.get(name);
    },
    whenDefined(): Promise<void> {
      return Promise.resolve();
    },
  };
}

export function installSsrDomShim(target: object = globalThis): boolean {
  if ("HTMLElement" in target && Reflect.get(target, "HTMLElement") !== undefined) {
    return false;
  }
  Reflect.set(target, "Node", SsrNodeShim);
  Reflect.set(target, "Element", SsrElementShim);
  Reflect.set(target, "HTMLElement", SsrElementShim);
  Reflect.set(target, "Document", SsrDocumentShim);
  Reflect.set(target, "DocumentFragment", SsrDocumentFragmentShim);
  Reflect.set(target, "ShadowRoot", SsrShadowRootShim);
  Reflect.set(target, "CSSStyleSheet", SsrCssStyleSheetShim);
  Reflect.set(target, "MutationObserver", SsrObserverShim);
  Reflect.set(target, "ResizeObserver", SsrObserverShim);
  Reflect.set(target, "IntersectionObserver", SsrObserverShim);
  Reflect.set(target, "customElements", createCustomElementsShim());
  Reflect.set(target, "document", new SsrDocumentShim());
  return true;
}
