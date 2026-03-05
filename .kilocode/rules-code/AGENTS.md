# AGENTS.md - Code Mode

This file provides guidance to agents when working with code in this repository.

## Project-Specific Patterns

- Single-component architecture: All sections live in [`src/App.jsx`](src/App.jsx:1) for simplicity (no component extraction needed)
- CSS is co-located in [`src/App.css`](src/App.css:1) using CSS custom properties for theming
- State management uses React hooks directly (useState, useEffect) - no external state libraries
- Form submission is simulated with setTimeout for demo purposes - replace with actual API calls
- Property data is hardcoded in the component - consider moving to separate data file for larger projects

## Design System

All styling uses CSS variables defined in `:root`:
- `--color-navy`, `--color-gold`, `--color-cream` for the luxury color scheme
- `--font-display`, `--font-display-alt`, `--font-body` for typography hierarchy
- Responsive breakpoints at 1024px, 768px, and 480px

## Component Patterns

- Navigation uses scroll event listener for sticky header effect
- Mobile menu toggle with simple state boolean
- Parallax effect implemented via scroll-based transform on hero background
- Scroll animations use CSS keyframes with staggered delays
- Form inputs use minimal styling with bottom border only for elegant look
