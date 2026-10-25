// The palettes. Every colour the app draws comes from one of these token sets, applied
// as CSS custom properties on <html>; `theme.css` holds Midnight as the stylesheet
// defaults so the page is never unstyled before the picker runs.
//
// The same eight, with the same values, live in the Mac app's Theme.swift. Change one
// here and change it there.
export const THEMES = [
  { id: 'midnight', name: 'Midnight', dark: true, tokens: {
    ground: '#0c1730', app: '#122145', panel: '#1a2d59', 'panel-top': '#203669', sidebar: '#0a1430',
    text: '#eaf0ff', dim: '#9aaed6', faint: '#6a80ad',
    accent: '#4d8ef7', magenta: '#e35bd0', violet: '#7b6cf6', cyan: '#3ecfe0',
    good: '#35d9a0', bad: '#ff6b8a', warn: '#ffc247',
    line: 'rgba(255,255,255,0.09)', fill: 'rgba(255,255,255,0.05)', 'fill-strong': 'rgba(255,255,255,0.09)',
    track: 'rgba(255,255,255,0.07)', scrim: 'rgba(0,0,0,0.55)' } },
  { id: 'daylight', name: 'Daylight', dark: false, tokens: {
    ground: '#eef1f8', app: '#f7f8fc', panel: '#ffffff', 'panel-top': '#ffffff', sidebar: '#e9edf6',
    text: '#141b33', dim: '#4a5578', faint: '#7b86a6',
    accent: '#3b6fe0', magenta: '#c93db4', violet: '#6a5ae6', cyan: '#1aa3b5',
    good: '#1f9d6e', bad: '#d9455f', warn: '#c98a00',
    line: 'rgba(20,27,51,0.12)', fill: 'rgba(20,27,51,0.05)', 'fill-strong': 'rgba(20,27,51,0.09)',
    track: 'rgba(20,27,51,0.08)', scrim: 'rgba(20,27,51,0.45)' } },
  { id: 'pitch', name: 'Pitch black', dark: true, tokens: {
    ground: '#000000', app: '#000000', panel: '#111318', 'panel-top': '#171a21', sidebar: '#000000',
    text: '#eaf0ff', dim: '#9aaed6', faint: '#6a80ad',
    accent: '#4d8ef7', magenta: '#e35bd0', violet: '#7b6cf6', cyan: '#3ecfe0',
    good: '#35d9a0', bad: '#ff6b8a', warn: '#ffc247',
    line: 'rgba(255,255,255,0.12)', fill: 'rgba(255,255,255,0.06)', 'fill-strong': 'rgba(255,255,255,0.11)',
    track: 'rgba(255,255,255,0.09)', scrim: 'rgba(0,0,0,0.7)' } },
  { id: 'nord', name: 'Nord', dark: true, tokens: {
    ground: '#242933', app: '#2e3440', panel: '#3b4252', 'panel-top': '#434c5e', sidebar: '#1f242d',
    text: '#eceff4', dim: '#d8dee9', faint: '#8f9cb3',
    accent: '#88c0d0', magenta: '#b48ead', violet: '#81a1c1', cyan: '#8fbcbb',
    good: '#a3be8c', bad: '#bf616a', warn: '#ebcb8b',
    line: 'rgba(255,255,255,0.09)', fill: 'rgba(255,255,255,0.05)', 'fill-strong': 'rgba(255,255,255,0.09)',
    track: 'rgba(255,255,255,0.08)', scrim: 'rgba(0,0,0,0.55)' } },
  { id: 'forest', name: 'Forest', dark: true, tokens: {
    ground: '#0b1a14', app: '#10251c', panel: '#163327', 'panel-top': '#1b3d2f', sidebar: '#091510',
    text: '#e8f3ec', dim: '#9fc2ad', faint: '#6d9480',
    accent: '#4fc38a', magenta: '#e0a84a', violet: '#7fd3a7', cyan: '#a8e063',
    good: '#5fe0a0', bad: '#ff7a6b', warn: '#ffc857',
    line: 'rgba(255,255,255,0.09)', fill: 'rgba(255,255,255,0.05)', 'fill-strong': 'rgba(255,255,255,0.09)',
    track: 'rgba(255,255,255,0.07)', scrim: 'rgba(0,0,0,0.55)' } },
  { id: 'ember', name: 'Ember', dark: true, tokens: {
    ground: '#140c0c', app: '#1e1212', panel: '#2a1a19', 'panel-top': '#33201e', sidebar: '#110909',
    text: '#fbeee8', dim: '#d1a79a', faint: '#9c7367',
    accent: '#ff7a45', magenta: '#ff3d6e', violet: '#ff9d2e', cyan: '#ffc857',
    good: '#7fe08a', bad: '#ff5c7a', warn: '#ffd166',
    line: 'rgba(255,255,255,0.09)', fill: 'rgba(255,255,255,0.05)', 'fill-strong': 'rgba(255,255,255,0.09)',
    track: 'rgba(255,255,255,0.07)', scrim: 'rgba(0,0,0,0.55)' } },
  { id: 'dracula', name: 'Dracula', dark: true, tokens: {
    ground: '#1e1f29', app: '#282a36', panel: '#343746', 'panel-top': '#3d4052', sidebar: '#191a22',
    text: '#f8f8f2', dim: '#bfc2d6', faint: '#8a8ea8',
    accent: '#bd93f9', magenta: '#ff79c6', violet: '#bd93f9', cyan: '#8be9fd',
    good: '#50fa7b', bad: '#ff5555', warn: '#f1fa8c',
    line: 'rgba(255,255,255,0.09)', fill: 'rgba(255,255,255,0.05)', 'fill-strong': 'rgba(255,255,255,0.09)',
    track: 'rgba(255,255,255,0.07)', scrim: 'rgba(0,0,0,0.55)' } },
  { id: 'neon', name: 'Neon', dark: true, tokens: {
    ground: '#03111a', app: '#061a26', panel: '#0a2534', 'panel-top': '#0e2d3f', sidebar: '#020c13',
    text: '#e0fbff', dim: '#8fd3e6', faint: '#4f8ea3',
    accent: '#00e5ff', magenta: '#ff2bd6', violet: '#7a5cff', cyan: '#00e5ff',
    good: '#3dff9a', bad: '#ff4d7a', warn: '#ffd84d',
    line: 'rgba(0,229,255,0.16)', fill: 'rgba(0,229,255,0.06)', 'fill-strong': 'rgba(0,229,255,0.11)',
    track: 'rgba(0,229,255,0.10)', scrim: 'rgba(0,0,0,0.7)' } },
  // Sampled from his Mac's tinted desktop: widget glass, periwinkle rings and event bars.
  { id: 'periwinkle', name: 'Periwinkle', dark: true, tokens: {
    ground: '#15152a', app: '#1c1c30', panel: '#24253e', 'panel-top': '#292952', sidebar: '#121224',
    text: '#e4e4ff', dim: '#a9a9e0', faint: '#7375b8',
    accent: '#7f81f2', magenta: '#a98bf5', violet: '#6f77dd', cyan: '#8fb4ff',
    good: '#6fd9b6', bad: '#ff6b8a', warn: '#e0b45a',
    line: 'rgba(135,140,236,0.14)', fill: 'rgba(135,140,236,0.07)', 'fill-strong': 'rgba(135,140,236,0.12)',
    track: 'rgba(135,140,236,0.14)', scrim: 'rgba(0,0,0,0.6)' } },
];

/** 'auto' follows the device: Daylight when it is in light mode, Midnight otherwise. */
export const AUTO = 'auto';

export function resolveTheme(choice, prefersLight) {
  if (choice === AUTO || !choice) return prefersLight ? 'daylight' : 'midnight';
  return THEMES.some((t) => t.id === choice) ? choice : 'midnight';
}

export function applyTheme(id, root = document.documentElement) {
  const theme = THEMES.find((t) => t.id === id) ?? THEMES[0];
  for (const [key, value] of Object.entries(theme.tokens)) root.style.setProperty(`--${key}`, value);
  root.dataset.theme = theme.id;
  root.style.colorScheme = theme.dark ? 'dark' : 'light';
  return theme;
}
