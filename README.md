# AlbinoLabs Website

Landing and informational website for AlbinoLabs Hospital Management System.

## Overview

Professional marketing website featuring:
- **Hero Section** — Eye-catching introduction
- **Features** — Showcase key features & benefits
- **Workflow** — Step-by-step process explanation
- **Partners** — Client logos and testimonials
- **About** — Company mission and vision
- **Team** — Team members and roles
- **Demo** — Video demonstration
- **Contact** — Contact form & information
- **Footer** — Links and company info

## Live Demo

**Production**: https://albino-labs-website.vercel.app

## Tech Stack

- **Framework**: React 19 + Vite
- **Styling**: TailwindCSS 3.4
- **Icons**: Lucide React
- **Forms**: React Hook Form (optional)
- **Animations**: Framer Motion (optional)

## Quick Start

```bash
git clone https://github.com/mohammednadeem772/albino-labs-website.git
cd albino-labs-website

npm install
npm run dev
```

**Site available at**: `http://localhost:5174`

## Project Structure

```
src/
├── components/        # React components
│   ├── Hero.jsx      # Landing hero section
│   ├── Features.jsx  # Features showcase
│   ├── Contact.jsx   # Contact form
│   └── ... (more sections)
├── pages/             # Page layouts
├── styles/            # Tailwind CSS
├── utils/             # Helpers
├── assets/            # Images, icons
└── App.jsx           # Root component
```

## Development

### Commands

```bash
npm run dev            # Start dev server
npm run build          # Production build
npm run lint           # ESLint
npm run preview        # Preview build
```

### Make Changes

Edit components in `src/`. Vite auto-reloads.

### Code Quality

```bash
npm run lint
```

Fix issues before committing.

## Customization

### Colors
Edit `tailwind.config.js` to change color scheme.

### Content
Edit component text in `src/components/`.

### Images
Replace images in `src/assets/`.

### Fonts
Modify in `src/styles/globals.css`.

## SEO

Add meta tags in `index.html`:
```html
<meta name="description" content="...">
<meta name="keywords" content="...">
<meta property="og:image" content="...">
```

## Performance

- Vite handles bundling & code splitting
- TailwindCSS purges unused styles
- Static site → Fast deployment

## Deployment

See `DEPLOYMENT.md` for Vercel deployment.

Quick steps:
1. Import repository on Vercel
2. Framework: Vite
3. Deploy

**Production**: https://albino-labs-website.vercel.app

## Testing

### Manual
View at `http://localhost:5174` during development.

### Production Preview
```bash
npm run build
npm run preview
```

## Contributing

1. Create branch: `git checkout -b feature/name`
2. Make changes
3. Lint: `npm run lint`
4. Commit & push
5. Create PR

## License

Proprietary — AlbinoLabs

## Support

- **Setup**: SETUP.md
- **Deployment**: DEPLOYMENT.md

---

**Last updated:** July 2026
