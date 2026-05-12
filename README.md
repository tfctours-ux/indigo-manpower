# IndiGo Manpower Promoters

Premium production website for **IndiGo Manpower Promoters**, a government-registered overseas recruitment agency based in Gujranwala, Pakistan.

The site is built for employers and job seekers across Pakistan and the Gulf region, with service pages, job exploration, country recruitment pages, a Resend-powered contact flow, structured SEO metadata, dark mode, and polished motion-led visual elements.

## Tech Stack

- Next.js 14 App Router
- TypeScript
- Tailwind CSS
- Framer Motion
- `next-themes` dark mode
- Lucide React icons
- Resend transactional email
- Vercel Analytics and Speed Insights

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

For a production verification build:

```bash
npm run lint
npm run build
```

## Environment Variables

Create `.env.local` from `.env.local.example`.

```bash
# Required for /api/contact email delivery through Resend.
RESEND_API_KEY=your_resend_api_key_here

# Public canonical site URL used by metadata and deployment checks.
NEXT_PUBLIC_SITE_URL=https://www.indigomanpower.com
```

Never commit `.env.local`.

## Resend Setup

1. Create or log in to a Resend account.
2. Verify the sending domain you plan to use.
3. Create an API key in the Resend dashboard.
4. Add the API key as `RESEND_API_KEY` locally and in Vercel.
5. Test the contact form after deployment so both the internal inquiry email and user confirmation receipt are sent.

The contact API lives at `src/app/api/contact/route.ts` and sends inquiries to `info@indigomanpower.com`.

## Deployment To Vercel

1. Push the project to GitHub.
2. Connect the repository to Vercel.
3. Add `RESEND_API_KEY` in the Vercel project environment variables.
4. Set `NEXT_PUBLIC_SITE_URL=https://www.indigomanpower.com`.
5. Add the custom domain `www.indigomanpower.com` in Vercel.
6. Verify the sitemap at `https://www.indigomanpower.com/sitemap.xml`.
7. Submit the sitemap to Google Search Console.
8. Verify structured data with the Google Rich Results Test.

## Folder Structure

```text
src/
  app/
    (main)/              Main marketing routes
    api/contact/         Resend contact API
    globals.css          Brand tokens, animations, global styles
    layout.tsx           Root metadata, theme provider, analytics, JSON-LD
    sitemap.ts           XML sitemap
    robots.ts            Robots configuration
    not-found.tsx        Branded 404
  components/
    layout/              Navbar, footer, theme toggle, menus
    home/                Home page sections
    shared/              Contact form and page hero
    ui/                  Buttons, counters, cursor, loading screen, dividers
  lib/                   Constants, fonts, metadata, utilities
  types/                 Shared TypeScript interfaces
public/                  Logo, OG image, static assets
```

## Final Component Checklist

- [x] Navbar with mega dropdown
- [x] Footer
- [x] ThemeToggle
- [x] Home page with all 6 sections
- [x] About page
- [x] Services page
- [x] Jobs page with filter
- [x] 5 country recruit pages
- [x] Contact page + Resend API
- [x] CSS-only animated hero visual
- [x] CustomCursor
- [x] LoadingScreen
- [x] WaveDivider
- [x] ScrollReveal wrapper
- [x] AnimatedCounter
- [x] PageTransition
- [x] 404 page
- [x] Sitemap + Robots
- [x] JSON-LD structured data
- [x] WhatsApp floating button (mobile)

## Notes

- Dark mode uses `next-themes` with class strategy and `suppressHydrationWarning` on the root `<html>` element.
- All icons are from `lucide-react`.
- Images use `next/image`.
- Contact form submission uses controlled React state and `fetch` to `/api/contact`.
