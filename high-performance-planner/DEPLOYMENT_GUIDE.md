# High-Performance Planner: Deployment Guide

This guide explains how to export and self-host your planner outside of Manus before scaling to production.

## Option 1: Export from Manus (Recommended for Quick Start)

### Step 1: Download the Project
1. Go to the Management UI → **More menu (⋯)** → **Download as ZIP**
2. Extract the ZIP file to your local machine
3. Navigate to the project directory: `cd high-performance-planner`

### Step 2: Install Dependencies
```bash
pnpm install
# or
npm install
# or
yarn install
```

### Step 3: Build for Production
```bash
pnpm build
# This creates a `dist/` folder with your production-ready app
```

### Step 4: Test Locally
```bash
pnpm preview
# Opens the app at http://localhost:4173
```

---

## Option 2: Deploy to Free Hosting Services

### Vercel (Recommended - Zero Config)
Vercel is the easiest option for static sites and has a generous free tier.

**Steps:**
1. Push your code to GitHub (if not already done)
2. Go to [vercel.com](https://vercel.com) and sign up
3. Click **Add New → Project**
4. Import your GitHub repository
5. Vercel auto-detects it's a Vite project and deploys automatically
6. Your app is live at `your-project.vercel.app`

**Cost:** Free tier includes 100GB bandwidth/month, unlimited deployments

---

### Netlify (Alternative)
Similar to Vercel, Netlify is excellent for static sites.

**Steps:**
1. Push your code to GitHub
2. Go to [netlify.com](https://netlify.com) and sign up
3. Click **Add new site → Import an existing project**
4. Connect GitHub and select your repository
5. Build settings:
   - Build command: `pnpm build`
   - Publish directory: `dist`
6. Deploy

**Cost:** Free tier includes 300 minutes/month build time, unlimited deployments

---

### GitHub Pages (Free, but Limited)
Good for personal projects, but requires extra build steps.

**Steps:**
1. Create a GitHub repository named `username.github.io`
2. Push your code to the repository
3. Update `vite.config.ts` to set the base path:
   ```typescript
   export default defineConfig({
     base: '/',  // or '/repository-name/' if using a project repo
     // ... rest of config
   })
   ```
4. Create `.github/workflows/deploy.yml`:
   ```yaml
   name: Deploy
   on:
     push:
       branches: [main]
   jobs:
     build-and-deploy:
       runs-on: ubuntu-latest
       steps:
         - uses: actions/checkout@v3
         - uses: pnpm/action-setup@v2
         - uses: actions/setup-node@v3
           with:
             node-version: '18'
             cache: 'pnpm'
         - run: pnpm install
         - run: pnpm build
         - uses: peaceiris/actions-gh-pages@v3
           with:
             github_token: ${{ secrets.GITHUB_TOKEN }}
             publish_dir: ./dist
   ```
5. Push to GitHub; the workflow automatically builds and deploys

**Cost:** Free

---

## Option 3: Self-Host on Your Own Server

### Using Node.js + Express (Recommended)

**Prerequisites:**
- Node.js 18+ installed
- A server (DigitalOcean, Linode, AWS EC2, etc.)

**Steps:**

1. **Build the project:**
   ```bash
   pnpm build
   ```

2. **Upload to your server:**
   ```bash
   scp -r dist/ user@your-server.com:/var/www/planner/
   scp -r server/ user@your-server.com:/var/www/planner/
   scp package.json user@your-server.com:/var/www/planner/
   scp pnpm-lock.yaml user@your-server.com:/var/www/planner/
   ```

3. **On your server, install and start:**
   ```bash
   cd /var/www/planner
   pnpm install --prod
   npm run start
   ```

4. **Use a process manager (PM2) to keep it running:**
   ```bash
   npm install -g pm2
   pm2 start "npm run start" --name "planner"
   pm2 save
   pm2 startup
   ```

5. **Set up Nginx as a reverse proxy:**
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;

       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

6. **Enable HTTPS with Let's Encrypt:**
   ```bash
   sudo apt install certbot python3-certbot-nginx
   sudo certbot --nginx -d your-domain.com
   ```

---

### Using Docker (Advanced)

Create a `Dockerfile`:
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package.json pnpm-lock.yaml ./
RUN npm install -g pnpm && pnpm install --prod

COPY dist/ ./dist/
COPY server/ ./server/

EXPOSE 3000

CMD ["npm", "run", "start"]
```

Build and run:
```bash
docker build -t planner .
docker run -p 3000:3000 planner
```

---

## Option 4: Deploy to Low-Cost VPS Services

### DigitalOcean App Platform
- **Cost:** $5-12/month
- **Setup:** Connect GitHub, select Node.js runtime, auto-deploys on push
- **Docs:** [DigitalOcean App Platform](https://www.digitalocean.com/products/app-platform)

### Railway.app
- **Cost:** $5/month credit, then pay-as-you-go (~$0.50/month for low traffic)
- **Setup:** Connect GitHub, Railway auto-detects and deploys
- **Docs:** [Railway](https://railway.app)

### Render
- **Cost:** Free tier available, paid from $7/month
- **Setup:** Connect GitHub, auto-deploys
- **Docs:** [Render](https://render.com)

---

## Comparison Table

| Service | Cost | Setup Time | Scalability | Best For |
|---------|------|-----------|-------------|----------|
| Vercel | Free | 5 min | Excellent | Quick start, hobby projects |
| Netlify | Free | 5 min | Excellent | Quick start, hobby projects |
| GitHub Pages | Free | 15 min | Limited | Personal projects, portfolios |
| DigitalOcean App | $5-12/mo | 10 min | Good | Small apps, learning |
| Railway | $5/mo | 5 min | Excellent | Hobby to small production |
| Render | Free-$7/mo | 5 min | Good | Flexible scaling |
| Self-hosted VPS | $3-10/mo | 30 min | Good | Full control, learning |

---

## Local Development Setup

To run the planner locally for development:

```bash
# Install dependencies
pnpm install

# Start dev server
pnpm dev

# Open http://localhost:5173 in your browser
```

The dev server includes hot-reload, so changes appear instantly.

---

## Environment Variables

The planner uses browser-based storage (localStorage) for streak tracking, so no backend environment variables are needed for basic functionality.

If you later add backend features (database, API), create a `.env.local` file:
```env
VITE_API_URL=https://your-api.com
VITE_APP_ID=your-app-id
```

---

## Scaling Considerations

### When to Upgrade from Static Hosting

Move to a backend when you need:
- **User accounts** (save progress across devices)
- **Real-time sync** (multiple devices updating simultaneously)
- **Data persistence** (beyond browser localStorage)
- **Analytics** (track user behavior)

### Recommended Stack for Scaling

- **Frontend:** React + Vite (already built)
- **Backend:** Node.js + Express or Python + FastAPI
- **Database:** PostgreSQL or MongoDB
- **Hosting:** AWS, Google Cloud, or DigitalOcean
- **CDN:** Cloudflare (free tier available)

---

## Quick Start Checklist

- [ ] Download project from Manus
- [ ] Run `pnpm install`
- [ ] Test locally with `pnpm dev`
- [ ] Build with `pnpm build`
- [ ] Choose a hosting service (Vercel recommended)
- [ ] Deploy and test in production
- [ ] Set up custom domain (optional)
- [ ] Monitor performance and user feedback

---

## Support & Troubleshooting

**Build fails with "pnpm not found":**
```bash
npm install -g pnpm
pnpm install
```

**Port 3000 already in use:**
```bash
pnpm dev --port 3001
```

**Streak data not persisting:**
- Check browser's localStorage is enabled
- Ensure you're using the same browser/device
- Clear browser cache if issues persist

**Need help?**
- Check Vite docs: https://vitejs.dev
- React docs: https://react.dev
- Deployment service docs (Vercel, Netlify, etc.)

---

## Next Steps After Deployment

1. **Monitor performance** — Use your hosting service's analytics
2. **Gather user feedback** — Add a simple feedback form
3. **Plan scaling** — When you're ready, add a backend for user accounts and data sync
4. **Optimize** — Use Lighthouse to audit performance
5. **Automate** — Set up CI/CD for automatic deployments on code push
