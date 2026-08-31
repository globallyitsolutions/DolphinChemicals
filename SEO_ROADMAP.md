# Dolphin Chemicals — SEO & Deployment Roadmap

This document describes recommended next steps after the demo static site is deployed. The goals are to improve local search visibility and B2B enquiry conversion while maintaining performance and accessibility.

## Quick deploy checklist

- Deploy the static site to a fast CDN-enabled host (Netlify, Vercel, GitHub Pages + CDN, AWS S3 + CloudFront).
- Ensure the canonical `siteUrl` in `site-config.js` matches your production domain.
- Serve sitemap.xml and robots.txt from the root and verify they are reachable.
- Add the site to Google Search Console and Bing Webmaster Tools.
- Verify mobile and desktop Lighthouse scores; monitor Core Web Vitals.

## Local SEO

- Create /claim and optimize a Google Business Profile for the registered business name and address.
- Ensure NAP consistency (Name, Address, Phone) across website, GBP, and local directories.
- Publish product landing pages for each product category (recommended):
  - /products/tin-coatings
  - /products/metal-coatings
  - /products/industrial-varnishes
  - /products/reducers-solvents

## On-site SEO improvements

- Add structured product pages with clear H1/H2/H3 structure and crawlable descriptive content.
- Add Schema markup for each product page where applicable (avoid inventing specs).
- Local content: add a small "Service Area" section if you serve areas beyond Chennai.

## Performance & Images

- Replace placeholder or large images with optimized WebP/JPEG variants at multiple sizes.
- Serve images with width descriptors and `loading="lazy"` where appropriate.
- Use SVG icons for small UI glyphs.

## Conversion & Measurement

- Keep primary CTA "Request a Quote" as a WhatsApp / Call intent by default.
- Consider instrumenting Google Analytics / server logs for traffic analysis.
- Add UTM templates to outbound WhatsApp links for campaign tracking.

## Monitoring & Security

- Configure HTTPS (automated via hosting provider or using Let’s Encrypt).
- Set up a simple uptime monitoring ping.
- Add a Content Security Policy after deployment (start with a permissive report-only policy).

## Future roadmap (phased)

1. Launch product landing pages with local intent and schema.
2. Add a small CMS (headless) to allow safe content updates and create blog posts for B2B topics.
3. Add contact form backed by a real inbox (or service) with spam protections and explicit consent.
4. Run outreach for local citations and supplier directories.

---

If you want, I can:
- Extract the inline CSS/JS into separate files and reference `site-config.js` from the page.
- Add optimized demo imagery (I will only use openly licensed assets).
- Implement a lightweight CI check for HTML validation and Lighthouse.
