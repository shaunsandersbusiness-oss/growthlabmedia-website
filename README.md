# growthlabmedia.com

The public website for Growth Lab Media. Hosted on Vercel; the domain is at GoDaddy. `main` is what is live.

## How it works
- React + Vite + Tailwind (compiled at build time).
- **Every page is pre-rendered to real HTML** by `scripts/prerender.mjs`, so search engines and AI assistants can read
  the text, titles and structured data without running JavaScript. The browser then takes over that HTML.
- The same script writes `sitemap.xml`, `robots.txt`, `llms.txt` and the 404 page on every build.

## Where to change things
| What | File |
|---|---|
| Business facts: name, service area, contact, home page title and description, home FAQ | `content/site.ts` |
| Service, industry, area and guide pages (add a page by adding an entry) | `content/pages.ts` |
| Titles, descriptions and structured data rules | `content/head.ts` |
| The home page sections | `components/` |
| The template every content page uses | `pages/ContentPage.tsx` |

Rules for page copy are at the top of `content/pages.ts`: only true statements about the business, lead with the direct
answer, and no copy-paste pages with the town name swapped.

## Commands
- `npm install`
- `npm run dev`: local preview while editing
- `npm run build`: builds the site into `dist/` exactly as Vercel will

No AI model names in commit messages. Show Shaun changes on a preview before they go to `main`.
