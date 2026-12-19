# Deploying StarPulse on Hostinger (or Hostinger Domain + Vercel)

## Option A: Hostinger Business/Cloud Hosting (Node.js) or Hostinger VPS
1. Push this folder to a GitHub repo.
2. **On Hostinger VPS (recommended, ~$6/mo):**
   - Install **Coolify** or **Dokploy** (1-click template in Hostinger hPanel).
   - Connect your GitHub repo, point your Hostinger domain, and add these Environment Variables:
     - `GEMINI_API_KEY` (from Google AI Studio)
     - `NEXT_PUBLIC_STRIPE_STARTER_URL` ($29/mo Stripe Payment Link)
     - `NEXT_PUBLIC_STRIPE_PRO_URL` ($59/mo Stripe Payment Link)
     - `NEXT_PUBLIC_SITE_URL` (e.g. `https://yourdomain.com`)
   - Deploy! (Builds via `npm run build` and starts on port `3000`.)
3. **Or run directly on Hostinger VPS via PM2:**
   ```bash
   npm install
   npm run build
   pm2 start npm --name "starpulse" -- start
   ```

## Option B: Hostinger Domain + Vercel (Fastest — $0/mo Hosting)
1. Push this repo to GitHub and import into Vercel.
2. Add the same 4 Environment Variables in Vercel Project Settings.
3. In Hostinger hPanel -> DNS Zone, add Vercel's `A` record (`76.76.21.21`) and `CNAME` (`cname.vercel-dns.com`).
4. Submit `https://yourdomain.com/sitemap.xml` in Google Search Console.
