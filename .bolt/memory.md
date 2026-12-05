# Project memory

## Product intent & audience

- **Trustpeak Advisory** — a South African surety bond / guarantee advisory website.
- Site operates in two modes: default "surety" mode and a "licensed" mode (toggleable in content files with a registration number) — implies regulatory sensitivity around claims language.
- Testimonials and stats are feature-flagged and off by default (can be enabled in content/config).
- Key user journeys: 8-step surety lifecycle with savings calculator (home), three service pages each with printable document checklists and sticky "Speak to an advisor" call-to-action, a client-side-only 3-step eligibility checker (no data leaves the browser), resource guides, contact page with map, legal pages, 404.

## Brand personality & voice

- Trustworthy, professional advisory tone suited to financial/construction surety audience.
- "Green mountain" favicon and mountain-adjacent branding suggest a stability/growth metaphor.

## Visual design & UX direction

- **New palette (navy-based, replaced old dark-green scheme)**: header/footer navy-900 `#0B2545`; hero band navy-700 `#13315C`; secondary tones sky-blue and pale green for alternating sections; primary buttons green; accents: violet (logo icon, hero underline bar, link hover underlines only); WhatsApp float stays brand green `#25D366`.
- Palette applied via Tailwind theme mapping (`brand-900` → navy-900, `brand-50` → sky-50, etc.), so `brand-*` classes auto-resolve; only genuinely old hardcoded colours (amber/sky step icons, WhatsApp float) needed manual edits.
- Sections alternate sky-blue / white / pale green; avoid two white sections in a row; card icons sit in pale green circles; all headings navy.
- Favicon, OG image (1200×630), and browser theme colour regenerate in navy to match palette.
- Uses lucide-react for logos/icons only; Tailwind + JSX; no extra UI theme packages (per `.bolt/prompt`).
- Content-driven architecture: all copy lives in dedicated content files so text edits don't require touching page layouts — preserve this separation.
- Sticky "Speak to an advisor" cards on service pages; two phone numbers wired for both `tel:` calls and WhatsApp links throughout.
- Full SEO setup: sitemap covering all routes including guides, robots.txt, favicon.

## Decisions, constraints & rationale

- Vite + React + TypeScript; `@/` path alias maps to `src/`.
- Build gate: `npm run build` must pass (and `tsc` zero errors) before any publish.
- Eligibility checker intentionally client-side only — no data transmission (privacy constraint).
- Colour changes are colour-only: layout, text, and components must remain untouched.
- Watch for name-clash import issues in the header — a past type-check error source.
- Printable document checklists are a required feature on service pages.

## Open questions & assumptions

- Licensed mode: actual registration number and whether testimonials/stats content will be supplied.
- OG image / favicon are script-generated; regeneration process may need documenting in README.
- Old green "brand-700" now maps to green; confirm this hue choice is intended as the primary button/CTA colour long-term.