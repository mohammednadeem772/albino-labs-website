# Website Setup Guide

Setup AlbinoLabs website for local development.

## Prerequisites

- Node.js >= 20
- npm >= 10

## Installation

### Step 1: Clone

```bash
git clone https://github.com/mohammednadeem772/albino-labs-website.git
cd albino-labs-website
```

### Step 2: Install

```bash
npm install
```

### Step 3: Create .env.local

```bash
cp .env.example .env.local
```

(Usually no variables needed for static site)

### Step 4: Start

```bash
npm run dev
```

Visit: `http://localhost:5174`

## Development

### Edit Components

All components in `src/components/`. Vite auto-reloads.

### Run Linter

```bash
npm run lint
```

### Build for Production

```bash
npm run build
```

Creates `dist/` folder.

### Preview Build

```bash
npm run preview
```

Simulates production at `http://localhost:4173`

## File Organization

```
src/
├── components/        # Page sections
├── pages/             # Full page layouts
├── styles/            # CSS
├── utils/             # Helpers
├── assets/            # Images
└── App.jsx           # Root
```

## Customization

### Change Colors
Edit `tailwind.config.js`

### Change Content
Edit component text in `src/components/`

### Add Images
Place in `src/assets/`

### Add Pages
Create in `src/pages/`

## Troubleshooting

### Port in use
```bash
npm run dev -- --port 5175
```

### Build errors
```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Lint errors
```bash
npm run lint
# Fix issues manually or use:
npx eslint src --fix
```

---

**Last updated:** July 2026
