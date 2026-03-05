# AGENTS.md

This file provides guidance to agents when working with code in this repository.

## Project Overview

XYZ Estates - A luxury real estate company profile landing page built with React and Vite.

## Build Commands

- `npm run dev` - Start development server (Vite dev server)
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Stack

- React 18 with JSX
- Vite for build tooling and dev server
- CSS with CSS custom properties (variables)
- No external UI libraries - custom implementation

## Code Style

- Use functional components with hooks
- CSS variables defined in `:root` for theming
- Semantic HTML structure
- Responsive design with CSS Grid and Flexbox
- Animations using CSS keyframes and transitions

## Project Structure

- `src/App.jsx` - Main application component with all sections
- `src/App.css` - All component styles (single-file approach for simplicity)
- `src/main.jsx` - React entry point
- `vite.config.js` - Vite configuration

## Design System

Color palette (CSS variables):
- `--color-navy: #0a1628` - Primary dark
- `--color-gold: #c9a962` - Accent gold
- `--color-cream: #f8f5f0` - Background cream

Typography:
- Playfair Display - Headlines (serif)
- Cormorant Garamond - Display text (serif)
- Montserrat - Body text (sans-serif)

## Current Configuration

- `.mcp.json` contains MCP server configuration for context7 integration
- API key is stored in `.mcp.json` (consider moving to environment variables for security)
