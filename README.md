# Dolphin Chemicals — Project README

This repository contains a production-quality single-page demo for Dolphin Chemicals — a B2B industrial chemical supplier in Kottivakkam, Chennai.

Preview locally:
1. Clone the repository
   git clone https://github.com/globallyitsolutions/DolphinChemicals.git
2. Serve locally (Python 3):
   cd DolphinChemicals
   python3 -m http.server 8080
   Open http://localhost:8080 in your browser.

Files added:
- index.html (main page) — already committed
- site-config.js (centralized configuration)
- robots.txt, sitemap.xml
- SEO_ROADMAP.md
- scripts.js (deferred JS for interactions)
- assets/icons.svg (UI icons)
- assets/hero-pattern.svg (decorative hero background)

Notes:
- Contact phone is stored only in site-config.js and used for tel: / wa.me links. It is not visible anywhere in the UI text.
- Images are intentionally lightweight SVGs; replace with optimized WebP photos later if desired.

Next steps:
- Replace hero SVG with an optimized WebP image if you want photography.
- Extract inline CSS (currently in index.html) into styles.css if you prefer external CSS files.
- Add CI checks for HTML validation and Lighthouse.
