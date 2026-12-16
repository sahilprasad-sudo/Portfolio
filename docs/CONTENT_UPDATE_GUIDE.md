# Content Update Guide

Quick reference for updating portfolio content without introducing layout regressions.

## Updating Projects

- Add new project cards in `index.html` using the existing card markup.
- Keep descriptions concise (1–2 sentences) so card heights stay balanced.
- Verify live links and repository URLs before pushing to `main`.

## App Privacy Pages

- `traveller:privacy:index.html` hosts the standalone privacy policy for the Traveller app.
- Keep policy pages self-contained and verify direct URLs after any filename or routing change.

## Pre-Publish Checks

- Check desktop and mobile viewport rendering.
- Confirm smooth scrolling, modal toggles, and interactive states in `app.js`.
- Check the browser console for any 404 assets or runtime errors.
