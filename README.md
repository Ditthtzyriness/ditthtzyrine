# DITTH — Portfolio

**Engineering Digital Experiences.** Independent software developer portfolio built with Next.js.

## Stack

- **Framework:** Next.js 14 (App Router) + React 18 + TypeScript (strict)
- **Styling:** Tailwind CSS with a custom design token system (Obsidian × Dark Olive × Warm Ivory)
- **Motion:** Framer Motion (scroll reveals, magnetic buttons, reduced-motion aware)
- **Icons:** Lucide React
- **Validation:** Zod (shared client/server schema)
- **Email:** intentionally not configured — the contact form validates server-side and offers a direct address instead (zero environment variables)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

None. This project runs with **zero environment variables**.

- The canonical site URL is hardcoded in `src/data/site.ts`.
- The contact form validates and rate-limits submissions server-side, then tells
  the visitor plainly that direct email delivery is not configured — offering a
  direct email address instead of a false "message sent" confirmation.

## Deployment — Vercel

The project deploys to Vercel with zero configuration (Next.js is auto-detected).

### Option 1 — Dashboard (recommended)

1. Push the repository to GitHub.
2. In [Vercel](https://vercel.com), click **Add New → Project** and import the repo.
3. Vercel detects Next.js automatically — leave build settings as-is.
4. Add the environment variables above in **Settings → Environment Variables**.
5. Click **Deploy**.

### Option 2 — CLI

```bash
npx vercel          # preview deployment
npx vercel --prod   # production deployment
```

No environment variables are needed — just link and deploy:

```bash
npx vercel link
npx vercel --prod
```

If you attach a custom domain later, update `site.url` in `src/data/site.ts` so
canonical URLs, sitemap, robots, and Open Graph metadata point to the right place.

## Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build locally |
| `npm run lint` | ESLint (next/core-web-vitals) |
| `npm run typecheck` | TypeScript strict check, no emit |

## Quality Notes

- Contact API: Zod validation, honeypot field, in-memory rate limiting (5 requests / 10 min / IP), safe error responses.
- Security headers set globally in `next.config.mjs`.
- SEO: metadata templates, canonical URLs, Open Graph image, `sitemap.xml`, `robots.txt`, semantic HTML.
- Accessibility: skip link, focus-visible styles, `aria-*` on interactive elements, `prefers-reduced-motion` respected everywhere.
