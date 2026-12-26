# SEO Strategy — Diving Club Trincomalee (divingclub.lk)

## Strategic Overview

The site has an exceptionally strong technical foundation — all pages export typed `Metadata`, every page has JSON-LD structured data, a dynamic `sitemap.ts` and `robots.ts` exist, semantic HTML with breadcrumbs and internal linking is in place, and 12 blog posts are now live. The gap is in **content authority**, **off-page trust signals**, and **social proof**.

**Core thesis**: Ranking #1 in Trincomalee diving is achievable within 6 months for long-tail terms. Beating International Diving School for head terms requires 12 months of consistent content and citation building. The biggest searches are for places to visit in Trincomalee, Pigeon Island, whale watching, and scuba diving in Sri Lanka. We do not run HMS Hermes trips: she lies off Batticaloa.

---

## Keyword Architecture

The keyword for each page, with search volumes from Google Keyword Planner (26 December 2026), is in [docs/keyword-map.csv](docs/keyword-map.csv). One primary keyword per page, never used twice. The volumes that used to be listed here had no source and were wrong.

---

## Schema Implementation (Completed)

### Root Layout (`app/layout.tsx`)
- `@type: ["LocalBusiness", "EducationalOrganization"]` ✅
- `sameAs`: Facebook, Instagram, PADI directory ✅
- `areaServed`: Trincomalee, Nilaveli, Uppuveli ✅
- `knowsAbout`: Scuba Diving, PADI Certification, Wreck Diving ✅
- `telephone`: +94743945010 (international format) ✅

### Course Pages
- `CourseInstance` with schedule dates ✅
- `educationalCredentialAwarded` ✅
- `EducationalOrganization` provider type ✅

### Dive Site Pages
- `["TouristAttraction", "SportsActivityLocation"]` dual type ✅
- `additionalProperty` for depth, difficulty, season, visibility ✅

### Activity Pages
- `["TouristAttraction", "SportsEvent"]` for whale watching / try diving ✅
- `eventSchedule` and `location` on seasonal activities ✅

### Blog Posts
- `Article` with `datePublished`, `dateModified`, `author` ✅
- `FAQPage` on all 12 posts ✅
- `BreadcrumbList` via nav element ✅

### Still to Add (Phase 2)
- `AggregateRating` — requires 20+ real reviews collected first
- `Review` JSON-LD on top 5 course pages — requires real reviews
- `speakable` on homepage, `/scuba-diving-in-trincomalee`, best-time blog post

---

## GEO / AI Search Strategy

None of the five competitors are optimizing for AI citations. This is the fastest differentiation path.

**Factual density rule**: Every page that should be AI-cited contains specific numbers (depths, dates, temperatures, costs). "Klathipa Deep runs from 28 to 40 m" gets cited. "Amazing dive site" does not. All 12 blog posts were written to this standard.

**Featured snippet formatting**: All informational content uses 40–60 word direct-answer paragraphs beginning with the question rephrased. This is the exact format Google extracts for AI Overviews.

**Wikipedia**: The HMS Hermes Wikipedia article exists. Add a "Diving" section with verifiable naval history sources. This is the single highest-leverage AI citation action.

**Speakable schema**: Add to homepage, `/scuba-diving-in-trincomalee`, and `best-time-to-dive-trincomalee` post.

**robots.txt confirms** GPTBot, ClaudeBot, PerplexityBot are allowed (verified in existing `robots.ts`).

---

## Off-Page Priority Queue

### Week 1 (Do First)
1. **Google Business Profile** — verify "Diving Club" at 74/9 Sandy Cove, 31000 Trincomalee. Without this, the local 3-pack is closed. Set primary category: Scuba Instructor.
2. **PADI directory** — listing exists at padi.com/dive-center/sri-lanka/diving-club/ — verify it links to divingclub.lk with matching NAP.
3. **TripAdvisor** — claim/create listing. Start review collection immediately.

### Week 2–4
4. **Review collection** — print QR code cards linking directly to TripAdvisor review form. Target: 30 reviews in 90 days.
5. **NAP audit** — canonical NAP: "Diving Club | 74/9, Sandy Cove, Trincomalee, 31000, Sri Lanka | +94743945010"

### Months 2–6
6. **Citation building**: sltda.gov.lk, viator.com, getyourguide.com, Lonely Planet, WikiVoyage
7. **Link building**: Pitch HMS Hermes guide to naval history blogs, WW2 sites, wreck diving forums
8. **Hotel partnerships**: Fort Frederick Hotel, Club Oceanic, Chaaya Blu — diving package + reciprocal link

---

## KPI Targets

| Metric | Baseline | 3-Month | 6-Month | 12-Month |
|--------|----------|---------|---------|----------|
| Organic clicks (GSC) | ~0 | 300–500/mo | 1,500–2,500/mo | 5,000–8,000/mo |
| Keywords top 10 | ~0 | 25–40 | 80–120 | 200+ |
| "scuba diving trincomalee" rank | Unranked | Top 20 | Top 5 | #1–3 |
| "hms hermes wreck dive" rank | Unranked | Top 5 | #1–2 | #1 |
| TripAdvisor reviews | 0 | 30+ | 60+ | 100+ |
| GBP views | 0 | 500/mo | 2,000+/mo | 4,000+/mo |
| Domain Authority (Ahrefs DR) | ~5 | 10–12 | 20–25 | 30–35 |
| External backlinks | ~0 | 10–15 | 40–60 | 100+ |
| Blog posts live | 12 | 14–16 | 18–20 | 24+ |
| Featured snippets | 0 | 3–5 | 10+ | 15+ |
| AI citations | 0 | Occasional | Regular | Consistent |
