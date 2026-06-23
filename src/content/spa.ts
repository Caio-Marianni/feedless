/**
 * YouTube and Instagram are single-page apps: most navigation happens without
 * a full page load. We detect URL changes with a popstate listener plus a light
 * poll, since these sites navigate from the page context (out of our reach).
 */
export function onUrlChange(callback: () => void): void {
  let lastHref = location.href;

  const check = (): void => {
    if (location.href === lastHref) return;
    lastHref = location.href;
    callback();
  };

  window.addEventListener("popstate", check);
  window.setInterval(check, 500);
}
