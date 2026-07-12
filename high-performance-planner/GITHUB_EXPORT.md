# Exporting to GitHub & Deploying

## Method 1: Export Directly from Manus (Easiest)

### Step 1: Create GitHub Repository
1. Go to [github.com/new](https://github.com/new)
2. Repository name: `high-performance-planner`
3. Description: "Interactive planner for tracking high-performance routines"
4. Make it **Public** (required for free deployment)
5. Click **Create repository**

### Step 2: Export from Manus
1. Open your Manus project → Management UI
2. Click **More (⋯)** → **GitHub**
3. Select your GitHub account
4. Choose the repository you just created
5. Click **Export**
6. Manus will push your code to GitHub automatically

### Step 3: Verify on GitHub
1. Go to your GitHub repository
2. You should see all your code files
3. You're ready to deploy!

---

## Method 2: Manual Export (If Direct Export Doesn't Work)

### Step 1: Download Project
1. Management UI → **More (⋯)** → **Download as ZIP**
2. Extract the ZIP file

### Step 2: Initialize Git
```bash
cd high-performance-planner
git init
git add .
git commit -m "Initial commit: High-performance planner with streak tracking"
```

### Step 3: Push to GitHub
```bash
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/high-performance-planner.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your actual GitHub username.

---

## After Exporting to GitHub

### Deploy to Vercel
1. Go to [vercel.com](https://vercel.com)
2. Click **Add New → Project**
3. Click **Import Git Repository**
4. Paste your GitHub repository URL
5. Click **Import**
6. Vercel auto-detects settings and deploys
7. Your app is live! 🎉

### Deploy to Netlify
1. Go to [netlify.com](https://netlify.com)
2. Click **Add new site → Import an existing project**
3. Click **GitHub**
4. Select your repository
5. Build settings:
   - Build command: `pnpm build`
   - Publish directory: `dist`
6. Click **Deploy site**

---

## Keeping GitHub Updated

After exporting, you can continue making changes:

### If you edit in Manus
1. Download the latest version from Manus
2. Commit and push to GitHub:
   ```bash
   git add .
   git commit -m "Update: Added new features"
   git push
   ```

### If you edit on GitHub
1. Clone locally:
   ```bash
   git clone https://github.com/YOUR_USERNAME/high-performance-planner.git
   cd high-performance-planner
   ```
2. Make changes
3. Push:
   ```bash
   git add .
   git commit -m "Your changes"
   git push
   ```

---

## GitHub Repository Structure

After export, your repository will contain:

```
high-performance-planner/
├── client/                 # React frontend
│   ├── src/
│   │   ├── pages/         # Page components
│   │   ├── components/    # UI components
│   │   ├── hooks/         # Custom hooks (streak tracking, time detection)
│   │   ├── lib/           # Utilities (schedule data)
│   │   └── index.css      # Global styles
│   └── public/            # Static files
├── server/                # Express backend (for future use)
├── package.json           # Dependencies
├── pnpm-lock.yaml         # Lock file
├── vite.config.ts         # Vite configuration
├── DEPLOYMENT_GUIDE.md    # Full deployment guide
├── QUICK_START.md         # Quick start guide
└── README.md              # Project documentation
```

---

## Useful GitHub Features

### Add a README Badge
Show your deployment status in your README:

```markdown
# High-Performance Planner

[![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black)](https://your-project.vercel.app)

[Live Demo](https://your-project.vercel.app)
```

### Enable GitHub Pages (Optional)
1. Go to Settings → Pages
2. Select `main` branch and `/root` folder
3. GitHub will host a static site (though Vercel is better)

### Add Collaborators
1. Settings → Collaborators
2. Add team members to work together

---

## Troubleshooting

**"Repository not found"**
- Make sure you created the repository on GitHub first
- Check the URL is correct

**"Permission denied"**
- Make sure you have push access to the repository
- Check your GitHub SSH keys are set up

**Deployment fails after push**
- Check Vercel/Netlify build logs
- Make sure `pnpm build` works locally first

---

## Next Steps

1. ✅ Export to GitHub
2. ✅ Deploy to Vercel/Netlify
3. ✅ Share your live link
4. 📊 Monitor analytics
5. 🚀 Plan scaling (add backend, database, user accounts)

See `DEPLOYMENT_GUIDE.md` for advanced deployment options.
