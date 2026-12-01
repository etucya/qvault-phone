// The palettes. Every colour the app draws comes from one of these token sets, applied
// as CSS custom properties on <html>; `theme.css` holds Midnight as the stylesheet
// defaults so the page is never unstyled before the picker runs.
//
// The same ones, with the same values, live in the Mac app's Theme/Palette.swift (which
// has one more, Examplify, that the phone does not). Change one here and change it there.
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

  // The sixteen added on 2026-12-01: nine dark, then seven light. A dark one washes white
  // over its surfaces; a light one washes its own text colour.
  // Eighties sunset: orange into pink into purple over deep violet.
  { id: 'synthwave', name: 'Synthwave', dark: true, tokens: {
    ground: '#140b2b', app: '#1b1038', panel: '#281850', 'panel-top': '#311e61', sidebar: '#100823',
    text: '#f7ecff', dim: '#c4a8e6', faint: '#8b70b5',
    accent: '#b072ff', magenta: '#ff9e64', violet: '#ff5fa2', cyan: '#36e8f0',
    good: '#72f1b8', bad: '#ff4d6d', warn: '#fede5d',
    line: 'rgba(255,255,255,0.09)', fill: 'rgba(255,255,255,0.05)', 'fill-strong': 'rgba(255,255,255,0.09)',
    track: 'rgba(255,255,255,0.07)', scrim: 'rgba(0,0,0,0.55)' } },
  // The editor theme: soft blues and lilac on indigo-black.
  { id: 'tokyo', name: 'Tokyo Night', dark: true, tokens: {
    ground: '#13141c', app: '#1a1b26', panel: '#24283b', 'panel-top': '#2b3049', sidebar: '#101118',
    text: '#c8d3f5', dim: '#a9b1d6', faint: '#6b7394',
    accent: '#7aa2f7', magenta: '#bb9af7', violet: '#9d7cd8', cyan: '#7dcfff',
    good: '#9ece6a', bad: '#f7768e', warn: '#e0af68',
    line: 'rgba(255,255,255,0.09)', fill: 'rgba(255,255,255,0.05)', 'fill-strong': 'rgba(255,255,255,0.09)',
    track: 'rgba(255,255,255,0.07)', scrim: 'rgba(0,0,0,0.55)' } },
  // Northern lights: mint and violet on a night sky.
  { id: 'aurora', name: 'Aurora', dark: true, tokens: {
    ground: '#090f17', app: '#0d1520', panel: '#131f2e', 'panel-top': '#182738', sidebar: '#070c12',
    text: '#e6f4f1', dim: '#9db8c2', faint: '#64808c',
    accent: '#5eead4', magenta: '#a78bfa', violet: '#7c9dfa', cyan: '#86efac',
    good: '#7ee787', bad: '#ff7b8a', warn: '#fcd34d',
    line: 'rgba(255,255,255,0.09)', fill: 'rgba(255,255,255,0.05)', 'fill-strong': 'rgba(255,255,255,0.09)',
    track: 'rgba(255,255,255,0.07)', scrim: 'rgba(0,0,0,0.55)' } },
  // Weathered copper: copper accents running to verdigris on dark teal.
  { id: 'patina', name: 'Patina', dark: true, tokens: {
    ground: '#0b1818', app: '#0f2121', panel: '#162e2e', 'panel-top': '#1b3838', sidebar: '#081313',
    text: '#e6f2ef', dim: '#9cbdb8', faint: '#668a85',
    accent: '#e08e5b', magenta: '#f2b279', violet: '#d9764a', cyan: '#6fd6c4',
    good: '#7ddc9a', bad: '#ff6b6b', warn: '#f5cf5b',
    line: 'rgba(255,255,255,0.09)', fill: 'rgba(255,255,255,0.05)', 'fill-strong': 'rgba(255,255,255,0.09)',
    track: 'rgba(255,255,255,0.07)', scrim: 'rgba(0,0,0,0.55)' } },
  // Coffee browns with caramel and cream.
  { id: 'espresso', name: 'Espresso', dark: true, tokens: {
    ground: '#17110d', app: '#201812', panel: '#2c2119', 'panel-top': '#36291f', sidebar: '#130e0a',
    text: '#f3e7d8', dim: '#c9ae93', faint: '#947a63',
    accent: '#d9a066', magenta: '#e8c39e', violet: '#c98b5a', cyan: '#f0d9b5',
    good: '#a3c585', bad: '#e8705f', warn: '#f2c14e',
    line: 'rgba(255,255,255,0.09)', fill: 'rgba(255,255,255,0.05)', 'fill-strong': 'rgba(255,255,255,0.09)',
    track: 'rgba(255,255,255,0.07)', scrim: 'rgba(0,0,0,0.55)' } },
  // The retro editor theme: cream text and faded colours on warm grey.
  { id: 'gruvbox', name: 'Gruvbox', dark: true, tokens: {
    ground: '#1d2021', app: '#282828', panel: '#32302f', 'panel-top': '#3c3836', sidebar: '#191b1c',
    text: '#ebdbb2', dim: '#bdae93', faint: '#928374',
    accent: '#83a598', magenta: '#d3869b', violet: '#b16286', cyan: '#8ec07c',
    good: '#b8bb26', bad: '#fb4934', warn: '#fabd2f',
    line: 'rgba(255,255,255,0.09)', fill: 'rgba(255,255,255,0.05)', 'fill-strong': 'rgba(255,255,255,0.09)',
    track: 'rgba(255,255,255,0.07)', scrim: 'rgba(0,0,0,0.55)' } },
  // The editor theme: loud blue, orange, purple and green on olive-black.
  { id: 'monokai', name: 'Monokai', dark: true, tokens: {
    ground: '#1c1d19', app: '#272822', panel: '#33342d', 'panel-top': '#3e3d32', sidebar: '#181914',
    text: '#f8f8f2', dim: '#c5c5b8', faint: '#8f908a',
    accent: '#66d9ef', magenta: '#fd971f', violet: '#ae81ff', cyan: '#a6e22e',
    good: '#a6e22e', bad: '#f92672', warn: '#e6db74',
    line: 'rgba(255,255,255,0.09)', fill: 'rgba(255,255,255,0.05)', 'fill-strong': 'rgba(255,255,255,0.09)',
    track: 'rgba(255,255,255,0.07)', scrim: 'rgba(0,0,0,0.55)' } },
  // Solarized on its dark teal base.
  { id: 'soldark', name: 'Solarized Dark', dark: true, tokens: {
    ground: '#00212b', app: '#002b36', panel: '#073642', 'panel-top': '#0b4352', sidebar: '#001c25',
    text: '#eee8d5', dim: '#93a1a1', faint: '#71878f',
    accent: '#268bd2', magenta: '#d33682', violet: '#6c71c4', cyan: '#2aa198',
    good: '#a3b520', bad: '#e5534f', warn: '#c9a227',
    line: 'rgba(255,255,255,0.09)', fill: 'rgba(255,255,255,0.05)', 'fill-strong': 'rgba(255,255,255,0.09)',
    track: 'rgba(255,255,255,0.07)', scrim: 'rgba(0,0,0,0.55)' } },
  // No colour but right, wrong and repeating: greys with a near-white accent.
  { id: 'graphite', name: 'Graphite', dark: true, tokens: {
    ground: '#111213', app: '#18191b', panel: '#222326', 'panel-top': '#2a2b2f', sidebar: '#0e0f10',
    text: '#ededee', dim: '#a8a9ad', faint: '#707278',
    accent: '#e4e4e7', magenta: '#d4d4d8', violet: '#a1a1aa', cyan: '#8e9199',
    good: '#6ee7a0', bad: '#f87171', warn: '#fbbf24',
    line: 'rgba(255,255,255,0.09)', fill: 'rgba(255,255,255,0.05)', 'fill-strong': 'rgba(255,255,255,0.09)',
    track: 'rgba(255,255,255,0.07)', scrim: 'rgba(0,0,0,0.55)' } },
  // Warm cream and brown ink, like a printed page.
  { id: 'paper', name: 'Paper', dark: false, tokens: {
    ground: '#ebe2cf', app: '#f5eedd', panel: '#fffaf0', 'panel-top': '#fffdf7', sidebar: '#e6dcc6',
    text: '#3b2f20', dim: '#6e5d49', faint: '#9a8870',
    accent: '#b0602a', magenta: '#c94f3d', violet: '#b7791f', cyan: '#2f7f73',
    good: '#3f8f4f', bad: '#c0392b', warn: '#a8720a',
    line: 'rgba(59,47,32,0.12)', fill: 'rgba(59,47,32,0.05)', 'fill-strong': 'rgba(59,47,32,0.09)',
    track: 'rgba(59,47,32,0.08)', scrim: 'rgba(59,47,32,0.45)' } },
  // Solarized on its pale yellow base.
  { id: 'sollight', name: 'Solarized Light', dark: false, tokens: {
    ground: '#eee8d5', app: '#fdf6e3', panel: '#fffbf0', 'panel-top': '#fffdf6', sidebar: '#e8e1cc',
    text: '#073642', dim: '#586e75', faint: '#839496',
    accent: '#268bd2', magenta: '#d33682', violet: '#6c71c4', cyan: '#2aa198',
    good: '#859900', bad: '#dc322f', warn: '#b58900',
    line: 'rgba(7,54,66,0.12)', fill: 'rgba(7,54,66,0.05)', 'fill-strong': 'rgba(7,54,66,0.09)',
    track: 'rgba(7,54,66,0.08)', scrim: 'rgba(7,54,66,0.45)' } },
  // Cherry-blossom pink, with a deep red kept for wrong answers.
  { id: 'sakura', name: 'Sakura', dark: false, tokens: {
    ground: '#fbe6ee', app: '#fff4f8', panel: '#ffffff', 'panel-top': '#ffffff', sidebar: '#f7dde8',
    text: '#3a1f2b', dim: '#7a5165', faint: '#a8869a',
    accent: '#d94f8c', magenta: '#f06aa6', violet: '#b565d9', cyan: '#a770e0',
    good: '#2f9e6e', bad: '#c62828', warn: '#c98a00',
    line: 'rgba(58,31,43,0.12)', fill: 'rgba(58,31,43,0.05)', 'fill-strong': 'rgba(58,31,43,0.09)',
    track: 'rgba(58,31,43,0.08)', scrim: 'rgba(58,31,43,0.45)' } },
  // Pale purple.
  { id: 'lavender', name: 'Lavender', dark: false, tokens: {
    ground: '#e9e4fa', app: '#f5f2ff', panel: '#ffffff', 'panel-top': '#ffffff', sidebar: '#e2dcf6',
    text: '#221a3d', dim: '#55497d', faint: '#8a80ad',
    accent: '#7c5ce6', magenta: '#c05ad6', violet: '#8f6bf0', cyan: '#4f9cf0',
    good: '#1f9d6e', bad: '#d9455f', warn: '#c98a00',
    line: 'rgba(34,26,61,0.12)', fill: 'rgba(34,26,61,0.05)', 'fill-strong': 'rgba(34,26,61,0.09)',
    track: 'rgba(34,26,61,0.08)', scrim: 'rgba(34,26,61,0.45)' } },
  // Pale green.
  { id: 'mint', name: 'Mint', dark: false, tokens: {
    ground: '#e3f3ea', app: '#f2faf5', panel: '#ffffff', 'panel-top': '#ffffff', sidebar: '#dcefe4',
    text: '#12291f', dim: '#46655a', faint: '#7b978a',
    accent: '#16946a', magenta: '#12a594', violet: '#2f9e6e', cyan: '#65b32e',
    good: '#2f9e44', bad: '#d9455f', warn: '#b7791f',
    line: 'rgba(18,41,31,0.12)', fill: 'rgba(18,41,31,0.05)', 'fill-strong': 'rgba(18,41,31,0.09)',
    track: 'rgba(18,41,31,0.08)', scrim: 'rgba(18,41,31,0.45)' } },
  // Icy blue-green.
  { id: 'glacier', name: 'Glacier', dark: false, tokens: {
    ground: '#e0f0f4', app: '#f1f9fb', panel: '#ffffff', 'panel-top': '#ffffff', sidebar: '#d8ebf0',
    text: '#0f2a33', dim: '#43626d', faint: '#7896a0',
    accent: '#0e8fb0', magenta: '#2f6fd6', violet: '#2aa7c9', cyan: '#14b8a6',
    good: '#1f9d6e', bad: '#d9455f', warn: '#c98a00',
    line: 'rgba(15,42,51,0.12)', fill: 'rgba(15,42,51,0.05)', 'fill-strong': 'rgba(15,42,51,0.09)',
    track: 'rgba(15,42,51,0.08)', scrim: 'rgba(15,42,51,0.45)' } },
  // Black on white, the light twin of Graphite.
  { id: 'ink', name: 'Ink', dark: false, tokens: {
    ground: '#f0f0f0', app: '#fafafa', panel: '#ffffff', 'panel-top': '#ffffff', sidebar: '#eaeaea',
    text: '#0a0a0a', dim: '#3d3d3d', faint: '#767676',
    accent: '#111111', magenta: '#111111', violet: '#3a3a3a', cyan: '#6b6b6b',
    good: '#15803d', bad: '#c81e1e', warn: '#a16207',
    line: 'rgba(10,10,10,0.12)', fill: 'rgba(10,10,10,0.05)', 'fill-strong': 'rgba(10,10,10,0.09)',
    track: 'rgba(10,10,10,0.08)', scrim: 'rgba(10,10,10,0.45)' } },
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
