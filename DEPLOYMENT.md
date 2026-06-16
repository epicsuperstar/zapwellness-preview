# Zap Wellness Landing Page - Deployment Guide

## Overview
This is a Next.js landing page for zapwellness.club, optimized for Vercel deployment. It requires no backend, database, or signup forms - just a clean value proposition with direct WhatsApp integration.

## Local Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run development server:**
   ```bash
   npm run dev
   ```
   Visit http://localhost:3000

3. **Build for production:**
   ```bash
   npm run build
   npm start
   ```

## Deployment Options

### Option 1: Deploy with Custom Domain (zapwellness.club)
**Recommended for final production.**

Prerequisites:
- Vercel account (free)
- Domain ownership verified in Vercel

Steps:
1. Push this repo to GitHub (create a private or public repo)
2. Go to [vercel.com](https://vercel.com) and connect your GitHub account
3. Click "Add New" > "Project" and import this repository
4. Vercel will auto-detect Next.js and configure build settings
5. In Project Settings > Domains, add zapwellness.club
6. Follow DNS configuration steps provided by Vercel to point your domain
7. Vercel will auto-generate SSL certificates (HTTPS enabled)

Deployment will trigger automatically on each GitHub push.

### Option 2: Deploy to Vercel Subdomain (Temporary/Testing)
**Good for testing before custom domain is ready.**

Steps:
1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` from the project directory
3. Follow prompts to link your Vercel account
4. Your site will deploy to a temporary URL like: `zapwellness-landing.vercel.app`
5. Later, you can add the custom domain in Vercel dashboard

### Option 3: Deploy Without Git (Quick Start)
```bash
npm i -g vercel
vercel --prod
```
Vercel will deploy directly without needing a GitHub repo.

## Post-Deployment Checklist

- [ ] Site loads without errors
- [ ] WhatsApp link (wa.me/+6594767594) works on mobile and desktop
- [ ] Page is mobile responsive (test on iPhone and Android)
- [ ] Page loads quickly (Vercel provides free CDN)
- [ ] Custom domain is active and HTTPS is working
- [ ] Check Vercel Analytics for performance metrics

## Configuration

All configuration is in `vercel.json` and `next.config.js`. No environment variables needed for this landing page.

## Making Changes

1. Edit `/app/page.jsx` for main content
2. Edit `/app/globals.css` for global styles
3. Commit to GitHub
4. Vercel automatically redeploys (within 1-2 minutes)

## File Structure

```
zapwellness-landing/
├── app/
│   ├── page.jsx              # Main landing page
│   ├── layout.jsx            # Root layout & metadata
│   └── globals.css           # Global Tailwind styles
├── public/                   # Static assets (if needed)
├── package.json             # Dependencies & scripts
├── next.config.js           # Next.js configuration
├── tailwind.config.js       # Tailwind CSS configuration
├── postcss.config.js        # PostCSS configuration
├── vercel.json              # Vercel deployment config
└── .gitignore
```

## Performance Notes

- Page is fully static (no database, no API calls beyond WhatsApp link)
- Vercel CDN caches HTML globally
- Lighthouse score should be 95+
- First Contentful Paint (FCP) < 1.5s

## Troubleshooting

**Site not loading after custom domain setup:**
- DNS propagation can take up to 48 hours
- Check Vercel dashboard > Domains > pending status

**WhatsApp link not working on mobile:**
- WhatsApp must be installed on device
- WhatsApp Business account is optional
- wa.me works with any WhatsApp number

**Build fails:**
- Ensure Node.js 18+ is used
- Delete `node_modules` and run `npm install` again
- Check Vercel logs in dashboard

## Support

For Vercel-specific issues, see: https://vercel.com/docs
For Next.js issues, see: https://nextjs.org/docs
