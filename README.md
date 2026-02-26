# Brand Discovery Form — Vercel Deployment Guide

## Deploy in 3 steps (no terminal needed)

### Step 1 — Push to GitHub
1. Go to https://github.com and create a new repository called `brand-discovery-form`
2. Upload all files from this folder into that repository
   - Click Add file → Upload files and drag everything in
   - Click Commit changes

### Step 2 — Connect to Vercel
1. Go to https://vercel.com and log in to your account
2. Click Add New → Project
3. Click Import next to your brand-discovery-form repository
4. Vercel auto-detects it as a Vite project — leave all settings as default
5. Click Deploy

### Step 3 — Get your live link
Vercel gives you a URL like: https://brand-discovery-form.vercel.app
Share that link with any client — works on desktop and mobile.

---

## Customise your URL
In Vercel → Project Settings → Domains:
- Change to something like brief.youragency.com
- Or use a Vercel subdomain like youragency-brief.vercel.app

---

## Make changes in future
1. Edit any file in your GitHub repository
2. Vercel automatically redeploys — live link updates within seconds

---

## Files in this project
src/App.jsx       — All form questions live here (edit this)
src/main.jsx      — Entry point (do not edit)
index.html        — Page shell (do not edit)
vite.config.js    — Build config (do not edit)
vercel.json       — Vercel settings (do not edit)
package.json      — Dependencies (do not edit)
