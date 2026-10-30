/** Theme helpers shared by the canvas effects; they redraw in the active palette. */
export function isLightTheme() {
  // Light unless dark was chosen with the toggle.
  return document.documentElement.getAttribute("data-theme") !== "dark";
}

/** Calls `cb` now and whenever the theme toggle changes. Returns a cleanup. */
export function onThemeChange(cb: (light: boolean) => void) {
  const run = () => cb(isLightTheme());
  const mo = new MutationObserver(run);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  run();
  return () => mo.disconnect();
}

export const prefersReducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
