# Mind Body Dashboard

## نظام الإدارة الذكي | Smart Management System

A production-ready enterprise frontend dashboard built with pure HTML5, CSS3, and Vanilla JavaScript (ES6+).

## Project Structure

```
mind-body-dashboard/
├── index.html              # Entry point (redirects to login)
├── assets/
│   ├── css/
│   │   ├── main.css        # Master stylesheet with all imports
│   │   ├── base/           # Design tokens, reset, typography, utilities, animations
│   │   ├── components/     # Reusable UI components
│   │   ├── layout/         # Page layout structures
│   │   ├── pages/          # Page-specific styles
│   │   └── responsive/     # Responsive breakpoints
│   └── js/
│       ├── core/           # App, Router, Utils
│       ├── components/     # Sidebar, Navbar, Modal, Toast, Charts
│       └── pages/          # Page-specific logic
└── pages/
    ├── login.html          # Login screen
    ├── dashboard.html      # Main overview
    ├── users.html          # User management
    ├── settings.html       # System settings
    ├── ai-insights.html    # AI insights engine
    └── analytics.html      # Analytics & reports
```

## Features

- **Pixel-perfect** design matching original Stitch designs
- **Modular CSS architecture** - no frameworks, fully custom
- **Reusable component system** for easy expansion
- **RTL Arabic support** throughout
- **Fully responsive** - desktop, tablet, mobile
- **Dark theme** with orange accent (#FF7A00)
- **Interactive sidebar** with mobile overlay
- **Animated charts** (pure CSS/JS, no libraries)
- **Toast notification system**
- **Modal dialogs**
- **Form validation**
- **Keyboard accessibility**
- **ARIA labels**
- **Reduced motion support**
- **IBM Plex Sans Arabic** typography
- **Material Symbols** icons

## Design System

- **Colors**: True-black #0D0D0D background, orange #FF7A00 primary
- **Typography**: IBM Plex Sans Arabic (300-700 weights)
- **Spacing**: 8pt grid system
- **Border Radius**: 20px signature cards, 10-12px interactive elements
- **Shadows**: Ambient glows with orange tint
- **Gradients**: #FF7A00 to #FF9500 for primary actions

## How to Use

1. Open `index.html` in any modern browser
2. Or navigate directly to `pages/login.html`
3. All pages are fully functional and interconnected

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
