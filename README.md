# Aman Shahzad — portfolio

Personal site for **Aman Shahzad**, full-stack developer. Built as a static Astro site with
TypeScript and Tailwind CSS, deployed to Cloudflare Pages.

## Stack

| Layer | Choice |
|---|---|
| Framework | Astro 7 (static output) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4, semantic design tokens |
| Fonts | Self-hosted variable fonts (Sora, Inter, JetBrains Mono) via Fontsource |
| Deploy | Cloudflare Pages + Pages Functions |
| Data | Cloudflare D1 (contact log, future admin content) |
| Storage | Cloudflare R2 (not needed in v1) |
| Analytics | Cloudflare Web Analytics (cookieless) |

## Commands

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static output to dist/
npm run preview  # serve the built site
```

## Structure

```
src/
├── components/     Header, Footer, ThemeToggle
├── config/         site.ts — name, URLs, availability, CV path
├── layouts/        BaseLayout.astro — head, SEO, theme bootstrap
├── pages/          index, styleguide (noindex, remove before launch), 404
└── styles/         global.css — tokens + base + components
public/             favicon, robots.txt, CV PDF
```

## Design tokens

Dark navy + gold, with a light theme via `data-theme="light"` on `<html>`. All colours are exposed
as Tailwind utilities: `bg-canvas`, `bg-surface`, `text-ink`, `text-muted`, `border-line`,
`text-accent`, `bg-accent-soft`, `text-on-accent`.

Theme choice persists in `localStorage`; with no choice stored, the site follows the OS setting.
An inline script in `<head>` resolves the theme before first paint to avoid a flash.

## Secrets

Never commit real values. Copy `.dev.vars.example` to `.dev.vars` and fill it in; `.dev.vars` is
gitignored. In production these become encrypted environment variables on the Cloudflare project.

## Status

- [x] Phase 0 — foundation: Astro, tokens, fonts, layout shell, theme toggle, header/footer
- [ ] Phase 1 — content model + pages (home, about, work, case studies, contact, résumé)
- [ ] Phase 2 — design polish, motion, command palette
- [ ] Phase 3 — SEO, Open Graph images, sitemap, performance and accessibility audit
- [ ] Phase 4 — contact backend (Turnstile, Resend, D1), analytics
- [ ] Phase 5 — admin app (future)

## Notes

- `site` in `astro.config.mjs` is a placeholder (`https://amanshahzad.com`). Canonical URLs, Open
  Graph tags and the sitemap depend on it — update it once the domain is live.
- `src/pages/styleguide.astro` is internal and `noindex`. Delete it before launch.
- No git operations are performed by the build tooling; commit and deploy manually.
