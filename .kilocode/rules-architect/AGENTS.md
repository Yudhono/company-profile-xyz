# AGENTS.md - Architect Mode

This file provides guidance to agents when working with code in this repository.

## Architectural Decisions

- **Monolithic Component**: Single [`App.jsx`](src/App.jsx:1) component for simplicity in a single-page landing page
- **CSS-in-One-File**: All styles in [`App.css`](src/App.css:1) - intentional for maintainability in this scope
- **No State Management Library**: React hooks (useState, useEffect) sufficient for this use case
- **No External UI Libraries**: Custom implementation for complete design control
- **CSS-First Animations**: All animations via CSS keyframes/transitions (no JS animation libraries)

## Performance Considerations

- Scroll event listener for parallax effect - consider throttling if performance issues arise
- CSS animations use GPU-accelerated properties (transform, opacity)
- Font loading from Google Fonts - consider self-hosting for production
- No code splitting currently - could be added if bundle size becomes an issue

## Scalability Notes

If expanding beyond single page:
- Extract sections into separate components (Hero, Portfolio, Biography, Contact)
- Move property data to separate JSON/data file
- Consider React Router for multi-page navigation
- Implement proper form handling with validation library
- Add state management (Context API, Redux, Zustand) if complexity grows
