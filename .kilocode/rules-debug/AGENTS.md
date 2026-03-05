# AGENTS.md - Debug Mode

This file provides guidance to agents when working with code in this repository.

## Debugging Notes

- Parallax effect in hero section uses scroll event listener - check performance if laggy
- Form submission is mocked with setTimeout (line 26-36 in [`src/App.jsx`](src/App.jsx:26)) - replace with real API integration
- Scroll animations use CSS keyframes with staggered delays - adjust timing in [`src/App.css`](src/App.css:1) if needed
- Mobile menu state is boolean-based - ensure toggle works correctly on mobile devices
- All animations use CSS transitions - use browser DevTools to inspect timing functions

## Common Issues

- If navigation doesn't become sticky on scroll, check if scroll event listener is properly attached
- If parallax effect doesn't work, verify hero-parallax element exists and has correct CSS
- Form submission shows "Sending..." indefinitely - check if setTimeout callback fires correctly
- Mobile menu won't close - verify onClick handlers on nav links are working
