# ZORXFY OS website

The public introduction and the 20-article project wiki are separate static pages. GitHub Pages serves `docs/`; `dist/` mirrors the same files for the configured static hosting project.

- `index.html`: project homepage
- `site.css`, `site.js`: homepage styling and legacy wiki deep-link routing
- `wiki/index.html`, `wiki/wiki.css`, `wiki/wiki.js`: project documentation

No build system or external runtime dependencies are required. Keep `docs/` and `dist/` synchronized. Design objectives must not be represented as certified runtime features.
