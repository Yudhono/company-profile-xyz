# XYZ Estates - Luxury Real Estate Landing Page

A sophisticated, production-grade company profile landing page for a luxury real estate brand. Built with React and Vite, featuring a refined aesthetic with deep navy, champagne gold, and cream colors.

## Features

- **Full-screen Hero Section**: Parallax background with compelling call-to-action
- **Portfolio Section**: Curated luxury properties with image cards and hover details
- **Biographical Section**: Highlights agent expertise and awards
- **Contact Form**: Sleek, minimalist form with micro-interactions
- **Fully Responsive**: Optimized for all device sizes
- **Modern CSS**: CSS variables, Flexbox, Grid, and elegant animations
- **Semantic HTML**: Accessible and well-structured markup

## Design Philosophy

The design follows a luxury/refined aesthetic direction:

- **Typography**: Playfair Display (serif) for headlines, Cormorant Garamond (serif) for display text, Montserrat (sans-serif) for body text
- **Color Palette**: Deep navy (#0a1628), champagne gold (#c9a962), cream (#f8f5f0)
- **Motion**: Subtle animations and micro-interactions for premium feel
- **Layout**: Spacious, uncluttered with generous negative space

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

### Project Structure

```
company-profile-xyz/
├── src/
│   ├── App.jsx          # Main application component
│   ├── App.css          # Component styles
│   └── main.jsx         # Application entry point
├── index.html           # HTML template
├── vite.config.js       # Vite configuration
├── package.json         # Project dependencies
└── README.md           # This file
```

## Customization

### Colors

Edit CSS variables in `src/App.css`:

```css
:root {
  --color-navy: #0a1628;
  --color-gold: #c9a962;
  --color-cream: #f8f5f0;
  /* ... */
}
```

### Properties

Update the `properties` array in `src/App.jsx` to customize featured listings.

### Contact Information

Modify contact details in the contact section of `src/App.jsx`.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License - feel free to use this project for personal or commercial purposes.
