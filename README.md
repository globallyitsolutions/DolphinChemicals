# Dolphin Chemicals — SEO-first demo

Static, mobile-first B2B landing page demo.

## Before deployment
Search and replace `https://YOUR-DOMAIN.example/` in `index.html`, `robots.txt`, and `sitemap.xml` with the final domain.

The contact configuration is centralized near the bottom of `index.html`:
- `PHONE`
- `WHATSAPP_NUMBER`
- `SITE_URL`

The provided quotation number is embedded in Call/WhatsApp actions and is not printed as visible text.

## GitHub Pages
1. Create a repository.
2. Upload `index.html`, `robots.txt`, `sitemap.xml` and this README.
3. GitHub → Settings → Pages → Deploy from branch → main → root.
4. If using a custom domain, replace the placeholder domain in the three files first and configure the domain in GitHub Pages.

## Notes
- No backend, database, API key, or paid service is required.
- The product content is semantic HTML and is available without JavaScript.
- The Spotlight-style product interaction uses lightweight vanilla JS/CSS rather than importing a large animation dependency.
- The visual is intentionally CSS-built so the demo has no large stock-image payload. Real product/facility images can be added later after the client supplies approved assets.
