# Motsamai Guest Lodge — Website Template

A complete, responsive, performance-focused website template for **Motsamai Guest Lodge**, Malindela, Bulawayo — *Home of the Traveller*.

Built with **React 19 · Vite · Tailwind CSS 4 · React Router · Lucide React**. No animation libraries, no UI kits, no CMS.

---

## 1. Run it locally

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
npm install        # once
npm run dev        # starts the site at http://localhost:5173
npm run build      # production build into /dist
npm run preview    # preview the production build locally
```

Deploy the contents of `dist/` to any static host (Netlify, Cloudflare Pages, Vercel, cPanel…).
Because this is a single-page app, the host must send every URL to `index.html`:
`public/_redirects` already does this for Netlify / Cloudflare Pages. On Apache add a standard SPA rewrite to `index.html`.

---

## 2. ⚠ Before you launch — checklist

Everything unverified is marked as a **placeholder**. While `showDraftMarkers` is `true`, placeholders show a small gold tag so nothing looks final by accident.

1. **Contact details** → `src/data/site.js` (`contact`). Phone, email and WhatsApp number are placeholders. Set `isPlaceholder: false` afterwards.
2. **Rooms** → `src/data/rooms.js`. Three sample rooms named "Room Type One/Two/Three". No names, prices or availability were invented.
3. **Facilities** → `src/data/facilities.js`. Wi‑Fi, parking, en‑suite, DSTV, dining and conference facilities are listed as *unconfirmed*. Confirm each, edit the wording, then delete `placeholder: true`. Delete any the lodge doesn't offer.
4. **Dining / Conferences / About text** → `src/data/dining.js`, `conferences.js`, `pages.js`.
5. **Testimonials** → `src/data/testimonials.js`. These are labelled placeholders — replace with genuine, permitted guest reviews.
6. **Photography** → see *Images* below. The current pictures are generated placeholders, **not** photographs of the lodge.
7. **Address** → `src/data/site.js`. Taken from public travel listings (17 Tennyson Avenue, Malindela, Bulawayo) — please confirm.
8. **Domain** → set `url` in `src/data/site.js`, plus `index.html`, `public/robots.txt`, `public/sitemap.xml`.
9. Finally set **`showDraftMarkers: false`** in `src/data/site.js`. Any item still flagged `placeholder: true` is then **hidden** from visitors, so unconfirmed claims can't go live.

---

## 3. Where to change things

| I want to change… | Edit this file |
|---|---|
| **Colours** (palette) | `src/index.css` → `@theme` block (`--color-gold`, `--color-charcoal`, …) |
| **Fonts** | `src/main.jsx` (imports) + `--font-display` / `--font-sans` in `src/index.css` |
| **Business name, tagline, address, phone, email, WhatsApp, social links, map** | `src/data/site.js` |
| **Logo** | `src/data/site.js` → `logo.src` (default is a vector recreation of the spiral; drop the official logo in `public/images/` and point to it) |
| **Menu links** & header “Enquire Now” button | `src/data/navigation.js` |
| **Homepage headlines & copy** | `src/data/home.js` |
| **Rooms** (add / remove / edit) | `src/data/rooms.js` |
| **Facilities** | `src/data/facilities.js` |
| **Dining content** | `src/data/dining.js` |
| **Conferences & Events content** | `src/data/conferences.js` |
| **Gallery photos & categories** | `src/data/gallery.js` |
| **Testimonials** | `src/data/testimonials.js` |
| **Page banners, SEO titles/descriptions, About page** | `src/data/pages.js` |
| **All images** | `src/data/images.js` |
| **What forms do on submit** | `src/data/site.js` → `forms`, logic in `src/lib/submit.js` |
| **Reorder homepage sections** | `src/pages/Home.jsx` |

### Add a room
Copy one object in `src/data/rooms.js`, give it a unique `id`, a `name`, text, an `image` and `amenities`. It appears on the homepage (first 3), on the Accommodation page, in the booking form's room dropdown, and gets its own “Enquire” link automatically. Delete an object to remove it.

### Add a page
Create `src/pages/MyPage.jsx`, add a `<Route>` in `src/App.jsx`, and a link in `src/data/navigation.js`.

---

## 4. Images

Every picture is defined once in **`src/data/images.js`**. Right now they point at labelled SVG placeholders in `public/images/placeholders/` (each says “PLACEHOLDER IMAGE – NOT THE LODGE”). No stock photos are used, so nothing can be mistaken for the real lodge.

To use real photography:

1. Export each photo as **WebP** (about 1600px wide for large images; aim for under ~200 KB). Put it in `public/images/`, e.g. `public/images/hero.webp`.
2. In `src/data/images.js` change `src`, and set the real `width` / `height` (this reserves space and prevents layout shift).
3. Write a real `alt` description.

Optional per-image fields: `webp` (served via `<picture>` with a JPG fallback in `src`), `srcSet` (several widths), `full` (larger file for the lightbox only), `position` (crop focus, e.g. `'center 30%'`).

Performance built in: only the hero image loads eagerly; everything else is `loading="lazy"` with reserved dimensions.

---

## 5. Booking & contact forms

There is **no live availability or payment system**. Forms are *enquiry* forms and say so on the page.

* **Booking enquiry** collects: guest name, check‑in, check‑out, number of guests, room preference, additional message (plus an optional phone/email).
* **Contact form** and **event enquiry form** (Conferences page).

Behaviour is set by `forms.mode` in `src/data/site.js`:

| mode | What happens |
|---|---|
| `'whatsapp'` *(default)* | Opens WhatsApp with the enquiry pre‑written to the lodge's number. |
| `'email'` | Opens the visitor's email app with the enquiry pre‑written. |
| `'endpoint'` | POSTs JSON to `forms.endpoint` (Formspree, Getform, Make/Zapier, your own API). Falls back to a WhatsApp link if it fails. |

The single handler is documented in `src/lib/submit.js`. WhatsApp number format: digits only with country code, e.g. `263771234567`.

---

## 6. Project structure

```
motsamai-guest-lodge/
├─ index.html                 SEO defaults, structured data
├─ package.json
├─ vite.config.js
├─ public/
│  ├─ favicon.svg  robots.txt  sitemap.xml  _redirects
│  └─ images/placeholders/    generated placeholder images
├─ scripts/
│  └─ generate-placeholders.mjs   (optional) regenerates placeholders
└─ src/
   ├─ main.jsx  App.jsx  index.css      entry, routes, theme tokens
   ├─ data/                  ← ALL EDITABLE CONTENT
   │  site · navigation · home · pages · images · rooms · facilities
   │  dining · conferences · gallery · testimonials
   ├─ pages/                 Home, Accommodation, Dining, Conferences,
   │                         Gallery, About, Contact, NotFound
   ├─ components/
   │  ├─ layout/             Header, Footer, Layout, ScrollManager, FloatingWhatsApp
   │  ├─ sections/           Hero, Introduction, AccommodationPreview, Facilities,
   │  │                      DiningSection, ConferencesSection, GalleryPreview,
   │  │                      Testimonials, LocationContact, ContactDetails, ClosingCta
   │  ├─ rooms/              RoomCard, RoomRow, AmenityList
   │  ├─ gallery/            Gallery (masonry), Lightbox
   │  ├─ forms/              BookingEnquiryForm, ContactForm, EnquiryPanel, TextField, FormSuccess
   │  └─ ui/                 Button, Container, Section, SectionHeading, Img, Logo,
   │                         Reveal, PageHero, MapEmbed, DraftBadge, BrandIcons
   ├─ hooks/                 useScrolled, usePageMeta
   └─ lib/                   icons, content, whatsapp, submit
```

---

## 7. Performance, accessibility & SEO notes

* Route‑level code splitting; first load ≈ 100 KB gzipped JS. Fonts are self‑hosted (no Google Fonts request).
* Lazy images with width/height, WebP support, one eager hero image, `fetchpriority="high"` on the hero.
* Google Map loads only when the visitor taps it.
* CSS‑only animations (one shared IntersectionObserver for scroll reveals); everything is disabled for `prefers-reduced-motion`.
* Skip link, keyboard‑navigable menu, labelled forms with inline errors, native `<dialog>` lightbox (focus trap, Esc, arrow keys), AA‑checked colour contrast (the darker `gold-deep` is used for gold text on light backgrounds).
* Per‑page title/description/canonical via `src/hooks/usePageMeta.js`, JSON‑LD in `index.html`, `robots.txt`, `sitemap.xml`. Add a 1200×630 `public/og-image.jpg` for social sharing.
* This is a client‑rendered SPA. If SEO for deep pages becomes critical, add pre‑rendering later (e.g. `vite-react-ssg`).

---

## 8. Research notes

Address and the general nature of the lodge (guest accommodation in Malindela, Bulawayo) come from public travel listings; those listings were **not** treated as verified for facilities, prices or room types, so none are stated as fact in the template. Please verify everything with the lodge.
