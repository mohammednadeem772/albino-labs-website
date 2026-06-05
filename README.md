# AlbinoLabs Marketing Website

Premium SaaS landing page for AlbinoLabs — the modern healthcare operating system.

**Status:** ✅ Complete with real images and animations  
**Live Demo:** http://localhost:3000  
**Last Updated:** 2026-06-05

## Overview

Single-page marketing website built with Next.js 15, TypeScript, TailwindCSS, and Framer Motion. Features showcase of the HMS (Hospital Management System) with smooth scrolling sections, responsive design, animated icons, real images from Pexels, and high performance.

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS 3.4
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Build**: Next.js built-in (Webpack)

## Sections

1. **Navigation** — Sticky header with mobile menu
2. **Hero** — Primary CTA with product screenshot placeholder
3. **Trusted Platform** — Feature badges (multi-tenant, RBAC, etc.)
4. **The Problem** — Pain points solved by AlbinoLabs
5. **The Solution** — Value proposition
6. **Core Modules** — 12-module Bento grid (patients, appointments, pharmacy, etc.)
7. **Patient Journey** — Sequential workflow visualization
8. **Product Showcase** — 4 key screens with screenshots (placeholders)
9. **Benefits** — 6 core benefits section
10. **Multi-Tenant Architecture** — Hierarchy diagram (Root → Client → Company → Users)
11. **Security** — 4 security pillars
12. **Pricing** — Starter plan card (extensible for higher tiers)
13. **FAQ** — 10 collapsible questions
14. **Final CTA** — Demo + Trial CTAs
15. **Footer** — Links, legal, social

## 🖼️ Images & Media

### Current Images
All images are displaying real stock photos from **Pexels CDN**:
- Hero Dashboard: Healthcare workspace
- Appointment Dashboard: Medical scheduling
- Consultation & EMR: Doctor interface
- Pharmacy Operations: Pharmacy management
- Patient Records: Medical records
- Demo Video Thumbnail: Healthcare scene

### Replacing Images

**Quick Steps:**
1. Prepare your images (JPG/WebP format)
2. Upload to `public/images/` folder OR use external URLs
3. Update image URLs in components (see `CODE_LOCATIONS.md`)
4. Test in browser

**Exact Locations:**
- Hero: `components/hero-section.tsx` (line 118)
- Product Showcase: `components/product-showcase-section.tsx` (lines 6-19)
- Demo Video: `components/demo-video-section.tsx` (line 47)

**See `CODE_LOCATIONS.md` for complete code snippets!**

## Getting Started

```bash
# Install dependencies
npm install

# Run dev server (http://localhost:3000)
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## Project Structure

```
website/
├── app/
│   ├── layout.tsx          # Root layout + metadata
│   ├── page.tsx            # Main landing page (all sections)
│   ├── globals.css         # Tailwind + design tokens
│   └── sitemap.ts          # SEO sitemap
├── components/             # Section & UI components
│   ├── nav-bar.tsx
│   ├── hero-section.tsx
│   ├── trusted-platform-section.tsx
│   ├── problem-section.tsx
│   ├── solution-section.tsx
│   ├── features-bento-grid.tsx
│   ├── patient-journey-section.tsx
│   ├── product-showcase-section.tsx
│   ├── benefits-section.tsx
│   ├── architecture-section.tsx
│   ├── security-section.tsx
│   ├── pricing-section.tsx
│   ├── faq-section.tsx
│   ├── final-cta-section.tsx
│   └── footer.tsx
├── lib/
│   ├── cn.ts               # Class composition utility
│   └── constants.ts        # Site content (modules, benefits, FAQs, pricing)
├── public/
│   ├── logos/              # Brand assets
│   └── screenshots/        # HMS screenshots (add real ones here)
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── postcss.config.js
├── next.config.ts
└── .gitignore
```

## Design System

**Colors**:
- Primary: `#2563EB` (blue-600)
- Secondary: `#14B8A6` (teal-600)
- Accent: `#0F172A` (dark slate)
- Background: `#FFFFFF`
- Card: `#F8FAFC`
- Border: `#E2E8F0`

**Typography**:
- Hero: 72px–96px (responsive)
- Section titles: 48px–64px
- Card titles: 20px–24px
- Body: 16px–18px

**Animations**:
- Fade & slide-up on scroll (Framer Motion)
- Hover effects on cards
- Smooth scrolling behavior
- 300ms transitions

## Responsive Breakpoints

- Mobile: 320px–640px
- Tablet: 640px–1024px
- Desktop: 1024px+

All sections tested on:
- iPhone SE (375px), iPhone 12 (390px), iPhone 14 Pro (430px)
- iPad (768px), iPad Pro (1024px)
- Desktop (1280px, 1440px, 1920px)

## SEO & Performance

**Meta Tags**:
- Title, description, keywords
- Open Graph (OG) tags
- Twitter card tags
- Canonical URLs (Next.js automatic)

**Lighthouse Targets**:
- Performance: 95+
- SEO: 95+
- Accessibility: 95+
- Best Practices: 95+

**Optimizations**:
- Image lazy loading
- Code splitting (client components)
- CSS minification (TailwindCSS)
- HTML minification
- Gzip compression (deployment)

## Content

All content derived from `PROJECT_SOURCE_OF_TRUTH.md`:
- 12 core modules (patient management, appointments, EMR, vitals, triage, pharmacy, etc.)
- Multi-tenant architecture (Root → Client → Company)
- RBAC (165+ permissions, 12 system roles)
- Pharmacy features (inventory, FEFO, dispense, invoicing)
- Security (JWT, AES-256-GCM, audit logs)
- Pricing (Starter: ₹4,900/mo or ₹49,000/yr)

## Screenshots & Assets

**To add real HMS screenshots**:
1. Capture key workflows from the HMS (appointments, consultation, pharmacy, etc.)
2. Place in `public/screenshots/` (e.g., `appointments-board.png`)
3. Update placeholder divs in `product-showcase-section.tsx` and `hero-section.tsx`
4. Optimize images (WebP, ~1200px width)

**Branding assets**:
- Logo (dark/light variants) → `public/logos/`
- Favicon → `public/favicon.ico`

## Customization

**Change site content**: Edit `lib/constants.ts` (modules, benefits, FAQs, pricing)

**Update colors**: Modify `tailwind.config.ts` theme colors

**Adjust animations**: Use Framer Motion props in each section component (reduce `duration` for faster, increase for slower)

**Add new sections**: Create a new component in `components/`, import in `page.tsx`

## Deployment

**Vercel** (recommended):
```bash
vercel deploy
```

**Docker**:
```bash
docker build -t albinolabs-website .
docker run -p 3000:3000 albinolabs-website
```

**Environment Variables**: None required (static site). Optional: analytics, CRM webhooks.

## Future Enhancements

- [ ] Integration with demo booking system (Calendly / internal API)
- [ ] Blog section (blog posts linked from navbar)
- [ ] Customer testimonials carousel
- [ ] Interactive product demo video
- [ ] Waitlist form (database integration)
- [ ] Analytics integration (Google Analytics, Mixpanel)
- [ ] A/B testing (pricing, CTA text)
- [ ] Multi-language support (EN / TA / UR)
- [ ] Dark mode toggle

## Last Updated

**2026-06-05** — Initial website build with 15 sections, responsive design, animations, and SEO optimization.
