// The theme picker: a bottom sheet over the library, in the setup sheet's style, with one
// swatch card per theme (Auto first, then THEMES order). Each card is painted with its own
// theme's tokens, so it shows what the app will look like. Tapping a card applies the theme
// at once and keeps the choice; the sheet stays open to try another until Close or a tap
// on the scrim.

import { el, pillButton } from './components.js';
import { THEMES, AUTO } from '../themes.js';

const SVG = 'http://www.w3.org/2000/svg';

/** The cards in order: Auto, then every theme. */
export function themeOptions() {
  return [{ id: AUTO, name: 'Auto' }, ...THEMES.map(({ id, name }) => ({ id, name }))];
}

/** Scopes a theme's palette to one element, as the same custom properties <html> carries. */
function paintWith(node, theme) {
  for (const [key, value] of Object.entries(theme.tokens)) node.style.setProperty(`--${key}`, value);
  return node;
}

/** A miniature of the app: the ground, a panel with three dots, and the name. */
function miniature(theme, name) {
  const paint = paintWith(el('span', 'swatch-paint'), theme);
  const panel = el('span', 'swatch-panel');
  for (const tone of ['accent', 'magenta', 'good']) panel.append(el('span', `swatch-dot swatch-dot-${tone}`));
  paint.append(panel, el('span', 'swatch-name', name));
  return paint;
}

function tick() {
  const badge = el('span', 'swatch-check');
  const mark = document.createElementNS(SVG, 'svg');
  mark.setAttribute('viewBox', '0 0 24 24');
  mark.setAttribute('aria-hidden', 'true');
  mark.setAttribute('class', 'icon swatch-tick');
  const path = document.createElementNS(SVG, 'path');
  path.setAttribute('d', 'M6 12.5l4 4 8-9');
  mark.append(path);
  badge.append(mark);
  return badge;
}

function swatch(option, current, onPick) {
  const on = option.id === current;
  const card = el('button', on ? 'swatch swatch-on' : 'swatch');
  card.type = 'button';
  card.setAttribute('role', 'radio');
  card.setAttribute('aria-checked', String(on));
  card.setAttribute('aria-label', option.id === AUTO ? 'Auto: Daylight in light mode, Midnight in dark mode' : option.name);
  if (option.id === AUTO) {
    // Half Midnight, half Daylight: the same card twice, the Daylight one clipped to the right.
    const [midnight, daylight] = ['midnight', 'daylight'].map((id) => THEMES.find((t) => t.id === id));
    const light = miniature(daylight, option.name);
    light.classList.add('swatch-paint-right');
    card.append(miniature(midnight, option.name), light);
  } else {
    card.append(miniature(THEMES.find((t) => t.id === option.id), option.name));
  }
  if (on) card.append(tick());
  card.addEventListener('click', () => {
    if (!on) onPick(option.id);
  });
  return card;
}

export function renderThemeSheet(root, { state, actions }) {
  const picker = state.themePicker;
  if (!picker) return;
  const redraw = () => renderThemeSheet(root, { state, actions });

  const head = el('header', 'sheet-head');
  const heading = el('div', 'sheet-heading');
  const title = el('h2', 'sheet-title', 'Theme');
  title.id = 'theme-sheet-title';
  heading.append(title, el('p', 'sheet-subtitle', 'Auto follows the phone: Daylight in light mode, Midnight in dark.'));
  head.append(heading, pillButton({ label: 'Close', style: 'ghost', onTap: () => actions.closeThemes() }));

  const grid = el('div', 'swatches');
  grid.setAttribute('role', 'radiogroup');
  grid.setAttribute('aria-labelledby', 'theme-sheet-title');
  for (const option of themeOptions()) {
    grid.append(swatch(option, state.theme, (id) => {
      actions.chooseTheme(id);
      redraw();
    }));
  }
  const body = el('div', 'sheet-body theme-body');
  body.append(grid);

  const previous = root.querySelector('.sheet-layer');
  const layer = el('div', picker.shown ? 'sheet-layer' : 'sheet-layer sheet-enter');
  const scrim = el('div', 'sheet-scrim');
  scrim.setAttribute('aria-hidden', 'true');
  scrim.addEventListener('click', () => actions.closeThemes());
  const sheet = el('div', 'sheet');
  sheet.setAttribute('role', 'dialog');
  sheet.setAttribute('aria-modal', 'true');
  sheet.setAttribute('aria-labelledby', 'theme-sheet-title');
  sheet.append(el('div', 'sheet-grabber'), head, body);
  layer.append(scrim, sheet);

  if (previous) previous.replaceWith(layer);
  else root.append(layer);
  picker.shown = true;

  // The library under the sheet is out of reach while it is open.
  root.querySelector('.screen')?.setAttribute('inert', '');
}
