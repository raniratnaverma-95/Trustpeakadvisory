# Trustpeak Advisory — Marketing Website

Static marketing site for Trustpeak Advisory (Bengaluru): surety bond advisory, tender advisory & bid management, and contractor & tender finance. Built with Vite + React 18 + TypeScript + Tailwind CSS, deployed on Netlify.

## Run locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Editing content

All copy, contact details, FAQs and guides live in `src/content/` — components never hard-code text.

| File | What it holds |
| --- | --- |
| `src/content/site.ts` | Name, tagline, phones, email, address, hours, WhatsApp message |
| `src/content/home.ts` | Hero, service cards, lifecycle, comparison table, segments, process |
| `src/content/services.ts` | The three service pages (offerings, benefits, documents, process) |
| `src/content/faqs.ts` | FAQ text for home and each service page |
| `src/content/disclaimers.ts` | Footer and tool disclaimers |
| `src/content/guides/*.md` | Resource guides (markdown with frontmatter: title, description, date, slug) |

## Switching surety mode to "licensed"

In `src/content/site.ts`:

1. Change `suretyMode: 'advisory'` to `suretyMode: 'licensed'`.
2. Set `irdaiRegNo` to the registration number (e.g. `'123'`).

This switches the footer disclaimer to the licensed wording.

## Turning on testimonials and stats

1. Add entries to the `testimonials` and `stats` arrays in `src/content/home.ts`.
2. Set `showTestimonials: true` / `showStats: true` in `src/content/site.ts`.

Until entries exist and the flags are on, those sections render nothing.

## Deployment

Configured for Netlify (`netlify.toml`, `public/_redirects`): build command `npm run build`, publish directory `dist`, SPA fallback to `index.html`.
