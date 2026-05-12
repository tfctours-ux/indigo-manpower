# IndiGo Manpower Promoters — Agent Instructions

## Project Overview
You are building a premium, production-grade marketing website for **IndiGo Manpower Promoters**, a government-registered overseas recruitment agency based in Gujranwala, Pakistan.

**Website:** www.indigomanpower.com
**Stack:** Next.js 14 (App Router) · TypeScript · Tailwind CSS · Framer Motion · Three.js · Spline · next-themes · Resend · Vercel

---

## Company Identity (Never Change These)

```
Company Name:   IndiGo Manpower Promoters
License:        OP & HRD / 5176 / SKT
CEO:            Rana Khalid Parvez Khan
CEO Phone:      +92 300 2039091
UAN:            111-786-788
Phone 1:        +92 55 37 30 255
Phone 2:        +92 55 37 30 256
Mobile:         +92 300 86 22 907
Email:          info@indigomanpower.com
Address:        Office #37, Jinnah Stadium, Gujranwala, Punjab, Pakistan
```

---

## Brand Tokens (Always Use These)

### Colors
```
Primary Red:     #C8102E
Deep Crimson:    #8B0000
Off White:       #F8F5F0
Charcoal:        #1A1A1A
Warm Gray:       #6B6B6B
Light Surface:   #FFFFFF
Dark Surface:    #111111
Dark Card:       #1C1C1C
```

### Typography
```
Display Font:   Cormorant Garamond (700, 800) — headings, hero text
Body Font:      DM Sans (400, 500, 600) — all body copy, UI
Accent Font:    Bebas Neue (400) — eyebrows, labels, numbers, stats
```

### CSS Variables
Always reference these variables instead of hardcoding values:
```css
--color-primary: #C8102E;
--color-crimson: #8B0000;
--color-offwhite: #F8F5F0;
--color-charcoal: #1A1A1A;
--color-warm-gray: #6B6B6B;
--color-surface: #FFFFFF;        /* #111111 in dark mode */
--color-border: rgba(0,0,0,0.08); /* rgba(255,255,255,0.08) in dark */
--font-display: 'Cormorant Garamond', serif;
--font-body: 'DM Sans', sans-serif;
--font-accent: 'Bebas Neue', cursive;
--shadow-red: 0 8px 32px rgba(200,16,46,0.25);
--transition: 0.3s cubic-bezier(0.4, 0, 0.2, 1);
--radius: 12px;
```

---

## Hard Rules (Never Break These)

1. **Icons:** Use `lucide-react` ONLY. Never use Font Awesome, emoji, or image-based icons.
2. **Theme:** Light by default. Full dark mode via `next-themes` class strategy. Every component must have dark mode variants.
3. **Fonts:** Never use Inter, Roboto, Arial, or system fonts. Always use the three brand fonts above.
4. **Images:** Always use `next/image`. Never use raw `<img>` tags.
5. **Forms:** Never use HTML `<form>` submit. Use controlled React state + fetch to `/api/contact`.
6. **3D / Spline:** Always wrap in `dynamic(() => import(...), { ssr: false })` + `Suspense`.
7. **No placeholders:** Write real, complete code. Never leave `// TODO implement` in functional logic.
8. **TypeScript:** Strict mode. No `any` types. Export proper interfaces from `src/types/index.ts`.
9. **Tailwind only:** No inline `style={{}}` unless animating with Framer Motion. No CSS modules.
10. **File length:** If a component exceeds 200 lines, split into sub-components.

---

## Project Structure

```
indigo-manpower/
├── src/
│   ├── app/
│   │   ├── (main)/
│   │   │   ├── layout.tsx              ← Page transition wrapper
│   │   │   ├── page.tsx                ← Home
│   │   │   ├── about/page.tsx
│   │   │   ├── services/page.tsx
│   │   │   ├── jobs/page.tsx
│   │   │   ├── recruit/
│   │   │   │   ├── saudi-arabia/page.tsx
│   │   │   │   ├── qatar/page.tsx
│   │   │   │   ├── bahrain/page.tsx
│   │   │   │   ├── oman/page.tsx
│   │   │   │   └── uae/page.tsx
│   │   │   └── contact/page.tsx
│   │   ├── api/
│   │   │   └── contact/route.ts        ← Resend email handler
│   │   ├── globals.css
│   │   ├── layout.tsx                  ← Root layout + ThemeProvider
│   │   ├── not-found.tsx
│   │   ├── sitemap.ts
│   │   └── robots.ts
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── ThemeToggle.tsx
│   │   ├── ui/
│   │   │   ├── Button.tsx
│   │   │   ├── SectionHeading.tsx
│   │   │   ├── AnimatedCounter.tsx
│   │   │   ├── ScrollReveal.tsx
│   │   │   ├── Badge.tsx
│   │   │   ├── WaveDivider.tsx
│   │   │   ├── CustomCursor.tsx
│   │   │   └── LoadingScreen.tsx
│   │   ├── home/
│   │   │   ├── HeroSection.tsx
│   │   │   ├── StatsSection.tsx
│   │   │   ├── ServicesPreview.tsx
│   │   │   ├── ProcessSection.tsx
│   │   │   ├── CountriesSection.tsx
│   │   │   └── CTABanner.tsx
│   │   ├── three/
│   │   │   ├── GlobeScene.tsx
│   │   │   ├── ParticleField.tsx
│   │   │   ├── FloatingCards3D.tsx
│   │   │   └── SplineHero.tsx
│   │   ├── recruit/
│   │   │   └── CountryRecruitPage.tsx
│   │   └── shared/
│   │       ├── ContactForm.tsx
│   │       └── PageHero.tsx
│   ├── lib/
│   │   ├── utils.ts                    ← cn() helper
│   │   ├── fonts.ts                    ← next/font config
│   │   ├── metadata.ts                 ← generateMetadata helper
│   │   ├── animations.ts               ← Framer Motion variants
│   │   └── constants.ts                ← All static data
│   └── types/
│       └── index.ts
├── public/
│   ├── logo.png
│   ├── og-image.jpg
│   └── favicon.ico
├── agent.md                            ← This file
├── .env.local
├── .env.local.example
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
├── vercel.json
└── README.md
```

---

## Environment Variables

```bash
# .env.local
RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxxx
NEXT_PUBLIC_SITE_URL=https://www.indigomanpower.com
```

Never commit `.env.local`. The `.env.local.example` file is safe to commit.

---

## Navigation Structure

```
Home                    →  /
Our Services            →  /services
Jobs                    →  /jobs
Recruit Talent ▾        →  (mega dropdown)
  └─ Saudi Arabia       →  /recruit/saudi-arabia
  └─ Qatar              →  /recruit/qatar
  └─ Bahrain            →  /recruit/bahrain
  └─ Oman               →  /recruit/oman
  └─ UAE                →  /recruit/uae
About Us                →  /about
Contact Us              →  /contact
```

---

## Key Content Constants (src/lib/constants.ts)

### Countries Served
Saudi Arabia, Qatar, Bahrain, Oman, UAE

### Recruitment Stages (in order)
01 Permission Request from Protector Office
02 Job Advertisement
03 Screening
04 Medical Examination
05 Tests and Interviews
06 Shortlisting & Document Verification
07 Fingerprint Scanning
08 VISA Endorsement Process
09 Reservation and Ticketing

### Job Categories
- **Hotel/Restaurant:** Manager, Asst. Manager, Restaurant Captain, Waiters, Stewards, Accountant, Fast Food Crew, Sales & Marketing, Watchman, Housekeeper/Cleaners, Dishwasher, Laundry Man, Service Man, Room Boy, Trolley Helper/Bell Boy, Cooks (Continental/Chinese/Indian/Arabic), Food & Beverage Manager, Food & Beverage Controller, Cashier/Bakers/Barman, Security Guard/Officer, Kitchen Helper
- **Medical & Healthcare:** Consultant/Specialist/Resident Doctors, Bio Medical Engineers, Technicians/Technologists, Pharmacists, Nurses, Dentist
- **Building/Construction:** Construction Group/Labor, Carpenters (Finishing & Shuttering), Mason – Construction Helpers, Plumbers, Welders, GYSM Fitter, Painters (Spray/Wall), Mason Tile/Marble Fitters, Steel Fixers & Pipe Fitters, Electricians, Electronic Technicians, Mason – Brick Layers
- **Engineering:** Project Manager/Engineer, Land Surveyor, Mason/Tile Fixer, Civil Helper/Laborers, Electrical Engineer, Cable Joiner H.T., Iron Worker/Structural, Fabrication & Erection Rigger, Sand Blaster, Civil Engineers, Carpenter, Plaster/Plumber, Millwright Fitter, Foreman & Electrical, Welding Engineer, Tank Fitter, Painter (Spray), Insulator, Foreman & Civil/Plumbing, Concrete Finisher, Architectural, QC/Safety/Piping Engineer, Iron Worker Rebar Bending & Fixing, Electrician/Electrical Helper, Foreman Piping/Rigging/Scaffolders, Welder TIG & Arc Structural, Pipe Fitter/Fabricator
- **Office/Personal Management:** Office Manager, Asst. Manager, Accountant, Cashier, Manager Marketing, Sales, Admin, Computer Programmer, Computer Operator, Clerk, Typist, Data Entry Operator, Secretary, Storekeeper, Purchaser, Sales Man, Office Boy, Tea Boy
- **Agriculture:** Gardener, Farmer, Fish/Chicken Cleaning and Cutting
- **Security Guard:** Watch Man, Body Guard, Security Supervisor, Civil Security Guard
- **Supermarket:** Checkout Cashiers, Shelves Rack Organizers, Trolley Boys, Cleaners, Loading & Unloading Labor/Helper, Salesman

### Document Requirements
- **Demand Letter** — Addressed to IndiGo Manpower Promoters (License OP & HRD / 5176 / SKT). Must include: number of workers, job nature and category, salary, duty hours, food and accommodation terms, overtime, transport, insurance, residence permit. Signed by authorized person, company seal, attested by Chamber of Commerce and Ministry of Foreign Affairs.
- **Power of Attorney** — Legal authorization for IndiGo Manpower Promoters to select and deploy workers. Signed, sealed, attested by Chamber of Commerce and Ministry of Foreign Affairs.
- **Inter-Party Agreement** — Formal agreement between employer and IndiGo Manpower Promoters.
- **Employment Agreement** — Full terms of manpower supply. Signed by both parties. Attested by Pakistan Embassy.
- **Guarantee Letter** — Employer guarantees worker employment only in designated country. Attested by Embassy of Pakistan.

**Important Note:** All documents must be endorsed by Ministry of Foreign Affairs and Chamber of Commerce, and attested by the Pakistan Embassy in the country of employment.

---

## Design Principles

### Aesthetic Direction
**Editorial Luxury.** Think premium corporate — like a high-end consulting firm's website. Clean, substantial, confident. Not startup-playful. Not government-bureaucratic. Expensive and trustworthy.

### Layout Rules
- Section padding: `py-20 md:py-32`
- Max content width: `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`
- Cards: always `rounded-xl` with `shadow-md` base, `shadow-lg` on hover
- Headings: Cormorant Garamond, never centered unless hero/CTA
- Body: DM Sans, `text-base leading-relaxed` (1.7 line height)
- Eyebrows: Bebas Neue, red, `tracking-widest text-sm uppercase`

### Animation Rules
- Page enter: `opacity 0→1, y 20→0, duration 0.4s ease-out`
- Scroll reveal: trigger at 20% element visibility, `y 24→0, opacity 0→1`
- Hover transitions: always `duration-300 ease-in-out`
- Never animate more than 3 things simultaneously
- Stagger delay between list items: `0.05s` increments

### Component Patterns
```tsx
// Section wrapper pattern
<section className="py-20 md:py-32 bg-[--color-surface] dark:bg-[#111111]">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <SectionHeading eyebrow="Label" title="Heading" subtitle="Subheading" />
    {/* content */}
  </div>
</section>

// Card pattern
<div className="group rounded-xl border border-[--color-border] bg-white dark:bg-[#1C1C1C] p-6 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
  {/* content */}
</div>

// Primary button pattern
<Button variant="primary" size="md" icon={ArrowRight}>
  Call to Action
</Button>
```

---

## SEO & GEO Configuration

```
Language:         en-PK
Region:           PK-PB (Punjab, Pakistan)
City:             Gujranwala
Coordinates:      32.1877° N, 74.1945° E
Canonical:        https://www.indigomanpower.com
OG Image:         /og-image.jpg (1200×630)
Twitter Card:     summary_large_image
Structured Data:  Organization + LocalBusiness JSON-LD
```

**GEO meta tags (add to root layout):**
```html
<meta name="geo.region" content="PK-PB" />
<meta name="geo.placename" content="Gujranwala" />
<meta name="geo.position" content="32.1877;74.1945" />
<meta name="ICBM" content="32.1877, 74.1945" />
```

---

## API: Contact Form (POST /api/contact)

**Request body:**
```typescript
{
  name: string;          // required
  email: string;         // required, valid email
  phone?: string;
  userType: 'employer' | 'jobseeker';  // required
  country?: string;
  category?: string;
  message: string;       // required, min 10 chars
  consent: boolean;      // required, must be true
}
```

**Success response:** `{ success: true, message: "Email sent" }`
**Error response:** `{ success: false, error: "Validation error message" }`

**Resend sends two emails:**
1. To `info@indigomanpower.com` — full inquiry details
2. To user's email — confirmation receipt

---

## Deployment Checklist

- [ ] `RESEND_API_KEY` added in Vercel dashboard
- [ ] `NEXT_PUBLIC_SITE_URL` set to `https://www.indigomanpower.com`
- [ ] Custom domain `www.indigomanpower.com` connected in Vercel
- [ ] DNS records updated at domain registrar
- [ ] Sitemap submitted to Google Search Console
- [ ] Structured data validated at search.google.com/test/rich-results
- [ ] Lighthouse score: Performance >90, SEO 100, Accessibility >95
- [ ] Test contact form end-to-end in production
- [ ] Verify dark mode toggle works on all pages
- [ ] Test on mobile (iPhone + Android)

---

## External Services

| Service | Purpose | Docs |
|---------|---------|------|
| Resend | Transactional email | resend.com/docs |
| Vercel | Hosting + CI/CD | vercel.com/docs |
| Spline | 3D hero scene | spline.design |
| Google Search Console | SEO monitoring | search.google.com |
| @vercel/analytics | Page analytics | vercel.com/analytics |

---

## WhatsApp Quick Link

```
https://wa.me/923008622907?text=Hello%20IndiGo%20Manpower%2C%20I%20need%20information%20about%20overseas%20opportunities.
```

Use this in the floating mobile WhatsApp button (fixed bottom-right, mobile only).

---

*Last updated: May 2025 | IndiGo Manpower Promoters | License OP & HRD / 5176 / SKT*