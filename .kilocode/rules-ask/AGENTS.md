# AGENTS.md - Ask Mode

This file provides guidance to agents when working with code in this repository.

## Project Context

This is a luxury real estate landing page with a refined, elegant aesthetic. The design prioritizes sophistication and exclusivity over modern trends.

## Code Organization

- Single-file component approach: [`src/App.jsx`](src/App.jsx:1) contains all sections (hero, portfolio, biography, contact)
- All styles in [`src/App.css`](src/App.css:1) using CSS custom properties for consistent theming
- No component extraction - intentional simplicity for this single-page landing page
- Property data is hardcoded in the component (lines 39-77 in [`src/App.jsx`](src/App.jsx:39))

## Design Decisions

- Serif fonts (Playfair Display, Cormorant Garamond) for luxury feel, not modern sans-serif
- Deep navy (#0a1628) as primary, champagne gold (#c9a962) as accent - avoids typical purple/blue gradients
- Parallax effect implemented via scroll-based transform (not a library)
- Form uses minimal styling with bottom borders only for elegant, uncluttered appearance
- Animations are CSS-based with staggered delays for premium feel
