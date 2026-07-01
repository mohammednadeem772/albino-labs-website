# Website Deployment Guide

Deploy AlbinoLabs website to Vercel.

## Step 1: Create Vercel Account

```
1. Go to https://vercel.com/signup
2. Click "Continue with GitHub"
3. Authorize
```

## Step 2: Deploy

```
1. Dashboard → "Add New" → "Project"
2. Import → Select: albino-labs-website
3. Framework: Vite (auto-detect)
4. Deploy
```

Vercel builds and deploys automatically.

## Step 3: Test

```
Visit: https://albino-labs-website-xxx.vercel.app

Check:
✓ Page loads
✓ Navigation works
✓ Forms work
✓ Responsive on mobile
```

## Automatic Deployments

```
1. Make changes locally
2. git push origin main
3. Vercel auto-deploys
```

## Monitor

```
Vercel dashboard → Deployments
See all past deployments and logs
```

## Custom Domain (Optional)

```
Vercel dashboard → Settings → Domains
Add your domain
Add DNS records
```

## Rollback

```
If something breaks:
1. Vercel → Deployments
2. Select previous version
3. Click "..." → "Redeploy"
```

---

**Last updated:** July 2026  
**Platform:** Vercel  
**Status:** ✅ Production Ready
