# Quick Start: Deploy Your Planner in 5 Minutes

## The Fastest Way: Vercel (Recommended)

### Step 1: Export from Manus
1. Open the Management UI → **More (⋯)** → **GitHub**
2. Create a new GitHub repository (e.g., `high-performance-planner`)
3. Manus will push your code to GitHub automatically

### Step 2: Deploy to Vercel
1. Go to [vercel.com](https://vercel.com)
2. Click **Add New → Project**
3. Select your GitHub repository
4. Click **Deploy**
5. **Done!** Your app is live at `your-project.vercel.app`

**Total time:** 5 minutes  
**Cost:** Free  
**Includes:** HTTPS, auto-scaling, CDN, analytics

---

## Alternative: Netlify (Also Free & Easy)

1. Go to [netlify.com](https://netlify.com)
2. Click **Add new site → Import an existing project**
3. Connect GitHub and select your repository
4. Build settings:
   - Build command: `pnpm build`
   - Publish directory: `dist`
5. Click **Deploy**

**Total time:** 5 minutes  
**Cost:** Free

---

## Local Development (Before Deploying)

Want to test locally first?

```bash
# Download from Manus Management UI → More → Download as ZIP
unzip high-performance-planner.zip
cd high-performance-planner

# Install dependencies
pnpm install

# Start dev server
pnpm dev

# Open http://localhost:5173
```

---

## What You Get

✅ **Fully functional planner** with:
- Daily schedule tracking
- Real-time current/next activity highlighting
- Meditation & Islamic study streak counters
- Weekly progress visualization
- Color-coded activity categories
- Local data persistence (no login needed)

✅ **Production-ready** with:
- HTTPS/SSL
- Global CDN
- Auto-scaling
- Analytics dashboard

✅ **Your own domain** (optional):
- Vercel: Connect custom domain in Settings
- Netlify: Connect custom domain in Domain settings

---

## After Deployment

### Share Your Planner
Send the link to anyone: `https://your-project.vercel.app`

### Monitor Performance
- Vercel: Dashboard shows analytics, deployments, errors
- Netlify: Similar dashboard with build logs and performance

### Make Updates
1. Edit code locally or in GitHub
2. Push to GitHub
3. Vercel/Netlify auto-deploys (usually in <1 minute)

---

## Scaling Later

When you're ready to add features like:
- User accounts (save across devices)
- Real-time sync
- Backend API
- Database

See `DEPLOYMENT_GUIDE.md` for advanced options.

---

## Troubleshooting

**"pnpm not found"**
```bash
npm install -g pnpm
```

**Build fails**
```bash
pnpm install
pnpm build
```

**Need to download code?**
- Management UI → More (⋯) → Download as ZIP

---

## That's It!

Your high-performance planner is now live on the internet. 🚀

Next steps:
1. Test it on your phone/tablet
2. Start tracking your routine
3. Build your meditation and study streaks
4. Share with accountability partners
