# Simple Deployment Guide: From Manus to Live Website

## The Confusion Explained

**GitHub connected in Manus** ≠ **Your code on GitHub**

Here's what's happening:

- **Manus GitHub connection**: Allows Manus to *manage* your project (optional feature)
- **Your code on GitHub**: Where your actual code lives so you can deploy it anywhere

Think of it like this:
- Manus = Your project workspace (like Google Drive)
- GitHub = Your code repository (like backing up to a USB drive)
- Vercel = Where your website actually lives (like publishing to the internet)

---

## The Simple 3-Step Process

### Step 1: Download Your Code from Manus

**Why?** You need the actual files to deploy them.

1. Open your Manus project
2. Click **Management UI** (right panel icon)
3. Click **More (⋯)** in the top right
4. Click **Download as ZIP**
5. Extract the ZIP file to your computer
6. You now have all your code locally

---

### Step 2: Upload to GitHub (Your Own Repository)

**Why?** GitHub is where deployment services (Vercel, Netlify) look for code.

#### Option A: Using GitHub Website (Easiest)

1. Go to [github.com](https://github.com)
2. Click **+** → **New repository**
3. Name it: `high-performance-planner`
4. Click **Create repository**
5. You'll see instructions like:
   ```
   …or push an existing repository from the command line
   ```
6. Copy those commands and run them in your terminal:
   ```bash
   # Navigate to your extracted folder
   cd high-performance-planner
   
   # Initialize git
   git init
   
   # Add all files
   git add .
   
   # Create first commit
   git commit -m "Initial commit"
   
   # Add remote (paste the command GitHub shows)
   git remote add origin https://github.com/YOUR_USERNAME/high-performance-planner.git
   
   # Push to GitHub
   git branch -M main
   git push -u origin main
   ```

**Replace `YOUR_USERNAME` with your actual GitHub username.**

#### Option B: Using GitHub Desktop (Graphical)

If you don't want to use terminal:

1. Download [GitHub Desktop](https://desktop.github.com)
2. Sign in with your GitHub account
3. Click **File** → **New Repository**
4. Name: `high-performance-planner`
5. Local path: Select your extracted folder
6. Click **Create Repository**
7. Click **Publish repository**
8. Your code is now on GitHub!

---

### Step 3: Deploy to Vercel

**Why?** Vercel hosts your website and makes it live on the internet.

1. Go to [vercel.com](https://vercel.com)
2. Click **Sign up** (use GitHub account)
3. Click **Add New** → **Project**
4. Click **Import Git Repository**
5. Paste your GitHub repository URL:
   ```
   https://github.com/YOUR_USERNAME/high-performance-planner
   ```
6. Click **Import**
7. Vercel auto-detects everything and shows a **Deploy** button
8. Click **Deploy**
9. Wait 1-2 minutes...
10. **Your website is live!** 🎉

You'll get a URL like: `https://high-performance-planner-abc123.vercel.app`

---

## Visual Flow

```
┌─────────────────────────────────────────────────────────────┐
│ Your Manus Project (in Manus workspace)                     │
└─────────────────────────────────────────────────────────────┘
                            ↓
                    Download as ZIP
                            ↓
┌─────────────────────────────────────────────────────────────┐
│ Your Computer (local files)                                 │
└─────────────────────────────────────────────────────────────┘
                            ↓
                    Push to GitHub
                            ↓
┌─────────────────────────────────────────────────────────────┐
│ GitHub Repository (your code backup)                        │
└─────────────────────────────────────────────────────────────┘
                            ↓
                  Deploy to Vercel
                            ↓
┌─────────────────────────────────────────────────────────────┐
│ Live Website (https://your-project.vercel.app)              │
└─────────────────────────────────────────────────────────────┘
```

---

## Important: GitHub Connection in Manus

The **GitHub connection in Manus** is different:

- It lets Manus *export* your project to GitHub automatically
- **But it's optional** — you don't need it to deploy
- You can do it manually instead (which is what we're doing)

**You have two choices:**

**Choice 1: Use Manus GitHub Export (Automatic)**
1. Management UI → **More (⋯)** → **GitHub**
2. Select your GitHub account
3. Create a new repository
4. Manus pushes your code to GitHub automatically
5. Then deploy from GitHub to Vercel (same Step 3 above)

**Choice 2: Manual Export (What I described above)**
1. Download ZIP from Manus
2. Push to GitHub manually using terminal or GitHub Desktop
3. Deploy to Vercel

**Both work the same!** Choose whichever is easier for you.

---

## Troubleshooting

### "I don't have Git installed"
Download from [git-scm.com](https://git-scm.com)

### "Terminal commands are confusing"
Use **GitHub Desktop** instead (graphical interface)

### "Vercel can't find my repository"
- Make sure your GitHub repository is **Public** (not Private)
- Make sure you pushed the code to GitHub (check github.com to see if files are there)

### "Deployment failed"
- Check Vercel's build logs (it shows what went wrong)
- Usually it's a missing dependency — run `pnpm install` locally first

### "I want to use Manus's GitHub export instead"
1. Management UI → **More (⋯)** → **GitHub**
2. Follow the prompts to connect your GitHub account
3. Select or create a repository
4. Manus will push your code automatically
5. Then deploy to Vercel

---

## After Deployment

### Your website is live!
- Share the URL: `https://your-project.vercel.app`
- It's accessible from any device, anywhere
- No login needed (data stored locally in browser)

### Making updates
1. Edit code locally or in Manus
2. Download latest version from Manus (if you edited there)
3. Push to GitHub:
   ```bash
   git add .
   git commit -m "Your changes"
   git push
   ```
4. Vercel auto-deploys (usually within 1 minute)

### Custom domain (optional)
1. Buy a domain (Vercel, Namecheap, GoDaddy, etc.)
2. In Vercel: Settings → Domains → Add your domain
3. Follow Vercel's DNS instructions
4. Your site is now at `https://yourdomain.com`

---

## Quick Checklist

- [ ] Download ZIP from Manus
- [ ] Extract to your computer
- [ ] Create GitHub repository
- [ ] Push code to GitHub (terminal or GitHub Desktop)
- [ ] Go to Vercel.com
- [ ] Import your GitHub repository
- [ ] Click Deploy
- [ ] Wait 1-2 minutes
- [ ] Your website is live! 🚀

---

## Need Help?

**Terminal commands confusing?**
→ Use GitHub Desktop (graphical)

**Don't know your GitHub username?**
→ Go to github.com, click your profile icon, see your username

**Vercel deployment failed?**
→ Check the build logs in Vercel dashboard (shows exact error)

**Want to use Manus GitHub export?**
→ Management UI → More → GitHub (Manus handles the push automatically)

---

## Summary

1. **Download** your code from Manus (ZIP)
2. **Upload** to GitHub (your own repository)
3. **Deploy** to Vercel (connects to GitHub automatically)
4. **Share** your live link!

That's it! Your planner is now live on the internet. 🎉
