# FeatherFind Theme Documentation

This document describes the **LinkittyDo** theme used in FeatherFind.

## Design Philosophy

LinkittyDo is a playful mid-century/retro aesthetic featuring:
- Bold headline lettering with strong visual impact
- Simple geometric background shapes
- High contrast color combinations
- Soft drop-shadows for depth
- Chunky, rounded UI elements

## Color Palette

### Primary Colors

| Token | Hex | Usage |
|-------|-----|-------|
| `--ld-cream` | `#FDEC92` | Primary background, warm highlights |
| `--ld-mint` | `#A9EAD2` | Secondary panels, success states, hover effects |
| `--ld-ink` | `#161813` | Text, borders, dark elements |
| `--ld-pop` | `#FB2B57` | Call-to-action buttons, alerts, highlights |
| `--ld-paper` | `#EEEDE5` | Cards, modals, input backgrounds |

### Muted Support Colors

| Token | Hex | Usage |
|-------|-----|-------|
| `--ld-sage` | `#5E6554` | Secondary text, subtle labels |
| `--ld-olive` | `#A29A61` | Tertiary text, timestamps |
| `--ld-peach` | `#E7A790` | Warm accents (use sparingly) |

## Typography

### Font Families

| Token | Font | Usage |
|-------|------|-------|
| `--font-headline` | Bungee | Titles, headings, logo text |
| `--font-body` | Nunito | Body text, buttons, labels, inputs |

### Hierarchy

- **H1**: 2.5rem, Bungee, used for app title/logo
- **H2**: 1.5rem, Bungee, used for modal titles, section headers
- **H3**: 1.25rem, Bungee, used for panel titles
- **Body**: 1rem, Nunito, standard text
- **Small**: 0.85rem-0.9rem, Nunito, secondary info, hints

## Shadows

| Token | Value | Usage |
|-------|-------|-------|
| `--shadow-soft` | `4px 4px 0px rgba(22, 24, 19, 0.2)` | Buttons, cards, panels |
| `--shadow-strong` | `6px 6px 0px rgba(22, 24, 19, 0.3)` | Modals, hover states |

## Borders

| Token | Value | Usage |
|-------|-------|-------|
| `--border-thick` | `3px solid var(--ld-ink)` | Primary borders, cards, modals |
| `--border-thin` | `2px solid var(--ld-ink)` | Secondary borders, inputs, subtle outlines |

## Border Radii

| Token | Value | Usage |
|-------|-------|-------|
| `--radius-small` | `8px` | Inputs, small buttons, tags |
| `--radius-medium` | `12px` | Buttons, context menus |
| `--radius-large` | `16px` | Cards, modals, major panels |

## Button Styles

### Primary Button (`.btn-primary`)
- Background: `--ld-pop`
- Text: white
- Border: `--border-thick`
- Shadow: `--shadow-soft`
- Use for: Main actions (Save, Submit, Login)

### Secondary Button (`.btn-secondary`)
- Background: `--ld-mint`
- Text: `--ld-ink`
- Border: `--border-thick`
- Shadow: `--shadow-soft`
- Use for: Alternative actions, less emphasis

### Ghost Button (`.btn-ghost`)
- Background: transparent
- Text: `--ld-ink`
- Border: `--border-thin`
- No shadow
- Use for: Cancel, back, tertiary actions

## Hover Effects

Buttons use a characteristic "lift" animation:
- On hover: `translate(-2px, -2px)` with stronger shadow
- On active: `translate(0, 0)` with no shadow (pressed effect)

## Card Style (`.card`)

Standard card styling for content panels:
- Background: `--ld-paper`
- Border: `--border-thick`
- Radius: `--radius-large`
- Shadow: `--shadow-soft`
- Padding: `1.5rem`

## Input Styles

Form inputs use:
- Background: `--ld-paper`
- Border: `--border-thin`
- Radius: `--radius-small`
- Padding: `0.75rem 1rem`
- Focus: Mint glow ring (`0 0 0 3px var(--ld-mint)`)

## Animation Guidelines

- **Transitions**: 0.1s-0.2s for micro-interactions
- **Modals**: Slide-in with scale (0.2s ease-out)
- **Reduced motion**: Respect `prefers-reduced-motion`

## Files

| File | Purpose |
|------|---------|
| `src/theme/linkittydoTheme.ts` | TypeScript theme object with tokens |
| `src/theme/global.css` | CSS variables and global styles |

## Usage Example

```tsx
import theme from '../theme/linkittydoTheme';

// Access theme values in JS
const buttonStyle = {
  backgroundColor: theme.colors.pop,
  border: theme.borders.thick,
  borderRadius: theme.radii.medium,
  boxShadow: theme.shadows.soft,
};
```

```css
/* Use CSS variables */
.my-button {
  background-color: var(--ld-pop);
  border: var(--border-thick);
  border-radius: var(--radius-medium);
  box-shadow: var(--shadow-soft);
}
```
