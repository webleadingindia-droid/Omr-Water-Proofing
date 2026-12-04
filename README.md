# OMR Water Proofing — static website
Next.js 16 (App Router) · TypeScript · Tailwind · Framer Motion · static export.

## Run
    npm i
    npm run dev          # http://localhost:3000
    npm run build        # static site in /out
    npx serve out        # preview the build

Set `NEXT_PUBLIC_SITE_URL=https://yourdomain.com` before building (canonical URLs, sitemap, robots).

## Edit content
All text lives in /data (company, services, serviceContent, serviceDetails, areas, blog, faqs, testimonials, projects).
Service page copy: short text in `serviceContent.ts`, long-form sections (overview, signs, system layers, steps, testing, cost factors, extra FAQs) in `serviceDetails.ts`.
Photos are already wired in (see CREDITS.md). Images: edit only /data/images.ts (set `src: "/images/name.jpg"`) and put files in /public/images.

## Deploy
- Vercel / Netlify: import the repo; build `npm run build`, publish dir `out`.
- cPanel / any host: upload the contents of /out to public_html.

## Client TODO checklist
- [ ] Confirm or replace placeholder stats in data/company.ts
- [ ] Replace sample testimonials in data/testimonials.ts with real reviews
- [ ] Supply real project photos and titles (data/images.ts, data/projects.ts)
- [ ] Download the logo, save it as /public/logo.png and set `logo: '/logo.png'` in data/company.ts (an external link is used right now)
- [ ] Confirm locality lists in data/areas.ts
- [ ] Set real domain (NEXT_PUBLIC_SITE_URL) and Google Business link
- [ ] Review privacy policy text
- [ ] Optional: add Formspree/Web3Forms endpoint for form submissions

## Improvement ideas
1. Real before/after photo pairs with captions
2. Google reviews widget
3. Hindi version of key pages
4. Seasonal monsoon landing page with booking offer
5. Simple area-calculator that sends estimated size to WhatsApp
