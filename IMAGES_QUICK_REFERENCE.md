# Images & Media Quick Reference

## Current Image Usage

### External Images (Pexels - Free Stock Photos)
These are currently used in the website and can be replaced with custom images:

#### 1. Hero Section Dashboard Image
- **Current URL:** `https://images.pexels.com/photos/3807517/pexels-photo-3807517.jpeg?auto=compress&cs=tinysrgb&w=900`
- **Location:** `components/hero-section.tsx` (Line 123)
- **Status:** REMOVED - Replaced with embedded YouTube video
- **Recommendation:** No longer needed

#### 2. Demo Video Section Thumbnail
- **Current URL:** `https://images.pexels.com/photos/3807517/pexels-photo-3807517.jpeg?auto=compress&cs=tinysrgb&w=1200`
- **Location:** `components/demo-video-section.tsx` (Line 50)
- **Purpose:** Video thumbnail before click
- **Recommendation:** Replace with actual YouTube video thumbnail

#### 3. Product Showcase Images
- **Location:** `components/product-showcase-section.tsx`
- **Count:** Multiple product showcase images
- **Recommendation:** Replace with actual product screenshots

## Emoji Usage (No Changes Needed)

The following sections use emoji instead of images (intentional design choice):

1. **About Section** - 🏥 hospital emoji
2. **Team Section** - 👨‍💼 👩‍💻 👨‍⚕️ 👩‍🔬 team member emojis
3. **Partners Section** - 🏥 ⚕️ 🩺 🔬 📱 💊 partner icons
4. **Vision Section** - 💡 🌍 🚀 ✨ vision icons

## Optimization Guidelines

### Image Format
- **Recommended:** WebP (best compression)
- **Fallback:** JPEG (wider compatibility)
- **Avoid:** PNG for photos (larger file size)

### Image Sizes
```
Mobile (375px):     100% width, max 375px
Tablet (768px):     100% width, max 768px
Desktop (1024px+):  Optimized for 1024px+
```

### Recommended Image Dimensions
- **Hero Banner:** 1200x600px (16:9 aspect ratio)
- **Card Images:** 400x300px (4:3 aspect ratio)
- **Logo/Avatar:** 200x200px (1:1 aspect ratio)

### Optimization Checklist
- [ ] Compress all images (use TinyPNG, ImageOptim)
- [ ] Use responsive images with `srcset`
- [ ] Set explicit width/height to prevent layout shift
- [ ] Use `loading="lazy"` for below-fold images
- [ ] Add descriptive `alt` text for accessibility

## Video Integration

### YouTube Embedded Video (Hero Section)
- **Current:** https://www.youtube.com/embed/dQw4w9WgXcQ
- **Location:** `components/hero-section.tsx` (Line 130)
- **Format:** Embedded iframe
- **Features:** Autoplay=0, controls=1, modestbranding=1
- **Replacement:** Update `src` URL to your actual demo video

**To Replace:**
1. Get your YouTube video ID
2. Replace `dQw4w9WgXcQ` in the URL
3. New URL: `https://www.youtube.com/embed/{YOUR_VIDEO_ID}`

## Custom Image Setup Instructions

### For Dashboard/Product Screenshots
```bash
# Optimal naming convention:
dashboard-1.webp
dashboard-2.webp
features-grid.webp
```

### For Team/About Images
```bash
# Optimal naming convention:
team-member-1.webp
team-member-2.webp
office-photo.webp
```

### For Partner Logos
```bash
# Optimal naming convention:
partner-logo-1.webp
partner-logo-2.webp
```

## Image Paths in Project
```
website/
├── public/
│   ├── images/
│   │   ├── dashboard/
│   │   ├── team/
│   │   ├── partners/
│   │   └── products/
│   └── favicon.ico
├── components/
│   ├── hero-section.tsx
│   ├── demo-video-section.tsx
│   └── ...
```

## Accessibility Requirements

All images must have:
- ✅ Descriptive `alt` text
- ✅ Proper `title` attribute (optional)
- ✅ Semantic HTML structure

**Example:**
```jsx
<img 
  src="/images/dashboard.webp"
  alt="AlbinoLabs dashboard showing patient management interface"
  title="Dashboard Interface"
  width={1200}
  height={600}
  loading="lazy"
/>
```

## Performance Metrics

### Current Setup
- Uses external Pexels images (CDN-delivered)
- Fast loading with `?auto=compress` parameter
- Responsive image scaling

### Optimization Opportunities
- [ ] Move to local `/public/images` folder
- [ ] Use Next.js `Image` component (auto-optimization)
- [ ] Implement responsive images with `srcset`
- [ ] Add WebP format with JPEG fallback
- [ ] Lazy load below-the-fold images

## File Size Reference
```
Recommended maximum sizes:
- Hero image: 200-300 KB
- Card image: 50-100 KB
- Thumbnail: 30-50 KB
- Avatar: 20-30 KB
```

## Next Steps

1. **Gather custom images** from your brand/product
2. **Optimize for web** using compression tools
3. **Update image URLs** in component files
4. **Test responsiveness** on all devices
5. **Monitor page speed** using Lighthouse
6. **Replace Pexels images** with branded content

## Tools for Image Optimization
- **TinyPNG:** https://tinypng.com (compression)
- **ImageOptim:** https://imageoptim.com (local optimization)
- **Squoosh:** https://squoosh.app (Google's tool)
- **WebP Converter:** Online WebP converters
- **Lighthouse:** Built into Chrome DevTools

## Related Files
- Hero Section: `components/hero-section.tsx`
- Demo Video: `components/demo-video-section.tsx`
- Product Showcase: `components/product-showcase-section.tsx`
- About Section: `components/about-section.tsx`
- Team Section: `components/team-section.tsx`
