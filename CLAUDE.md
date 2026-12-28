# CLAUDE.md: Street Grill Website (project handoff)

> **Read this file first.** It holds everything agreed so far: business details, decisions, what is built, and what's next.
> Last updated: 3 Dec 2026. Built by Darshan for a friend's restaurant.

---

## 1. The business

| | |
|---|---|
| **Brand** | **STREET GRILL** (one brand only) |
| **Company** | Origin Ventures Pvt Ltd |
| **Type** | Halal street grill. Mostly takeaway, tiny dine-in (2–3 seats), plus an outside tea stall |
| **Signature** | **Shawarma**: several meats and flavours. This is what the brand should be known for |
| **Address** | No. 338, Rathnapura Road, Munagama, Horana, Sri Lanka |
| **Phone / WhatsApp** | +94 74 337 3980 |
| **Email** | originventuresltd@gmail.com (a dedicated Street Grill email is planned; swap it in when created) |
| **Restaurant hours** | Open 7 days, 11:00 AM – 11:00 PM |
| **Tea stall hours** | 3:00 PM – 8:00 PM (may add mornings later) |
| **Halal** | Certified (certificate number/details not received yet) |
| **Payments (in store)** | Cash, card, bank transfer |
| **Ordering** | PickMe Food, Uber Eats, MyParcel.lk, and walk-in |
| **Launch** | **Soft launch, delivery only**, planned for 1 Dec or the 2nd week of Dec 2026 |

### Owner's brief for the website
> "Different, modern and attractive, not like every other restaurant website. It should really represent STREET GRILL."
> Must include: menu, food pictures, prices, ordering links, contact details, location.

---

## 2. Hard rules (do NOT break these)

1. **No payments on the website.** No Stripe, no checkout, no cart, nothing.
2. **No on-site ordering.** "Order" buttons only link out to PickMe / Uber Eats / MyParcel.lk.
3. **No WhatsApp ordering** for the soft launch.
4. **"Street Grill Hut" is NOT a brand.** The owner only used "Hut" to label the tea-time menu. On the site it is simply the **"Tea Time"** section of Street Grill. No separate name, logo or socials.
5. **The logo is NOT being redesigned.** Use the existing logo files only.
6. Never invent reviews, testimonials, awards or prices.
7. Keep performance budgets (section 7). Don't add heavy libraries without a clear reason.

---

## 3. Brand

- **Logo:** orange roof outline, black "STREET", orange "GRILL", line-art shawarma wrap with an orange swoosh.
- **Colours** (sampled from the logo):
  - Fire orange `#FF7308` (accent, CTAs, big display type)
  - Charcoal `#0F0D0C` / `#1A1715` / `#26211E`
  - Cream `#FFF3E4`, Chai `#F3DCC0`, Bark (dark brown) `#3A2416`, Ash (muted text) `#B9B0A8`
  - ⚠️ Orange text on white/cream fails contrast (~2.6:1). Use it only for accents or large display text on dark backgrounds.
- **Font:** Archivo Variable (self-hosted). The `wdth` axis gives condensed display type (`.display` class, wdth 62, weight 900, uppercase) and normal body text from one file.
- **Art direction:** night market energy. Keywords: **Fire · Street · Bold**. Dark-first with fire-orange accents, huge condensed type, a grill-grate diagonal line motif (`.grate`), and a warm, light "Tea Time" section.
- **Logo files:** the cleaned set is on Darshan's Mac at `~/Downloads/StreetGrill_Logo/cleaned/`
  - `street-grill-logo-light` / `-dark` / `-black` / `-white` (+ `-800w` web versions)
  - `street-grill-mark-black` / `-white` (wrap + roof, no text)
  - `street-grill-app-icon-dark` / `-light` (1024px, transparent corners)
  - `favicon/` (16–512 px + favicon.ico)
  - ⚠️ The 32px favicon is muddy (the wrap detail is too fine). A simplified favicon with thicker strokes is still a TODO.

---

## 4. Menu (confirmed items; prices NOT confirmed)

Prices, add-ons, desserts and drinks are **still to come**. The owner will confirm prices close to launch.

**Main menu (Street Grill)**
- **Shawarma** (signature): Chicken (Classic / Spicy / Sri Lankan), Beef, Fish, Lamb/Mutton
- **Chicken Mandi**: half grilled chicken, spicy tomato sauce, garlic mayo, fried onion, plums, nuts, coriander
- **Garlic Rice**: with grilled chicken or fish; spicy pepper peanut sauce, lime mayo, crispy garlic flakes, spring onions
- **Loaded Fries**: House Special (chicken popcorn), Beef
- **Wings**: Sweet & Sour, Spicy Kochchi, Cheesy (cheese powder), Grilled BBQ
- **Submarines**: OG Sri Lankan Pepper Chicken, Beef, Creamy Chicken & Garlic
- **Fish Sliders**: 3 mini crispy fish sliders with tartar sauce and cheese

**Tea Time menu (tea stall)**
- **Chai**: Karak Chai, Lemon & Honey Tea, Sri Lankan Milk Tea
- **Hot Dog**: House Special Hot Dog
- **Tea-time snacks**: Beef Samosa (with mint yoghurt), Chicken Samosa, Chicken/Mutton Roll, Half Egg Patties, Pandan Kaya, Bun Butter Jam, Bun Maska

Spelling is already fixed in the data (Samosa, Yoghurt, Cheesy, Kochchi, Sri Lankan).

**Open menu questions for the owner**
- Prices (and any sizes: regular/large, portion vs meal)
- Add-ons list (extra cheese, make it spicy, extra meat, sauces…)
- Desserts (mentioned at the start, but none listed yet)
- Soft drinks / juices
- Is "Sri Lankan Shawarma" chicken only? Is garlic rice the same price with chicken or fish?
- Halal certificate wording/number

---

## 5. What is built (current state)

A complete one-page site, built and tested. Not deployed yet.

**Stack**
- Astro **7.4** (static output), Tailwind CSS **4.3** via `@tailwindcss/vite`, `@astrojs/sitemap`, `@fontsource-variable/archivo`
- **No client JS framework.** Small vanilla scripts only: the scroll build (canvas frames), the meat switcher, the order set, and the tap-to-load map.
- Motion is **CSS only**: entrance keyframes, scroll-driven reveals (`animation-timeline: view()` inside `@supports`), the native `popover` order sheet with `@starting-style`, an ember particle effect, a spinning halal badge, a marquee strip and steaming-cup steam. Everything is disabled under `prefers-reduced-motion`.
- GSAP and Lenis were researched but **intentionally not used**, because CSS covered everything. Only add them for a clearly needed signature moment, and lazy-load them.

**File map**
```
src/
  data/site.ts        ← phone, email, address, hours, ORDER LINKS, SOCIAL LINKS
  data/menu.ts        ← mainMenu, teaTimeMenu, signature cards, formatPrice()
  layouts/Base.astro  ← <head>, SEO meta, OG, Restaurant + Menu JSON-LD, font preload
  components/
    Header.astro      ← fixed header, logo, nav, Order button
    ScrollBuild.astro ← HERO (#top). Scroll-scrubbed shawarma build: 88 frames in public/build/008–095.webp
                        drawn to a canvas, 6 captions, last one = Order CTA. Reduced motion → still image.
    MeatSwitcher.astro← #signature. Coffee-ad style: giant outlined meat word, wrap, floating ingredients,
                        colour wave wipe, swipe/arrows/dots. Meats + colours are in its frontmatter.
    GrillBand.astro   ← "Off the grill." full-bleed photo band (public/img/grill*.webp, AI image, swap for a real one)
    ShawarmaBuilder.astro ← #build "Build your shawarma": Meat → Toppings → Sauce (stacked in that order), then a 3D fold-and-roll
                        "Roll it up", then delivery links + "Add to my order set" (fires the `sg:add` event).
                        Art in public/img/builder/. Menu config (GROUPS) is in its script.
                        "Roll it up" plays a real video per meat (public/video/wrap-*.mp4, Kling 3 Pro, ~0.5 MB each);
                        the CSS fold animation is the fallback (reduced motion, data saver, slow load).
    HowWeMake.astro   ← #how "How we wrap it": 3 looping wrap clips (public/video/how/, AI-made, swap for real footage);
                        load + play only while on screen
    OrderSet.astro    ← "Set your own table" ORDER SET (see below)
    Hero.astro / Signature.astro ← old versions, no longer used on the page (kept for reference)
    Marquee.astro     ← rotated orange scrolling strip of menu words
    InfoStrip.astro   ← 4 tiles under the hero: grill hours, tea stall, delivery, call/where
    MenuList.astro    ← menu renderer: category TABS (one category at a time, sticky bar) + roomy item cards
                        with an Add button. Without JS all categories show. Links to #m-<id> open that tab.
    Sections.astro    ← The Menu (tabs + desktop 'Your table' panel) + Tea Time (tabs) + Why (Halal/Fresh/Hot)
    FindUs.astro      ← address, hours, call/directions, tap-to-load map + footer
    OrderSheet.astro  ← bottom-sheet popover listing the 3 delivery apps
  pages/index.astro   ← assembles everything + mobile sticky Order/Call bar
  pages/404.astro
  styles/global.css   ← Tailwind @theme tokens, .display, .grate, .grain, animations
public/ favicon.ico, icon-192/512.png, apple-touch-icon.png, og.png, robots.txt, site.webmanifest
BUILD-BRIEF.md, README.md
```

**How content works**
- `site.launched` (in `site.ts`): `false` = pre-launch copy ("Coming soon"). Set `true` on launch day to show "Now delivering" and the live Open now/Closed badges (Sri Lanka time, `src/data/hours.ts` + `OpenStatus.astro`).
- **Order set** (`OrderSet.astro`): every menu row has a `+` button. The dish image flies off the button and falls/bounces onto a round table (sticky panel beside the menu on desktop; tray button in the mobile action bar opens a sheet where the dishes drop in one by one). Qty +/−, Clear, Copy list, saved in localStorage. **It is a planner, not a cart:** no checkout, no payment, no WhatsApp. It ends with the delivery app links ("Coming soon" until `site.order` URLs are set).
- Dish images for the order set: `dishImg` in `menu.ts` (name → `/img/*.webp`, top-down, transparent). Dishes without one get a branded orange plate with the category name. Add real photos there.
- `halalCert` and `geo` in `site.ts`: fill when known (footer text / JSON-LD).
- `price: null` → shows "Price soon". Set a number (LKR) → shows `Rs 1,450` and is automatically added to the JSON-LD.
- Empty `url` in `site.order` → shows "Coming soon" in the order sheet.
- Empty social links are hidden automatically.

**Verified results** (Lighthouse mobile, 28 Dec 2026 after the scroll build, meat switcher and order set): Performance **98–100**, Accessibility **100**, Best Practices **100**, SEO **100**. LCP ~1.1s, TBT ~80ms, CLS 0. Frames load coarse-to-fine after the poster, so they don't block LCP.
Checked on mobile (390px) and desktop (1440px) screenshots.

**Preview** (single-file preview, map won't load there): https://claude.ai/artifact/Ao9tq4CxW9q7yEtwfEQNGf

**Repo:** pushed to GitHub by Darshan (via GitHub Desktop), 3 Dec 2026.

---

## 6. SEO and marketing decisions

- **Local SEO target:** Horana / Munagama. PickMe only delivers within **5 km**, so all copy targets the local area.
- **Keywords:** shawarma Horana, halal food Horana, food delivery Horana/Munagama, karak chai Horana, plus Sinhala variants later.
- **Already in place:** Restaurant + Menu JSON-LD, title/meta, canonical, OG/Twitter, sitemap, robots, manifest, menu as real HTML text (not images).
- **Name, address and phone must be identical** on the website, Google Business Profile, Facebook and all 3 delivery apps.
- **Google Business Profile** is the top priority once live.
- **Social media:** Facebook is the main channel in Sri Lanka (about 49% of the population); TikTok is big; Instagram is younger and smaller. Sinhala content gets more engagement, so post in Sinhala + English.
- **Facebook setup advice given:** the owner creates the "Street Grill" Page from his own real personal account (not a fake business-named profile), then adds it to a Meta business portfolio named "Origin Ventures Pvt Ltd" with a second admin as backup, and links Instagram.
- Suggested handles: `@streetgrill.lk` or `@streetgrillhorana` (availability not checked).
- Delivery commission: PickMe Food charges about 30%.

---

## 7. Performance and quality budgets (keep these)

- LCP < 2.5s, INP < 200ms, CLS < 0.1 on mid-range Android over 4G
- JS < 70 KB gzipped, hero image < 150 KB, Lighthouse mobile 95+ in all categories
- Animate only `transform`/`opacity`; respect `prefers-reduced-motion`
- WCAG 2.2 AA: contrast ≥ 4.5:1 for body text, visible focus, 44px touch targets
- Images through `astro:assets` `<Image>` (AVIF/WebP, srcset, width/height set)

---

## 8. Waiting on (from the owner)

> The live, detailed checklist is in **TODO.md**. Keep it updated.

- [ ] **Food photos**: the most important missing piece
- [ ] Prices, add-ons, desserts, drinks
- [ ] Live store links: PickMe, Uber Eats, MyParcel.lk
- [ ] Domain (`.lk` preferred, e.g. `streetgrill.lk`) + dedicated email (e.g. `hello@streetgrill.lk` via Zoho Mail or Google Workspace)
- [ ] Social handles/URLs (Facebook page in progress, Instagram, TikTok)
- [ ] Halal certificate details

---

## 9. Next steps (in order)

1. **When photos arrive:** add them to `src/assets/`. Put them in the hero (replacing or joining the wrap mark), the 4 signature cards and the Tea Time header. Keep the hero under 150 KB and re-run Lighthouse.
2. **When prices arrive:** fill in `price` in `src/data/menu.ts`. Add add-ons, desserts and drinks sections if supplied.
3. **When links arrive:** fill in `site.order[].url` and `site.social` in `src/data/site.ts`.
4. **Domain:** set `site` in `astro.config.mjs` and the sitemap URL in `public/robots.txt` (both currently `https://streetgrill.lk`, which is a placeholder).
5. Make a simplified favicon (roof + wrap, thicker strokes) for 16–32px.
6. **Deploy** to Vercel (Darshan's usual) or Cloudflare Pages; connect the domain and HTTPS.
7. After launch: Google Search Console (submit `sitemap-index.xml`), Google Business Profile, matching contact details everywhere, privacy-friendly analytics (Plausible/Umami, or GA4 with consent).
8. Optional later: Sinhala version (`hreflang`, Noto Sans Sinhala), morning tea stall hours, a gallery.

---

## 10. Commands

```bash
nvm use          # Node 22.23.4+ required by Astro 7.4 (see .nvmrc)
npm install
npm run dev       # http://localhost:4321
npm run build     # → dist/
npm run preview
```
