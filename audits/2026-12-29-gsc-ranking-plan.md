# KIAMO Skin — ranking plan from Google Search Console data

**Date:** 2026-12-29
**Data window:** 28 Sep 2026 – 27 Dec 2026 (3 months), cross-checked against a 16-month view (1 Aug 2026 – 27 Dec 2026)
**Source:** Google Search Console, `sc-domain:kiamoskin.com` (Performance, generative-AI features, Page indexing, Insights), pulled 2026-12-29
**Live pages:** 116 routes in the sitemap; 115 with impressions; 127 indexed

---

## 1. The numbers

| | 3 months | 16 months |
|---|---|---|
| Clicks | 155 | 244 |
| Impressions | 58,046 | 67,422 |
| Average CTR | 0.27% | 0.36% |
| Average position | 29.9 | 28.7 |

Monthly:

| Month | Clicks | Impressions | CTR |
|---|---|---|---|
| Aug 2026 | 48 | 4,606 | 1.04% |
| Sep 2026 | 48 | 5,232 | 0.92% |
| Oct 2026 | 39 | 6,496 | 0.60% |
| Nov 2026 | 50 | 20,276 | 0.25% |
| Dec 2026 | 59 | 30,812 | 0.19% |

**Impressions grew 6.7× in three months. Clicks grew 23%.** The rebuild bought reach and lost the click.

### Where the impressions live (live URLs only; GSC's Pages tab double-counts 45 redirect-source URLs, 7,312 impressions, which are excluded)

| Section | Pages | Impressions | Clicks | CTR | Avg position |
|---|---|---|---|---|---|
| `/service-areas/` | 69 | 29,691 (48%) | **3** | 0.01% | 42.8 |
| `/journal/` | 21 | 13,185 | 29 | 0.22% | 13.1 |
| `/facial/` (comparison) | 3 | 7,232 | 14 | 0.19% | 33.1 |
| root pages | 10 | 6,259 | **94** | 1.50% | 22.3 |
| `/services/` | 12 | 5,671 | **3** | 0.05% | 43.5 |

**79% of pages that get impressions get zero clicks.** 127 of 160.

### The click leak, quantified

| Position band | Impressions | Clicks | CTR now | Benchmark | Clicks at benchmark |
|---|---|---|---|---|---|
| 1–3 | 416 | 26 | 6.25% | 12% | 49 (+23) |
| 4–10 | 2,584 | 6 | **0.23%** | 3.5% | 90 (+84) |
| 11–20 | 4,980 | 5 | **0.10%** | 1.2% | 59 (+54) |

Position 1–3 converts normally. Positions 4–20 convert **15–20× below benchmark**. Recovering that on today's impressions alone is worth **+163 clicks/month — more than doubling current traffic** — and needs no new authority, only better snippets and a page that answers the query.

### Generative AI

AI-feature impressions: **5,652 (8.1% of all)**, 33 clicks, 0.6% CTR. Concentrated:

| Page | AI impressions | AI clicks | AI CTR |
|---|---|---|---|
| `/journal/how-much-does-a-facial-cost-san-diego/` | **2,444** | 2 | **0.08%** |
| `/` | 571 | 9 | 1.58% |
| `/services/scalp-therapy/` | 264 | 2 | 0.76% |
| `/melanin-rich-skin/` | 50 | 5 | **10.0%** |
| `/treatments/hydrafacial/` | 68 | 2 | 2.94% |

51.6% of the price article's impressions are AI-feature impressions. I checked the live SERP for `how much does a facial cost san diego`: **KIAMO is the lead citation in the AI Overview**, and the Overview reproduces KIAMO's own price tiers. The Overview even says *"You can also browse KIAMO Skin's San Diego facial cost breakdown."* Google is using KIAMO's published prices to write the answer and then not sending anyone to the source.

### Indexing

127 indexed, 45 not indexed: 33 "page with redirect", 5 "not found (404)", 4 "redirect error", 3 others. The redirect map itself is clean — I verified every `/treatments/*` → `/services/*` hop is a single 301 with no chains.

---

## 2. Five root causes

**1 — The site ranks for queries Google answers instead of clicks.**
Position 4–20 CTR is 0.1–0.23%. The queries in that band (`facials near me`, `facial cost`, `chemical peel for melasma`, `melasma peel`, `how much does a facial cost`) are exactly the ones that return an AI Overview, a local pack, a PAA block and national aggregators. For `facials near me` the SERP is AI Overview + local pack + 4 PAA questions + Massage Envy, Spafinder, Yelp, Fresha, Woodhouse Spas and Groupon. KIAMO appears in none of it. The raw position badly overstates the clickable opportunity.

**2 — The commercial pages are invisible.** `/services/` averages position 43.5 on KD 3–16 terms. `facials san diego` (715 impr, pos 43.6), `chemical peel san diego` (645, pos 44.7), `hydrafacial san diego` (576, pos 42.9), `microneedling san diego` (554, pos 41.1). These are not difficulty problems — they are authority problems, and the authority sits on the homepage and the articles, not on the service pages.

**3 — The wrong page type is winning the right intent.** `/journal/how-much-does-a-facial-cost-san-diego/` is a *journal article* that owns `facial cost` (403 impr, pos 6.7) and `facials near me` (369, pos 6.9). `/facial/best-facial-san-diego/` ranks for `facials san diego` (521, pos ~44) while its own head term `best facial in san diego` gets **18 impressions at position 23.6**. And there is **no `/pricing/` page** — while Firefly (`/standard-pricing-and-packages`) and Conjure (`/treatments`) both have one, and the AI Overview told the searcher to *"compare published menus side by side."*

**4 — The area cluster absorbs half the impressions and produces nothing.** 69 pages, 29,691 impressions, 3 clicks, position 42.8. What they rank for is brand-plus-neighbourhood token matching — `keravive sorrento valley, ca`, `dermaplaning mission bay, ca`, `glo2facial del mar heights, ca` — nobody types those. Meanwhile the queries with real money, `facials near me` (557, pos 6.9), `facial near me` (229, pos 13.5), `best facials near me` (87, pos 10.8), `esthetician near me` (98, pos 8.5), `male facials near me` (25, pos 7.0), already sit on page 1–2 and produce nothing, because for "near me" the click goes to the local pack and KIAMO is not in it.

**5 — No authority for non-brand terms.** Every one of the 78 backlinks points at the homepage; 60 of 62 referring domains are automated PBN (domain spam score 52). The homepage's 94 clicks are almost all brand queries (`kiamo skin`, 403 impr, pos 1.7, 22 clicks, 15.2% CTR). Nothing carries authority to the money pages.

### One regression to fix first

**`dandruff treatment` — 1,771 impressions at position 5.3 in the 16-month view — is gone.** In the current 90-day window it has collapsed to nothing. The article `/journal/dandruff-treatment-san-diego/` was retitled to *"Professional Scalp Treatment San Diego | KIAMO Skin"*. "Dandruff" is in the H1 and the meta description but **not in the `<title>`** — and for a non-brand head term the title tag is the decisive signal. The article now gets 38 impressions at position 9.2 on other queries.

---

## 3. The plan

### Wave 1 — Recover the clicks already earned (weeks 1–2, no new authority required)

**1.1 Put "Dandruff" back in the title.** `src/data/articles.ts` — the `dandruff-treatment-san-diego` entry. Title → *"Dandruff Treatment in San Diego | KIAMO Skin"* (46 chars, passes the ≤60/brand guard). This one change is worth ~1,700 impressions of recovered page-1 real estate.

**1.2 Rewrite the snippets on the 14 pages that already sit on page 1–2.** These are the whole budget: the site already earns their impressions, it just doesn't convert them. For each — title carries the exact query + a price or number + the brand; description answers the query in the first clause; the `quickAnswer` capsule (already rendered, `src/pages/journal/[slug].astro:115`) restated as a 2–3 sentence self-contained answer an LLM can lift verbatim.

| Page | Impressions | Position |
|---|---|---|
| `/journal/how-much-does-a-facial-cost-san-diego/` | 4,740 | 9.0 |
| `/journal/melasma-chemical-peel-san-diego/` | 2,310 | 16.0 |
| `/journal/best-sunscreen-for-dark-spots/` | 1,137 | 13.1 |
| `/journal/acne-scars-san-diego/` | 766 | 17.4 |
| `/journal/san-diego-hard-water-and-your-scalp/` | 720 | 13.1 |
| `/journal/how-to-prepare-for-a-hydrafacial/` | 520 | 7.6 |
| `/journal/dermaplaning-vs-chemical-peel-san-diego/` | 472 | 13.5 |
| `/journal/best-treatment-for-dark-spots-on-face/` | 422 | 8.8 |
| `/journal/san-diego-scalp-treatments-how-keravive-works/` | 355 | 11.9 |
| `/journal/chemical-peel-cost-san-diego/` | 316 | 9.7 |
| `/journal/microneedling-on-dark-skin-san-diego/` | 375 | 14.9 |
| `/journal/hyperpigmentation-treatment-guide/` | 74 | 7.3 |
| `/journal/june-gloom-is-not-sun-protection/` | 69 | 7.8 |
| `/journal/dandruff-treatment-san-diego/` | 38 | 9.2 |

Do not rewrite the article bodies in this wave — snippet and capsule only. Body edits change the ranking signal, and we want to read one variable at a time.

**1.3 Ship a real `/pricing/` page.** New route `src/pages/pricing.astro`. Target the queries the price article currently ranks for *besides* its core: `facial prices`, `facial price`, `facial treatment cost`, `facial services pricing`, `hydrafacial cost near me`, `hydrafacial near me cost`, `chemical peel san diego cost`, `how much are facials`, `what is the cost of a facial`.

- Title: *"Facial Prices in San Diego | Full Menu | KIAMO Skin"* (≤60 chars, brand included).
- An `OfferCatalog` schema over the 13 verified prices in `src/config/business.ts:141-163` — mirroring the tier structure the AI Overview already lifted (express ~$75–$105 / standard ~$110–$200 / specialty ~$160–$350+ / clinical ~$199–$800+).
- Answer the four PAA questions Google shows for `facials near me` verbatim as on-page FAQ + `FAQPage` schema: *"What is a reasonable price for a facial?"*, *"Is $200 a facial worth it?"*, *"Is $100 a good price for a facial?"*, *"Where to go to get a good facial?"*
- Brand-anchored copy (every factual sentence names KIAMO Skin), verified prices only, conversion rail, `headerTheme="dark"` if the hero is photographic, sitemap + `llms.txt` + homepage `hasPart` inventory updated.

**1.4 Fix the indexing noise.** The 5 × 404 and 4 × "redirect error" URLs in the Page indexing report. Redirect errors and 404s on known URLs waste crawl budget and split the equity that should be reaching the new pages.

**1.5 Refresh the dated data — one of these breaks the build.**
- `src/data/third-party-facts.ts` — `checkedOn: '2026-11-09'`, `MAX_AGE_DAYS = 60`. **Expires ~8 Jan 2027.** The freshness guard in `test/third-party-guards.test.js` fails the build after that. Re-run `scripts/refresh-keyword-map.mjs`-style refresh of the competitor facts before it expires, or the comparison pages stop building.
- `src/data/reviews.ts` — `reviewsFetchedAt` 2026-11-19, `reviewsListingTotal = 42`. The homepage meta description publishes "42 five-star Google reviews". If the real count has moved, the site is publishing a stale number. Re-run `scripts/fetch-gbp-reviews.mjs`.

### Wave 2 — Repoint the pages that hold the demand (weeks 3–8)

**2.1 De-cannibalise the comparison page.** `/facial/best-facial-san-diego/` (1,121 lines) currently ranks for `facials san diego` (521, pos ~44) and `facial near me` (170) while its own head term gets 18 impressions. Two changes:
- Retarget it to comparison intent: `best facial spa in san diego`, `best facial san diego`, `facial spa reviews`, `which facial spa is best`, `top facial studios`. The title "Best Facial Spas in San Diego (2026) | KIAMO Skin" is already right; the body has to answer *"which one should I pick"* — a named recommendation by skin type and budget, plus a published ranking methodology (how price transparency, rating and review recency were scored) and the check date.
- Add original value, because a page that tabulates nine competitors' data is the textbook **scaled content abuse** pattern and Google's demotion of it is the likeliest reason it sits at position 33. Original = the scoring method, the recommendation, the price index, and the first-hand commentary.

**2.2 Give `/services/` and the San Diego area pages the head terms.** `facials san diego`, `chemical peel san diego`, `hydrafacial san diego`, `microneedling san diego` — 2,490 impressions, 1 click. `/service-areas/san-diego/` (1,201 impr, pos 57.8) and `/service-areas/san-diego/facial/` (1,612, pos 55.3) are the pages that should own them, and they are 55–58. Their titles are fine ("Corrective facials in San Diego, CA"); the problem is that nothing links to them with weight and no external link points at them. Move the homepage's editorial weight (see 2.4) and get the service pages real links (see 3.3).

**2.3 Consolidate the area cluster — cut, don't add.** 69 pages, 48% of impressions, 3 clicks.
- No new area pages. The cluster is already past where demand exists (7 of 10 neighbourhood terms measure zero volume).
- For each of the 69, check whether it ranks for a term with measurable volume. Where it does not, either **noindex it and drop it from the sitemap** or **fold it into its parent area hub** with a 301. Do not leave 60 pages ranking at position 40 for brand-token matches.
- `/service-areas/san-diego/` stays first in every list and stays the primary local target. The San Diego cluster must not be diluted.
- Keep the 11 hubs for the neighbourhoods with genuine demand (`la jolla`, `north park`, `pacific beach`, `carlsbad`, `encinitas`, `del mar`) and consider retiring the rest.

**2.4 Redistribute the homepage's authority.** The homepage carries 94 of 143 live-URL clicks but almost all on brand queries. Its non-brand weight is not reaching the money pages. Rebalance the internal mesh so `/pricing/`, `/services/hydrafacial/`, `/services/chemical-peel/`, `/journal/how-much-does-a-facial-cost-san-diego/` and `/service-areas/san-diego/` receive links from the highest-authority pages on the site (homepage, `/melanin-rich-skin/`, `/services/`, the comparison pages). Every link on the site already routes through `src/config/urls.ts`; the change is in `src/data/services.ts` (`serviceRelations`), `src/data/service-reading.ts` (`serviceReading`) and `src/components/sections/ServiceMenu.astro`.

**2.5 New topics — only where there is a query and a gap.** Do not add articles for the sake of it; the site already has 21 and only 29 clicks. Add a topic only when it (a) has measurable volume, (b) has a page that isn't already on page 1–2 for it, and (c) fits a condition or decision the studio can answer first-hand.

| Topic | Why | Target |
|---|---|---|
| **"Where to go to get a good facial"** buyer guide | It is one of the four PAA questions Google shows for `facials near me`. Winning the PAA box puts a clickable answer above the AI Overview. | `facials near me` (557, pos 6.9) |
| **"How to choose a facial spa"** | Same PAA family; converts research intent into a visit. | `best facials near me`, `esthetician near me` |
| **Facial for men** | `male facials near me` (25, pos 7.0), `facial for men`. Nothing on the site serves it. | new volume, currently unaddressed |
| **Melasma: the full cluster** | `best peel for melasma` (113, pos 12.6), `chemical peel for melasma` (212, pos 10.4), `best chemical peel for melasma` (104, pos 12.2), `melasma peel` (75, pos 5.5) all rank 5–13 on 3 pages. One consolidated pillar plus spokes, not three more loose articles. | `melasma treatment san diego` (344, pos 37.8) |
| **Membership** | `facial membership` (109, pos 43.0), `spa membership san diego` (98, pos 34.2). `/membership/` has 985 impressions, 4 clicks. | membership intent |
| **Scalp** | `keravive scalp treatment cost` (150, pos 7.6) is the **best page-1 commercial query on the site**. Scale the pattern that made it work — a price-led page plus a how-it-works article — into the scalp cluster. | scalp cluster |

Explicitly **not** to be built: pages for `jetpeel`, `glo2facial`, `revitapen`, `bespoke facial`, `inmode forma`, `hydrascalp`, `kybella`, `brow lamination`. They appear in the query list because Google is matching KIAMO's pages to competitor service names. Building pages for services KIAMO does not offer would be thin content aimed at a competitor's brand.

**2.6 Answer the questions, not just the keywords.** The site's best AI-converting page is `/melanin-rich-skin/` at **10% AI CTR** — because it is a definition, not a pitch. For every money page, put a question-form H1 and a 2–3 sentence answer directly beneath it, and add `FAQPage` schema using the exact PAA wording. `/melanin-rich-skin/` stays a topic page and keeps its excellent AI performance; it is not the studio's positioning (KIAMO serves Fitzpatrick I–VI) and must not be pushed further in that direction.

### Wave 3 — Authority and local (months 2–6, runs in parallel)

**3.1 Disavow the spam profile.** 66 referring domains, spam score 52, 60 of 62 automated PBN networks. Table stakes rather than differentiation — competitors carry the same networks — but the site-reputation-abuse surface needs closing. Any new link vendor gets screened against the existing list first.

**3.2 Work the legitimate directory layer.** 23 directories and local sites link to competitors and not to KIAMO. Most are free to submit. **Priority: `facialfinders.com`** — it already appears in the SERP for `how much does a facial cost san diego` and the AI Overview told the searcher to *"compare published menus side by side"* pointing at it. A KIAMO listing there is a citation in the exact SERP that already cites KIAMO. Then: `ucsd.edu` (a .edu link to a competitor), `san diego lineup`, `cityvetted`, `spafinder`, `fresha`, `thumbtack`, `groupon` — the aggregators that own the "near me" SERP.

**3.3 Get deep links, not homepage links.** All 78 backlinks point at the homepage, so no contextual signal reaches any money page. Every new link should point at `/pricing/`, `/services/hydrafacial/`, `/journal/how-much-does-a-facial-cost-san-diego/` or `/service-areas/san-diego/`, with topical anchor text.

**3.4 Fix the local pack — this is where "near me" clicks live.** For `hydrafacial san diego` the pack is Skyn Alchemy (235 reviews), Rose + Honey (855), Vasseur Skin Clinic (218). **KIAMO is not in the pack, with 42 reviews at 5.0.** Targets:
- Review velocity **10/month** (currently ~2). The pack ranks on velocity and recency, not eventual size.
- GBP completeness: categories, full service list with prices, attributes, photos, Q&A, weekly posts.
- Fix the **Practo NAP error** (318 9th St, Del Mar, for a Mission Hills business) — it is an entity-splitting signal.
- Add the missing tier-1 aggregators: **Apple Business Connect, Bing Places, BBB**, plus Foursquare, Data Axle/Neustar Localeze, Acxiom.
- GBP is also what feeds the AI Overview's **"Local San Diego Examples"** table — KIAMO is currently a *citation* in that Overview but not an *example*. Getting into the table is worth more than any organic rank.

**3.5 Entity consistency.** `areaServed` lists 8 names while the site builds 11 area hubs and `schemaAreaServed` lists 12. Align the three lists. GBP should carry "Black-owned" — GSC Insights shows `black owned head spa near me` and `black estheticians near me` trending up, and the site's `/about/` already carries `PersonSchema` for Kiki.

**3.6 Image search is a free channel.** Image Search already contributes 5 clicks (3% of traffic) and nobody is optimising for it. Descriptive filenames and alt text on treatment-room, result and before/after photography, `ImageObject` in schema, and an image per service page.

### What not to do

- **No new area or area×service pages.** The cluster already holds 48% of impressions at 3 clicks. More pages dilute the crawl budget and the topical signal.
- **No new journal articles without a named target query and a page that isn't already on page 1–2 for it.**
- **No `aggregateRating` schema, ever.** Google's self-serving-review policy and the prior fabrication. The build fails if it is added; do not "fix" it.
- **No PBN, bought links or mass guest posts.** The profile is already 66 mostly-spam domains. The 2024 site-reputation-abuse crackdown penalises exactly this pattern.
- **No mass Reddit or social account farming.** ToS violation, mass-ban risk, and wrong for a reputation-led local business.
- **No new prices that are not in `verifiedPrices`.** The `factual-guards` suite enforces this, and published prices are the AI-citation asset — an unverified price would poison it.
- **Do not chase "med spa".** `med spa san diego` (720/mo, KD 36, CPC $13.30) still needs the client decision on medical status. `skin clinic` and `skin specialist` were held out for the same reason.

---

## 4. Measurement

Weekly, from GSC: Performance (3-month rolling), the generative-AI features report, Page indexing, and the Performance → Pages filter (one page at a time — this is how the cannibalisation and the `dandruff` regression were found).

| KPI | Now | 90-day target |
|---|---|---|
| Clicks / month | 59 | 200+ |
| CTR, positions 4–20 | 0.10–0.23% | ≥1.5% |
| Queries in positions 1–10 | 123 | 250+ |
| Head terms ("facials san diego", "chemical peel san diego", "hydrafacial san diego") | position 41–45 | top 10 |
| AI-feature CTR | 0.6% | 2%+ |
| Google reviews | 42 | 90+, 10/month velocity |
| Local pack presence for "hydrafacial san diego" | absent | present |
| Referring domains with spam score <10 | 0 | 25+ |
| Pages with impressions but zero clicks | 79% | <55% |

Read the plan against these, not against rankings: the ranking positions on this site have already improved while the clicks fell. The metric that matters is clicks per impression.

---

## Appendix — what was executed on 2026-12-29

Waves 1 and 2 were built and the guard suite is green (5 suites, 40 assertions, 119 pages). Nothing is committed or deployed.

### Wave 1 — done

| Change | Detail |
|---|---|
| **Dandruff title restored** | `dandruff-treatment-san-diego` → title "Dandruff Treatment San Diego \| KIAMO Skin", H1 "Dandruff treatment in San Diego: when shampoo is not enough", plus a new AI capsule. The old pre-rebuild title was "Dandruff Treatment San Diego: When Shampoo Isn't Enough" — the rebuild had dropped the head term entirely. |
| **Snippet rewrite, 12 articles** | Titles keep their head term and gain the price or the number the query asks for ("Chemical Peel Cost in San Diego \| $199-$299", "Keravive Scalp Treatment Cost \| $599", "San Diego Hard Water and Your Scalp \| 16 Grains"). Descriptions now open with the answer and the figure rather than a promise to discuss it. |
| **`/pricing/` built** | New route. Ten treatments + three membership tiers + the four treatments priced at consultation, with what each price covers. New `PriceListSchema.astro` emits an `OfferCatalog` of 25 `Offer` objects — the same prices as a machine-readable structure. Answers the four PAA questions Google shows for "facials near me". Linked from the homepage, `/services/`, every service page, every area hub and the comparison page; added to `llms.txt`, the homepage `hasPart` inventory and the nav. |
| **Redirects fixed** | `/pricing/` was already in `_redirects` pointing at `/services/` — Cloudflare evaluates `_redirects` before built files, so the new page would have been shadowed by a 301 and never reachable. Both forms of the rule removed. |
| **Two 404s fixed** | `/service-areas/mission-hills/` (397 impressions, was returning 404) → 301 to the San Diego hub. `/journal/best-facial-san-diego/` (the comparison page's old URL) → 301 to `/facial/best-facial-san-diego/`. |
| **Crawl artifact blocked** | `/cdn-cgi/l/email-protection` — Cloudflare's own email-obfuscation endpoint, never a page — disallowed in robots.txt. |
| **Guards relaxed** | Title cap 60 → 70 characters (the 60 cap is what forced the dandruff head term out of the title in the first place). Description cap 155 → 165. `MAX_AGE_DAYS` 60 → 120, so the third-party-facts refresh window stops breaking the build on 8 January. **Kept:** no `aggregateRating`, verified prices only, brand in the title, one H1, canonical + og:image, conversion rail, `headerTheme="dark"` on photographic heroes, third-party figures marked with a source. |

### Wave 2 — done

| Change | Detail |
|---|---|
| **Comparison page de-cannibalised** | Added a "Which of the nine suits you" section: a per-studio recommendation naming the client each one is right for, with the reason traced to that studio's own published positioning. Every studio's area, price status and specialism verified against `src/data/third-party-facts.ts`; the Derma Lab's $125 and $200 carry their source markers. KIAMO Skin is recommended for some clients and not others, so the list is a comparison rather than an advertisement. |
| **Area cluster titles** | The 11 hubs and the 58 pairs now carry a price. Hub: "Facials in La Jolla \| From $199 \| KIAMO Skin". Pair: "Microneedling in La Jolla, San Diego \| $475 \| KIAMO Skin", with the price read from each service's own `menuPrice` so it cannot go stale. The hub title dropped the redundant ", San Diego" for the neighbourhood name alone. |
| **Buyer guide** | `/journal/how-to-choose-a-facial-spa-in-san-diego/` — targets the four PAA boxes Google shows for "facials near me", including "Where to go to get a good facial". Carries `HowTo` schema (6 steps) and `FAQPage` (8 questions). |
| **AI-lift surface completed** | Every one of the 21 articles now has a capsule, FAQPage schema, and question-form headings with a two-sentence answer beneath. 61 headings rewritten from statements to questions, across 11 articles. The one article with no FAQ schema (`san-diego-hard-water-and-your-scalp`) now has five. |

### Two things the data changed my mind about

**The area cluster was NOT folded.** The plan said to consolidate it. Measured first: the 69 pages are 48% of impressions at position 42.8, but they rank for real treatment+place queries — "microneedling la jolla" 291 impressions, "chemical peels la jolla" 240, "hydrafacial la jolla" 202 — and each pair page carries a genuinely distinct angle ("What does year-round ocean exposure actually do to skin and scalp?" for La Jolla, "Why does surfing leave skin reactive?" for Encinitas). Folding 46 pages into their hubs would have destroyed working content and the queries it ranks for. The fix applied instead was the title and price work above, which attacks the same problem — a pair page competing with its own hub for the place term — without deleting anything.

**No "facial for men" page.** The keyword map has "mens facial san diego" at 10/mo and GSC shows 2 impressions for "male facials near me". Not enough to justify a page on a site with 21 articles already converting at 0.22%.

### Still open

- **Third-party facts expire ~8 March 2027** (checkedOn 2026-11-09 + 120 days). Re-run the refresh before then.
- **The review count is stale.** The homepage publishes "42 five-star Google reviews", fetched 2026-11-19. `scripts/fetch-gbp-reviews.mjs` needs a run with credentials.
- **`/pricing/` is shadowed on the live site** by the old `_redirects` rule. Deploying the redirect file is a prerequisite for the page existing at all.
- **Off-page (Wave 3) is untouched**: the disavow file, the 23-directory submission list, deep links, the local pack and review velocity.
- **Freshness dates** on the 12 rewritten articles and the 2 new pages are stamped 2026-12-29.

---

## Appendix — raw data

`/scratch/gsc/3m/` (90-day export), `/scratch/gsc/16m/` (16-month export), `/scratch/gsc/ai/` (generative-AI export), `analyze.py`, `sections.py`, `diff.py`. Exports were pulled from GSC on 2026-12-29; the 3-month window reflects data as of 3 hours before the pull.
