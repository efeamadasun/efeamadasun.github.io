// Twenty pairs, dark and light alternating, so neighbouring posts always contrast.
export const palettes = [
  { bg: '#14213d', ink: '#ffffff' },
  { bg: '#ffd23f', ink: '#1a1a1a' },
  { bg: '#0b4f3f', ink: '#f4fff9' },
  { bg: '#ff9b85', ink: '#2a0e08' },
  { bg: '#4b2a7b', ink: '#ffffff' },
  { bg: '#a9def9', ink: '#0a2540' },
  { bg: '#8f1d22', ink: '#ffffff' },
  { bg: '#b8f2c9', ink: '#0c2e1b' },
  { bg: '#1440c4', ink: '#ffffff' },
  { bg: '#ffc2dd', ink: '#3a0620' },
  { bg: '#161616', ink: '#f5f5f5' },
  { bg: '#d9d2ff', ink: '#1e1250' },
  { bg: '#005a6b', ink: '#ffffff' },
  { bg: '#ffa94d', ink: '#2b1400' },
  { bg: '#5a3418', ink: '#fff8f0' },
  { bg: '#d4f25a', ink: '#1c2600' },
  { bg: '#a3126a', ink: '#ffffff' },
  { bg: '#ecdcb9', ink: '#2e2208' },
  { bg: '#4a5310', ink: '#ffffff' },
  { bg: '#5fdcd0', ink: '#00302c' },
];
// The home page is always black on white, and nothing else is.
export const home = { bg: '#ffffff', ink: '#111111' };
export const paletteFor = (number, override) => palettes[((override ?? number) - 1) % palettes.length];
