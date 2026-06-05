# ☕ Kavadex — Croatia Coffee Price Index

A polished, data-journalism-style single-page web app that maps and visualizes the
price of a coffee — *kava* (espresso) and cappuccino — across Croatia's **20
counties plus the City of Zagreb**. Inspired by index-style sites, built to be
fully functional out of the box on realistic **mock data**, with a clean path to a
real **Supabase** backend.

> **Currency:** Euro (€) — Croatia's official currency since 1 January 2023.

---

## ✨ Features

- **Hero** with the headline national-average coffee price and animated live
  counters (verified prices · counties covered · contributions).
- **Find your café** — text search plus a **“Near me”** geolocation button that
  ranks the closest cafés by distance.
- **Browse by county** — all 21 counties, sortable by price, rating or name.
- A scrollable feed of **self-contained visualization cards**, each with a title,
  chart/ranked list, one-line insight and source footer:
  - County price heat-grid
  - Price-distribution histogram (most common price)
  - Extremes stat tiles (cheapest/priciest county & coffee)
  - **Cheapest** and **Most expensive** coffee leaderboards (swipeable carousels)
  - **The Coastal Tax** — coast vs. inland, by region
  - **How long you work for a coffee** — price in minutes of work, by sector
  - A decade-long **price trend** with the euro-adoption marker
  - **Perfect cafés** — flawless 5.0 Google ratings
- **Live feed** of recent crowdsourced contributions + floating **toast** alerts,
  read back from the database (or this device) so submissions survive a refresh.
- **Favorites** — heart any café into a localStorage-backed “My Cafés” list.
- **Contribute** flow — a two-mode modal:
  - **Report a price** → writes to the `contributions` table and lands in the live feed.
  - **Add a café** → creates a café (located from its city/county) that appears
    instantly in search and as a pin on the map.
- **Moderation** — crowdsourced cafés are saved with `status: 'pending'`. They show
  everywhere with a “Pending review” badge but are **excluded from county & national
  averages** until an admin approves them. (DB row-level security only lets the
  public insert *pending* rows — see `supabase/schema.sql`.)
- **Methodology** funnel + transparent source attributions, and a disclaimer footer.

Design: mobile-first, card-based, premium dark espresso theme with cream text and
caramel/amber-gold accents, a serif display face (Fraunces) for the wordmark and
card titles, and a clean sans (Inter) for body copy.

---

## 🧱 Tech stack

| Layer     | Choice                                            |
| --------- | ------------------------------------------------- |
| Framework | **Next.js 14** (App Router) + **TypeScript**      |
| Styling   | **Tailwind CSS** (custom espresso palette)        |
| Charts    | **Recharts**                                      |
| Database  | **Supabase** (Postgres) — optional                |

---

## 🚀 Getting started

**Prerequisites:** Node.js 18.17+ (tested on Node 22) and npm.

```bash
npm install
npm run dev
```

Open <http://localhost:3000>. That's it — the app is fully interactive on bundled
mock data with **no environment variables and no database required**.

### Scripts

| Command          | What it does                                            |
| ---------------- | ------------------------------------------------------- |
| `npm run dev`    | Start the dev server                                    |
| `npm run build`  | Production build                                        |
| `npm run start`  | Serve the production build                              |
| `npm run seed`   | Push the mock dataset into a configured Supabase project |

---

## 📁 Project structure

```
app/
  layout.tsx            Root layout, fonts, <Providers>
  page.tsx              Single-page composition of all sections
  globals.css           Tailwind layers + theme base
  icon.svg              Coffee-cup favicon
  api/contribute/route.ts   POST endpoint → contributions table (or no-op)
components/
  Hero, Nav, Marquee, SearchSection, CountyBrowser,
  LiveFeed, Favorites, ContributeModal, ToastHost,
  Methodology, Footer, CafeCard, providers.tsx
  cards/                One reusable component per visualization
  ui/                   Card shell, Carousel, Badge, Stars, icons, hooks
lib/
  types.ts              Domain types (mirror the DB tables)
  utils.ts              Formatting, distance, heat colors, time-ago
  supabase.ts           Optional Supabase clients (null-safe)
  data/
    counties.ts         21 counties + cities, base prices, tourist bumps
    cafes.ts            Deterministic generator → 150 cafés
    contributions.ts    Seeded recent reports
    historical.ts       Long-run price series
    wages.ts            Sector wages for "minutes of work"
    index.ts            Central exports + ALL derived aggregates
supabase/
  schema.sql            Tables, indexes, RLS policies
scripts/
  seed.ts               Bulk-load the mock data into Supabase
```

Every visualization is a standalone component under `components/cards/`, wrapped in
the shared `<Card>` shell, so cards are easy to reorder, reuse or remove.

---

## 🎲 How the mock data works

All data is **generated deterministically** by a seeded PRNG
(`lib/data/cafes.ts`). The same 150 cafés, prices, ratings and dates are produced
on every run — server and client alike — so there are **no hydration mismatches**
and the numbers in the cards never drift between reloads.

Prices are derived from each county's base espresso price plus a city-level
**tourist bump** (Dubrovnik old town, Rovinj, Opatija, Makarska…) plus bounded
jitter. Coastal counties land well above inland Slavonia — which is exactly what
powers the “Coastal Tax” card.

**Everything is fictional.** No real businesses, prices or ratings are represented.

---

## 🗄️ Swapping mock data for real Supabase data

The app reads everything through one provider, so moving to a real backend is just
env + a SQL paste — no per-component code changes.

1. **Create a Supabase project** at <https://supabase.com>.
2. **Create the schema + seed in one paste** — open the Supabase **SQL editor**,
   paste the contents of `supabase/setup.sql` (schema + all 150 cafés, counties,
   history and contributions) and **Run**. No secret key needed — the SQL editor
   runs as the table owner and bypasses RLS. (Regenerate any time with
   `npm run build:sql`; or run `supabase/schema.sql` then `supabase/seed.sql`.)
3. **Configure env** — copy `.env.local.example` to `.env.local` and add your
   project URL + a public key (new publishable key preferred), then restart `dev`:

   ```ini
   NEXT_PUBLIC_SUPABASE_URL=https://YOUR-PROJECT.supabase.co
   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_xxx
   # legacy alternative: NEXT_PUBLIC_SUPABASE_ANON_KEY=...
   ```

4. *(Optional)* For programmatic seeding (`npm run seed`) or the `/api/contribute`
   server route, also add the **secret** key — server-only, never exposed:

   ```ini
   SUPABASE_SECRET_KEY=sb_secret_xxx   # or legacy SUPABASE_SERVICE_ROLE_KEY
   ```

5. **That's it — the app wires itself up.** When `NEXT_PUBLIC_SUPABASE_*` is set,
   the client `DataProvider` (`components/providers.tsx`) automatically:
   - fetches `cafes` and recent `contributions` from Supabase on load (the
     `@supabase/supabase-js` client is lazy-loaded **only** in this case, so the
     demo bundle stays lean), and
   - writes new submissions back — price reports → `contributions`, new cafés →
     `cafes` with `status: 'pending'`.

   Every aggregate (county averages, leaderboards, histogram, the map's colors…)
   is recomputed by the pure `deriveStats(cafes)` in `lib/data/derive.ts`, so the
   whole UI reflects the live data with no per-card changes. With **no** env set,
   the same provider falls back to the bundled mock data and persists your own
   submissions to `localStorage`, so they survive a refresh in the demo.

   > The long-run **price trend** uses the bundled `historical_prices` series (the
   > seed pushes it to the DB too, but the chart reads the bundled copy).

### Moderation / approving a café

Row-level security lets the public insert cafés **only** as `pending`, so a
submission never moves the averages on its own. A moderator (using the
service-role key) approves one by flipping its status:

```sql
update public.cafes set status = 'approved' where id = '<cafe id>';
```

Once approved, it folds into the county and national averages on the next load.

---

## 🔐 Environment variables

| Variable                               | Required | Purpose                                              |
| -------------------------------------- | -------- | ---------------------------------------------------- |
| `NEXT_PUBLIC_SUPABASE_URL`             | No       | Supabase project URL (enables reads & writes)        |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | No       | Public key, `sb_publishable_…` (client-safe, RLS)    |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY`        | No       | Legacy public key (used if publishable is unset)     |
| `SUPABASE_SECRET_KEY`                  | No       | Server-only; `sb_secret_…` for `npm run seed` / API  |
| `SUPABASE_SERVICE_ROLE_KEY`            | No       | Legacy server-only key (alternative to the secret)   |

None are needed for the mock-data experience. The publishable key is designed to
be exposed to the browser; the secret key must never be.

---

## 📲 Progressive Web App (PWA)

Kavadex is installable and works offline, via **[`@serwist/next`](https://serwist.pages.dev)** (Workbox).

- **Manifest** — `app/manifest.ts`, served at `/manifest.webmanifest` (name *Indeks cijena kave*, `short_name` *Kava Indeks*, `display: standalone`, theme & background `#120A08`, 192 / 512 / maskable icons).
- **Service worker** — `app/sw.ts`, compiled to `public/sw.js` at build:
  - App shell (HTML/CSS/JS/fonts/icons) is **precached / cache-first** → instant load + offline.
  - Supabase price data is **network-first** (5 s timeout, 24 h fallback cache) → fresh online, last-known offline; writes (POST) bypass the cache entirely.
  - `skipWaiting` + `clientsClaim` → the SW **auto-updates**; users are never stuck on an old version.
- **Install UX** — `components/PWAInstall.tsx`: an *"Instaliraj aplikaciju"* button (Android/desktop `beforeinstallprompt`, auto-hides if installed or unsupported) and a dismissible iOS-Safari *"Dodaj na početni zaslon"* hint.
- **Dev vs prod** — the SW is **disabled in `next dev`** and only active in a production build.

### Test it / run a Lighthouse PWA audit
The service worker only runs in a production build:

```bash
npm run build && npm run start      # http://localhost:3000
```

In **Chrome**: DevTools (F12) → **Lighthouse** → run the audit; or **Application** → **Manifest** / **Service Workers** to inspect, and **Application → Service Workers → Offline** to test offline.

### Still required for full installability (manual)
- **Replace the placeholder icons** in `public/icons/` with real branded artwork. Regenerate placeholders with `npm i -D sharp && node scripts/build-icons.mjs`.
- **Serve over HTTPS** in production (PWAs require a secure context; `localhost` is exempt for local testing).
- *Optional:* a first-ever load while offline relies on the runtime page cache; for a guaranteed cold-offline boot, add a Serwist navigation fallback to a precached `/~offline` page.

---

## ⚠️ Disclaimer

Kavadex is a demonstration. All cafés, prices, ratings, contributions and wage
figures are **synthetic mock data** and do not represent real businesses or actual
prices. Wage bands are loosely inspired by Croatian Bureau of Statistics (DZS)
reporting; historical prices before 2023 are illustrative conversions from the
Croatian kuna.
