# St. Francis Wiga Girls Senior School website

Public website for St. Francis Wiga Girls Senior School, Migori, Kenya: admissions, academics, student life, news, gallery, downloads, contact and directions.

Live site: https://st-francis-wiga-girls.vercel.app

## Tech stack and why

| Tool                                | What it does here                                           | Why it was chosen                                                                                                                                                               |
| ----------------------------------- | ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Astro 7**                   | Builds every page to plain static HTML at build time        | A school site is mostly reading. Static HTML loads fast on slow mobile data, needs no server, costs nothing to host and is easy for search engines to read.                     |
| **Tailwind CSS 4**            | Styling, through design tokens in `src/styles/global.css` | Colours, fonts and spacing are defined once as named tokens, so the look can change in one file. No hard-coded colours in pages.                                                |
| **Astro content collections** | News posts as Markdown files in `src/content/news/`       | Staff can add a post by adding a file. The front matter is type-checked at build time, so a bad post fails the build and never reaches the live site.                           |
| **lucide-react**              | Icons                                                       | Consistent icon set. It is used only on the server and becomes static SVG, so no React code is sent to the browser.                                                             |
| **@astrojs/react**            | Lets Astro render the lucide icons                          | The only reason React is in the project.                                                                                                                                        |
| **@astrojs/sitemap**          | Generates `sitemap.xml`                                   | Helps search engines find every page.                                                                                                                                           |
| **Astro Fonts API**           | Plus Jakarta Sans (body) and Fraunces (headings)            | Fonts are downloaded at build time and served from the site itself. There are no requests to Google when a visitor loads a page, which is faster and better for privacy.        |
| **sharp**                     | Image optimisation script (dev only)                        | Photos arrive as large camera files. The script shrinks them to WebP in three sizes, blurs people and personal contact details, and builds the favicon and social-sharing card. |
| **Vercel**                    | Hosting                                                     | Free static hosting, automatic deploys from Git, HTTPS and a global CDN.                                                                                                        |
| **Web3Forms**                 | Enquiry form delivery                                       | The form needs no backend. Submissions go to the school's email.                                                                                                                |

## How it works

```
src/
  data/        Content that changes: site.ts (school facts), directions.ts,
               gallery.ts, downloads.ts
  content/     News posts (Markdown)
  pages/       One file per page; each becomes a static HTML page
  components/  Reusable parts: Button, Section, PageHeader, Card, StatList,
               Callout, Process, KcseChart, Header, Footer, EnquiryForm,
               HowToGetHere
  layouts/     Base.astro: the shared <head>, SEO tags, header and footer
  styles/      global.css: colour tokens, fonts and base styles
  lib/         Small helpers (Google Maps links, responsive image srcset)
scripts/       optimize-images.mjs
public/        Images, robots.txt, favicon
```

- **Content lives in data files, not in pages.** Phone, address, map location, statistics, photos and directions are each defined once in `src/data/` and used wherever needed. To fix a phone number, edit `site.ts`.
- **Empty means hidden.** Optional fields (directions steps, fares, landmarks, downloads, WhatsApp) render nothing when blank. Nothing is shown until it has been confirmed.
- **Colour tokens.** `global.css` names colours by role (`primary`, `ink`, `muted`, `tint`, `on-dark`, and so on). Components use those names only. The one exception is the browser toolbar colour, `site.themeColor`, because a `<meta>` tag cannot use CSS variables. Keep it equal to `--color-ink`.
- **Works without JavaScript.** Only three things use JS, and each degrades gracefully: the Plus Code copy button, the enquiry form submission and the optional analytics.
- **Search engines.** Each page has a title, description, canonical URL, Open Graph and Twitter tags, and structured data (JSON-LD) describing the school, the website, breadcrumbs and news articles.
- **Accessibility.** One `h1` per page, a skip link, visible focus rings, colour contrast checked against WCAG AA, reduced-motion support and alt text on every image.
- **Privacy.** Images are WebP at `-640`, `-1024` and full sizes via `srcset`. Individual students are never named in captions or alt text. Photos showing people are blurred unless consent is confirmed. Analytics, if enabled, is Vercel's cookie-free version.

## Getting started

Requires Node 22.23.4 or later.

```sh
npm install
npm run dev        # local site at http://localhost:4321
npm run build      # static site into dist/
npm run preview    # serve the built site locally
```

## Configuration

Create a `.env` file (never commit it) and set the same values in Vercel under Project Settings, Environment Variables.

| Variable                    | Purpose                                                                                       |
| --------------------------- | --------------------------------------------------------------------------------------------- |
| `PUBLIC_WEB3FORMS_KEY`    | Web3Forms access key. Without it the enquiry form shows a "call or email us" message instead. |
| `PUBLIC_VERCEL_ANALYTICS` | Set to `true` after turning on Web Analytics in Vercel.                                     |

Other settings are in `src/data/site.ts`: `whatsapp`, `social` and `googleVerification` (Google Search Console).

## Common tasks

**Add a news post.** Create `src/content/news/my-post.md` with the same front matter as the existing post.

**Add a download.** Put the PDF in `public/docs/` and add an entry (title, category, file) to `src/data/downloads.ts`.

**Add or change a gallery photo.** Put the original in `public/images/originals/` (this folder is gitignored), add its name and blur regions to `scripts/optimize-images.mjs`, run `node scripts/optimize-images.mjs`, then add an entry to `src/data/gallery.ts`. Describe what is shown, never who.

**Fill in directions.** Edit `src/data/directions.ts`. Only add steps, fares, landmarks or road notes the school has confirmed.

**Change colours.** Edit the tokens in `src/styles/global.css`.

## Deployment

Push to the main branch. Vercel runs `npm run build` and publishes `dist/`. No server configuration is needed.

## Still to be confirmed by the school

- Phone number, confirmed in writing.
- Privacy page approval. It states that photos are published with parental consent.
- Web3Forms key for the enquiry form.
- Migori directions: steps, fare, landmarks and road note.
- Fees, uniform list, term dates and principal's message.
