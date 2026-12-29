export const THEMES = {
  Ocean: { "--brand": "#0f4c5c", "--brand2": "#c2452d", "--accent": "#ffb4a2", "--bg": "#f2f8f9" },
  Violet: { "--brand": "#3b2a78", "--brand2": "#b0286b", "--accent": "#ffc2e2", "--bg": "#f7f5ff" },
  Forest: { "--brand": "#1e4d3a", "--brand2": "#8a4b12", "--accent": "#f2c94c", "--bg": "#f4f8f3" },
};

export type ThemeName = keyof typeof THEMES;