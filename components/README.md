# Shared Components

The exported pages keep their original UI markup.
Common behavior is centralized via:

- `shared/site-nav.js`: route-aware navigation, active states, and broken-link fixing.
- `shared/site-nav.css`: shared overlay navigation UI.
- `styles/tokens.css`: global design variables.
- `styles/utilities.css`: shared utility classes for neo-brutalist borders/shadows.

This keeps visuals unchanged while unifying navigation and routing behavior.
