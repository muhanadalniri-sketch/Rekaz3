# Rekaz Web PWA (Vercel)
Minimal Next.js (App Router) with offline support (Service Worker).

## Deploy to Vercel
1) Push this folder to a GitHub repo.
2) In Vercel: New Project → Import the repo.
3) Framework: **Next.js**, Build Command: `npm run build`, Output: (auto).
4) Deploy. Your site should be live at yourproject.vercel.app.

## Offline
- `public/sw.js` caches app shell and serves `/offline.html` when no network.
- Edit `APP_SHELL` list to pre-cache your pages/assets.
