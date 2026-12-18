# VIXROG — Built for Growth.

React + TypeScript + Vite + Tailwind + Framer Motion + Firebase (Firestore). Hosting: Vercel. Domain: Hostinger.

## Run locally
```
npm install
cp .env.example .env.local   # fill in values
npm run dev
npm run build                # production build -> dist/
npm test                     # focused validation and route tests
npm run smoke                # production build + deployed-route/asset smoke checks
```

## Edit content (no code hunting)
| What | File |
|---|---|
| Email, WhatsApp, social links, placeholder hints | `.env.local` / `src/data/site.ts` |
| Services | `src/data/services.ts` |
| Portfolio projects (append an object), founders, testimonials, FAQ, budget ranges | `src/data/content.ts` |
| Domain in canonical/OG/sitemap/robots | `VITE_SITE_URL` (service metadata, sitemap, and robots are generated at build time) |

Set `showPlaceholderHints: false` in `src/data/site.ts` before launch.

## Firebase setup
1. Firebase Console → create project → add a **Web app** → copy config into `.env.local` (`VITE_FIREBASE_*`).
2. Build → **Firestore Database** → create (production mode).
3. Deploy rules: `npm i -g firebase-tools && firebase login && firebase use <project-id> && firebase deploy --only firestore:rules`
   (or paste `firestore.rules` into Console → Firestore → Rules).
4. Submit a test inquiry; view it in Console under `contact_inquiries`.
5. Recommended: enable **App Check** with reCAPTCHA v3, set `VITE_FIREBASE_APPCHECK_SITE_KEY`, then enforce it for Firestore.

Security model: Firebase web config is public by design. Protection comes from `firestore.rules`: public can only **create** a strictly-validated document with `status: 'new'` and a server timestamp; no client can read, update or delete. Client-side honeypot, minimum fill time and a per-browser rate limit add friction; true server-side rate limiting needs App Check or a Cloud Function (requires Firebase Blaze plan) — a future upgrade.

## Deploy to Vercel
1. Push to GitHub → Vercel → **Add New Project** → import. Framework Vite, build `npm run build`, output `dist` (preconfigured in `vercel.json`).
2. Project → Settings → Environment Variables: add every `VITE_*` from `.env.example`. Redeploy.
3. Add your Vercel domain to Firebase Console → Authentication → Settings → Authorized domains (needed if you enable App Check/Auth).

## Connect the Hostinger domain
1. Vercel → Project → Settings → Domains → add `yourdomain.com` and `www.yourdomain.com`.
2. Hostinger → Domains → DNS / Nameservers → DNS records. Remove conflicting A/CNAME records for `@` and `www`, then add what Vercel shows (typically):
   - `A` `@` → `76.76.21.21`
   - `CNAME` `www` → `cname.vercel-dns.com`
3. Wait for propagation (minutes to hours). Vercel issues HTTPS automatically.
4. Update the domain in `index.html`, `public/robots.txt`, `public/sitemap.xml`, and `VITE_SITE_URL`.

## Future admin dashboard
Add Firebase Auth + an `admin` custom claim, then relax `read, update` on `contact_inquiries` in `firestore.rules` to `request.auth.token.admin == true`. Add a router in `src/App.tsx` for `/admin`.

## Known to-dos
- Replace `public/og-image.svg` with a 1200×630 **PNG** (most social platforms ignore SVG) and update the `og:image` URL.
- Fill founders, contact details, social URLs; add real projects/testimonials when available.

## SEO

Every route is prerendered at build time into its own HTML file with unique metadata, JSON-LD, a sitemap and `robots.txt`.
The full page content is rendered by React into `#root` (`src/entry-server.tsx`, driven by `vite-plugins/seo.ts`), and the browser then hydrates it (`src/main.tsx`), so crawlers and visitors without JavaScript get the real page.

Rules for new code so prerendering and hydration keep working:
- Do not touch `window`, `document`, `localStorage` or `IntersectionObserver` while rendering; use `useEffect` or event handlers.
- Never ship hidden content in the first render (no `initial={{ opacity: 0 }}`). Use `Reveal`, the `.fade-up` CSS class, or `useArmed()` to add entrance animations after hydration.
- Keep collapsed content (FAQ answers, menus with links) in the DOM and hide it with CSS, so it is in the HTML.
- Avoid values that differ between server and browser (random numbers, the current date or time, viewport size) in the first render.

- Edit page titles, descriptions and schema in `src/seo/pages.ts` and the service copy in `src/data/serviceDetails.ts`.
- Add a service: add an entry to `serviceDetails.ts` (it is added to the sitemap and prerender automatically), then link it from `services.ts`.
- Canonical URLs use `VITE_SITE_URL`, falling back to Vercel's production URL. Set it to your real domain once connected.
- Optional: `VITE_GA_MEASUREMENT_ID` (GA4) and `VITE_GSC_VERIFICATION` (Search Console tag).
- Full strategy, keyword map, blog plan and Search Console steps: [docs/SEO-STRATEGY.md](docs/SEO-STRATEGY.md).
