# Street Grill: website

A one-page site for Street Grill (Origin Ventures Pvt Ltd), a halal street grill in Munagama, Horana.
It is static, has no payments, and its order buttons link out to PickMe Food, Uber Eats and MyParcel.lk.

## Stack
- **Astro 7.4** (static output, zero JS framework on the client)
- **Tailwind CSS 4.3** via `@tailwindcss/vite`
- **Archivo Variable** (self-hosted; the `wdth` axis gives both the condensed display type and the body text from one font file)
- `@astrojs/sitemap`
- Motion is CSS only: entrance keyframes, scroll-driven reveals (`animation-timeline: view()` inside `@supports`), the native `popover` order sheet with `@starting-style`. Everything respects `prefers-reduced-motion`.
- The only JS is ~0.4 KB that loads the Google Map when it's tapped.

Lighthouse (mobile): Performance 97 · Accessibility 100 · Best Practices 100 · SEO 100. CLS 0, about 17 KB gzipped HTML.

## Commands
```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # outputs to dist/
npm run preview
```

## Editing content (no design changes needed)
| What | File |
|---|---|
| Phone, email, address, hours, **delivery app links**, social links | `src/data/site.ts` |
| Menu items, descriptions, options, **prices** | `src/data/menu.ts` |
| Signature shawarma cards | `signature` in `src/data/menu.ts` |

- **Prices:** set `price: 1450` (a number, in LKR). `null` shows "Price soon".
- **Order links:** paste each store URL into `site.order[].url`. Empty links show "Coming soon".
- **Socials:** fill in `site.social`; empty ones are hidden. They're also added to the schema's `sameAs`.
- **Email:** swap it to the Street Grill address when it's created.

## SEO built in
- `Restaurant` JSON-LD with address, hours, cuisine, and the full `Menu` / `MenuSection` / `MenuItem` (prices are added automatically once set)
- Title and meta description targeting "shawarma Horana", "halal food Horana"
- Canonical URL, Open Graph and Twitter cards (`public/og.png`), sitemap, robots.txt, web manifest, favicon set
- The menu is real HTML text, not images

## Before launch
1. Set the real domain in `astro.config.mjs` (`site`) and `public/robots.txt`
2. Add delivery app links and prices
3. Add food photos (see below)
4. Deploy to Vercel / Netlify / Cloudflare Pages (`npm run build`, then publish `dist/`)
5. Add the site to Google Search Console and submit `sitemap-index.xml`
6. Use the same name, address and phone on the Google Business Profile, Facebook and the delivery apps

## Adding photos later
Put images in `src/assets/` and use Astro's `<Image>` component, which makes AVIF/WebP with responsive sizes automatically.
Good spots: the hero (replace the wrap mark), the four signature cards, and the Tea Time header.
Keep the hero image under 150 KB after optimisation.
