# Media Replacement Guide

## Overview
This guide explains how to replace placeholder images, videos, and media with custom branded content across the AlbinoLabs website.

## Quick Start Checklist
- [ ] Gather all custom images and videos
- [ ] Optimize images for web
- [ ] Update component image URLs
- [ ] Replace YouTube video ID
- [ ] Test on all devices
- [ ] Verify page performance

---

## 1. Replacing Images

### Method 1: Using External URLs (CDN)

**Best for:** Quick updates, cloud-hosted images

**Steps:**
1. Upload image to cloud service (Cloudinary, AWS S3, etc.)
2. Get the public image URL
3. Replace URL in component file
4. Test in browser

**Example:**
```jsx
// Before
<img src="https://images.pexels.com/photos/3807517/pexels-photo-3807517.jpeg" alt="Dashboard" />

// After
<img src="https://cloudinary.com/your-image-url.webp" alt="Dashboard" />
```

### Method 2: Using Local Files (Recommended)

**Best for:** Faster loading, better control

**Steps:**

#### Step 1: Create folder structure
```bash
mkdir -p website/public/images/{dashboard,team,partners,products}
```

#### Step 2: Add images to folders
```
website/public/images/
├── dashboard/
│   ├── main-dashboard.webp
│   └── patient-view.webp
├── team/
│   ├── member-1.webp
│   └── member-2.webp
├── partners/
│   ├── logo-1.webp
│   └── logo-2.webp
└── products/
    ├── feature-1.webp
    └── feature-2.webp
```

#### Step 3: Update component
```jsx
// Before
<img src="https://images.pexels.com/photos/3807517/..." alt="Dashboard" />

// After - Local file
<img src="/images/dashboard/main-dashboard.webp" alt="Dashboard" loading="lazy" />
```

#### Step 4: Use Next.js Image Component (Optional but Recommended)
```jsx
import Image from 'next/image'

<Image
  src="/images/dashboard/main-dashboard.webp"
  alt="Dashboard interface"
  width={1200}
  height={600}
  priority={false}
  quality={80}
/>
```

---

## 2. Image Replacement by Section

### Hero Section
**File:** `components/hero-section.tsx`

**Current Status:** Image REMOVED - Now uses embedded video

**Action Needed:** None - video is already embedded

**If you want to add an image back:**
```jsx
// Around line 115-132, replace video section with:
<img 
  src="/images/dashboard/hero-dashboard.webp"
  alt="AlbinoLabs Dashboard showing patient management"
  width={1200}
  height={600}
  loading="lazy"
  className="w-full h-auto object-cover rounded-3xl"
/>
```

---

### Demo Video Section
**File:** `components/demo-video-section.tsx`
**Line:** 50

**Current Image:** Pexels photo (3807517)
**Location:** Demo video thumbnail

**Replace:**
```jsx
// Before
<img
  src="https://images.pexels.com/photos/3807517/pexels-photo-3807517.jpeg?auto=compress&cs=tinysrgb&w=1200"
  alt="Demo Video Thumbnail"
/>

// After - Use YouTube video thumbnail
<img
  src="https://img.youtube.com/vi/{VIDEO_ID}/maxresdefault.jpg"
  alt="AlbinoLabs Demo Video"
  loading="lazy"
/>
```

**To get YouTube thumbnail:**
- Video URL: `https://www.youtube.com/watch?v={VIDEO_ID}`
- Thumbnail URL: `https://img.youtube.com/vi/{VIDEO_ID}/maxresdefault.jpg`

---

### Product Showcase Section
**File:** `components/product-showcase-section.tsx`

**Current:** Uses placeholder images
**Action:** Replace with actual product screenshots

**Steps:**
1. Take screenshots of your dashboard
2. Optimize images to WebP format
3. Save to `/public/images/products/`
4. Update component URLs

```jsx
// Example replacement
const showcaseImages = [
  { src: '/images/products/dashboard.webp', title: 'Dashboard' },
  { src: '/images/products/appointments.webp', title: 'Appointments' },
  { src: '/images/products/emr.webp', title: 'EMR' }
]
```

---

### About Section
**File:** `components/about-section.tsx`
**Line:** Uses emoji (🏥)

**Current:** Emoji placeholder
**Replace with image:**
```jsx
// Before
<div className="text-6xl mb-4">🏥</div>

// After
<Image
  src="/images/about/company-office.webp"
  alt="AlbinoLabs office"
  width={400}
  height={400}
  className="rounded-2xl"
/>
```

---

### Team Section
**File:** `components/team-section.tsx`
**Lines:** 30+ (team member images)

**Current:** Emoji (👨‍💼, 👩‍💻, etc.)
**Replace:**
```jsx
// Before
<div className="text-7xl">{member.image}</div>

// After
<Image
  src={`/images/team/member-${idx}.webp`}
  alt={member.name}
  width={300}
  height={300}
  className="rounded-xl"
/>
```

---

### Partners Section
**File:** `components/partners-section.tsx`
**Lines:** 40+ (partner logos)

**Current:** Text emoji (🏥, ⚕️, etc.)
**Replace with logos:**
```jsx
// Before
<div className="text-4xl">{partner.logo}</div>

// After
<Image
  src={`/images/partners/${partner.id}-logo.webp`}
  alt={partner.name}
  width={120}
  height={120}
/>
```

---

## 3. Replacing Videos

### YouTube Video in Hero Section

**File:** `components/hero-section.tsx`
**Line:** 130

**Current Video ID:** `dQw4w9WgXcQ` (placeholder)

**Steps to Replace:**

1. **Get your video ID:**
   - Upload video to YouTube
   - Get URL: `https://www.youtube.com/watch?v={VIDEO_ID}`
   - Copy the VIDEO_ID part

2. **Update component:**
```jsx
// Before
src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=0&controls=1&modestbranding=1"

// After
src="https://www.youtube.com/embed/YOUR_VIDEO_ID?autoplay=0&controls=1&modestbranding=1"
```

3. **Optional embed parameters:**
```
?autoplay=0        → Don't auto-play
&controls=1        → Show controls
&modestbranding=1  → Hide YouTube logo
&rel=0             → Don't show related videos
&fs=1              → Allow fullscreen
```

---

## 4. Image Optimization Workflow

### Before Upload to Website

```bash
# Step 1: Compress image
# Use: TinyPNG (tinypng.com) or ImageOptim

# Step 2: Convert to WebP
# Use: Online converter or Squoosh (squoosh.app)

# Step 3: Optimize dimensions
# Recommended sizes:
# - Hero: 1200x600px (16:9)
# - Card: 400x300px (4:3)
# - Avatar: 200x200px (1:1)
# - Thumbnail: 300x180px (16:9)

# Step 4: Add to project
cp optimized-image.webp website/public/images/category/
```

### File Size Targets
```
Dashboard images:    150-300 KB
Product screenshots:  200-400 KB
Team photos:         100-200 KB
Partner logos:        30-50 KB
Thumbnails:          50-100 KB
```

---

## 5. Testing Checklist

After replacing media, verify:

- [ ] **Image loads correctly** on desktop
- [ ] **Image responsive** on tablet (768px)
- [ ] **Image responsive** on mobile (375px)
- [ ] **Alt text is descriptive** (accessibility)
- [ ] **No layout shift** (image has dimensions)
- [ ] **Load time acceptable** (< 3 seconds)
- [ ] **Console has no errors** (DevTools)
- [ ] **Lighthouse score good** (> 80)

### Test Commands
```bash
# Run dev server
npm run dev

# Build for production
npm run build

# Check performance
# Open in Chrome → DevTools → Lighthouse
```

---

## 6. Performance Optimization Tips

### Use Next.js Image Component
```jsx
import Image from 'next/image'

<Image
  src="/path/to/image.webp"
  alt="Description"
  width={1200}
  height={600}
  quality={80}              // 80% quality (good balance)
  priority={false}          // Lazy load below-fold
  sizes="(max-width: 768px) 100vw, 50vw"  // Responsive sizes
/>
```

### Lazy Loading
```jsx
<img
  src="/images/dashboard.webp"
  alt="Dashboard"
  loading="lazy"            // Lazy load below fold
  width={1200}
  height={600}
/>
```

### WebP with Fallback
```jsx
<picture>
  <source srcSet="/images/dashboard.webp" type="image/webp" />
  <source srcSet="/images/dashboard.jpg" type="image/jpeg" />
  <img src="/images/dashboard.jpg" alt="Dashboard" />
</picture>
```

---

## 7. Troubleshooting

### Image Not Loading
**Check:**
- [ ] File path is correct
- [ ] File exists in `/public/images/`
- [ ] File name has no spaces
- [ ] File extension matches (webp, jpg, png)

### Image Looks Pixelated
**Fix:**
- [ ] Use higher resolution source
- [ ] Check image quality setting
- [ ] Verify width/height are correct

### Page Load Slow
**Optimize:**
- [ ] Compress images further
- [ ] Use WebP format
- [ ] Add lazy loading
- [ ] Resize large images
- [ ] Use responsive images

### Layout Shift Issues
**Fix:**
- [ ] Always set width and height
- [ ] Use `aspect-ratio` CSS property
- [ ] Set explicit dimensions on img tag

---

## 8. File Structure Reference

```
website/
├── public/
│   ├── images/
│   │   ├── dashboard/
│   │   │   ├── main.webp
│   │   │   └── features.webp
│   │   ├── team/
│   │   │   ├── member-1.webp
│   │   │   └── member-2.webp
│   │   ├── partners/
│   │   │   ├── partner-1.webp
│   │   │   └── partner-2.webp
│   │   └── products/
│   │       ├── dashboard.webp
│   │       └── features.webp
│   └── favicon.ico
├── components/
│   ├── hero-section.tsx
│   ├── demo-video-section.tsx
│   ├── product-showcase-section.tsx
│   ├── about-section.tsx
│   ├── team-section.tsx
│   └── partners-section.tsx
└── README.md
```

---

## 9. Component Files to Update

| Component | File | Lines | Type |
|-----------|------|-------|------|
| Hero | `hero-section.tsx` | 115-132 | Video |
| Demo Video | `demo-video-section.tsx` | 50 | Thumbnail |
| Product Showcase | `product-showcase-section.tsx` | All | Screenshots |
| About | `about-section.tsx` | 45-50 | Company image |
| Team | `team-section.tsx` | 30+ | Team photos |
| Partners | `partners-section.tsx` | 40+ | Partner logos |

---

## 10. Tools & Resources

### Image Optimization
- **TinyPNG:** https://tinypng.com
- **Squoosh:** https://squoosh.app
- **ImageOptim:** https://imageoptim.com

### Image Editing
- **Canva:** https://canva.com
- **Figma:** https://figma.com
- **Adobe Express:** https://www.adobe.com/express

### Video Hosting
- **YouTube:** Free, easy embedding
- **Vimeo:** Pro video hosting
- **Mux:** Streaming platform

### Performance Testing
- **Lighthouse:** Chrome DevTools
- **GTmetrix:** https://gtmetrix.com
- **PageSpeed:** https://pagespeed.web.dev

---

## Support
For questions about media optimization, refer to:
- `IMAGES_QUICK_REFERENCE.md` - Quick lookup guide
- `GOOGLE_SHEETS_SETUP.md` - Form submission setup
- Next.js Docs: https://nextjs.org/docs/app/building-your-application/optimizing/images
