# Astrale website

Next.js 16 (App Router) site for Astrale, built from the Astrale design artifact.

## Run

```bash
npm install
cp .env.example .env.local   # then set NEXT_PUBLIC_GA_ID
npm run dev                  # http://localhost:3000
npm run build                # static site in out/
```

## Deploy to Netlify

The site is a static export (`output: "export"`), so `npm run build` writes plain HTML/CSS/JS to `out/`.

- **Drag and drop:** run `npm run build`, then drop the `out/` folder on Netlify's "Deploy manually" area.
- **From Git:** connect the repo; `netlify.toml` already sets the build command and the `out` publish folder. Set the environment variables below in Netlify's site settings.

`NEXT_PUBLIC_*` values are baked in at build time, so rebuild after changing them. Response headers live in `public/_headers`.

## Environment

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_GA_ID` | GA4 measurement ID (`G-…`). Analytics is off when empty. |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL for metadata, sitemap and OG tags (default `https://www.astraleinfo.com`). |
| `NEXT_PUBLIC_SHEET_URL` | Google Apps Script web app the contact form posts to. |

## Analytics events

`generate_lead` (contact form sent), `cta_click`, `phone_click`, `email_click`, `outbound_click`,
`section_view`, `tech_filter`, `theme_toggle`, `form_error`. Mark `generate_lead` as a key event in GA4.

## Structure

- `app/layout.tsx`: metadata, fonts, JSON-LD (`ProfessionalService`), GA4
- `app/page.tsx`: all page sections
- `app/sitemap.ts`, `robots.ts`, `manifest.ts`, `opengraph-image.tsx`, `icon.png`, `apple-icon.png`, `favicon.ico`
- `components/`: interactive client pieces (globe, star field, nav, form, filters, effects)
- `lib/site.ts`: business details (phone, email, socials) in one place
- `public/brand/`: official Astrale logos and app icons used by the site
"# Astrale-website-new" 
