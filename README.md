# ToolMint — 38 Free Online Tools (Calculators, Converters & Generators)

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

**Live:** https://toolmint-tools.vercel.app

Free online tools that just work — a small, fast, AdSense-monetised tools website.
Built with **Next.js 16 + TypeScript + Tailwind CSS 4**. Everything runs client-side:
no database, no server costs, static-friendly.

**Live tools (38):** EMI, SIP, FD, PPF, HRA, GST, compound interest, discount,
percentage, age, date, BMI and BMR/TDEE calculators; word counter, case converter,
diff checker, number-to-words, slug generator, WhatsApp link generator, QR code
generator, image compressor, JSON formatter, UUID, password, hash and lorem ipsum
generators, unit/base64/color/URL converters, markdown preview, JWT decoder,
regex tester, typing speed test, Pomodoro timer, stopwatch & timer, random
number generator and random name picker. Registry: `lib/tools.ts`; SEO copy
(intro/steps/FAQs) per tool: `lib/seo.ts`. Tests: `npm test`.

## Run it locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (must pass with zero errors)
npm start        # serve the production build
```

Copy `.env.example` to `.env.local` and fill in your values (see below).

## Project structure

- `lib/site.ts` — brand config (site name, tagline, URL, contact email). Rename the site here.
- `lib/tools.ts` — registry of all tools (slug, name, description, keywords).
- `lib/format.ts` — INR / number formatting helpers (`en-IN` locale).
- `components/AdSlot.tsx` — AdSense unit; renders a dashed placeholder until
  `NEXT_PUBLIC_ADSENSE_CLIENT` is set, so the build never breaks.
- `components/ToolShell.tsx` — shared wrapper for every tool page: breadcrumb,
  intro, top/bottom ad slots, FAQ accordion with JSON-LD FAQPage schema, related tools.
- `components/tools/*.tsx` — the interactive tool components (all client-side).
- `app/tools/<slug>/page.tsx` — one static page per tool, each with its own SEO
  metadata and 3–4 FAQs.
- `app/ads.txt/route.ts` — serves `ads.txt` for AdSense verification.
- `app/sitemap.ts`, `app/robots.ts` — SEO plumbing.
- `app/layout.tsx` — global metadata + AdSense script + Search Console verification
  meta (both gated on env vars).

## AdSense launch checklist

1. **Buy a custom domain** (e.g. `toolmint.in`) — AdSense rarely approves free subdomains.
2. **Deploy to Vercel**, attach the domain, then set the real URL and contact email in `lib/site.ts`.
3. **Create a Google AdSense account** and add your site in the AdSense dashboard.
4. **Set `NEXT_PUBLIC_ADSENSE_CLIENT`** (your `ca-pub-…` ID) in Vercel → Project → Settings → Environment Variables, then redeploy.
   - Replace the placeholder `slotId`s in `AdSlot` usages with real ad-unit IDs from AdSense when you create them.
5. **Confirm `https://yourdomain.com/ads.txt`** serves the `google.com, ca-pub-…, DIRECT, …` line.
6. **Add the site to Google Search Console** and set `NEXT_PUBLIC_GSC_VERIFICATION` if you want the verification meta tag.
7. **Wait for AdSense approval.** The required policy pages (`/privacy` with the advertising-cookies disclosure, `/about`, `/contact`) are already included — but approval also needs some real traffic. Share the site, post tools on social media, and give SEO a few months.

## Realistic expectations

Indian traffic earns roughly **₹100–200 per 1,000 ad views (RPM)**. The site itself is
the easy part — traffic is the real work. A tools site doing 50k monthly visitors
might earn on the order of ₹5k–15k/month from AdSense. SEO compounds slowly; expect
3–6 months before meaningful traffic. US/UK traffic pays several times more per view,
so English-language tools with global appeal help.

## Notes

- No ESLint in this project (skipped at scaffold for speed); `npm run build` is the
  quality gate and must stay green.
- Passwords are generated with `crypto.getRandomValues` — never sent anywhere.
- Nothing you type into any tool is uploaded or stored.

## More free tools (Mint family)

- [PDFMint](https://pdfmint-tools.vercel.app) — [GitHub](https://github.com/UchihaMadara350/pdfmint)
- [PixelMint](https://pixelmint-tools.vercel.app) — [GitHub](https://github.com/UchihaMadara350/pixelmint)
- [ClipMint](https://clipmint-tools.vercel.app) — [GitHub](https://github.com/UchihaMadara350/clipmint)

## Author

Built by [Rishi Bapna](https://my-portfolio-nine-eta-65.vercel.app).

---

⭐ **Star this repo if it helped you** — it helps others find free, private, no-signup tools.

## License

MIT © 2026 Rishi Bapna — see [LICENSE](LICENSE).
