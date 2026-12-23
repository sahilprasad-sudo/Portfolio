# Portfolio

Personal developer portfolio website for **Sahil Prasad**, hosted on GitHub Pages at `sahilprasad.in`.

## Overview

A lightweight, static portfolio built with vanilla HTML, CSS, and JavaScript to showcase iOS apps, projects, and technical experience without heavy build tooling.

## Project Structure

```text
Portfolio/
├── index.html                  # Main landing page
├── styles.css                  # Styling and responsive layout
├── app.js                      # Interactive UI behavior
├── CNAME                       # Custom domain configuration (sahilprasad.in)
├── traveller:privacy:index.html # Privacy policy page for Traveller app
└── README.md
```

## Local Preview

Because the site uses static files with no bundler, any local HTTP server works:

```bash
python3 -m http.server 8000
```

Then open `localhost:8000` in your browser.

## Deployment

Pushes to the `main` branch are automatically published via **GitHub Pages**. The custom domain `sahilprasad.in` is configured through the `CNAME` file.

## Tech Stack

- HTML5 for semantic structure
- CSS3 for layout, theming, and responsive design
- Vanilla JavaScript (`app.js`) for client-side interactivity
- GitHub Pages with custom domain (`CNAME`)

## Future Improvements

- Add case study write-ups for flagship iOS apps (Matchday, Traveller).
- Continue tightening Core Web Vitals and mobile accessibility.

## Docs

- [Design Notes](docs/DESIGN_NOTES.md)
- [SEO Checklist](docs/SEO_CHECKLIST.md)
- [Content Update Guide](docs/CONTENT_UPDATE_GUIDE.md)
- [Changelog](CHANGELOG.md)
