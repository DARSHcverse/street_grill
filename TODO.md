# Street Grill: To-do

Last updated: 3 Dec 2026. Tick items off as they're done.

## Launch day
- [ ] Fill in the 3 order links in `src/data/site.ts` (`order[].url`)
- [ ] Set `launched: true` in `src/data/site.ts`. This switches the hero to "Now delivering", turns on the live "Open now / Closed" badges, and updates the delivery copy
- [ ] Rebuild and deploy

## Waiting on the owner
- [ ] **Food photos** (the most important missing piece). Drop them in `src/assets/food/`, then set `image` on each card in `signature` (`src/data/menu.ts`). The cards switch to photo mode automatically
- [ ] Prices → `price` in `src/data/menu.ts`
- [ ] Add-ons, desserts, soft drinks/juices
- [ ] Halal certificate number/wording → `halalCert` in `src/data/site.ts` (shows in the footer)
- [ ] Facebook + TikTok URLs → `site.social` (they show automatically once filled). Instagram done
- [ ] Domain + dedicated email (swap `site.email`)

### Copy to confirm with the owner
These claims were softened because they aren't confirmed. If the owner confirms them, they can go back in:
- [ ] "Every meat is marinated overnight, grilled on the spit and shaved to order. Never sitting around / nothing pre-wrapped" (Signature intro, "Fresh" card)
- [ ] "Certified halal kitchen. Every meat, every sauce, every time." Does the certificate cover the tea stall too?
- [ ] Lamb or mutton (goat)? The site says "Lamb / Mutton" until confirmed; pick one and update `menu.ts`, `site.ts` description and the hero line
- [ ] Is "Sri Lankan Shawarma" chicken only? Is garlic rice the same price with chicken or fish?

## Before deploy
- [ ] Set the real domain in `astro.config.mjs` (`site`) and `public/robots.txt`
- [ ] Map pin: fill `geo` in `src/data/site.ts` (lat/lng from Google Maps) for local SEO
- [ ] Simplified favicon for 16–32px (thicker roof + wrap strokes)
- [ ] Vercel: set Node to 22.23.4+ (the `.nvmrc` / `engines` field should handle this) and add any keys from `.env.example`
- [ ] Re-run Lighthouse mobile (target 95+ everywhere) after photos go in. Hero image < 150 KB

## After launch
- [ ] Google Search Console, submit `sitemap-index.xml`
- [ ] Google Business Profile (top priority). Name, address and phone identical everywhere
- [ ] Privacy-friendly analytics (Plausible/Umami, or GA4 with consent). Keys go in `.env.local`
- [ ] Sinhala version (`hreflang`, Noto Sans Sinhala)
- [ ] Morning tea stall hours if added
- [ ] Photo gallery

## Photos wanted
- [ ] Top-down transparent dish photos for the order set (mandi, garlic rice, wings, subs, sliders, chai, samosa, etc.) → add to `dishImg` in `menu.ts`
- [ ] Real photo of the owner's grill to replace `public/img/grill.webp` (AI image)
- [ ] Real lamb/mutton and fish wraps for the meat switcher (they reuse the beef/chicken images for now)

## Done (28 Dec 2026)
- [x] Scroll-scrubbed shawarma build hero (`ScrollBuild.astro`)
- [x] Coffee-style meat switcher (`MeatSwitcher.astro`) replaces the 4 signature cards
- [x] "Off the grill" photo band (`GrillBand.astro`)
- [x] "Build your shawarma" builder, linked to the order set
- [x] Order set: + on every dish, dishes fly and fall onto your table, Copy list, delivery app links (no checkout)
- [x] Logos aspect-corrected (were stretched ~16% wide); header and footer logo sizes fixed

## Done (3 Dec 2026)
- [x] `.gitignore`, `.env.example`, `.env.local`, `.gitattributes`
- [x] Node updated to 22.23.5; `.nvmrc` + `engines` added (build was failing on 22.22.1)
- [x] Launch switch (`site.launched`) replaces the hard-coded "Launching December 2026"
- [x] Live "Open now / Closed" badge in Sri Lanka time (hero + Find Us), shown only after launch
- [x] Map embed reads `site.mapsEmbed` (address no longer duplicated in the script)
- [x] Halal badge text fixed (it overflowed the circle and showed a stray "H")
- [x] Structured data: removed "Halal" from `servesCuisine`, `geo` support added
- [x] Photo slots on the 4 signature cards
- [x] Instagram linked: @streetgrill_official (Find Us row, footer icon link, JSON-LD `sameAs`)
- [x] Unconfirmed marketing claims softened (see "Copy to confirm" above)
