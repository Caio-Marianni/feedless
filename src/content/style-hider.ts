export interface Hider {
  /** Inject the CSS that hides the distracting elements. */
  enable(): void;
  /** Remove the CSS so the elements become visible again. */
  disable(): void;
}

/**
 * Hides elements by injecting a single <style> tag. CSS hiding is preferred
 * over removing nodes: it survives re-renders and breaks far less when sites
 * change their markup.
 */
export function createHider(styleId: string, selectors: readonly string[]): Hider {
  const css = `${selectors.join(",\n")} { display: none !important; }`;

  return {
    enable(): void {
      if (document.getElementById(styleId)) return;
      const style = document.createElement("style");
      style.id = styleId;
      style.textContent = css;
      (document.head ?? document.documentElement).appendChild(style);
    },
    disable(): void {
      document.getElementById(styleId)?.remove();
    }
  };
}
