# STUDIO NOVÉ

Minimalist editorial website for **STUDIO NOVÉ**, an independent web design studio based in Paris, France, founded by Violette Mertes and Ronald Moor, specializing in restaurants, cafés, bakeries, and hospitality brands.

## Structure

- `index.html` — Main studio website (Hero, About, Services, Our Process, Selected Creative Work concept showcase, Bespoke Proposals, Contact, Footer).
- `css/styles.css` — Custom CSS design system (`#F7F5F0` warm ivory, `#E8E2D8` soft beige, `#20201E` charcoal black, `#A69C8F` muted taupe) with responsive layouts, concept preview modal, and subtle editorial transitions.
- `js/main.js` — Zero-dependency ES module for sticky header, mobile drawer, smooth scrolling, active section tracking, scroll reveals, concept preview modal, and accessible contact form validation.
- `assets/images/` — Editorial hospitality photography.
- `favicon.svg`, `robots.txt`, `sitemap.xml` — Brand favicon and SEO assets.

## Local Preview

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080`.

## Deployment

This is a production-ready static website with zero build steps. Deploy directly to Netlify, Vercel, Cloudflare Pages, or any static web host.

Before going live:
1. Replace the placeholder Instagram handle (`@studionove`) in `index.html`.
2. Submit one test inquiry via `#contact-form` to confirm the one-time FormSubmit activation email sent to `bonjour.studionove@gmail.com`.
3. Update `sitemap.xml` with your production domain.
