# BRAIN App Deployment Guide

## Option 1: Vercel (Easiest & Free)
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel --prod`
3. Update Capacitor config: `url: 'https://your-app.vercel.app'`
4. Rebuild APK

## Option 2: Railway (Simple & Affordable)
1. Create account at railway.app
2. Connect your GitHub repository
3. Set environment variables:
   - SUPABASE_URL
   - SUPABASE_ANON_KEY
   - SUPABASE_SERVICE_KEY
4. Deploy automatically
5. Update Capacitor config with Railway URL

## Option 3: DigitalOcean (Full Control)
1. Create Droplet ($5/month)
2. Install Node.js and PM2
3. Clone your repository
4. Install dependencies: `npm install`
5. Build: `npm run build`
6. Start with PM2: `pm2 start npm --name "brain-app" -- start`
7. Setup Nginx for SSL
8. Update Capacitor config with your domain

## Option 4: AWS/Google Cloud (Enterprise)
1. Use AWS Amplify or Google Cloud Run
2. More complex but scalable
3. Good for large user bases

## Option 5: Static Hosting (Free)
1. Export as static site
2. Host on Netlify, GitHub Pages, or Cloudflare Pages
3. Limited functionality (no server-side features)

## Quick Start with Vercel:
```bash
# Install Vercel
npm i -g vercel

# Deploy
vercel --prod

# Update capacitor.config.ts
server: {
  url: 'https://your-brain-app.vercel.app',
  cleartext: false
}

# Rebuild APK
npx cap sync
cd android && ./gradlew assembleDebug
```
