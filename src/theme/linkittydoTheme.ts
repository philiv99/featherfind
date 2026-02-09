/**
 * LinkittyDo Theme for FeatherFind
 * Playful mid-century/retro aesthetic with bold colors and soft shadows
 */

export const theme = {
  colors: {
    cream: '#FDEC92',
    mint: '#A9EAD2',
    ink: '#161813',
    pop: '#FB2B57',
    paper: '#EEEDE5',
    muted: {
      sage: '#5E6554',
      olive: '#A29A61',
      peach: '#E7A790',
    },
  },
  fonts: {
    headline: "'Bungee', cursive",
    body: "'Nunito', sans-serif",
  },
  shadows: {
    soft: '4px 4px 0px rgba(22, 24, 19, 0.2)',
    strong: '6px 6px 0px rgba(22, 24, 19, 0.3)',
  },
  borders: {
    thick: '3px solid #161813',
    thin: '2px solid #161813',
  },
  radii: {
    small: '8px',
    medium: '12px',
    large: '16px',
  },
} as const;

export type Theme = typeof theme;
export default theme;
