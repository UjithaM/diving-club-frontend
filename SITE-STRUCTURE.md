# Site Structure — URL Hierarchy & Keyword Assignments

## URL Architecture

```
divingclub.lk/
├── /                                          ← Home
├── /about                                     ← About
├── /about/padi-certification                  ← PADI Credentials (to create)
├── /contact                                   ← Contact
├── /faq                                       ← FAQ
├── /gallery                                   ← Gallery
├── /book                                      ← Booking
│
├── /scuba-diving-in-trincomalee               ← Trincomalee Pillar
├── /scuba-diving-in-sri-lanka                 ← Sri Lanka Pillar
│
├── /courses                                   ← Courses Index
│   └── /courses/[slug]                       ← Whatever is active in the admin
│
├── /dive-sites                                ← Dive Sites Index
│   └── /dive-sites/[slug]                    ← Whatever is active in the admin
│
├── /activities                                ← Activities Index
│   └── /activities/[slug]                    ← Whatever is active in the admin
│
└── /blog                                      ← Blog Index
    ├── /blog/hms-hermes-wreck-complete-guide
    ├── /blog/best-time-to-dive-trincomalee
    ├── /blog/is-scuba-diving-scary-beginners-guide
    ├── /blog/blue-whale-watching-trincomalee-guide
    ├── /blog/pigeon-island-snorkeling-diving-guide
    ├── /blog/padi-open-water-course-what-to-expect
    ├── /blog/best-dive-sites-sri-lanka-complete-guide
    ├── /blog/hms-hermes-history-world-war-2
    ├── /blog/underwater-photography-trincomalee-guide
    ├── /blog/diving-trincomalee-vs-hikkaduwa
    ├── /blog/divemaster-career-guide-sri-lanka
    └── /blog/trincomalee-travel-guide-diving-holiday
```

---

## Keyword-to-Page Mapping

See [docs/keyword-map.csv](docs/keyword-map.csv): one primary keyword per page, never used twice.

---

## Internal Linking Map

- Blog posts link to booking pages in the text, and through the `relatedActivities`, `relatedCourses` and `relatedDiveSites` lists in `lib/data/blog-posts.ts`. The page only shows items that are live in the admin.
- Dive sites link to courses through "Related Courses" in the admin.
- `node scripts/seo-check.mjs https://divingclub.lk` finds broken links, doubled titles and typed prices.

---

## Sitemap Priority Matrix

| Priority | Pages |
|----------|-------|
| 1.0 | Home `/` |
| 0.95 | `/scuba-diving-in-trincomalee` |
| 0.9 | `/courses`, `/activities`, `/dive-sites`, `/scuba-diving-in-sri-lanka` |
| 0.85 | All course detail pages, all dive site detail pages |
| 0.8 | `/about`, `/book`, activity detail pages |
| 0.75 | All blog posts |
| 0.7 | `/faq`, `/blog` index |
| 0.6 | `/gallery`, `/contact` |

---

## Schema Coverage by Page Type

| Page Type | Schema Types | Status |
|-----------|-------------|--------|
| Root layout | LocalBusiness + EducationalOrganization + sameAs | ✅ Complete |
| Home | TouristAttraction + FAQPage | ✅ Existing |
| Course detail | Course + CourseInstance + EducationalCredentialAwarded + FAQPage | ✅ Enhanced |
| Dive site detail | TouristAttraction + SportsActivityLocation + additionalProperty + FAQPage | ✅ Enhanced |
| Activity detail | TouristAttraction + SportsEvent (seasonal) + FAQPage | ✅ Enhanced |
| Blog post | Article + FAQPage | ✅ New |
| Blog index | Blog | ✅ Existing |
| FAQ page | FAQPage | ✅ Existing |
| About page | Person + AboutPage + LocalBusiness | ✅ Existing |
| Contact page | ContactPage + LocalBusiness | ✅ Existing |
| AggregateRating | To add after 20+ real reviews | ⏳ Pending reviews |
| Speakable | Homepage + /scuba-diving-in-trincomalee + best-time blog | ⏳ Phase 2 |
| Review JSON-LD | Top 5 course pages | ⏳ Phase 3 |
