# AlbinoLabs Website - Deployment Guide

**Status**: Feature-complete, ready for production launch

---

## 🚀 PRE-DEPLOYMENT CHECKLIST

### 1. Assets Preparation
- [ ] **Screenshots** (4 required) — Place in `public/screenshots/`:
  - `dashboard-appointment.png` (1920x1080px, WebP/PNG)
  - `consultation-emr.png` (1920x1080px, WebP/PNG)
  - `pharmacy-operations.png` (1920x1080px, WebP/PNG)
  - `patient-records.png` (1920x1080px, WebP/PNG)

- [ ] **Demo Video** — Upload to YouTube/Vimeo and get embed URL
  - 2-3 minute product walkthrough
  - Format: YouTube embed: `https://www.youtube.com/embed/VIDEO_ID?autoplay=1&rel=0&modestbranding=1`
  - Or Vimeo: `https://player.vimeo.com/video/VIDEO_ID?autoplay=1`

### 2. Analytics Setup
- [ ] Google Analytics 4 account created
- [ ] GA4 Measurement ID obtained (format: `G_XXXXXXXXXX`)
- [ ] Add to `.env.local`: `NEXT_PUBLIC_GA_ID=G_XXXXXXXXXX`

### 3. Environment Configuration
- [ ] Copy `.env.example` → `.env.local`
- [ ] Fill in all required variables:
  - `NEXT_PUBLIC_GA_ID` (Google Analytics)
  - `NEXT_PUBLIC_DEMO_VIDEO_URL` (YouTube/Vimeo)
  - `NEXT_PUBLIC_APP_URL` (production domain)
  - `NEXT_PUBLIC_API_URL` (API endpoint)

### 4. Contact Form Integration
- [ ] Set up form submission backend (Google Sheets or API)
- [ ] Test form at `/api/submit-demo-booking` endpoint
- [ ] Verify confirmation emails work

### 5. SEO & Meta Tags
- [ ] Update site metadata in `app/layout.tsx`:
  - Title
  - Description
  - Open Graph images
  - Twitter card
- [ ] Add favicon to `public/`
- [ ] Verify sitemap auto-generation

### 6. Performance & Security
- [ ] Run Lighthouse audit (aim for 90+)
- [ ] Enable GZIP compression on server
- [ ] Set up Security Headers:
  - Content-Security-Policy
  - X-Frame-Options: DENY
  - X-Content-Type-Options: nosniff
  - Strict-Transport-Security
- [ ] Add robots.txt
- [ ] Add sitemap.xml

### 7. Testing
- [ ] **Desktop**: Test on Chrome, Firefox, Safari, Edge
- [ ] **Mobile**: Test on iOS (Safari) and Android (Chrome)
- [ ] **Forms**: Test all CTAs and forms
- [ ] **Video**: Test video modal playback
- [ ] **Analytics**: Verify events are tracked
- [ ] **Performance**: Check Core Web Vitals

---

## 📦 DEPLOYMENT PLATFORMS

### Option A: Vercel (Recommended for Next.js)
```bash
# 1. Push code to GitHub
git push origin main

# 2. Create Vercel project at vercel.com
# 3. Connect GitHub repository
# 4. Set environment variables in Vercel dashboard
# 5. Deploy automatically on push to main

# Environment variables to set:
# NEXT_PUBLIC_GA_ID
# NEXT_PUBLIC_DEMO_VIDEO_URL
# NEXT_PUBLIC_APP_URL
# NEXT_PUBLIC_API_URL
```

### Option B: AWS Amplify
```bash
# 1. Install Amplify CLI
npm install -g @aws-amplify/cli

# 2. Initialize Amplify
amplify init

# 3. Add hosting
amplify add hosting

# 4. Deploy
amplify publish
```

### Option C: Docker + Any Cloud
```bash
# Build Docker image
docker build -t albinolabs-website .

# Push to container registry
docker push your-registry/albinolabs-website:latest

# Deploy to cloud (AWS ECS, GCP Cloud Run, Azure Container Instances, etc.)
```

---

## 📝 BUILD & DEPLOYMENT STEPS

### Local Build Testing
```bash
# Install dependencies
npm install

# Build for production
npm run build

# Start production server
npm start

# Test at http://localhost:3000
```

### Environment Variables

**For Development** (`.env.local`):
```
NEXT_PUBLIC_GA_ID=G_XXXXXXXXXX
NEXT_PUBLIC_DEMO_VIDEO_URL=https://www.youtube.com/embed/VIDEO_ID
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_API_URL=http://localhost:3001/api
NEXT_PUBLIC_DEMO_MODE=false
```

**For Production** (set in hosting platform):
```
NEXT_PUBLIC_GA_ID=G_XXXXXXXXXX
NEXT_PUBLIC_DEMO_VIDEO_URL=https://www.youtube.com/embed/VIDEO_ID
NEXT_PUBLIC_APP_URL=https://albinolabs.com
NEXT_PUBLIC_API_URL=https://app.albinolabs.com/api
NEXT_PUBLIC_DEMO_MODE=false
```

---

## 🎯 POST-DEPLOYMENT VERIFICATION

### 1. Check Site Health
- [ ] Site loads on desktop and mobile
- [ ] All images render (screenshots)
- [ ] Video modal plays
- [ ] Forms submit successfully
- [ ] No console errors or warnings

### 2. Verify Analytics
- [ ] Google Analytics dashboard shows traffic
- [ ] Page views recorded correctly
- [ ] CTA clicks tracked
- [ ] Form submissions tracked

### 3. SEO Verification
- [ ] Meta tags render correctly (check View Page Source)
- [ ] Schema.org markup present
- [ ] Sitemap.xml accessible
- [ ] robots.txt configured
- [ ] Open Graph images preview correctly

### 4. Performance Check
```bash
# Run Lighthouse via Chrome DevTools
# Aim for scores:
# - Performance: 90+
# - Accessibility: 90+
# - Best Practices: 90+
# - SEO: 95+
```

### 5. Monitoring Setup
- [ ] Set up uptime monitoring (Pingdom, UptimeRobot)
- [ ] Configure error tracking (Sentry)
- [ ] Set up log aggregation
- [ ] Monitor Core Web Vitals

---

## 🔄 CONTINUOUS DEPLOYMENT

### GitHub Actions Workflow
```yaml
# .github/workflows/deploy.yml
name: Deploy to Production

on:
  push:
    branches:
      - main

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '20'
      - run: npm ci
      - run: npm run build
      - run: npm run lint
      - name: Deploy to Vercel
        uses: vercel/action@master
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-args: '--prod'
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
```

---

## 🔐 SECURITY CHECKLIST

- [ ] HTTPS enabled (enforced on site)
- [ ] Security headers configured
- [ ] Content-Security-Policy set
- [ ] No secrets in code or environment
- [ ] Dependencies audited (npm audit)
- [ ] CORS configured correctly
- [ ] Rate limiting on form submissions
- [ ] DDoS protection enabled (Cloudflare, AWS Shield)

---

## 📊 MONITORING & MAINTENANCE

### Real-time Monitoring
- **Uptime**: Pingdom or UptimeRobot
- **Errors**: Sentry or LogRocket
- **Performance**: Vercel Analytics or Google Analytics
- **User Behavior**: Hotjar or Clarity

### Regular Maintenance
- [ ] Update dependencies weekly
- [ ] Review analytics reports weekly
- [ ] Check error logs daily
- [ ] Respond to support inquiries within 24 hours
- [ ] Review Core Web Vitals monthly
- [ ] Security audit monthly

---

## 🚨 ROLLBACK PROCEDURE

If deployment fails:

### Vercel
```bash
# Automatic: Previous version available in Vercel dashboard
# Manual: Deploy from a previous commit
git revert HEAD
git push origin main
```

### Docker
```bash
# Revert to previous image
docker run -p 3000:3000 your-registry/albinolabs-website:previous-version
```

---

## 📞 SUPPORT & ESCALATION

### Before Going Live
- [ ] Test all contact forms
- [ ] Set up email notifications
- [ ] Brief support team on new website
- [ ] Document API changes

### After Going Live
- Monitor for issues 24/7 for first week
- Have rollback plan ready
- Keep team on standby

---

## 🎉 LAUNCH CHECKLIST

**Day Before:**
- [ ] Final QA review
- [ ] Backup of current site
- [ ] Notify team of deployment time
- [ ] Prepare rollback procedure

**Day Of:**
- [ ] Deploy to staging first
- [ ] Run full QA on staging
- [ ] Deploy to production
- [ ] Monitor for 1 hour
- [ ] Verify analytics tracking
- [ ] Check error logs

**Day After:**
- [ ] Review analytics
- [ ] Check support tickets
- [ ] Monitor performance metrics
- [ ] Document any issues

---

## 📚 USEFUL RESOURCES

- [Next.js Deployment Docs](https://nextjs.org/docs/deployment/vercel)
- [Vercel Docs](https://vercel.com/docs)
- [Core Web Vitals Guide](https://web.dev/vitals/)
- [SEO Starter Guide](https://developers.google.com/search/docs)

---

**Status**: Ready for launch ✅
**Last Updated**: 2026-06-06
