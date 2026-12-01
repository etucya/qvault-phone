// Themes: picking one, painting it onto the page, the palettes themselves, and that no
// colour is written anywhere but the two theme files.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { THEMES, AUTO, resolveTheme, applyTheme } from '../app/themes.js';
import { loadThemeChoice, saveThemeChoice, showTheme, THEME_KEY } from '../app/themeChoice.js';
import { themeOptions } from '../app/ui/themeSheet.js';

/** Stands in for document.documentElement: style.setProperty, colorScheme and dataset. */
function fakeRoot() {
  const props = new Map();
  return {
    props,
    dataset: {},
    style: { colorScheme: '', setProperty: (name, value) => props.set(name, value) },
  };
}

function fakeStorage(initial = {}) {
  const data = new Map(Object.entries(initial));
  return { data, getItem: (k) => (data.has(k) ? data.get(k) : null), setItem: (k, v) => data.set(k, String(v)) };
}

const midnight = THEMES.find((t) => t.id === 'midnight');

// ---------------------------------------------------------------------------------------
// resolveTheme

test('auto follows the device: Daylight in light mode, Midnight in dark', () => {
  assert.equal(resolveTheme(AUTO, true), 'daylight');
  assert.equal(resolveTheme(AUTO, false), 'midnight');
  assert.equal(resolveTheme(null, true), 'daylight', 'no choice yet is auto');
});

test('a known theme id passes through whatever the device mode', () => {
  for (const { id } of THEMES) {
    assert.equal(resolveTheme(id, true), id);
    assert.equal(resolveTheme(id, false), id);
  }
});

test('an unknown id falls back to Midnight', () => {
  assert.equal(resolveTheme('solarized', true), 'midnight');
  assert.equal(resolveTheme('solarized', false), 'midnight');
});

// ---------------------------------------------------------------------------------------
// applyTheme

test('applyTheme sets every token, data-theme and the colour scheme on the root', () => {
  for (const theme of THEMES) {
    const root = fakeRoot();
    const shown = applyTheme(theme.id, root);
    assert.equal(shown, theme);
    assert.equal(root.dataset.theme, theme.id);
    assert.equal(root.style.colorScheme, theme.dark ? 'dark' : 'light');
    assert.equal(root.props.size, Object.keys(midnight.tokens).length);
    for (const [key, value] of Object.entries(theme.tokens)) assert.equal(root.props.get(`--${key}`), value, `${theme.id} --${key}`);
  }
});

test('applyTheme with an unknown id paints Midnight', () => {
  const root = fakeRoot();
  assert.equal(applyTheme('nope', root).id, 'midnight');
  assert.equal(root.dataset.theme, 'midnight');
});

// ---------------------------------------------------------------------------------------
// The palettes

const HEX = /^#(?:[0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i;
const RGBA = /^rgba\((\d{1,3}),(\d{1,3}),(\d{1,3}),(0|1|0?\.\d+)\)$/;

test('every theme has a unique id, a name and the full token set (the same keys as Midnight)', () => {
  const keys = Object.keys(midnight.tokens).sort();
  assert.equal(new Set(THEMES.map((t) => t.id)).size, THEMES.length);
  for (const theme of THEMES) {
    assert.ok(theme.name, theme.id);
    assert.equal(typeof theme.dark, 'boolean', theme.id);
    assert.deepEqual(Object.keys(theme.tokens).sort(), keys, theme.id);
  }
  assert.equal(
    THEMES.filter((t) => !t.dark).map((t) => t.id).join(),
    'daylight,paper,sollight,sakura,lavender,mint,glacier,ink',
  );
  assert.equal(THEMES.length, 25, 'the Mac has these and Examplify');
});

test('every colour value parses: hex, or rgba() with channels in range', () => {
  for (const theme of THEMES) {
    for (const [key, value] of Object.entries(theme.tokens)) {
      const where = `${theme.id} ${key}: ${value}`;
      if (value.startsWith('#')) {
        assert.match(value, HEX, where);
        assert.ok(Number.isFinite(parseInt(value.slice(1), 16)), where);
      } else {
        const m = value.replace(/\s/g, '').match(RGBA);
        assert.ok(m, where);
        for (const channel of m.slice(1, 4)) assert.ok(Number(channel) <= 255, where);
        assert.ok(Number(m[4]) <= 1, where);
      }
    }
  }
});

test("theme.css's stylesheet defaults are Midnight's tokens", () => {
  const css = readFileSync(fileURLToPath(new URL('../app/theme.css', import.meta.url)), 'utf8');
  const rootBlock = css.match(/:root\s*\{([\s\S]*?)\}/)[1];
  const norm = (v) => v.replace(/\s/g, '').toLowerCase();
  for (const [key, value] of Object.entries(midnight.tokens)) {
    const m = rootBlock.match(new RegExp(`--${key}:\\s*([^;]+);`));
    assert.ok(m, `--${key} in theme.css`);
    assert.equal(norm(m[1]), norm(value), `--${key}`);
  }
});

// ---------------------------------------------------------------------------------------
// The saved choice

test('the choice defaults to auto, and a saved theme or auto comes back', () => {
  assert.equal(loadThemeChoice(fakeStorage()), AUTO);
  assert.equal(loadThemeChoice(fakeStorage({ [THEME_KEY]: 'ember' })), 'ember');
  assert.equal(loadThemeChoice(fakeStorage({ [THEME_KEY]: 'auto' })), AUTO);
  assert.equal(loadThemeChoice(fakeStorage({ [THEME_KEY]: 'gone' })), AUTO, 'a theme that no longer exists');
  const throwing = { getItem: () => { throw new Error('denied'); } };
  assert.equal(loadThemeChoice(throwing), AUTO);
  assert.equal(loadThemeChoice(null), AUTO);
});

test('saving keeps the choice under qvault.theme, and a storage failure is not fatal', () => {
  const storage = fakeStorage();
  saveThemeChoice('neon', storage);
  assert.equal(storage.data.get('qvault.theme'), 'neon');
  saveThemeChoice(AUTO, storage);
  assert.equal(storage.data.get('qvault.theme'), 'auto');
  assert.doesNotThrow(() => saveThemeChoice('neon', { setItem: () => { throw new Error('full'); } }));
});

test('showTheme resolves the choice, paints it, and sets theme-color to its ground', () => {
  const root = fakeRoot();
  const attributes = {};
  const meta = { setAttribute: (name, value) => (attributes[name] = value) };
  assert.equal(showTheme(AUTO, true, { root, meta }).id, 'daylight');
  assert.equal(root.dataset.theme, 'daylight');
  assert.equal(attributes.content, THEMES.find((t) => t.id === 'daylight').tokens.ground);
  showTheme('neon', true, { root, meta });
  assert.equal(root.dataset.theme, 'neon');
  assert.equal(attributes.content, THEMES.find((t) => t.id === 'neon').tokens.ground);
  assert.doesNotThrow(() => showTheme(AUTO, false, { root, meta: null }));
});

test('the picker offers Auto first, then every theme in order', () => {
  assert.deepEqual(themeOptions().map((o) => o.id), [AUTO, ...THEMES.map((t) => t.id)]);
});

// ---------------------------------------------------------------------------------------
// Colours live only in the theme files

const app = fileURLToPath(new URL('../app/', import.meta.url));

function filesUnder(dir) {
  return readdirSync(dir).flatMap((name) => {
    if (name.startsWith('.')) return [];
    const full = join(dir, name);
    return statSync(full).isDirectory() ? filesUnder(full) : [relative(app, full).split('\\').join('/')];
  });
}

// The two theme files hold every colour. The manifest is JSON read at install time and
// cannot use CSS variables; shell.test.js checks its colours are Midnight's ground.
const ALLOWED = new Set(['theme.css', 'themes.js', 'manifest.webmanifest']);
const COLOUR = [/#[0-9a-fA-F]{3,8}\b/, /\brgba?\(/, /\bhsla?\(/, /linear-gradient\(/, /radial-gradient\(/];

test('no file under app/ but the theme files writes a colour literal', () => {
  const offenders = [];
  for (const path of filesUnder(app)) {
    if (ALLOWED.has(path) || /\.(png|jpe?g|gif|webp|ico)$/i.test(path)) continue;
    readFileSync(join(app, path), 'utf8').split('\n').forEach((line, i) => {
      if (COLOUR.some((re) => re.test(line))) offenders.push(`${path}:${i + 1}: ${line.trim()}`);
    });
  }
  assert.deepEqual(offenders, []);
});
