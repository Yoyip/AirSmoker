# AirSmoker Refactor & Redesign Summary

## What changed

### UI / UX
- Introduced a consistent, minimal design system (Apple-inspired): neutral surfaces, subtle shadows, rounded corners, consistent spacing and typography.
- Added a shared **header** (brand + nav + mobile menu) and a shared **footer** (multi-column layout + disclaimer + links).
- Rebuilt the AQI experience around an **impact-first result card**:
  - Large, responsive cigarette-equivalent counter
  - AQI category badge
  - PM2.5 + AQI shown together
  - Extra pollutant metrics (PM10 / NO₂ / O₃ when available)
  - Smooth reveal animation
- Improved mobile ergonomics:
  - 44px+ touch targets for buttons
  - Full-width dropdown
  - Responsive table wrapper on the Awareness page

### Architecture
- Removed inline CSS/JS from all pages.
- Added modular CSS and ES-module JavaScript (no build step).

New structure:
```
/aqi
  /css
    variables.css
    base.css
    layout.css
    components.css
    responsive.css
  /js
    app.js
    config.js
    /components
      header.js
      footer.js
      citySearch.js
      aqiDisplay.js
    /services
      aqiService.js
      weatherService.js
    /utils
      cityData.js
      helpers.js
```

### Performance & reliability
- Debounced city search input.
- Added request timeout (5s) + descriptive error state with retry.
- Added an in-memory cache for recent API results (5 minutes).
- Batched DOM updates via `replaceChildren` and document fragments.

### Accessibility
- Semantic structure: `header`, `main`, `section`, `article`, `footer`.
- Keyboard-friendly city search dropdown (↑/↓/Enter/Escape) with ARIA combobox/listbox roles.
- `aria-live="polite"` for AQI results and `role="alert"` for error states.
- Improved focus styles.

### Optional enhancements included
- **Dark mode toggle** (persisted in `localStorage`).
- **Share** button (Web Share API when available, otherwise copy-to-clipboard).

## Notes
- Data source remains **OpenWeatherMap Air Pollution API**.
- All existing pages and navigation links (`index.html`, `aqi.html`, `health.html`) remain in place.
- This project remains fully static and deployable without a build step.
