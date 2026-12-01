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
