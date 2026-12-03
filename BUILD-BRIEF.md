# STREET GRILL: Website Build Brief (prep only, build not started)

## 1. Business
- **Brand:** STREET GRILL (one brand only). Company: Origin Ventures Pvt Ltd
- **Concept:** halal street grill, mostly takeaway. The signature is **shawarma** (several meats and flavours). There is a small dine-in area (2–3 seats) and an outside tea stall.
- **Address:** No. 338, Rathnapura Road, Munagama, Horana, Sri Lanka
- **Phone / WhatsApp:** +94 74 337 3980
- **Email:** originventuresltd@gmail.com (a dedicated Street Grill email is planned; swap it in later)
- **Hours:** restaurant open 7 days, 11:00–23:00. Tea stall 15:00–20:00 (may add mornings later)
- **Halal:** certified (certificate details to be confirmed)
- **Launch:** soft launch, **delivery only**, from 1 Dec or the 2nd week of December 2026
- **Main action:** "Order now" goes to PickMe / Uber Eats / MyParcel.lk. Secondary actions: call, directions.

## 2. Scope
- IN: full menu (as HTML text), food photos, prices (TBC), ordering links, contact, hours, map, halal badge, social links
- OUT: **no payments of any kind (no Stripe)**, no on-site ordering, no booking, no WhatsApp ordering for the soft launch
- "Street Grill Hut" is NOT a brand. It was only his label for the tea-time menu, so show it as a **"Tea Time"** section of the menu.

## 3. Assets (in brand/ and menu/)
- Logos, cleaned (brand/cleaned): light, dark, black, white, mark black/white, app icons dark/light, favicon set
  - Copy also on the user's Mac: ~/Downloads/StreetGrill_Logo/cleaned/
  - The 32px favicon is muddy; build a simplified favicon (roof + wrap, thicker strokes)
- Brand colours (sampled from the logo): orange **#FF7308**, black/charcoal, white
  - Orange on white text fails contrast (~2.6:1). Use it for accents and large display type only. Body text is charcoal on light or white on charcoal.
- Menu: menu/menu.json (structured), with source photos in menu/
- Photos: none yet (needed; the site depends on them)

## 4. Menu content (prices, add-ons, desserts, drinks TBC)
- Shawarma (signature): Chicken (Classic / Spicy / Sri Lankan), Fish, Beef, Lamb/Mutton
- Chicken Mandi · Garlic Rice (chicken or fish) · Loaded Fries (House Special chicken popcorn / Beef)
- Wings (Sweet & Sour / Spicy Kochchi / Cheesy / Grilled BBQ) · Submarines (OG Sri Lankan Pepper Chicken / Beef / Creamy Chicken & Garlic) · Fish Sliders (3)
- Tea Time: Karak Chai, Lemon & Honey Tea, Sri Lankan Milk Tea · House Special Hot Dog · Samosa (beef with mint yoghurt / chicken), Chicken/Mutton Roll, Half Egg Patties, Pandan Kaya, Bun Butter Jam / Bun Maska
- Fix typos (Samosa, Yoghurt, Cheesy, Kochchi, Sri Lankan)

## 5. Art direction
- Brief from the owner: "different, modern and attractive, not like every other restaurant site"
- Keywords: **Fire · Street · Bold**
- Night-market energy: a charcoal base with fire-orange accents; huge condensed display type; the shawarma as hero; the grill-grate line motif from the logo; warm photo grading
- Tea Time section gets a warmer, softer evening mood within the same system
- References: Sqew Shawarma (Awwwards), Gourou Indian Food (Awwwards HM 2026), El Burro, The Halal Guys
- Light and dark logos are both available; the site will be dark-first with light content panels
- Fonts (to choose): a condensed display font + a readable sans, self-hosted. Check Sinhala glyph support if Sinhala copy is added (Noto Sans Sinhala).

## 6. Sitemap (single page + 404)
1. Hero: shawarma visual, "Horana's halal shawarma" message, Order buttons (PickMe / Uber Eats / MyParcel)
2. Signature: the shawarma range
3. Menu: category tabs, HTML text, prices (placeholder "TBC" until confirmed)
4. Tea Time: chai and snacks, tea stall hours
5. Why us: halal certified, grilled fresh, delivery
6. Find us: address, static map image that loads the embed on tap, hours, call, socials
7. Footer: Origin Ventures Pvt Ltd, links
- A sticky mobile bottom bar with "Order" and "Call" buttons

## 7. Stack (versions checked 16 Nov 2026)
- Astro 7.4.x + Tailwind CSS 4.3.x (@tailwindcss/vite); content collections / JSON for the menu
- Motion: CSS scroll-driven animations + View Transitions first; GSAP 3.15 (free) only for the hero/logo reveal, lazy-loaded; Lenis 1.3 on desktop only
- Images: astro:assets with AVIF/WebP and srcset; preload the hero
- Hosting: Vercel or Cloudflare Pages; domain TBC (.lk preferred)
- Analytics: Plausible / Umami or GA4 with consent; Google Search Console

## 8. SEO
- Restaurant + Menu JSON-LD; name, address and phone identical to the Google Business Profile and delivery apps
- Keywords: shawarma Horana, halal food Horana, food delivery Munagama/Horana, karak chai Horana (+ Sinhala variants)
- OG image, sitemap, robots, manifest, favicon set
- PickMe delivers only within 5 km, so the copy targets Horana/Munagama

## 9. Budgets
- LCP < 2.5s, INP < 200ms, CLS < 0.1 (mid-range Android, 4G); JS < 70KB gz; hero image < 150KB; Lighthouse 95+

## 10. Blocking / waiting on
- [ ] Prices (to be confirmed close to launch)
- [ ] Add-ons, desserts, drinks
- [ ] Food photography (essential)
- [ ] PickMe / Uber Eats / MyParcel.lk store links
- [ ] Domain + Street Grill email
- [ ] Social handles (Facebook page in progress, Instagram, TikTok)
- [ ] Halal certificate details
- [ ] Final tea stall hours
