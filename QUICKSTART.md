# Zap Wellness - Quick Start Checklist

## For Local Testing (5 minutes)

```bash
# 1. Navigate to project
cd zapwellness-landing

# 2. Install dependencies
npm install

# 3. Start dev server
npm run dev

# 4. Open http://localhost:3000
# You should see the landing page

# 5. Test WhatsApp link
# Click "Message Us on WhatsApp" - should open wa.me
```

## For Production Deployment (10 minutes)

### Step 1: Prepare GitHub
```bash
# Initialize git repo (if not already)
git init
git add .
git commit -m "Initial zapwellness landing page"

# Create repo on GitHub.com and push
git remote add origin https://github.com/YOUR_USERNAME/zapwellness-landing.git
git branch -M main
git push -u origin main
```

### Step 2: Deploy to Vercel
1. Go to https://vercel.com/signup (create free account)
2. Connect your GitHub account
3. Click "Add New" > "Project"
4. Select your zapwellness-landing repo
5. Vercel auto-configures - click "Deploy"
6. Wait 1-2 minutes for deployment
7. You get a temporary URL (zapwellness-landing.vercel.app)

### Step 3: Add Custom Domain
1. Go to your Vercel project dashboard
2. Click "Settings" > "Domains"
3. Enter "zapwellness.club"
4. Vercel shows DNS records to add
5. Go to your domain registrar (GoDaddy, Namecheap, etc.)
6. Add the DNS records Vercel provides
7. Wait 5-48 hours for DNS propagation
8. Your site is live at zapwellness.club with HTTPS

## Deployed! What Now?

- Visit your live site
- Test the WhatsApp link on mobile and desktop
- Share the link: https://zapwellness.club
- Monitor analytics in Vercel dashboard

## Make Changes Later

1. Edit files locally (e.g., /app/page.jsx)
2. Commit: `git commit -am "Update copy"`
3. Push: `git push origin main`
4. Vercel auto-deploys in 1-2 minutes
5. Changes live automatically

## Troubleshooting

**Domain still shows Vercel placeholder after DNS update:**
- DNS can take up to 48 hours
- Check Vercel dashboard > Domains for status
- Sometimes need to wait and refresh

**WhatsApp link doesn't open:**
- Requires WhatsApp app installed
- Works on phone, desktop opens web.whatsapp.com
- Try on different device if unsure

**Local site won't start:**
- Make sure Node.js 18+ installed: `node --version`
- Delete node_modules: `rm -rf node_modules`
- Reinstall: `npm install`
- Try again: `npm run dev`

## Support Docs

- **Next.js:** https://nextjs.org/docs
- **Vercel:** https://vercel.com/docs
- **Tailwind:** https://tailwindcss.com/docs

## Key File Quick Reference

| File | Purpose |
|------|---------|
| `/app/page.jsx` | Main landing page - edit copy here |
| `/app/layout.jsx` | SEO metadata and page title |
| `/app/globals.css` | Global styles |
| `/package.json` | Dependencies and scripts |
| `vercel.json` | Vercel deployment config |

## Cost

- Vercel hosting: FREE
- Custom domain: Already owned (zapwellness.club)
- SSL/HTTPS: FREE (auto from Vercel)
- CDN/Scaling: FREE

**Total cost to launch: $0**

---

You're ready to deploy! Follow steps 1-3 above and you'll have a live site in 15 minutes.
