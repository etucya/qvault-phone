// The theme the person picked, kept on this phone. The choice is a theme id or 'auto'
// (follow the device: Daylight in light mode, Midnight in dark); it is read and applied
// before the first screen is drawn, so the app never shows Midnight first.

import { THEMES, AUTO, resolveTheme, applyTheme } from './themes.js';

export const THEME_KEY = 'qvault.theme';
export const LIGHT_QUERY = '(prefers-color-scheme: light)';

const known = (choice) => choice === AUTO || THEMES.some((t) => t.id === choice);

/** The saved choice, or 'auto' when there is none (or storage cannot be read). */
export function loadThemeChoice(storage = globalThis.localStorage) {
  try {
    const choice = storage?.getItem(THEME_KEY);
    return known(choice) ? choice : AUTO;
  } catch {
    return AUTO;
  }
}

/** Keeps the choice; a phone that will not store it just forgets it next launch. */
export function saveThemeChoice(choice, storage = globalThis.localStorage) {
  try {
    storage?.setItem(THEME_KEY, known(choice) ? choice : AUTO);
  } catch {
    // Private browsing and the like: the theme still applies for this run.
  }
}

/**
 * Paints `choice` onto the page: the theme's tokens on <html>, and its ground colour as the
 * browser chrome's theme-color. Returns the theme shown.
 */
export function showTheme(choice, prefersLight, { root = document.documentElement, meta = themeColorMeta() } = {}) {
  const theme = applyTheme(resolveTheme(choice, prefersLight), root);
  meta?.setAttribute('content', theme.tokens.ground);
  return theme;
}

function themeColorMeta() {
  return globalThis.document?.querySelector('meta[name="theme-color"]') ?? null;
}
