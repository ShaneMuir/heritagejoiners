# Heritage Joiners: site audit (Phase 1, baseline)

_Audit date: 2 December 2026. Phase 1 only: nothing on the site has been changed. Phase 2 waits for approval._

## Context (filled in from the repo's CLAUDE.md)

- **What the site is for:** a one-man joinery and carpentry business (Rob, Heritage Joiners), based near Pontefract and covering Wakefield and West Yorkshire. It does general joinery, with heritage timber repair as a specialist strength.
- **Audience and actions:** homeowners, landlords and some heritage-property owners. The actions are (1) tap to call, (2) message on WhatsApp with photos, (3) the contact form.
- **Stack:** Astro 7 static build, Tailwind 4, self-hosted @fontsource fonts. No client framework; the only JavaScript is small inline scripts, plus GA4 and Turnstile on /contact.
- **Hosting:** Cloudflare Pages (`public/_headers`, `_redirects`, plus a Pages Function at `functions/api/contact.ts`).
- **Hard constraints (CLAUDE.md):** never edit tokens.css, typography.css, components.css or the BaseLayout structure. No new colours, fonts, sizes, dependencies or JS libraries. No prices except on 2 approved pages. Email never in plaintext. Contact details come from `site.ts`. "Pine" is banned in prose. The award wording is fixed. No invented reviews. Images are never re-encoded. Copy changes must follow `PRIVATE/content-guide.md`. **No git commands: the owner commits.**
- **Not available in this clone:** `PRIVATE/` (the content guide and keyword strategy) is gitignored and missing. Every copy proposal below has to be checked against it before it ships.

## How this was measured

- **Production equals the local build.** `dist/` (built from `main`) is byte-identical to https://heritagejoiners.co.uk (hash-checked on 4 pages, and SEO.md reports the same for all 63 routes in October).
- **Lighthouse 13.6** ran against **production**, so it includes the real Cloudflare CDN and brotli: 17 key pages × mobile and desktop × **3 runs**, and the **median** by performance score is reported.
- **axe-core 4.11** (WCAG 2.0/2.1/2.2 A+AA plus best-practice) ran on **all 79 routes** at 375px and 1350px through headless Chrome, after a scroll pass so lazy images and reveal animations settled.
- **html-validate 11.24** checked all 79 HTML files. **linkinator** crawled the local site, internal and external links. A Python inventory pass extracted titles, descriptions, canonicals, OG, headings, JSON-LD, images and word counts.
- **Ten auditor agents** each covered one area: a11y, SEO, UX, hygiene, duplicate copy, plus four content clusters. Each auditor's findings were re-checked by an **adversarial verifier** (7 refuted and dropped, many adjusted), then a **completeness critic** added 11 more. Duplicates are merged below.

## Baseline scorecard

### Lighthouse (production, median of 3)

| Page | Form | Perf | A11y | BP | SEO | FCP s | LCP s | TBT ms | CLS | KB | Req |
|---|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|
| `/about` | desktop | 100 | 100 | 100 | 100 | 0.32 | 0.36 | 0 | 0.022 | 514 | 12 |
| `/about` | mobile | 99 | 100 | 100 | 100 | 0.97 | 0.97 | 24 | 0.066 | 394 | 11 |
| `/areas/pontefract` | desktop | 100 | 100 | 100 | 100 | 0.34 | 0.46 | 0 | 0.001 | 840 | 13 |
| `/areas/pontefract` | mobile | 100 | 100 | 100 | 100 | 0.98 | 1.58 | 20 | 0.000 | 841 | 13 |
| `/areas/wakefield` | desktop | 100 | 100 | 100 | 100 | 0.34 | 0.46 | 0 | 0.001 | 836 | 13 |
| `/areas/wakefield` | mobile | 100 | 100 | 100 | 100 | 0.98 | 1.73 | 22 | 0.016 | 836 | 13 |
| `/blog` | desktop | 100 | **95** | 100 | 100 | 0.33 | 0.37 | 0 | 0.038 | 2500 | 28 |
| `/blog` | mobile | 97 | **96** | 100 | 100 | 0.97 | **2.58** | 31 | 0.000 | 1187 | 17 |
| `/blog/flat-roof-repair-wakefield` | desktop | 100 | **95** | 100 | 100 | 0.32 | 0.40 | 0 | 0.001 | 606 | 12 |
| `/blog/flat-roof-repair-wakefield` | mobile | 100 | **96** | 100 | 100 | 0.96 | 1.41 | 22 | 0.029 | 825 | 14 |
| `/case-studies/counting-house` | desktop | 100 | **96** | 100 | 100 | 0.33 | 0.41 | 0 | 0.010 | 954 | 18 |
| `/case-studies/counting-house` | mobile | 100 | **96** | 100 | 100 | 0.97 | 1.57 | 20 | 0.017 | 954 | 18 |
| `/case-studies/counting-house/oak-staircases` | desktop | 100 | 100 | 100 | 100 | 0.30 | 0.42 | 0 | 0.023 | 985 | 16 |
| `/case-studies/counting-house/oak-staircases` | mobile | 95 | 100 | 100 | 100 | 0.98 | **2.93** | 24 | 0.000 | 985 | 16 |
| `/contact` | desktop | 100 | 100 | 100 | 100 | 0.52 | 0.56 | 0 | 0.038 | 2328 | 18 |
| `/contact` | mobile | 99 | 100 | 100 | 100 | 0.94 | 1.84 | 22 | 0.073 | 2334 | 18 |
| `/gallery` | desktop | 100 | 100 | 100 | 100 | 0.33 | 0.33 | 0 | 0.002 | 2929 | 37 |
| `/gallery` | mobile | **89** | 100 | 100 | 100 | 1.02 | **3.49** | 26 | 0.089 | 1064 | 18 |
| `/guides/standard-door-sizes` | desktop | 100 | 100 | 100 | 100 | 0.30 | 0.38 | 0 | 0.010 | 457 | 12 |
| `/guides/standard-door-sizes` | mobile | 100 | 100 | 100 | 100 | 0.97 | 1.57 | 32 | 0.015 | 425 | 11 |
| `/` | desktop | 100 | 100 | 100 | 100 | 0.33 | 0.43 | 0 | 0.023 | 1496 | 33 |
| `/` | mobile | 100 | 100 | 100 | 100 | 1.03 | 1.44 | 24 | 0.012 | 1059 | 29 |
| `/reviews` | desktop | 100 | 100 | 100 | 100 | 0.31 | 0.31 | 0 | 0.028 | 302 | 9 |
| `/reviews` | mobile | 100 | 100 | 100 | 100 | 0.97 | 0.97 | 18 | 0.004 | 302 | 9 |
| `/services` | desktop | **89** | 100 | 100 | 100 | 0.33 | 0.41 | 0 | **0.231** | 1766 | 28 |
| `/services` | mobile | 95 | 100 | 100 | 100 | 0.98 | 1.43 | 20 | **0.137** | 945 | 17 |
| `/services/cladding-panelling` | desktop | 100 | 100 | 100 | 100 | 0.31 | 0.35 | 0 | 0.031 | 346 | 10 |
| `/services/cladding-panelling` | mobile | 99 | 100 | 100 | 100 | 0.97 | 1.27 | 20 | 0.080 | 346 | 10 |
| `/services/door-fitting-costs` | desktop | 100 | 100 | 100 | 100 | 0.29 | 0.33 | 0 | 0.007 | 346 | 10 |
| `/services/door-fitting-costs` | mobile | 100 | 100 | 100 | 100 | 0.96 | 1.26 | 79 | 0.000 | 346 | 10 |
| `/services/doors` | desktop | 100 | 100 | 100 | 100 | 0.32 | 0.40 | 0 | 0.030 | 439 | 11 |
| `/services/doors` | mobile | 96 | 100 | 100 | 100 | 0.98 | **2.74** | 26 | 0.057 | 439 | 11 |
| `/services/staircases` | desktop | 100 | 100 | 100 | 100 | 0.30 | 0.42 | 0 | 0.001 | 701 | 13 |
| `/services/staircases` | mobile | **89** | 100 | 100 | 100 | 0.95 | **3.79** | 53 | 0.000 | 638 | 11 |

**Mobile medians across 17 pages:** Perf 99, A11y 100, BP 100, SEO 100, LCP 1.57s, CLS 0.016, weight 836 KB.

**Desktop medians across 17 pages:** Perf 100, A11y 100, BP 100, SEO 100, LCP 0.40s, CLS 0.022, weight 836 KB.

Bold marks a value under 90, an LCP over 2.5 s, or a CLS over 0.1. Mobile scores vary from run to run: /services/staircases scored 66, 89 and 100 across its three runs.

### Core Web Vitals risks

- **LCP element:** the hero photo on nearly every page, already `fetchpriority="high"` and never lazy. Exceptions: on **/gallery** the LCP image is lazy-loaded, and on 4 blog posts and /about it has no `fetchpriority` (see findings).
- **CLS:** caused by web-font swap. It measures **0.206 on /services** (shift disappears with fonts blocked) and 0.03-0.09 elsewhere.
- **Render-blocking:** one CSS file, about 10 KB brotli. There is no render-blocking JS: gtag is async, and reveal/menu are small inline scripts.
- **Third parties:** GA4 gtag is 179 KB on every page and is the only JS of any size. Turnstile adds about 1.9 MB on /contact.

### Page weight (production, Lighthouse transfer, mobile median)

| Page | Total KB | Requests | Images KB | JS KB (all gtag/3rd-party) | CSS KB | Fonts KB | HTML KB |
|---|--:|--:|--:|--:|--:|--:|--:|
| `/about` | 394 | 11 | 109 | 180 | 10 | 77 | 9 |
| `/areas/pontefract` | 841 | 13 | 556 | 180 | 10 | 77 | 9 |
| `/areas/wakefield` | 836 | 13 | 552 | 180 | 10 | 77 | 9 |
| `/blog` | 1187 | 17 | 902 | 180 | 10 | 77 | 10 |
| `/blog/flat-roof-repair-wakefield` | 825 | 14 | 536 | 180 | 10 | 77 | 13 |
| `/case-studies/counting-house` | 954 | 18 | 667 | 180 | 10 | 77 | 11 |
| `/case-studies/counting-house/oak-staircases` | 985 | 16 | 701 | 180 | 10 | 77 | 9 |
| `/contact` | 2334 | 18 | 99 | 207 | 10 | 77 | 226 |
| `/gallery` | 1064 | 18 | 769 | 180 | 10 | 77 | 20 |
| `/guides/standard-door-sizes` | 425 | 11 | 136 | 180 | 10 | 77 | 14 |
| `/` | 1059 | 29 | 769 | 179 | 10 | 77 | 15 |
| `/reviews` | 302 | 9 | 16 | 180 | 10 | 77 | 10 |
| `/services` | 945 | 17 | 658 | 179 | 10 | 77 | 11 |
| `/services/cladding-panelling` | 346 | 10 | 61 | 179 | 10 | 77 | 9 |
| `/services/door-fitting-costs` | 346 | 10 | 59 | 180 | 10 | 77 | 12 |
| `/services/doors` | 439 | 11 | 154 | 180 | 10 | 77 | 9 |
| `/services/staircases` | 638 | 11 | 352 | 180 | 10 | 77 | 11 |

All 79 routes: HTML totals 3378 KB raw. The largest page is `/gallery` at 150 KB raw, about 20 KB brotli, of which 22 KB is an inline lightbox data script. `dist/_astro` is 648 KB: 1 CSS file plus 34 font files, of which a typical page fetches 3. `public/images` is 27 MB in 293 files.

### Accessibility (axe-core, all 79 routes, both viewports)

| Rule | Impact | Pages | Nodes (both viewports) | Root cause → finding |
|---|---|--:|--:|---|
| `color-contrast` | serious | 43 | 521 | ink/40-60 secondary text, patina button → #5 |
| `label-content-name-mismatch` | serious | 79 | 238 | logo and "Email Rob" aria-labels → #64 |
| `region` | moderate | 79 | 158 | floating WhatsApp button outside landmarks (best-practice only, not WCAG; verifier dropped it) |
| `scrollable-region-focusable` | serious | 3 | 12 | guide tables → #67 |
| `heading-order` | moderate | 1 | 2 | /404 h1→h3 (verifier: no user impact) |

Lighthouse a11y scores 100 on 12 of 17 pages, and 95-96 on blog and case-study pages because of contrast. axe cannot see contrast over hero photos; that is a separate finding.

### HTML validation, links, meta

- **html-validate:** 1233 messages across 79 files: `tel-non-breaking` 346, `no-inline-style` 238, `unique-landmark` 158, `no-implicit-button-type` 158, `void-style` 134, `no-raw-characters` 81, `no-dup-class` 80, `valid-id` 14, `aria-label-misuse` 13, `element-required-attributes` 4, `long-title` 4, `presentation-role-style` 2, `attribute-allowed-values` 1. Most are stylistic (`tel-non-breaking`, `no-inline-style`, `void-style`). Only 3 rule types are worth fixing; see #99.
- **Links:** 531 checked, internal and external: **0 broken**.
- **Titles/descriptions:** all 79 are unique, with exactly one `<h1>` each and one self-referencing canonical each. All JSON-LD parses. One description is outside 130-165 characters (`/facebook-data-deletion`, 114, noindexed). 23 titles exceed 60 characters including `| Heritage Joiners`, but only 3 actually truncate in Google; see the SEO findings.
- **Images:** 645 `<img>`, all with `alt`, 644 with width and height. 1 has `srcset`.
- **Crawl files:** robots.txt allows all and declares the sitemap; sitemap-index and sitemap-0 are present; llms.txt is present (6 stale lines, see findings).

## Prioritised findings

Sorted by **impact** (H/M/L for real visitors, enquiries and rankings), then **effort** (S/M/L). **Owner?** means the fix touches copy, a protected file or a business decision, and needs Rob's OK (copy also has to be checked against `PRIVATE/content-guide.md`). `measured` means the finding came from my own Lighthouse or CDP runs; `critic-new` means the completeness pass added it.

| # | Finding | Area | Impact | Effort | Owner? | Pages |
|--:|---|---|:-:|:-:|:-:|---|
| 1 | [Contact page: the hero has no phone or WhatsApp button, its intro is keyword-stuffed, and the first phone link is 2,273px down on mobile](#f1) | usability | H | S | yes | /contact |
| 2 | [Homepage hero: a 54-word keyword-stuffed intro and a repeated tagline strip push the phone button below the fold on mobile](#f2) | content | H | S | yes | / |
| 3 | [Eleven genuine five-star Google reviews exist, but none appear on the homepage and Reviews is missing from the main nav](#f3) | content | H | S | yes | /, /reviews, sitewide |
| 4 | [Fitted Wardrobes page has no wardrobe on it (still open from SEO.md F02)](#f4) | content | H | M | yes | /services/bespoke-joinery |
| 5 | [Muted grey text (ink/40, /50, /60) and one patina eyebrow fail 4.5:1 on 43 pages](#f5) | accessibility | M | S |  | /blog/*, /blog, /areas/* … |
| 6 | [Mobile menu does not contain focus: Tab moves into hidden page content behind the overlay](#f6) | accessibility | M | S |  | sitewide |
| 7 | [Contact form success/error banners may not be announced to screen reader users](#f7) | accessibility | M | S |  | /contact |
| 8 | [Gallery: the LCP photo is lazy-loaded, so mobile LCP is 3.5 s (Lighthouse 89)](#f8) | performance | M | S |  | /gallery |
| 9 | [/contact downloads about 1.9 MB of Cloudflare Turnstile before anyone touches the form](#f9) | performance | M | S |  | /contact |
| 10 | [21 photos are over 150 KB, against the ~100 KB pipeline rule (518 KB is the largest). Flag to Rob to re-export](#f10) | performance | M | S | yes | /services/staircases, /case-studies/dunster-windows, blog posts |
| 11 | [Mobile menu can't scroll, so Contact and the phone button are unreachable on short screens](#f11) | usability | M | S |  | sitewide |
| 12 | [/services has no call to action anywhere; on mobile the first phone link is 13,768px down](#f12) | usability | M | S | yes | /services |
| 13 | [Lead photo pushes the first sentence below the fold on 19 of 20 posts; 2.3 screens down on 7](#f13) | usability | M | S | yes | /blog/bespoke-ledged-and-braced-garden-gate, /blog/made-to-measure-side-gate-knottingley, /blog/herringbone-kitchen-floor-wakefield … |
| 14 | [Contact form asks for no phone number and no town or postcode, but requires an email](#f14) | usability | M | S | yes | /contact |
| 15 | [The business email sits in plaintext in a public GitHub repo, despite the CLAUDE.md rule](#f15) | security | M | S |  | sitewide |
| 16 | [The only real loft-job write-up has no links in, and the cluster's links run one way](#f16) | seo | M | S | yes | /blog/loft-room-a-frame-purlin-supports, /services/roofing-carpentry, /services/first-fix-carpentry … |
| 17 | [Two loft titles drop Pontefract and Wakefield, against a CLAUDE.md hard rule](#f17) | seo | M | S | yes | /services/hip-to-gable-loft-conversions, /services/loft-conversion-costs, /services/extensions-conversions |
| 18 | [Phone and WhatsApp taps are not measured: 181 Plausible event attributes are dead and GA4 records page views only](#f18) | hygiene | M | S | yes | sitewide |
| 19 | [Internal marketing persona labels ('architect', 'selling property', 'price conscious') are shown to visitors, next to hype claims](#f19) | content | M | S | yes | / |
| 20 | [The homepage makes the repair-first argument four times and repeats /repair-or-replace](#f20) | content | M | S | yes | /, /repair-or-replace |
| 21 | [/reviews is framed as 'leave us a review', buries 11 reviews below that ask, and has no CTA for prospects](#f21) | content | M | S | yes | /reviews |
| 22 | [Gallery alt text credits Heritage Joiners with the award and calls marble-effect panels 'timber'](#f22) | content | M | S | yes | /gallery |
| 23 | [Wall Panelling page leads with a PVC bathroom photo under a 'timber' banner](#f23) | content | M | S | yes | /services/cladding-panelling, /gallery |
| 24 | [Seven cost FAQs reply with a list of search phrases instead of an answer](#f24) | content | M | S | yes | /services/doors, /services/windows, /services/skirting-architrave … |
| 25 | [Search-phrase sentences and runs of synonyms in heroes and body copy](#f25) | content | M | S | yes | /services/windows, /services/timber-repair, /services/skirting-architrave … |
| 26 | [Kitchens page leads with solid-wood worktops, but its only job is a marble-effect rental kitchen](#f26) | content | M | S | yes | /services/kitchens |
| 27 | [FAQ answers that chain search phrases, repeat the question or don't answer it (8 thin service pages)](#f27) | content | M | S | yes | /services/woodworm-treatment, /services/outdoor-carpentry, /services/timber-hardwoods … |
| 28 | [Permitted-development rules written out in full 8 times across 4 pages that all link the planning guide](#f28) | content | M | S | yes | /services/extensions-conversions, /services/dormer-loft-conversions, /services/hip-to-gable-loft-conversions … |
| 29 | [Loft costs page hides its answer below a duplicate list, and makes two claims to confirm](#f29) | content | M | S | yes | /services/loft-conversion-costs |
| 30 | [The same loft photos are captioned as a dormer, a rooflight and a hip-to-gable job](#f30) | content | M | S | yes | /services/velux-loft-conversions, /services/hip-to-gable-loft-conversions, /services/dormer-loft-conversions … |
| 31 | [List items and sentences that only exist to repeat search phrases (8 thin pages)](#f31) | content | M | S | yes | /services/first-fix-carpentry, /services/second-fix-carpentry, /services/finishing … |
| 32 | [Woodworm page never says whether Rob treats the timber himself](#f32) | content | M | S | yes | /services/woodworm-treatment |
| 33 | [The wood staining page's only cost FAQ is about floor sanding, the flooring page's keyword](#f33) | content | M | S | yes | /services/finishing, /services/flooring |
| 34 | [Counting House oak staircases are external, but the copy says they are interior](#f34) | content | M | S | yes | /case-studies/counting-house, /case-studies/counting-house/oak-staircases |
| 35 | [Award image alt says Heritage Joiners received the award, and the image is a screenshot of the Civic Society website](#f35) | content | M | S | yes | /case-studies/counting-house, /gallery |
| 36 | [Shared 'Repair-first timber work' tagline contradicts the general-joiner positioning on 34 pages](#f36) | content | M | S | yes | sitewide |
| 37 | [Building Regs guide links an outdated Approved Document L, makes an uncited claim, and does not link AD B](#f37) | content | M | S | yes | /guides/loft-conversion-building-regulations |
| 38 | [Dunster case study: duplicated paragraphs, a tense contradiction, and 'neglect' aimed at the named client](#f38) | content | M | S | yes | /case-studies/dunster-windows |
| 39 | [Leeds page lists all 18 services while the rest of the site says Leeds is selective](#f39) | content | M | S | yes | /areas/leeds |
| 40 | [Yorkshire page's 'Recent work' repeats core-town jobs instead of showing the wider-Yorkshire work](#f40) | content | M | S | yes | /areas/yorkshire |
| 41 | [Door sizes guide: the hero gives no size, and thickness and fire caveats are repeated three times](#f41) | content | M | S | yes | /guides/standard-door-sizes |
| 42 | [Planning-permission guide says the LDC, party-wall, volume and front-dormer points twice or more](#f42) | content | M | S | yes | /guides/loft-conversion-planning-permission |
| 43 | [Building-regs guide: 5 of 6 FAQs restate body sections, and the page has three closing sections](#f43) | content | M | S | yes | /guides/loft-conversion-building-regulations |
| 44 | [Skirting/mouldings guide links no sources for its stocked-size figures and makes an unverified superlative](#f44) | content | M | S | yes | /guides/skirting-architrave-timber-moulding-profiles |
| 45 | [Counting House child pages copy each other and the parent, and describe the 'Victorian cupboard door' inconsistently](#f45) | content | M | S | yes | /case-studies/counting-house, /case-studies/counting-house/beam-repair-and-restoration, /case-studies/counting-house/oak-frames-and-joinery |
| 46 | [Two job posts never say where the job was; one is still shown as 'Recent work in Pontefract'](#f46) | content | M | S | yes | /blog/bespoke-ledged-and-braced-garden-gate, /blog/loft-room-a-frame-purlin-supports, /areas/pontefract |
| 47 | [297-word second-fix post holds the definition the service page's own FAQ fails to give](#f47) | content | M | S | yes | /blog/what-is-second-fix-carpentry, /services/second-fix-carpentry |
| 48 | [Garden-gate post: keyword-stuffed phrasing, 10 FAQs restating its own sections, Title Case headings](#f48) | content | M | S | yes | /blog/bespoke-ledged-and-braced-garden-gate |
| 49 | [Oak-doors post repeats /services/internal-door-fitting FAQs almost word for word, in both pages' FAQPage schema](#f49) | content | M | S | yes | /blog/oak-internal-doors-fitted-normanton, /services/internal-door-fitting |
| 50 | [PVC and uPVC job posts contradict the 'timber side only' service copy (still open from SEO.md F03)](#f50) | content | M | S | yes | /blog/bathroom-wall-panels-doncaster, /blog/mock-tudor-boarding-repair-castleford, /services/cladding-panelling … |
| 51 | [/services shifts its layout when the web fonts arrive (CLS 0.206 desktop, 0.137 mobile)](#f51) | performance | M | M | yes | /services, (likely other heroes, smaller) |
| 52 | [Hero intros of 41–54 words push the CTAs below the fold on smaller phones](#f52) | content | M | M | yes | /, /services/doors, /services/staircases … |
| 53 | [The site tells three different stories about what Rob does: period restoration, general joinery, and complete loft conversions](#f53) | content | M | M | yes | sitewide, /, /about … |
| 54 | [Sash Window Repair page has no sash repair copy, though Rob has a real sash job](#f54) | content | M | M | yes | /services/windows |
| 55 | [Floor Sanding page is mostly about Pergo laminate and says nothing about how a floor is sanded](#f55) | content | M | M | yes | /services/flooring |
| 56 | [Loft pages say most things twice: 27 of 30 FAQs restate a body section on the same page](#f56) | content | M | M | yes | /services/extensions-conversions, /services/dormer-loft-conversions, /services/hip-to-gable-loft-conversions … |
| 57 | [Skirting/mouldings guide explains the same profiles three or four times](#f57) | content | M | M | yes | /guides/skirting-architrave-timber-moulding-profiles |
| 58 | [Town pages swap the town name into the same paragraphs and list the services three times](#f58) | content | M | M | yes | /areas/pontefract, /areas/wakefield, /areas/castleford … |
| 59 | [Window-repair cluster: the 5,316-word explainer retells three other pages and answers the same question as a fourth](#f59) | content | M | M | yes | /blog/timber-window-repair-and-restoration-west-yorkshire, /blog/can-timber-windows-be-repaired, /blog/listed-casement-window-repair-bradford … |
| 60 | [Phones download desktop-size photos: 644 of 645 <img> have no srcset](#f60) | performance | M | L | yes | sitewide |
| 61 | [Sticky header completely hides focused links when tabbing backwards (no scroll-padding)](#f61) | accessibility | L | S |  | sitewide |
| 62 | [Gallery tiles: the keyboard focus ring is clipped away on all 97 tiles](#f62) | accessibility | L | S |  | /gallery |
| 63 | [Oak eyebrow over hero photos falls below 4.5:1 on about 37 of 40 photo-hero pages (axe can't see it)](#f63) | accessibility | L | S | yes | /services/*, /guides/*, /areas/* … |
| 64 | [Logo and "Email Rob" links have aria-labels that hide their visible text (every page)](#f64) | accessibility | L | S |  | sitewide |
| 65 | [Card and icon alts repeat the adjacent heading, giving 300-character link names](#f65) | accessibility | L | S | yes | /areas/wakefield, /areas/pontefract, /areas/castleford … |
| 66 | [Same photo has three conflicting alts; two describe a staircase that is not in the shot](#f66) | accessibility | L | S | yes | /gallery, /services/staircases, /areas/knottingley |
| 67 | [Wide guide tables scroll sideways on phones but keyboard users can't scroll them](#f67) | accessibility | L | S |  | /guides/standard-door-sizes, /guides/skirting-architrave-timber-moulding-profiles, /guides/loft-conversion-planning-permission |
| 68 | [Star ratings put aria-label on a plain span, so screen readers read the star glyphs instead](#f68) | accessibility | L | S |  | /reviews, /case-studies/dunster-windows, /case-studies/counting-house |
| 69 | [Homepage fixed-background parallax ignores prefers-reduced-motion](#f69) | accessibility | L | S |  | / |
| 70 | [Two homepage slideshow buttons describe the wrong photo](#f70) | accessibility | L | S |  | / |
| 71 | [Gallery lightbox serialises all 98 items into a 22 KB inline script that duplicates the DOM](#f71) | performance | L | S |  | /gallery |
| 72 | [The LCP photo on 4 blog posts and /about has no fetchpriority; above-the-fold case-study cards are lazy-loaded](#f72) | performance | L | S |  | /blog/bathroom-wall-panels-doncaster, /blog/external-timber-cladding-castleford, /blog/commercial-door-closer-replacement-wakefield … |
| 73 | [The single 10 KB (brotli) stylesheet blocks first paint; Lighthouse estimates 100-150 ms FCP on mobile](#f73) | performance | L | S |  | sitewide |
| 74 | [No phone number in the header below 1280px; laptops at 1024–1279px get only a hamburger](#f74) | usability | L | S |  | sitewide |
| 75 | [Gallery is 98 photos in one column on mobile: 42,493px tall with no way to jump to a category](#f75) | usability | L | S | yes | /gallery |
| 76 | [Mobile footer is 42 links in one column, 1,985px tall (2.4 screens)](#f76) | usability | L | S | yes | sitewide |
| 77 | [Portrait photos in blog posts show at 832x1,480px on desktop, 1.6x the screen height](#f77) | usability | L | S |  | /blog/* |
| 78 | [Floating WhatsApp button covers the carousel pause control on desktop, plus form fields and the footer privacy link](#f78) | usability | L | S |  | /, /contact, sitewide |
| 79 | [Navigation never shows which section you're in](#f79) | usability | L | S |  | sitewide |
| 80 | [404 page shows every visitor the wrong path ('/404.html'), mentions an internal reorganisation, and offers only 'Return home'](#f80) | usability | L | S | yes | /404 |
| 81 | [Case-study related links use old service names and point at the wrong service pages](#f81) | usability | L | S | yes | /case-studies/counting-house, /case-studies/counting-house/oak-front-door, /case-studies/counting-house/oak-frames-and-joinery … |
| 82 | [No HSTS, CSP or Permissions-Policy on production; _headers comment wrongly says only clickjacking was missing](#f82) | security | L | S |  | sitewide |
| 83 | [Contact Function: unhandled fetch errors, silent send failures, CR/LF allowed in subject](#f83) | security | L | S |  | /contact |
| 84 | [llms.txt describes 6 retargeted service pages by their old scope](#f84) | seo | L | S | yes | /llms.txt, /services/cladding-panelling, /services/flooring … |
| 85 | [Weakly linked pages and 3 still-open SEO.md F05 links](#f85) | seo | L | S | yes | /blog/loft-room-a-frame-purlin-supports, /case-studies/counting-house/oak-frames-and-joinery, /guides/skirting-architrave-timber-moulding-profiles … |
| 86 | [Article schema uses a separate anonymous Organization; case studies still use the placeholder image](#f86) | seo | L | S | yes | /guides/standard-door-sizes, /guides/skirting-architrave-timber-moulding-profiles, /guides/loft-conversion-building-regulations … |
| 87 | [All 26 Service nodes use the placeholder image and category-label names](#f87) | seo | L | S |  | /services/doors, /services/windows, /services/finishing … |
| 88 | [og:image size hardcoded at 1200x630 on every page; 11 share images are portrait](#f88) | seo | L | S | yes | sitewide |
| 89 | [Only 3 of 23 'over 60 chars' titles actually truncate; /about repeats the brand](#f89) | seo | L | S | yes | /blog/bathroom-wall-panels-doncaster, /services/dormer-loft-conversions, /blog/timber-window-repair-and-restoration-west-yorkshire … |
| 90 | [LocalBusiness schema doesn't link the Google Business Profile the site already uses](#f90) | seo | L | S | yes | sitewide, /reviews |
| 91 | [Door cluster: 'door hanging' and 'cost to hang a door' are each targeted by 3 pages; only one gives an answer](#f91) | seo | L | S | yes | /services/doors, /services/internal-door-fitting, /services/second-fix-carpentry … |
| 92 | [Staircases page still targets banister terms that /services/banister-replacement now owns](#f92) | seo | L | S | yes | /services/staircases, /services/banister-replacement |
| 93 | [Schema publishes a full postcode and pinpoint geo for a sole trader that the visible pages never show; check against the Google Business Profile](#f93) | seo | L | S | yes | sitewide |
| 94 | [Dead components and config, including an unused pricing block with £ figures](#f94) | hygiene | L | S |  | sitewide |
| 95 | [React, react-dom, lucide-react and @astrojs/react installed but unused and unregistered](#f95) | hygiene | L | S |  | sitewide |
| 96 | [Inter is declared site-wide but only ever loads to draw three lightbox arrows](#f96) | hygiene | L | S | yes | sitewide, /gallery |
| 97 | [17 images (1.34 MB) in public/ are deployed but referenced by nothing](#f97) | hygiene | L | S | yes | sitewide |
| 98 | [Root clutter and stale or contradictory agent docs (icon-pack, guide.md, duplicate AGENTS.md)](#f98) | hygiene | L | S | yes | sitewide |
| 99 | [html-validate: only 3 of 13 rule types (243 of 1,233 messages) are worth a fix](#f99) | hygiene | L | S |  | /gallery, /contact, sitewide |
| 100 | [The same 18-link service grid is hand-copied into 8 area pages and has drifted; new service pages are missing](#f100) | hygiene | L | S |  | /areas/castleford, /areas/featherstone, /areas/knottingley … |
| 101 | [Google Analytics cookies run on every page with no consent or opt-out control; the policy just says 'block cookies in your browser'](#f101) | hygiene | L | S | yes | /privacy-policy, sitewide |
| 102 | ["Based in Ackworth" is hardcoded on the door guide and 5 service pages instead of read from siteConfig](#f102) | hygiene | L | S |  | /guides/standard-door-sizes, /services/doors, /services/internal-door-fitting … |
| 103 | [CLAUDE.md blog notes are out of date (bare-img exceptions, which area pages show recent work)](#f103) | hygiene | L | S | yes | sitewide |
| 104 | [19 byte-identical copies of 17 photos (2.56 MB) are deployed under different names and described differently](#f104) | hygiene | L | S |  | /case-studies/dunster-windows, /blog/rotten-timber-window-sill-repair-pontefract, /blog/listed-casement-window-repair-bradford … |
| 105 | [The '512x512' manifest icon is really 640x628, not square, and 204 KB](#f105) | hygiene | L | S |  | sitewide |
| 106 | [CLAUDE.md says noindex exists only on the 404 page; two other pages are deliberately noindexed](#f106) | hygiene | L | S | yes | /privacy-policy, /facebook-data-deletion |
| 107 | [/repair-or-replace repeats the same price line four times, uses four identical 'Related service →' links (one to the wrong page), and restates its own intro](#f107) | content | L | S | yes | /repair-or-replace |
| 108 | [Homepage: two slogan bands repeat 'Practical joinery and carpentry', and the coverage block names 7 towns but links only 4](#f108) | content | L | S | yes | / |
| 109 | [Homepage FAQ: filler lines, a cliché, a duplicate question, and the whole FAQ written out twice in the source](#f109) | content | L | S | yes | / |
| 110 | [Homepage services grid has two timber-repair cards, one of them mislabelled](#f110) | content | L | S | yes | / |
| 111 | [About page: same line used as heading and closing sentence, a defensive paragraph, and the brand name twice in the title](#f111) | content | L | S | yes | /about |
| 112 | ['fully qualified apprentice trained bench hand joiner, time served' is repeated on 18 pages, unhyphenated and in three different forms](#f112) | content | L | S | yes | /, /about, /areas … |
| 113 | [Services index: the loft intro repeats the card beneath it, a wrong idiom, and keyword-prefixed card openers](#f113) | content | L | S | yes | /services |
| 114 | [The guides hub, its meta description and llms.txt promise timber, finishes and timber-problem guides that don't exist, and skip the two loft guides](#f114) | content | L | S | yes | /guides |
| 115 | ['Rated 5.0 from 11 reviews on Google' is computed from the hand-copied list, not from Google](#f115) | content | L | S | yes | /reviews |
| 116 | [The HTML sitemap labels pages from their URL slugs ('Extensions Conversions', 'Cladding Panelling', 'Repair Or Replace')](#f116) | content | L | S |  | /sitemap |
| 117 | [Door fitting costs page says 'the frame sets the price' five times](#f117) | content | L | S | yes | /services/door-fitting-costs |
| 118 | ['How that compares nationally' adds other sites' prices and an unsourced claim](#f118) | content | L | S | yes | /services/door-fitting-costs |
| 119 | [External door FAQs repeat the body almost word for word and contradict it](#f119) | content | L | S | yes | /services/external-door-fitting |
| 120 | [Timber repair FAQs repeat four body sections; one heading makes no sense](#f120) | content | L | S | yes | /services/timber-repair |
| 121 | [Staircase and banister pages tell the same Wakefield job and spindle answer twice](#f121) | content | L | S | yes | /services/staircases, /services/banister-replacement |
| 122 | [Most stair and banister photos are a supplier's, credited only at the foot of the page](#f122) | content | L | S | yes | /services/banister-replacement, /services/staircases |
| 123 | [Filler 'what photos help' FAQs repeat the CTA a few lines below](#f123) | content | L | S | yes | /services/windows, /services/skirting-architrave, /services/cladding-panelling … |
| 124 | [Internal door page makes the fire door, lining and sticking-door points twice each](#f124) | content | L | S | yes | /services/internal-door-fitting, /services/door-fitting-costs |
| 125 | [Doors exemplar carries an off-topic garden-gate paragraph and filler lines](#f125) | content | L | S | yes | /services/doors |
| 126 | [Skirting page H2 promises dado, coving and picture rails, then talks about cost](#f126) | content | L | S | yes | /services/skirting-architrave |
| 127 | [Every service page lists the same towns twice and hardcodes 'Based in Ackworth'](#f127) | content | L | S | yes | /services/doors, /services/internal-door-fitting, /services/external-door-fitting … |
| 128 | [Orphan and non-sequitur sentences left over from link insertion](#f128) | content | L | S | yes | /services/outdoor-carpentry, /services/roofing-carpentry, /services/extensions-conversions … |
| 129 | [Roofing page opens with a list of roof parts instead of saying what Rob does](#f129) | content | L | S | yes | /services/roofing-carpentry |
| 130 | [Timber page says 'not a timber yard' five ways and names materials nothing else on the site shows](#f130) | content | L | S | yes | /services/timber-hardwoods |
| 131 | [An unsourced 'most common' claim, a filler answer and a repeated grammar slip](#f131) | content | L | S | yes | /services/dormer-loft-conversions, /services/extensions-conversions, /services/hip-to-gable-loft-conversions … |
| 132 | [Counting House parent lists the scope 5 times and the award 5 times](#f132) | content | L | S | yes | /case-studies/counting-house |
| 133 | [Area pages: duplicate H2 on Pontefract, a wrong postcode range, a mislabelled heading and drifted service grids](#f133) | content | L | S | yes | /areas/pontefract, /areas/wakefield, /areas/yorkshire … |
| 134 | [19 posts end with a templated '<service> in <town> and West Yorkshire' keyword list, then a second CTA band](#f134) | content | L | S | yes | sitewide (all /blog/* except /blog/what-is-second-fix-carpentry) |
| 135 | [The two gate posts give opposite advice on maintaining treated timber](#f135) | content | L | S | yes | /blog/bespoke-ledged-and-braced-garden-gate, /blog/made-to-measure-side-gate-knottingley |
| 136 | [Credentials sentence repeated in 5 post bodies right under the byline; one copy has no verb](#f136) | content | L | S | yes | /blog/commercial-door-closer-replacement-wakefield, /blog/external-timber-cladding-castleford, /blog/kitchen-fitting-wakefield-rental-property … |
| 137 | [Filler lead-ins and stray lines to delete (exact list)](#f137) | content | L | S | yes | /blog/timber-window-repair-and-restoration-west-yorkshire, /blog/made-to-measure-side-gate-knottingley, /blog/external-timber-cladding-castleford … |
| 138 | [Small factual mismatches: alt vs caption, closing heading town, 'Almost completed' heading, 'piece of oak'](#f138) | content | L | S | yes | /blog/oak-internal-doors-fitted-normanton, /blog/external-timber-cladding-castleford, /blog/mock-tudor-boarding-repair-castleford |
| 139 | [Customer's first name and a listed cottage's street are published](#f139) | content | L | S | yes | /blog/made-to-measure-side-gate-knottingley, /blog/listed-casement-window-repair-bradford, /blog/can-timber-windows-be-repaired … |
| 140 | [Blog meta description promises 'what jobs cost', which no post gives](#f140) | content | L | S | yes | /blog |
| 141 | [Photo-CTA wording varies; the layout band does not use the canonical 'honest first view'](#f141) | content | L | S | yes | sitewide (all /blog/*) |
| 142 | [Stud-wall how-to restates itself twice at the end; only post written in the first person](#f142) | content | L | S | yes | /blog/how-to-build-a-stud-partition-wall |
| 143 | [10 service and 6 area meta descriptions are keyword lists or templates](#f143) | seo | L | M | yes | /services/windows, /services/timber-repair, /services/finishing … |
| 144 | [Unlayered typography/button CSS silently overrides Tailwind size, margin and padding classes site-wide](#f144) | hygiene | L | M | yes | sitewide |
| 145 | [Oak door and staircase pages swap facts for abstract praise](#f145) | content | L | M | yes | /case-studies/counting-house/oak-front-door, /case-studies/counting-house/oak-staircases |
| 146 | [FAQ blocks are about 21% of all blog words and mostly restate the post body](#f146) | content | L | M | yes | sitewide (17 posts with faqs) |

### Detail

<a id="f1"></a>
#### 1. Contact page: the hero has no phone or WhatsApp button, its intro is keyword-stuffed, and the first phone link is 2,273px down on mobile

`content-contact-hero-no-cta` · usability · **Impact H / Effort S** · **needs owner approval** · verification: adjusted

- **Pages:** /contact
- **Problem:** The page whose only job is getting people in touch opens with 'Send photos first' but gives no way to do that in the hero. A visitor on a phone has to scroll past a checklist, the process steps and the whole form to reach the phone number. The header phone link only appears at 1280px and wider. The intro sentence is also garbled: a keyword clause is pushed into the middle and 'it' has no clear referent.
- **Evidence:** Add the exact CLAUDE.md hero row: give the intro <p> class 'text-lg text-ink/80 mb-8', then <div class="flex flex-wrap gap-4"><WhatsAppCTA /><PhoneLink phone={phone.tel} display={phone.display} variant="secondary" /></div> (both are already imported at contact.astro:6-7). If the Phone and WhatsApp cards at :179-196 are deleted, change :64 ('WhatsApp below') and :70 ('phone or WhatsApp below') to say 'above', or reword them. Rewrite of the intro at :31 needs owner approval against PRIVATE/content-guide.md.
- **Original evidence (before verifier correction):** contact.astro:31 reads: "Send photos first. If you are looking for a joiner or carpenter, it is the fastest way for Rob to tell whether your enquiry looks like general joinery, a larger carpentry project, or heritage timber repair." The hero (contact.astro:15-35) contains no WhatsAppCTA or PhoneLink. Header.astro shows the phone link only in a 'hidden xl:flex' block. Measured at 375×812: form top at 1,550px, first tel: link at 2,273px, first in-page WhatsApp at 2,460px, document height 5,091px. Screenshot: agent-scratch/content/fold-mobile-contact.png. Only the unlabelled floating WhatsApp bubble shows on the first screen.
- **Fix:** Copy the hero CTA row from the doors-page pattern into the contact hero: <div class="flex flex-wrap gap-4 mt-8"><WhatsAppCTA /><PhoneLink phone={phone.tel} display={phone.display} variant="secondary" /></div>. Replace the intro with: "Send Rob a few photos on WhatsApp. It's the quickest way to a straight answer on your job. Or ring, or use the form below." Then delete the now-duplicated Phone and WhatsApp cards (contact.astro:179-196). That is a net deletion.
- **Constraint:** Copy change: check against PRIVATE/content-guide.md. The CTA markup reuses the existing CLAUDE.md hero/CTA pattern, so no new visual pattern is introduced.
- **Also reported as** `ux-contact-cta-buried` (ux): Contact page hides phone and WhatsApp 2,273px down, below a form that can't take photos. contact.astro:15-35: the hero has no WhatsApp/phone row, unlike the documented hero pattern. The first tel:/wa.me in <main> is at 2,273px (375x812 and 375x667) and 2,243px (1350x900). The phone/WhatsApp cards are at contact.astro:179-196. Mitigation the original missed: the sitewide floating WhatsApp button (WhatsAppCTA.astro:41, fixed bottom-5 right-5) is on screen at load on /contact (rect 299-355 x 591-647 at 375x667). So 'no way to call or message without scrolling' is wrong for WhatsApp; phone callers still have to scroll about 3 screens or open the menu. Fix as proposed: add the doors hero CTA row (WhatsAppCTA + PhoneLink variant=secondary, both already imported) after the hero paragra…

<a id="f2"></a>
#### 2. Homepage hero: a 54-word keyword-stuffed intro and a repeated tagline strip push the phone button below the fold on mobile

`content-home-hero-intro` · content · **Impact H / Effort S** · **needs owner approval** · verification: adjusted

- **Pages:** /
- **Problem:** The first paragraph a visitor reads is written for a search engine, not for a person ('If you are searching for… provides proper joinery services and carpentry services'). With the tagline strip beneath it, it fills the mobile first screen, so the phone button starts below the fold. The tagline strip repeats the trust strip that follows it ('35+ years hands-on'). On wrap, its pipe separators also land at the start of lines ('|WORKSHOP-TRAINED', '|NO SHORTCUT').
- **Evidence:** Measured at 375x812: phone button 790-848, so 22px of it shows. At 375x667 the hero WhatsApp button (718-774) is also off the first screen, leaving only the floating bubble. Fix: delete the strip at index.astro:128-132, which saves 104px. Rewrite :126 at about 35-40 words but keep the mapped secondaries from SEO.md:369, e.g. 'Joinery and carpentry services from Rob, a time-served bench hand joiner based in Pontefract with over 35 years at the trade: doors, stairs, kitchens, roofs, floors, fitted work and repairs, with old timber a specialist strength.' Expect a lift of about 200px, so the phone button's bottom moves from about 848 to 650 and both hero CTAs fit within 667px. Re-measure afterwards. Owner approval is needed against PRIVATE/content-guide.md and keyword-strategy.md.
- **Original evidence (before verifier correction):** index.astro:126 reads in full: "If you are searching for a joiner or carpenter in West Yorkshire, Heritage Joiners provides proper joinery services and carpentry services by Rob, a fully qualified apprentice trained bench hand joiner, time served. Doors, kitchens, stairs, roofs, floors, fitted work and repairs all sit here, with heritage timber work kept as a specialist strength." (54 words). index.astro:128-132 is the strip "Over 35 years' experience | Workshop-trained and site-proven | No shortcut workmanship", which is repeated by the trust strip at index.astro:401 ('35+ years hands-on'). Measured in headless Chrome at 375×812: the intro paragraph runs from y=284 to 590 (306px), the strip from 614 to 686, the WhatsApp button from 718 to 774, and the phone button from 790 to 848, so only 22px of it shows above the 812px fold. Screenshot: agent-scratch/content/fold-mobile-home.png.
- **Fix:** Keep the H1 as it is, because the title-keyword rule applies. Replace the paragraph with about 35 words: "Joiner and carpenter based in Pontefract, with over 35 years at the trade. Rob is a time-served bench hand joiner: doors, stairs, kitchens, roofs, floors, fitted work and repairs, with old timber a specialist strength." Delete the tagline strip (index.astro:128-132), because the trust strip directly below already says it. This should lift the phone button about 250px, fully into the first screen at 375×812. Re-measure after the change.
- **Constraint:** Copy change: must be checked against PRIVATE/content-guide.md (not in this clone) and PRIVATE/SEO/keyword-strategy.md. CLAUDE.md wants the primary keyword in the opening words of the copy; the proposal keeps 'Joiner and carpenter' first. The H1 'Joiner Near Me…' is left alone because CLAUDE.md says the H1 matches the title keyword.

<a id="f3"></a>
#### 3. Eleven genuine five-star Google reviews exist, but none appear on the homepage and Reviews is missing from the main nav

`content-home-no-reviews` · content · **Impact H / Effort S** · **needs owner approval** · verification: adjusted

- **Pages:** /, /reviews, sitewide
- **Problem:** The site's strongest persuasion for a local trade, real customers' words, sits on a page that is linked only from the footer and the About page. The homepage spends 197 words on self-asserted 'six reasons' instead.
- **Evidence:** /reviews is linked from Footer.astro:19, about.astro:106, case-studies/counting-house/index.astro:149, case-studies/dunster-windows.astro:173, services/staircases.astro:137, services/banister-replacement.astro:117 and services/loft-conversion-costs.astro:259. It is not in Nav.astro or on the homepage. Fix: show two or three complete, short reviews unedited, reusing the existing card markup from reviews.astro:181-197 (or the copy on the Counting House page) so no new visual pattern is introduced. Good candidates are Claire Marsh, about 30 words, and Jeremy Betts. Add a 'More reviews →' link. Do not excerpt. Add no Review or AggregateRating schema. Nav addition and placement are Rob's call.
- **Original evidence (before verifier correction):** reviews.astro:17-119 holds 11 verbatim Google reviews, for example Jeremy Betts: 'If you need a quality skilled joiner who cares about his work give Rob a call.' The homepage text (dist/index.html main) contains no review. Nav.astro:14-23 lists Services, Gallery, About, Case Studies, Blog, Guides, Areas and Contact, but not Reviews. The RepairVsReplacement block on the homepage is 197 words (section word count).
- **Fix:** Replace the homepage RepairVsReplacement block (index.astro:714) with a short 'What customers say' strip: two or three one-line verbatim excerpts with each reviewer's name and job, plus a link 'Read all 11 reviews →'. Build the count from the array. Add 'Reviews' to Nav.astro navLinks. If the nav needs to stay at 8 items, swap it for 'Guides' (4 pages, also in the footer). The homepage loses about 150 words net. Add no review schema.
- **Constraint:** CLAUDE.md says 'No testimonials, reviews, star ratings or review schema until real ones exist and are approved.' These are real and already published on /reviews and /case-studies/dunster-windows, but Rob must approve using them on the homepage. Excerpts must be verbatim and must not be edited.
- **Also reported as** `ux-reviews-hidden` (ux): 11 real Google reviews are hidden behind a 'Leave a Review' page that isn't in the nav or on the homepage. reviews.astro:133 <h1>Leave Heritage Joiners a Review</h1>; :144 'Where to leave your review' comes before :172 'What customers say'. Measured 11 'via Google' review cards on /reviews. Nav.astro:14-23 has no /reviews; it is only in Footer.astro:19. Homepage <main> text has 0 occurrences of 'review'. Inside <main>, only 6 content pages link to /reviews (about, counting-house, dunster-windows, staircases, banister-replacement, loft-conversion-costs). Screenshot: agent-scratch/shots/reviews__m375__fold.png.

<a id="f4"></a>
#### 4. Fitted Wardrobes page has no wardrobe on it (still open from SEO.md F02)

`content-bespoke-wardrobe-proof` · content · **Impact H / Effort M** · **needs owner approval** · verification: confirmed

- **Pages:** /services/bespoke-joinery
- **Problem:** The page targets the site's largest keyword cluster but runs to only 422 words. Its only image is a hand plane. It claims 'Rob designs and builds fitted wardrobes' with no wardrobe job anywhere on the site, has two near-identical list items, and ends with a keyword-shaped CTA heading. Cutting more would hurt; it needs one real job.
- **Evidence:** bespoke-joinery.astro:61 alt: "A traditional hand plane and fresh wood shavings on the workshop bench". :73: "Rob designs and builds fitted wardrobes…". List items :36 "Fitted wardrobes and built in wardrobes" and :37 "Fitted wardrobes and made to measure wardrobes". :102: "That is where a fully qualified apprentice trained bench hand joiner, time served, can make the difference between units that merely fit and joinery that looks settled in the room." CTA :141: "Need fitted wardrobe specialists near you?" The only proof link is the Counting House (oak joinery, not a wardrobe).
- **Fix:** Merge :36 and :37 into "Fitted, built-in and made-to-measure wardrobes". Change the CTA heading to "Thinking about fitted wardrobes?" to match the plain CTA headings on other pages. Rob should confirm the 'designs and builds' claim. The real fix is Rob's first wardrobe job written up with his own photos: a blog post tagged with its town, plus 1–2 photos here in the lg:grid-cols-2 right-hand column. Don't create a separate wardrobes URL.
- **Constraint:** No invented claims (CLAUDE.md). Copy must be checked against PRIVATE/content-guide.md. Photos must go through the image pipeline as-is.

<a id="f5"></a>
#### 5. Muted grey text (ink/40, /50, /60) and one patina eyebrow fail 4.5:1 on 43 pages

`a11y-contrast-muted-text` · accessibility · **Impact M / Effort S** · verification: adjusted

- **Pages:** /blog/*, /blog, /areas/*, /case-studies, /case-studies/counting-house, /case-studies/dunster-windows, /reviews, /about, /404, /services/flooring, /services/timber-repair, /services/extensions-conversions, /services/dormer-loft-conversions
- **Problem:** axe color-contrast (serious) is the biggest violation on the site. These are the real token colours, not readings taken mid-animation. Every flagged foreground is an exact token blend: ink #1C1A17 at 60% over paper #FAF7F1 gives #75726e (tokens.css:5-7). The worst cases are post dates, card dates and "via Google" tags at 2.4 to 3.3:1, which is hard to read for older homeowners.
- **Evidence:** axe actual counts: 261 nodes (mobile) and 260 (desktop) on 43 routes. The 190 figure is the sampled nodes, because axe.json caps samples at 8 per route on 10 routes (for example /reviews has 22 nodes and /blog has 20). Sampled breakdown, mobile:
- ink/60, #75726e on paper, 4.47:1: 125 nodes on 30 routes
- ink/60, #726f6a on bone, 4.36:1: 9 nodes
- ink/40 dates, 2.47:1 on paper: 41 nodes; 2.44:1 on bone: 2 nodes
- ink/50 'via Google', 3.24:1: 6 nodes
- flooring patina eyebrow, 2.37:1: 1 node

Missed by the proposed fix: src/pages/index.astro:606, the 'View Full Case Study' homepage CTA, is `bg-patina text-ink`, which is 2.37:1 at 16px. axe flags it on desktop / as #1c1a17 on #4b5a4e. It is the only `bg-patina text-ink` in dist (PricingAnchor.astro has the same pattern but is not imported anywhere). Fix: change text-ink to text-bone on that button (6.39:1, existing token).

The rest of the fix stands: ink/40, /50 and /60 become text-ink/70, the figcaption mix goes from 60% to 70%, and flooring text-patina becomes text-brass. Dates and captions will lose their lighter de-emphasis on about 43 pages, which is visible, so show Rob a before/after first even though no protected file changes.
- **Original evidence (before verifier correction):** axe.json: 190 nodes per viewport (380 total) on 43 routes. Causes (mobile node counts): (1) 134 nodes at ink/60: #75726e on #faf7f1 = 4.47:1 (122 nodes on 29 routes, mostly blog figcaptions from src/pages/blog/[...slug].astro:195 `color: color-mix(in srgb, var(--color-ink) 60%, transparent)`), and #726f6a on #f4efe6 = 4.36:1. The `text-ink/60` class appears 51 times in 17 files (case-studies/dunster-windows.astro 16, counting-house/index.astro 12, timber-repair/extensions-conversions/dormer-loft-conversions 3 each, etc.). (2) 43 nodes of dates at text-ink/40 = 2.47:1: [...slug].astro:41, blog/index.astro:60, components/sections/RecentWorkInArea.astro:80, case-studies/index.astro:75 (2.44:1 on bone). (3) 6 nodes of "via Google" at text-ink/50 = 3.24:1: reviews.astro:186, dunster-windows.astro:163, counting-house/index.astro:136. (4) services/flooring.astro:86 `text-patina` "Pergo Certified Installer" on bg-ink = 2.37:1. (The 6 oak/60 nodes on / are covered by a11y-repair-angle-tags.)
- **Fix:** Find-and-replace `text-ink/40`, `text-ink/50` and `text-ink/60` with `text-ink/70`, the documented body colour (6.22:1 on paper, 5.99 on bone, 6.38 on white). Change 60% to 70% at [...slug].astro:195. On flooring.astro:86 change text-patina to text-brass (5.42:1 on ink; brass is already the footer link colour). No token files change and no new colour is added. This clears all 184 remaining contrast nodes.
- **Constraint:** Uses existing tokens and the CLAUDE.md body colour (text-ink/70). Does not touch tokens.css, typography.css or components.css. Secondary text gets slightly darker, so the visual change is small.

<a id="f6"></a>
#### 6. Mobile menu does not contain focus: Tab moves into hidden page content behind the overlay

`a11y-mobile-menu-focus-escapes` · accessibility · **Impact M / Effort S** · verification: confirmed

- **Pages:** sitewide
- **Problem:** The full-screen mobile menu is a plain div. It has no dialog semantics and the page behind it is not inert. After the last menu item, keyboard focus moves into <main> behind the opaque z-[9999] panel, so the user cannot see where focus is (WCAG 2.4.11 Focus Not Obscured, 2.4.3 Focus Order). Screen reader users swiping on a phone can also wander into page content while the menu is open.
- **Evidence:** Puppeteer at 375x812 on /services/doors: Enter on #mobile-menu-open moves focus to Close (correct), and Tab stops 1-9 stay in the menu. Tab stops 10-16 land on "Message on WhatsApp", "07561 196977", the Internal/External door cards and inline links in <main>. Screenshots at every one of those stops are byte-identical, so no focus is visible: /private/tmp/claude-502/-Users-shanem--claude-spares-spare-Hksx6p/06b9e2a2-2716-4830-9dd2-fa771fc99485/scratchpad/agent-scratch/a11y/shots/mob-menu-escaped-12.png. #mobile-menu (Header.astro:68-71) has role=null, aria-modal=null and no label. openMenu/closeMenu (Header.astro:123-135) only toggle `hidden` and body overflow.
- **Fix:** In Header.astro:123-135, set `inert` on everything else while the menu is open. In openMenu: `document.querySelectorAll('body > :not(#mobile-menu)').forEach(el => el.inert = true)`. In closeMenu, set it back to false before `mobileMenuOpen.focus()`. Also add `role="dialog" aria-modal="true" aria-label="Menu"` to the #mobile-menu div. That is two lines of JS and three attributes, with no new library.
- **Constraint:** Header.astro is not a protected file and this is a small inline-script change, which CLAUDE.md allows.
- **Also reported as** `ux-mobile-menu-focus-escapes` (ux): Keyboard focus escapes the open menu into the page behind it. With the menu open at 375x812, the Tab sequence was IN:Services … IN:07561 196977, then OUT:Message on WhatsApp, OUT:07561 196977, OUT:Internal Door Fitting (ux-results.json mobileMenu.tabSequence). main.inert=false. The panel (Header.astro:68-72) has no role=dialog or aria-modal.

<a id="f7"></a>
#### 7. Contact form success/error banners may not be announced to screen reader users

`a11y-contact-status-not-announced` · accessibility · **Impact M / Effort S** · verification: confirmed

- **Pages:** /contact
- **Problem:** After a JS submit, focus stays on the button and the result appears only by un-hiding a pre-existing role=status/alert box, then smooth-scrolling to it. Live regions that go from display:none to shown are announced unreliably (role=status especially). A second error in a row changes nothing in the DOM (hidden is already false), so nothing is announced at all. A screen reader user may not know whether the enquiry was sent.
- **Evidence:** contact.astro:66-71 `<div data-form-banner="sent" role="status" hidden>` and `<div ... role="alert" hidden>`. contact.astro:130-134 `show()` sets `.hidden` and calls `banner.scrollIntoView({ behavior: 'smooth', block: 'center' })`. Turnstile hint contact.astro:98, 144-147: same pattern. Labels and autocomplete are fine (strength). Live submission can't be tested locally (Turnstile 110200 on the .test host).
- **Fix:** Add `tabindex="-1"` to the two banners and the Turnstile hint. In show() and in the hint branch, replace the scrollIntoView call with `banner.focus()`. Moving focus scrolls the box into view and makes the screen reader read it every time, and it removes the smooth-scroll motion.
- **Constraint:** Small edit to an existing inline script; no new JS.

<a id="f8"></a>
#### 8. Gallery: the LCP photo is lazy-loaded, so mobile LCP is 3.5 s (Lighthouse 89)

`perf-gallery-lcp-lazy` · performance · **Impact M / Effort S** · verification: measured

- **Pages:** /gallery
- **Problem:** Every gallery tile has loading="lazy", including the first one, which is the mobile LCP element. The browser can only discover it after layout, which delays LCP.
- **Evidence:** Lighthouse mobile median: performance 89 (runs 81/89/89), LCP 3.49 s, CLS 0.089 from #gallery-grid. lcp-discovery-insight scores 0, and the LCP element is the Counting House oak front door tile. Source: gallery.astro:236 `loading="lazy"` on every item.
- **Fix:** Mark the first 2 tiles `loading="eager"` and the first one `fetchpriority="high"`, using `i < 2` in the map. That is a one-line change.

<a id="f9"></a>
#### 9. /contact downloads about 1.9 MB of Cloudflare Turnstile before anyone touches the form

`perf-contact-turnstile-weight` · performance · **Impact M / Effort S** · verification: measured

- **Pages:** /contact
- **Problem:** The Turnstile widget loads and runs its challenge as soon as the page opens. Most visitors to /contact want the phone number, so they pay for 2.3 MB on mobile data for a form they may never use.
- **Evidence:** Lighthouse mobile /contact: 2,325 KB transferred over 18 requests. Of that, 2,131 KB is third-party: challenges.cloudflare.com XHR 1,502 KB + 202 KB, a 217 KB document, and gtag 179 KB. The site's own bytes are about 190 KB. contact.astro:97 (`.cf-turnstile` implicit render) and :109 (api.js async).
- **Fix:** Load api.js with `?render=explicit` on the first `focusin` inside the form, then call `turnstile.render()`. That is about 6 lines in the existing inline script. Submission is already blocked until a token exists, so nothing else changes.
- **Constraint:** Edits only the small inline script, which is allowed.

<a id="f10"></a>
#### 10. 21 photos are over 150 KB, against the ~100 KB pipeline rule (518 KB is the largest). Flag to Rob to re-export

`perf-oversized-source-images` · performance · **Impact M / Effort S** · **needs owner approval** · verification: measured

- **Pages:** /services/staircases, /case-studies/dunster-windows, blog posts
- **Problem:** CLAUDE.md says images arrive at about 100 KB and anything else must be flagged back to Rob, not fixed silently. Twenty-one files miss that target, and some are LCP images.
- **Evidence:** public/images: sash-window-refurbishment-pontefract.webp 518 KB (the Dunster hero / LCP), repaired-timber-windows-front-elevation-pontefract.webp 518 KB, oak-newel-posts-…-wakefield.webp 277 KB, oak-landing-balustrade-…-wakefield.webp 237 KB (the staircases page loads it on mobile, 243 KB transferred), light-grey-fitted-kitchen-wakefield.webp 221 KB (homepage, 226 KB transferred), plus 16 more between 150 and 235 KB. /services/staircases mobile: LCP 3.79 s, performance 89, runs 66/89/100.
- **Fix:** Send Rob the list of 21 files and ask him to re-export at his usual about 100 KB. Do not re-encode them here.
- **Constraint:** The pipeline rule forbids re-encoding, so Rob has to do it.
- **Also reported as** `perf-images-over-300kb-flag-to-rob` (critic): The Dunster case-study LCP hero is 531 KB, and a staircase photo is 284 KB at 2362x3150, against the ~100 KB pipeline norm. dist/images/case-studies/dunster-windows/sash-window-refurbishment-pontefract.webp: 530,924 bytes, 1920x1080 (sips). In case-studies/dunster-windows.html it is the hero with fetchpriority="high" width=1920. A byte-identical copy, images/blog/timber-window-sill-repair/repaired-timber-windows-front-elevation-pontefract.webp (same md5 9460112d…), is used in the sill post. images/services/staircases/oak-newel-posts-black-metal-spindles-landing-balustrade-wakefield.webp: 283,956 bytes, 2362x3150, shown in an aspect-[4/5] tile on /services/banister-replacement and /gallery. These are the only 3 files over 250 KB in dist/images.

<a id="f11"></a>
#### 11. Mobile menu can't scroll, so Contact and the phone button are unreachable on short screens

`ux-mobile-menu-cut-off` · usability · **Impact M / Effort S** · verification: confirmed

- **Pages:** sitewide
- **Problem:** The mobile nav panel is position:fixed inset-0 with no overflow, while the page body is locked (overflow:hidden). Its content is 696px tall, so on any screen shorter than that the bottom links and the call button are cut off and nothing scrolls. This hits iPhone SE-class phones with Safari toolbars showing, small Androids, and every phone in landscape.
- **Evidence:** src/components/layout/Header.astro:70 class="xl:hidden hidden fixed inset-0 z-[9999] mobile-nav-panel" (no overflow-y); :72 inner 'flex flex-col h-full'; :107 phone at 'mt-auto'; :125 body overflow hidden. Measured menu content height 696px. Unreachable items: 375x548 → Areas, Contact, 07561 196977; 360x640 → 07561 196977; 667x375 landscape → only 4 of 8 links visible. A touch swipe left panel scrollTop at 0 and the phone link bottom at 664px in every case. Screenshots: agent-scratch/shots/mobile-menu__landscape667x375.png, mobile-menu__375x548.png, mobile-menu__360x640.png. The menu also offers phone only; the floating WhatsApp button sits under the panel while it is open (elementFromPoint at 327,764 hits the menu).
- **Fix:** Header.astro:70 add 'overflow-y-auto overscroll-contain' to #mobile-menu, and at :72 change 'h-full' to 'min-h-full' so mt-auto still pins the phone button to the bottom when there is room and scrolls when there isn't.
- **Constraint:** Header.astro is not on the never-edit list, and nothing visible changes on tall screens.

<a id="f12"></a>
#### 12. /services has no call to action anywhere; on mobile the first phone link is 13,768px down

`content-services-index-no-cta` · usability · **Impact M / Effort S** · **needs owner approval** · verification: adjusted

- **Pages:** /services
- **Problem:** The services index is the second most likely entry page after the homepage. It ends on the last service card with no CTA band, and its hero has no buttons either. CLAUDE.md says the CTA block ends nearly every page.
- **Evidence:** No analytics support 'second most likely entry page'. Instead, the page's title 'Carpentry & Joinery Services in Yorkshire' (services/index.astro:82) targets the hire-intent 'joinery/carpentry services' terms, so it is a search landing page. The first tel: link at 375x812 is at y=13,768 of 15,521, in the footer. Copy the bg-ink CTA section from about.astro:121-132 to the end of the page.
- **Original evidence (before verifier correction):** services/index.astro is 146 lines: hero section plus one card section, closing at :146 with no WhatsAppCTA or PhoneLink import used in main. Rendered main text ends on the 'Maintenance & Repairs' card. At 375×812 the first tel: link is at 13,768px of a 15,521px document (footer); there is no in-page WhatsApp.
- **Fix:** Copy the standard CTA section from about.astro:121-132 (bg-ink band with WhatsAppCTA and PhoneLink) to the end of services/index.astro. Suggested line: "Not sure which of these your job is? Send Rob a photo and he'll tell you."
- **Constraint:** Reuses the CLAUDE.md CTA block exactly. The one new sentence must be checked against PRIVATE/content-guide.md.
- **Also reported as** `ux-hub-pages-dead-end` (ux): Six hub pages, including /services, end with no phone or WhatsApp CTA. No tel:/wa.me in <main> of dist/{services,blog,guides,areas,case-studies,reviews,404}.html, but the sitewide floating WhatsApp link (WhatsAppCTA.astro:41, outside <main>) is present on all of them, so every page has a one-tap contact route. /services is 15,521px at 375x812. Recommend the gallery.astro:262-271 CTA band on /services and /reviews first; the other hubs are optional. CTA copy must reuse approved wording or be checked against PRIVATE/content-guide.md.
- **Also reported as** `ux-contradiction-floating-whatsapp` (critic): Contradiction: 'no phone or WhatsApp CTA' findings ignore the floating WhatsApp button on every page. src/components/ui/WhatsAppCTA.astro:41 `class="fixed bottom-5 right-5 z-40 ..." aria-label="Message us on WhatsApp"`. It appears once in each of dist/contact.html, services.html and index.html. axe.json: rule 'region', 158 nodes = 79 routes x 2 viewports, all with target '.bottom-5'.

<a id="f13"></a>
#### 13. Lead photo pushes the first sentence below the fold on 19 of 20 posts; 2.3 screens down on 7

`usability-blog-lead-photo-buries-intro` · usability · **Impact M / Effort S** · **needs owner approval** · verification: adjusted

- **Pages:** /blog/bespoke-ledged-and-braced-garden-gate, /blog/made-to-measure-side-gate-knottingley, /blog/herringbone-kitchen-floor-wakefield, /blog/herringbone-laminate-flooring-hallway, /blog/oak-internal-doors-fitted-normanton, /blog/rotten-timber-window-sill-repair-pontefract, /blog/external-timber-cladding-castleford, + the other 12 posts that open with a landscape photo
- **Problem:** Every post (copying the exemplar) opens with a full-width <figure> before any text. On desktop the photos break out to 832px wide ([...slug].astro .prose figure at ≥1280px), so a 9:16 portrait lead image is 1,479px tall. A visitor landing from search sees the title and part of a photo, and no copy at all. The direct answer or job summary is not front-loaded.
- **Evidence:** fold.json: on desktop 1350x900 the first <p> is below the fold on 19/20 posts. The 7 tall-lead posts (both gates, herringbone kitchen and hallway, oak doors, sill, and cladding at y=1694) start text at y=1694-2064. On mobile 375x812 only those 7 start below the fold (929-1102); the other 12 start at y=664-724, above the fold. Fix: reorder only those 7 posts (opening paragraph above the figure), or lead with a landscape photo where one exists. Cap tall-figure height in the [...slug].astro <style> only with owner approval. Leave the exemplar and the landscape-lead posts alone.
- **Original evidence (before verifier correction):** Measured with puppeteer against heritagejoiners.test (scratchpad agent-scratch/fold.json). At 1350x900, the first paragraph top is at y=2064 on the gate, side-gate, herringbone kitchen, herringbone hallway, oak doors and rotten sill posts, and at y=1694 on cladding (fold = 900). On the 12 landscape-lead posts it is at y=1053-1140, still below the fold. Only /blog/what-is-second-fix-carpentry (no image, y=487) shows copy on the first screen. At 375x812 the same 7 portrait-lead posts start text at y=929-1102 (below the fold); the landscape posts start at y=664-724. The lead images are 1080x1920 (oak doors 2160x3840; cladding 1080x1440).
- **Fix:** Content-only change, no CSS: in each post, move the opening 1-2 paragraphs above the lead <figure>, and make the same change in the exemplar flat-roof-repair-wakefield.md. That puts the first sentence at about y=508 on desktop and about y=376 on mobile. Where a post has a landscape photo, it could lead with that instead: hallway cutting-under-door-lining 1920x1080, sill rotten-timber-window-sill 1920x1080, cladding treated-timber-batten-framework 1920x1080. Both gates, the kitchen floor and the oak doors posts only have portrait photos, so for those the reorder is the fix.
- **Constraint:** CLAUDE.md: 'Every blog post must match this structure exactly. Copy the exemplar'. Reordering changes the exemplar's structure, so the exemplar file and the CLAUDE.md blog section need updating too, with Rob's approval. Capping figure height in the [...slug].astro <style> would also work, but it is a visual change for every post, so ask first.

<a id="f14"></a>
#### 14. Contact form asks for no phone number and no town or postcode, but requires an email

`ux-contact-form-no-phone-or-location` · usability · **Impact M / Effort S** · **needs owner approval** · verification: critic-new

- **Pages:** /contact
- **Problem:** For a local trades enquiry, the two things Rob needs first are a number to ring back and where the job is (to judge travel and the patch). The form collects only name, email (required) and message, so every form lead starts with an email round-trip. Visitors who would rather be called cannot say so except in free text. The function discards any extra fields anyway.
- **Evidence:** dist/contact.html form fields: name (text, required), email (type=email, required), message (textarea, required), company (honeypot). No tel or location input. functions/api/contact.ts:41-45 reads only name, email, message, company and cf-turnstile-response.
- **Fix:** Add one optional `<input type="tel" name="phone" autocomplete="tel">` and one optional 'Town or postcode' field (autocomplete="postal-code"), and include both in the text body in contact.ts:79. Keep email required so reply_to still works. Do not add more fields.
- **Constraint:** Changes the form's copy and labels, so check the wording against PRIVATE/content-guide.md (not present in this clone). Uses existing input styling, so no new visual pattern.

<a id="f15"></a>
#### 15. The business email sits in plaintext in a public GitHub repo, despite the CLAUDE.md rule

`security-email-plaintext-public-repo` · security · **Impact M / Effort S** · verification: critic-new

- **Pages:** sitewide
- **Problem:** CLAUDE.md says the email 'must never appear in plaintext anywhere' and 'lives base64-encoded in EmailLink.astro only'. In fact the component holds it as a plaintext string literal and only encodes it at build time. The repo is public (an unauthenticated GET to api.github.com/repos/ShaneMuir/heritagejoiners returns 200), so any harvester that scrapes GitHub gets the address. The obfuscation in the built HTML protects the site but not the source.
- **Evidence:** src/components/ui/EmailLink.astro:13 is `const email = 'rob@<domain>';` followed by `Buffer.from(email).toString('base64')` on line 14. A grep finds the plaintext only in this file (dist is clean). .git/config sets origin to git@github.com:ShaneMuir/heritagejoiners.git, and the public API returns HTTP 200.
- **Fix:** Delete the plaintext line and hard-code the pre-computed base64 string as `const encoded = '...'`. The rendered output is byte-identical. The address is already in git history, so either accept that or make the repo private, which is the owner's call. Rewriting history is not recommended.
- **Constraint:** Brings the code into line with the CLAUDE.md email rule ('lives base64-encoded in EmailLink.astro only'). Making the repo private or rewriting history is Rob's/Shane's decision.

<a id="f16"></a>
#### 16. The only real loft-job write-up has no links in, and the cluster's links run one way

`seo-loft-links-one-way` · seo · **Impact M / Effort S** · **needs owner approval** · verification: adjusted

- **Pages:** /blog/loft-room-a-frame-purlin-supports, /services/roofing-carpentry, /services/first-fix-carpentry, /services/maintenance-repairs, /services/extensions-conversions, /services/dormer-loft-conversions, /services/hip-to-gable-loft-conversions, /services/velux-loft-conversions, /services/loft-conversion-costs
- **Problem:** Five loft pages (about 9,700 words) carry no first-hand proof. Meanwhile the one real loft structural job (14 Nov 2026) is reachable only from /blog and /sitemap. Three loft pages link to roofing-carpentry, but roofing-carpentry links to none of the five, even though it lists 'Dormer construction'. Four link to first-fix, which links back to none. CLAUDE.md: 'Internal links both ways... link every page to every other one.'
- **Evidence:** The hub (extensions-conversions.astro) already links one real job, /blog/loft-boarding-south-kirkby. The other 4 loft pages link only the /blog/which-type-of-loft-conversion explainer. The fix should add the A-frame job link alongside the 'Not sure which type...' sentence, not replace it, so the which-type explainer keeps its inbound links.
- **Original evidence (before verifier correction):** grep of dist for href="/blog/loft-room-a-frame-purlin-supports": only blog.html and sitemap.html. That post links /services/extensions-conversions 3×. roofing-carpentry.astro links only /blog/flat-roof-repair-wakefield and /services/woodworm-treatment, despite list item :36 'Dormer construction and roof structure alterations'. first-fix-carpentry.astro links only 2 blog posts; first-fix→roofing is still open from SEO.md §5 F05. maintenance-repairs→/services/doors is also still open from F05. One identical sentence appears on all 5 loft pages: 'Not sure which type your roof suits? Which type of loft conversion do I need? works through head height, roof shape and where the stairs can land.'
- **Fix:** (1) On the hub and the dormer page, replace the identical 'Not sure which type...' sentence with the real job: 'Struts in the way? See how an A-frame took over the purlins so a loft could be used.' linking /blog/loft-room-a-frame-purlin-supports. (2) On roofing-carpentry :107, replace the woodworm clause (see content-nonsequiturs) with links to /services/dormer-loft-conversions and the A-frame post. (3) In first-fix :98, link 'loft work' to /services/extensions-conversions and 'roof' to /services/roofing-carpentry. (4) In maintenance :95, link 'a door that needs easing' to /services/doors. These are swaps and edits in existing sentences, with no new sections.
- **Constraint:** Link text is copy, so check it against PRIVATE/content-guide.md. The links follow the CLAUDE.md 'Internal links both ways' rule. If any page's description changes, update llms.txt.

<a id="f17"></a>
#### 17. Two loft titles drop Pontefract and Wakefield, against a CLAUDE.md hard rule

`seo-loft-titles-drop-towns` · seo · **Impact M / Effort S** · **needs owner approval** · verification: confirmed

- **Pages:** /services/hip-to-gable-loft-conversions, /services/loft-conversion-costs, /services/extensions-conversions
- **Problem:** CLAUDE.md: 'Never drop a town from a page title to shorten it... Shorten the keyword phrasing instead.' Two pages added after SEO.md (18 Oct) keep only 'West Yorkshire' in the title. Every other service title has 'Pontefract & Wakefield'. Separately, the hub was retitled from the researched primary 'attic conversion' (SEO.md §7, §15) to 'Loft Conversions', and the word 'attic' no longer appears on the page.
- **Evidence:** hip-to-gable-loft-conversions.astro:65 title 'Hip to Gable Loft Conversions in West Yorkshire', rendered 66 chars with suffix. loft-conversion-costs.astro:65 'Loft Conversion Costs in West Yorkshire', rendered 58. Both H1s carry all three places. SEO.md §15 hub title on 18 Oct: 'Attic Conversion in Pontefract & Wakefield | Heritage Joiners'. Today: 'Loft Conversions in Pontefract & Wakefield | Heritage Joiners', with 0 occurrences of 'attic' in the rendered main text.
- **Fix:** Proposed titles: 'Hip to Gable Loft Conversions in Pontefract & Wakefield' (75 with suffix; CLAUDE.md says a town beats the ~60 target) or 'Hip to Gable Conversions in Pontefract & Wakefield' (70). 'Loft Conversion Costs in Pontefract & Wakefield' (67). Ask Rob whether the attic→loft retarget was deliberate. If it was, record it in keyword-strategy.md.
- **Constraint:** CLAUDE.md hard rule: keep all towns. Primary keywords live in PRIVATE/SEO/keyword-strategy.md (not in this clone). SEO.md F09 advises checking Search Console before changing titles.
- **Also reported as** `seo-title-loft-towns` (seo): Two loft service titles drop Pontefract and Wakefield. Fix: the CLAUDE.md-compliant default is to add the towns and keep the region: title="Hip to Gable Loft Conversions in Pontefract, Wakefield & West Yorkshire" and title="Loft Conversion Costs in Pontefract, Wakefield & West Yorkshire". Both match the documented template and their own H1s (line 88). Display truncation is acceptable under CLAUDE.md's own rationale; only the keyword-and-towns part needs to be visible. Rob can instead choose the two-town form to match the 24 siblings, but that drops West Yorkshire and needs his explicit sign-off. Either way, he should settle which pattern the CLAUDE.md template documents.
- **Also reported as** `cannibal-loft-titles-drop-towns` (dupes): Two loft-cluster titles drop Pontefract and Wakefield while their sibling pages keep them. Fix should add Pontefract and Wakefield without removing West Yorkshire, per the CLAUDE.md template: "Loft Conversion Costs in Pontefract, Wakefield & West Yorkshire" (82 chars with suffix) and "Hip to Gable Loft Conversions in Pontefract, Wakefield & West Yorkshire" (90 chars). CLAUDE.md: Google indexes the full title even when the display truncates, so shorten keyword wording if anything, never a town. The siblings' 'in Pontefract & Wakefield' form already omits West Yorkshire (SEO.md F09), so copying it here would trade one dropped town for another. Needs Rob/keyword-strategy.md sign-off.
- **Also reported as** `seo-title-rule-contradiction-west-yorkshire` (critic): Contradiction: the loft-title findings cite the 'keep all towns' rule, but 40 other titles drop 'West Yorkshire' from the CLAUDE.md template. From inventory.json: 24 of 26 /services/* titles end 'in Pontefract & Wakefield | Heritage Joiners' (e.g. 'Door Hanging in Pontefract & Wakefield', which comes from src/pages/services/doors.astro:63, the exemplar itself). / is 'Joiner Near Me in Pontefract & Wakefield'. The 2 loft titles say 'in West Yorkshire'. None of the 79 titles contains all three. The CLAUDE.md service-page section gives the three-place template.

<a id="f18"></a>
#### 18. Phone and WhatsApp taps are not measured: 181 Plausible event attributes are dead and GA4 records page views only

`hygiene-conversion-tracking-dead` · hygiene · **Impact M / Effort S** · **needs owner approval** · verification: critic-new

- **Pages:** sitewide
- **Problem:** The two actions the site exists to produce (tap to call, tap to WhatsApp) are not recorded. PhoneLink and WhatsAppCTA add data-plausible-event attributes, but Plausible never loads because siteConfig.plausible.domain is ''. GA4 is configured with only `gtag('config', ...)` and no event calls. tel: taps are never counted, and wa.me clicks only appear if GA4 enhanced-measurement outbound clicks happens to be on in the GA admin. Rob therefore cannot tell which pages produce enquiries, which matters for every content-cut and merge decision in this audit.
- **Evidence:** src/config/site.ts:70-72 `plausible: { domain: '' }`. BaseLayout.astro:121 only renders the Plausible script `{plausible.domain && ...}`. data-plausible-event appears 181 times across dist (phone-click in src/components/ui/PhoneLink.astro, whatsapp-click in WhatsAppCTA.astro). The only gtag calls on the homepage inline script (175 bytes) are 'js' and 'config'. grep finds no other gtag( in src.
- **Fix:** Delete the dead plausible config and the data-plausible-event attributes. Then either (a) owner-only and zero-code: turn on GA4 enhanced measurement 'Outbound clicks' and mark the wa.me click and the /contact?sent=1 page_view as key events, or (b) add one delegated click listener, under 10 lines, in the existing inline GA snippet that sends gtag('event','phone_click'|'whatsapp_click') for a[href^=tel:] and a[href*='wa.me'].
- **Constraint:** Option (b) touches the BaseLayout inline script, so it needs owner approval under the BaseLayout-structure rule. It is a small inline script, not a library, so the 'no new JS libraries' rule is not broken. It compounds the existing GA-consent finding: resolve consent first.

<a id="f19"></a>
#### 19. Internal marketing persona labels ('architect', 'selling property', 'price conscious') are shown to visitors, next to hype claims

`content-home-persona-tags` · content · **Impact M / Effort S** · **needs owner approval** · verification: confirmed

- **Pages:** /
- **Problem:** The six-reasons component prints its internal targeting tag under each card. Visitors read 'architect' under 'Looks more natural' and 'selling property' under 'Maintains property value'. The same cards also break the voice and claims rules: an unverified money claim, a '200 years' claim that fits few customers' houses, and sales slogans.
- **Evidence:** RepairVsReplacement.astro:80 renders {benefit.angle.replace(/-/g, " ")}. The rendered homepage shows 'price conscious', 'listed building' (twice), 'architect', 'conservation' and 'selling property'. Claims: :9 'on windows and doors it can save thousands of pounds'; :15 'Original timber from 200 years ago is irreplaceable'; :33 'True green building.'; :39 'Buyers notice. Keeping original timber is a smart investment.'
- **Fix:** Delete the angle <p> (RepairVsReplacement.astro:78-81) and the angle keys. If the block stays at all (see content-home-repair-duplication, which removes it), use: :9 'A sound repair usually costs less than replacement. You pay to put right what has failed, not to remake what hasn't.'; :15 'Original timber can't be put back once it has gone.'; :33 delete 'True green building.'; :39 'Original features are worth keeping, and a poor replacement shows.'
- **Constraint:** CLAUDE.md: 'Never invent quotes, prices, or claims' and 'no marketing hype'. The 'thousands of pounds' line is a money claim on a page outside the two approved pricing pages. Copy must be checked against PRIVATE/content-guide.md.
- **Also reported as** `dup-homepage-persona-tags-and-triple-repair-pitch` (dupes): Homepage shows internal marketing labels ('price conscious', 'architect', 'selling property') under the six repair cards. src/components/sections/RepairVsReplacement.astro:80 `{benefit.angle.replace(/-/g, " ")}` with angles at :11, :17, :23 etc. dist/index.html contains the visible text "price conscious". Copy is at RepairVsReplacement.astro:33 ("True green building.") and :39 ("Keeping original timber is a smart investment."). Homepage section word counts from the extraction: section 8 (the six cards) 197 words, section 9 (Heritage Repair Specialist) 166 words. The block loads 6 icon images totalling 88,118 bytes (dist/images/benefits/).
- **Also reported as** `a11y-repair-angle-tags` (a11y): Homepage repair cards show what look like internal audience tags at 2.44:1. src/components/sections/RepairVsReplacement.astro:78-81 `<p class="text-xs text-oak/60 font-display uppercase tracking-wide">{benefit.angle.replace(/-/g, " ")}</p>`. axe: 6 nodes on /, #b09d87 on #faf7f1 = 2.44:1 at 12px.

<a id="f20"></a>
#### 20. The homepage makes the repair-first argument four times and repeats /repair-or-replace

`content-home-repair-duplication` · content · **Impact M / Effort S** · **needs owner approval** · verification: adjusted

- **Pages:** /, /repair-or-replace
- **Problem:** After the Counting House proof, the homepage runs 'Keep what's sound' (six reasons), then the 'Heritage Repair Specialist' panel with repair and replace lists, then FAQ Q2 and Q3 on old timber. /repair-or-replace already covers cost, consent, character and sustainability ('Why repair usually wins', 126 words) and the same replace triggers. This is the bulk of the homepage's padding.
- **Evidence:** index.astro:713 comment: 'Why repair matters (keeping the 6-benefit section)', so a prior owner decision exists and must be reversed explicitly. Removing the component also drops 6 eager image requests (96 KB total on disk) from the homepage and clears all 6 homepage mobile colour-contrast violations in axe.json. Duplicate trigger: repair-or-replace.astro:47.
- **Original evidence (before verifier correction):** Section word counts on /: 'Keep what's sound…' 197, 'Heritage Repair Specialist' 166, FAQ Q2+Q3 about 75. Near-duplicate lines: home 'Remaining sound timber is too low for a durable repair' (index.astro:766) against /repair-or-replace stage 4 'Remaining sound timber is too low for a durable repair, critical zones have failed…' (repair-or-replace.astro:48). The panel intro (index.astro:728) opens 'Here, repair is a considered choice, not a compromise. Good joinery is problem-solving.' FAQ Q3 (index.astro:35): 'Rob is very experienced with older and decayed timber.' This repeats Q2's 'Rob has decades of hands-on experience with older and historic timber'.
- **Fix:** Remove <RepairVsReplacement /> from index.astro:714. It is used nowhere else (grep), so delete the component file and, if unused elsewhere, /images/benefits/*.webp. Cut the panel intro to: "Old timber is a specialist strength. Where it can be soundly kept, Rob will say so. Where it can't, he'll tell you why." Keep the two short lists and the 'Read the full framework →' link. Delete FAQ Q3. Saves about 330 words.
- **Constraint:** This removes a homepage section, which is a visual and content change the owner must approve. It is consistent with the CLAUDE.md rule that the heritage cluster lives on windows and timber-repair. Check against PRIVATE/content-guide.md.
- **Also reported as** `ux-homepage-heritage-overload` (ux): Homepage is 21.8 phone screens long, and 45% of it is heritage/repair-versus-replace. Heritage/repair sections total 6,475px of 15,555px of <main> at 375 (about 42%, not 45%). RepairVsReplacement (only used at index.astro:714) and the 'Heritage Repair Specialist' section (index.astro:716 onward) repeat the same repair-vs-replace argument consecutively. Merge them into one short band linking to /repair-or-replace and keep the Counting House proof. Check against PRIVATE/content-guide.md.

<a id="f21"></a>
#### 21. /reviews is framed as 'leave us a review', buries 11 reviews below that ask, and has no CTA for prospects

`content-reviews-page-framing` · content · **Impact M / Effort S** · **needs owner approval** · verification: adjusted

- **Pages:** /reviews
- **Problem:** Prospects are the main readers of a reviews page, but the title, H1, meta description and first section all speak to past customers. After reading 978 words of praise, a prospect gets no phone or WhatsApp button: the page ends with 'Read all our reviews on Google →'. This is still open from SEO.md §6 F18, which raised the purpose question; the missing CTA is new.
- **Evidence:** Keep a single 'Had work done by Rob? Review us on Google' button above the fold for customers Rob sends here; move the long 'Where to leave your review' block below the reviews. The H1 should carry the title keyword, e.g. 'Joiner Reviews from Pontefract, Wakefield & West Yorkshire', with 'What customers say' kept as the H2. Add the standard CTA block (WhatsAppCTA + PhoneLink) after the reviews. The proposed title 'Joiner Reviews in Pontefract & Wakefield | Heritage Joiners' measures 59 chars, and the proposed meta 145 chars. The jobs it names (staircases, oak doors, sash windows, kitchens, gates) all match the job fields in reviews.astro.
- **Original evidence (before verifier correction):** reviews.astro:128 title 'Reviews' (renders as 'Reviews | Heritage Joiners', 26 chars). :133 H1 'Leave Heritage Joiners a Review'. :125 meta: 'Had joinery or carpentry work done by Heritage Joiners? Leave a review on Google or Facebook…'. Section word counts: 'What customers say' is 978 of 1,043 words. At 375px the first tel: link is at 7,851px of 9,604px, in the footer; no WhatsApp button in main.
- **Fix:** Put 'What customers say' first as the H1. Move 'Where to leave your review' to the bottom under the heading 'Had work done by Rob?'. Add the standard CTA block (WhatsAppCTA + PhoneLink) after the reviews. Title: 'Joiner Reviews in Pontefract & Wakefield' (59 chars with suffix). Meta built from reviewCount: 'Eleven Google reviews from customers of Rob at Heritage Joiners, a joiner in Pontefract: staircases, oak doors, sash windows, kitchens and gates.' Do not edit any review text.
- **Constraint:** CLAUDE.md testimonials rule: no new reviews may be added and existing ones stay verbatim. Title wording must be checked against keyword-strategy.md. CLAUDE.md says never drop a town to shorten a title; this title adds towns where there were none.

<a id="f22"></a>
#### 22. Gallery alt text credits Heritage Joiners with the award and calls marble-effect panels 'timber'

`content-gallery-alt-accuracy` · content · **Impact M / Effort S** · **needs owner approval** · verification: adjusted

- **Pages:** /gallery
- **Problem:** Two captions state things that aren't true. The award alt implies the firm won the award, which breaks a non-negotiable CLAUDE.md rule. The 'timber wall panelling' photo shows marble-effect wet-wall panels. Both are still open from SEO.md: the award alt from §6 F17, the panelling from §5 F03.
- **Evidence:** gallery.astro:88 alt becomes e.g. 'The Counting House in Pontefract, and the presentation of the project's Heritage Award at Pontefract Civic Society's 2025 Design Awards'. This keeps the exact award phrase and describes both halves of the composite image. gallery.astro:59: pick a title distinct from :63's 'Marble-Effect Wall Panels', e.g. 'Wall Panels, Doncaster', with alt 'Marble-effect wall panels fitted around a door and window in Doncaster'. Rob must confirm the material. The cladding-panelling hero (services/cladding-panelling.astro:56) already uses a neutral alt, so it needs no change.
- **Original evidence (before verifier correction):** gallery.astro:88 alt: 'Heritage Joiners receiving the Heritage Award for The Counting House at the Pontefract Civic Society 2025 Design Awards'. CLAUDE.md: 'The project won the award, not Rob.' gallery.astro:59: title 'Fitted Wall Panelling', alt 'Timber wall panelling made and fitted in Doncaster'. Opening the file images/services/cladding-panelling/wall-panelling-fitted-doncaster.webp shows white marble-effect sheet panels around a door and a uPVC window, the same product as the PVC job at gallery.astro:62-63. Also gallery.astro:214: 'Click any photo to see it full size.'
- **Fix:** :88 alt becomes 'The Counting House's Heritage Award presentation at Pontefract Civic Society's 2025 Design Awards'. :59 title becomes 'Marble-Effect Wall Panels' and alt 'Marble-effect wall panels fitted around a door and window in Doncaster' (confirm the material with Rob). :214 'Click' becomes 'Tap or click'.
- **Constraint:** Award wording is a CLAUDE.md non-negotiable. Alt text counts as copy under CLAUDE.md, so check it against PRIVATE/content-guide.md. The material must be confirmed by Rob, not inferred.

<a id="f23"></a>
#### 23. Wall Panelling page leads with a PVC bathroom photo under a 'timber' banner

`content-panelling-pvc-hero` · content · **Impact M / Effort S** · **needs owner approval** · verification: adjusted

- **Pages:** /services/cladding-panelling, /gallery
- **Problem:** This page targets 'wall panelling', the site's highest-volume keyword. Its hero photo (the LCP element) and og:image are the marble-effect PVC ensuite from the Doncaster job. That photo sits directly under the eyebrow 'Timber cladding and panelling', and the body says Rob 'stays on the timber side' while linking to the PVC bathroom post and the uPVC mock-Tudor post. So someone looking for timber panelling sees plastic wet-wall panels first, and the copy contradicts the photo. The gallery still labels the same photo as timber. Still open from SEO.md F03; that audit flagged the gallery caption but not the hero/og use.
- **Evidence:** cladding-panelling.astro:48/:55 use wall-panelling-fitted-doncaster.webp (1600x900, 45.6 KB). It is the same frame as blog/bathroom-wall-panels/interlocking-pvc-bathroom-wall-cladding-doncaster.webp (1920x1080, 102 KB) at a different size and export, not a byte-for-byte re-encode. It is the page's only image (inventory imgs). Fix: (1) Delete gallery.astro:59, which mislabels it as timber. :62 already shows the Doncaster PVC job, so there is no need to retitle it. (2) Keep the hero until Rob supplies a real interior timber panelling job. The only timber alternatives in the repo are external garage-wall cladding (vertical-timber-cladding-installation.webp 1920x1080, external-timber-cladding-castleford-finished.webp 1080x1440). These suit the 'cladding' half of the page but not 'wall panelling'. If used, give an honest alt and accept that it is external cladding. (3) Rob decides the scope. Either drop the :97 'timber side' sentence or state plainly that PVC bathroom panels are fitted too. All copy changes need owner approval and checking against PRIVATE/content-guide.md.
- **Original evidence (before verifier correction):** cladding-panelling.astro:48 (ogImage) and :55 (hero src) use /images/services/cladding-panelling/wall-panelling-fitted-doncaster.webp. Compared visually, it is the same frame as /images/blog/bathroom-wall-panels/interlocking-pvc-bathroom-wall-cladding-doncaster.webp, whose alt text reads "Interlocking PVC bathroom wall cladding fitted around the ensuite doorway in Doncaster" (bathroom-wall-panels-doncaster.md:109). The two files differ only in encoding. Eyebrow at :65: "Timber cladding and panelling". :97: "Rob stays on the timber side of the category and treats panelling as joinery, not just decoration stuck to a wall." :107 links the PVC and uPVC posts. gallery.astro:59 alt: "Timber wall panelling made and fitted in Doncaster". It is the page's only photo, and the page has 429 main words.
- **Fix:** (1) Swap the hero and ogImage to Rob's own timber job already in the repo: /images/blog/timber-cladding/vertical-timber-cladding-installation.webp (1920x1080, Castleford). Optionally put /images/blog/timber-cladding/external-timber-cladding-castleford-finished.webp (1080x1440) in the right-hand column as the portrait body image. No new files, no re-encoding. (2) Replace the :97 sentence with: "Panelling is set out as joinery: rails, stiles and board widths planned to the room, not boards stuck to a wall." (3) Rob decides the scope. If PVC bathroom panels are work he wants, say so plainly in one line ("Marble-effect PVC wall panels for bathrooms are fitted too: see the Doncaster ensuite.") instead of claiming timber only. If not, keep the post link but stop featuring it. (4) gallery.astro:59: alt "Marble-effect PVC wall panels fitted around an ensuite doorway in Doncaster", title "Bathroom Wall Panels".
- **Constraint:** Copy and alt changes must be checked against PRIVATE/content-guide.md, which is not in this clone. The image pipeline rule is respected: existing files are reused as-is, with their real dimensions in width/height.

<a id="f24"></a>
#### 24. Seven cost FAQs reply with a list of search phrases instead of an answer

`content-faq-cost-keyword-lists` · content · **Impact M / Effort S** · **needs owner approval** · verification: adjusted

- **Pages:** /services/doors, /services/windows, /services/skirting-architrave, /services/cladding-panelling, /services/bespoke-joinery, /services/kitchens, /services/flooring
- **Problem:** 'How much does X cost?' is the question buyers most want answered, and these answers also feed the FAQPage JSON-LD that answer engines read. Each answer opens by reciting keyword variants and never says what actually changes the job; the kitchens answer doesn't even parse. Still open from SEO.md F01 for windows, skirting, cladding, bespoke, kitchens and flooring. Doors is new, and it matters most: doors.astro is the exemplar every service page is copied from, and its cost FAQ doesn't point to the door-fitting-costs page that now carries Rob's real rates.
- **Evidence:** The line-21 answers on doors, windows, skirting-architrave, cladding-panelling, bespoke-joinery, kitchens and flooring each open with 3–4 search-phrase variants. Five of them (doors, windows, skirting, cladding, flooring) then list real cost variables. Bespoke ('do you need design, manufacture, fitting, or all three?') and kitchens ('what is already on site, what needs altering…') give only a vague steer. Fix: delete the keyword-string opener and lead with the existing variables. On doors, link the answer to /services/door-fitting-costs. Owner approval needed; check against PRIVATE/content-guide.md.
- **Original evidence (before verifier correction):** doors.astro:21 "Front door installation cost, interior door installation cost, and the cost to hang a door all depend on…"; windows.astro:21 "Sash window repair cost, timber windows prices, wooden double glazed windows cost, and wooden window prices all vary by…"; skirting-architrave.astro:21 "Skirting board installation cost, the cost of replacing skirting boards, architrave fitting cost, and coving installation cost all depend on…"; cladding-panelling.astro:21 "Period panelling repair, fluted panel feature wall cost, and wood accent wall cost all change with…"; bespoke-joinery.astro:21 "Joiner fitted wardrobes, carpenter to fit wardrobes, bespoke wardrobes, and made to measure wardrobes all come back to the same question…"; kitchens.astro:21 "Kitchen fitters, kitchen installer, kitchen fitting company, and kitchen worktop fitters usually start with the same practical questions…"; flooring.astro:21 "Floor sanding cost, hardwood sanding and refinishing cost, and whether damaged boards can be repaired…"
- **Fix:** Edit only the faqItems answers, so the visible text and the schema stay in sync. Keep each question as it is, so the keyword stays in the H3. Proposed answers: DOORS: "Rob's fitting rates for internal, fire and external doors are on the door fitting costs page. The figure is moved mostly by the state of the frame and the ironmongery, and the door itself is always on top." WINDOWS: "It depends on how many sashes are seized or decayed, how much new timber has to be spliced in, whether the glazing has to come out, and access to the outside. Photos of the whole window, the sill and the bottom rails are usually enough for an honest first view." SKIRTING: "It depends on the length of run, whether the walls are straight enough to fit to or need scribing, and whether the profile is standard stock or has to be matched. Photos of the room and a close-up of the existing profile are enough for an honest first view." CLADDING: "For repair: how much original panelling is sound, whether the profile has to be matched, and the state of the wall behind it. For new panelling: the wall area and how much cutting there is around doors, windows and stairs." BESPOKE: "It comes down to size, the internal layout, the doors and hardware, how much scribing the room needs, and the finish. Room photos and rough sizes are enough for Rob to say what is involved." KITCHENS: "It depends on whether it is a full install or a refit, what has to change behind the units, and the worktops. A plan and a few photos are enough for a first view." FLOORING: "It depends on the room size, how many boards need repairing first, the gaps between boards, and whether the floor has been sanded before. Wide shots and close-ups of damaged boards are enough for a first view."
- **Constraint:** Prices: the proposals contain no £ figures, and the doors answer only points to the approved door-fitting-costs page. Wording must be checked against PRIVATE/content-guide.md, and keyword ownership against PRIVATE/SEO/keyword-strategy.md. Both are missing from this clone. The question text is unchanged.

<a id="f25"></a>
#### 25. Search-phrase sentences and runs of synonyms in heroes and body copy

`content-keyword-insertion-prose` · content · **Impact M / Effort S** · **needs owner approval** · verification: confirmed

- **Pages:** /services/windows, /services/timber-repair, /services/skirting-architrave, /services/bespoke-joinery, /services/kitchens, /services/flooring, /services/cladding-panelling
- **Problem:** Several sentences exist to carry search-phrase variants, such as 'If you are looking up X cost…', 'Many people searching for…' and 'fitting style jobs'. They read as SEO copy, not the plain Yorkshire trade voice CLAUDE.md asks for. Several hero openings string 4–5 near-synonyms together, so the first thing a visitor reads is a keyword list. Each 'If you are looking up' sentence also repeats variables the FAQ lists.
- **Evidence:** bespoke-joinery.astro:108 "…storage where the first enquiry may be fitted wardrobe specialists but the real need is custom fitted furniture."; :111 "If you are comparing fitted wardrobes cost or fitted wardrobes prices…". flooring.astro:120 "Rob takes on new wood flooring fitter enquiries as well as restoration-led jobs."; :123 "If you are looking up wood floor sanding prices or wood floor restoration cost…". skirting-architrave.astro:70 "Rob covers skirting board fitting, skirting board installation, architrave fitting, and trim packages"; :99 "Rob handles skirting board fitting style jobs…"; :108 "If you are looking up architrave fitting cost or the cost of fitting skirting boards…". kitchens.astro:71 "…cabinetry adjustments, and timber-led refresh work."; :109 "If you are looking up kitchen fitting cost or kitchen worktop fitting price…". windows.astro:72 "Rob covers sash window repair, timber window repairs, wooden window repair, and full timber window restoration"; :98 "The business carries a strong repair-first timber background."; :109 "Many people searching for timber window repairs are really trying to solve draughts…". timber-repair.astro:91 "Timber repair is still one of Rob's strongest specialisms. Heritage Joiners carries out wood rot repair, wet rot repair, dry rot repair, splice repair…". cladding-panelling.astro:94 "…the same timber eye carries across to garden screening and fencing when the brief moves outside." The same pattern appears on outdoor-carpentry.astro:114 and finishing.astro:106, outside this batch.
- **Fix:** Every replacement keeps the primary keyword in the opening words. WINDOWS hero: "Sash window repair and timber window repair across West Yorkshire: seized sashes freed, rotten sills and rails spliced with new timber, frames resealed and refinished, and only what has genuinely failed replaced." Delete :98. :109 becomes "Often the real complaint is a draught, a rattle or a sash that will not open, and draught-proofing, easing or secondary glazing can fix that without changing how the building looks." TIMBER REPAIR hero: "Timber repair across West Yorkshire: rotten sills, door frames, beam ends and joists cut back to sound timber and spliced, rather than replaced while most of the timber is still good." SKIRTING hero: "Skirting board fitting and architrave fitting across West Yorkshire, new or replacement, standard stock or matched to an existing period profile, plus picture rails, dado rails and window boards." :99 becomes "Skirting can be a job on its own or part of a wider second fix carpentry package with doors and flooring." Delete the first sentence of :108. KITCHENS hero: "Kitchen fitter for full installs, worktops and refits across West Yorkshire. The job is level units, clean scribes, sound fixings and neat worktop joints that still look right once the room is in use." Delete :109. BESPOKE :108 becomes "The same goes for window seats, bookcases, media units, boot rooms and home-office joinery." Delete the first sentence of :111 and keep the Counting House link. FLOORING :120 becomes "Rob fits new floors as well as restoring old ones: solid and engineered boards, parquet repairs, reclaimed boards, moisture checks, floor joists, and finishing around skirtings and thresholds." Delete the first sentence of :123 and keep the herringbone link. CLADDING :94: delete the 'garden screening' clause. Saves roughly 180 words.
- **Constraint:** CLAUDE.md SEO conventions require the primary keyword in the title, the H1 and the opening words of the copy; the replacements keep it. Secondary keywords stay in the H2s and lists. Must be checked against PRIVATE/content-guide.md and PRIVATE/SEO/keyword-strategy.md, neither of which is present.

<a id="f26"></a>
#### 26. Kitchens page leads with solid-wood worktops, but its only job is a marble-effect rental kitchen

`content-kitchens-proof-mismatch` · content · **Impact M / Effort S** · **needs owner approval** · verification: confirmed

- **Pages:** /services/kitchens
- **Problem:** The main body H2 and three list items sell solid-wood and oak worktops and 'bespoke kitchens'. The only proof on the page, the hero and the single linked job, is a landlord kitchen with marble-effect worktops. A real kitchen review exists on /reviews, tagged 'Kitchen strip-out and refit' (full strip-out for a damp course, refit, all worktops replaced, plus skirting), but the page doesn't link it. At 478 words the page is thin for a primary 'kitchen fitter' term.
- **Evidence:** kitchens.astro:95 H2: "Solid wood worktops and joinery-led kitchens". List :34-36: "Kitchen worktop fitting and worktop joining", "Kitchen worktop supply and fit for timber worktops", "Solid wood worktops, oak worktops, and wooden worktops" (three overlapping items). :32: "Fitted kitchens and bespoke kitchens". Hero alt :59: "Light grey fitted kitchen with white marble effect worktops, fitted in a Wakefield terraced house". The only job link, at :112, is the rental kitchen.
- **Fix:** Lead with what the evidence shows. Rename the :95 H2 to "Worktops, scribes and awkward rooms", which keeps the worktop keyword. Mention solid-wood worktops as an addition, and only if Rob confirms he has fitted them. Merge :34-36 into one item, "Worktop fitting and joining, laminate, solid wood and oak". Add one line linking /reviews for the strip-out-and-refit job, as staircases.astro:137 already does for its review. Don't cut beyond the filler.
- **Constraint:** No invented claims. The reviews are real and already published on /reviews (linking to them is not adding a testimonial to the page). Must be checked against PRIVATE/content-guide.md and the keyword strategy (H2 secondary keywords).

<a id="f27"></a>
#### 27. FAQ answers that chain search phrases, repeat the question or don't answer it (8 thin service pages)

`content-faq-keyword-chains-nonanswers` · content · **Impact M / Effort S** · **needs owner approval** · verification: adjusted

- **Pages:** /services/woodworm-treatment, /services/outdoor-carpentry, /services/timber-hardwoods, /services/finishing, /services/first-fix-carpentry, /services/maintenance-repairs, /services/second-fix-carpentry
- **Problem:** Several answers are lists of search phrases, repeat the question back, or don't answer it at all. These strings also feed the FAQPage JSON-LD, which AI answer engines quote. CLAUDE.md says to 'lead with the direct answer, keep FAQs genuinely question-shaped'. The keyword-chain cost answers are still open from SEO.md §4 F01 (woodworm, outdoor, timber-hardwoods, finishing, first-fix). The maintenance cost answer and all the echo/non-answer FAQs below are new.
- **Evidence:** 7 pages, not 8. Evidence otherwise reproduced verbatim from the source faqItems arrays. The doors exemplar's cost FAQ (doors.astro:21) has the same chain pattern and should be fixed in the same pass, so new pages don't keep copying it.
- **Original evidence (before verifier correction):** woodworm-treatment.astro:21 'Woodworm treatment specialists, woodworm treatment companies, and cost of woodworm treatment in roof spaces are all broad starting points.' | outdoor-carpentry.astro:19-21 Q 'How much does decking cost?' A 'Wooden garden gates supplied and fitted, fence fitting, and decking installation can range from a simple replacement to a bigger garden timber project.' (never answers about decking) | timber-hardwoods.astro:21 'Green oak prices, reclaimed timber prices, and the cost of reclaimed wood are useful context, but Heritage Joiners does not sell timber by the yard.' | finishing.astro:21 'Sanding wooden floors cost, hardwood sanding and refinishing cost, and wood floor restoration cost all depend on...' | first-fix-carpentry.astro:21 'Cost to replace a floor joist and replacing floor joists both depend on...' | NEW maintenance-repairs.astro:21 'Door repair cost, lock replacement cost, and front door lock replacement cost all depend on...' | Echo answers: maintenance-repairs.astro:24-26 Q 'Can Rob give an initial view from photos?' A 'Rob can often give an initial view from photos before arranging a visit.'; timber-hardwoods.astro:24-26 Q 'Can Rob advise on suitable materials...?' A 'Rob can advise on suitable materials within a joinery or carpentry project.' | Non-answer: second-fix-carpentry.astro:19-21 Q 'What counts as second-fix carpentry?' A 'Rob regularly handles second-fix carpentry for refurbishments, late-stage snagging...' (never defines it) | Orphan 'also': finishing.astro:26 'On heritage repairs, Rob also wants to know...' | Jargon: woodworm-treatment.astro:26 'The focus is service-led assessment, treatment, and repair'. Note: the doors exemplar's own cost FAQ has the same chain ('Front door installation cost, interior door installation cost, and the cost to hang a door...', doors.astro faqItems), so the pattern was inherited.
- **Fix:** Edit only the faqItems arrays, so the visible text and the schema stay in step. No prices. Proposed answers: WOODWORM cost: 'It depends on how much timber is affected, where it is, and whether any has lost strength and needs replacing rather than treating. Send photos of the holes and the wider area and Rob will tell you whether it looks active and what comes next.' WOODWORM Q2 → Q 'Do you just spray the timber?' A 'No. First Rob checks whether the attack is active or old and whether damp is behind it. Sound timber is treated; timber that has lost strength is repaired or replaced.' DECKING: 'It depends on the area, the ground and levels, how the frame is supported and the boards chosen. Send photos and rough sizes and Rob will tell you what the job involves before quoting.' Merge outdoor Q2+Q3 into one: 'What should I send?' FIRST FIX: 'It depends on the span, how easy the joists are to get at, what the floor is built up with, and whether one joist has failed or several.' MAINTENANCE cost: 'It depends whether the fault is the hardware or the timber around it. A new lock in sound timber is a small job; a split frame or rotten stile needs repairing first.' Delete maintenance Q2 (the CTA already says it). SECOND FIX Q1, using the definition already published at /blog/what-is-second-fix-carpentry: 'Everything fitted after plastering: hanging doors and fitting ironmongery, skirting and architrave, window boards, staircase finishing, built-in cupboards and boxing-in. First fix is the structure that gets covered up.' TIMBER Q1 → Q 'Do you sell oak or reclaimed timber?' A 'No. Rob chooses and buys the timber as part of the joinery job, and will tell you whether oak, reclaimed or softwood suits it.' Merge timber Q2+Q3 into one. FINISHING Q2: 'Usually close, and Rob will say how close before starting. He needs to see the surrounding timber in daylight.'
- **Constraint:** This is a copy change, so it must be checked against PRIVATE/content-guide.md (not in this clone). Keep each page's primary keyword in the question per PRIVATE/SEO/keyword-strategy.md. No £ figures (these aren't the two approved price pages). Avoid 'pine' in prose ('softwood' is used above). The woodworm wording assumes Rob applies treatment himself. Confirm that first (see content-woodworm-scope).

<a id="f28"></a>
#### 28. Permitted-development rules written out in full 8 times across 4 pages that all link the planning guide

`content-loft-planning-boilerplate` · content · **Impact M / Effort S** · **needs owner approval** · verification: confirmed

- **Pages:** /services/extensions-conversions, /services/dormer-loft-conversions, /services/hip-to-gable-loft-conversions, /services/velux-loft-conversions
- **Problem:** Each type page sets out the general planning rules twice: once in an FAQ and again in a body section. The rules covered are the 40/50 m³ allowance, ridge height, designated land and Article 4. All four pages also link /guides/loft-conversion-planning-permission (1,884 words), which is the right home for that detail. The repetition makes for long walls of text, and it means nine passages to update whenever the rules change. The pages themselves say 'Rules change and every property is different' (4 times).
- **Evidence:** Planning and Building Regs body section plus FAQ word counts (rendered): hub 473 (extensions-conversions.astro:189-198 + FAQ :24-31), dormer 374 (:180-192 + :24-26), hip 340 (:192-204 + :34-36), velux 295 (:159-171 + :34-36). Total about 1,480 words. Phrase counts across the cluster: 'Article 4 Direction' 8×, '40 cubic metre' 8× (4× on the dormer page alone), 'Rules change and every property is different' 4×. extensions-conversions.astro:197 is a single 164-word paragraph, the longest on any in-scope page, and it ends with three links.
- **Fix:** Cut each body planning section to the one point that is specific to that type, plus the guide link, and keep the FAQ as the single full answer. Proposed body text. DORMER: 'Rear dormers are often permitted development; a dormer facing the road usually needs an application. The volume limits, setbacks and exceptions are in our planning permission guide, and we check the position for your house before design starts. Building Regulations approval is needed either way.' HIP: 'A hip to gable uses up the volume allowance faster than other types, so it is designed together with any dormer. It is excepted from the 20cm eaves setback. The full rules are in our planning permission guide.' VELUX: 'Rooflights rarely need permission if they stand no more than 150mm proud of the slope and sit below the ridge. The full conditions are in our planning permission guide. Building Regulations approval is always needed.' HUB :197: cut to about 50 words plus the guide link. Estimated cut: hub about 200, dormer 180, hip 160, velux 140 (about 680 words).
- **Constraint:** This is a copy change, so it must be checked against PRIVATE/content-guide.md (not in this clone). CLAUDE.md answer-engine rule: 'never state a regulation or figure you have not verified'. Fewer restatements means fewer places for a stale rule to survive. The guide stays the cited source.
- **Also reported as** `cannibal-loft-planning-rules-restated` (dupes): Planning and Building Regulations rules are restated on 4 loft service pages, duplicating the two guides, with two FAQ questions identical. Keep a short type-specific planning paragraph on each service page (front vs rear dormer; hip-to-gable eaves; rooflights usually PD) plus the guide link. Delete the same-page FAQ that repeats it (dormer :24, hip-to-gable :34, velux :34) and the two hub FAQs that duplicate the guides (extensions-conversions :24, :29). Rate it a maintenance/length cleanup (L), not a cannibalisation fix. Regulation wording must stay verified against the Planning Portal sources already cited.

<a id="f29"></a>
#### 29. Loft costs page hides its answer below a duplicate list, and makes two claims to confirm

`content-costs-front-load-and-claims` · content · **Impact M / Effort S** · **needs owner approval** · verification: confirmed

- **Pages:** /services/loft-conversion-costs
- **Problem:** The hero promises ranges 'Below', but the first section is a 10-item list of cost drivers. That list is repeated as 8 H3 sections further down and again in FAQs 2 and 4. On a phone the table sits 3 screens down, while the sibling approved price page leads with its figures. CLAUDE.md: 'lead with the direct answer'. Two claims also need checking. It is the only page on the site promising a free survey. It points readers to /reviews for 'how the jobs actually went', but none of the reviews is a loft conversion.
- **Evidence:** Hero loft-conversion-costs.astro:90 'Below are broad industry guide ranges... The more useful half of this page is what comes after them'. costDrivers list :50-61 (rendered as section :102-109) duplicates 'The things that actually move the price' :163-189 and FAQs :24-26 and :34-36. 'Anyone ... firm number' point made 3× (:21, :155, :242). Table y-position at 375px: 2,422px here vs 1,135px on /services/door-fitting-costs, whose first H2 is 'What it costs to have a door fitted'. :44-46 'Do you charge for a quote or a survey?' → 'No.' A grep of dist for 'no charge|free quote|free survey|no obligation' matches only this page. :259 'the reviews page is where customers describe how the jobs actually went'. /reviews lists 11 jobs (staircases, oak doors, sash windows, kitchen, gates, mock Tudor...), with 0 loft conversions.
- **Fix:** (1) Delete the costDrivers grid section (:50-61 and :101-109) and let the table follow the hero, matching door-fitting-costs. (2) Hero, same figures: 'As a broad West Yorkshire guide: rooflight conversions around £20,000–£32,000, dormers £35,000–£55,000, hip to gable £45,000–£65,000. These are industry guide ranges, not our quotes. What moves your house up or down the range is set out below.' (3) Cut the FAQs to short answers (see content-loft-faq-duplicates-body). (4) Confirm with Rob that surveys really are free; if not, change :46 and :259. (5) Change :259 to '...and the reviews page shows how Rob's joinery jobs have gone', or delete the clause until a loft review exists. Estimated cut about 550 words (−24%). Cutting more would hurt, because this is the page answer engines quote for loft costs.
- **Constraint:** This is an approved price page under CLAUDE.md: keep the three ranges identical and keep the 'not Heritage Joiners quotations' line prominent. The `grep -rlE "£[0-9]" dist` check still matches only the two approved pages. Copy must be checked against PRIVATE/content-guide.md. The 'no charge' claim is Rob's to confirm (no invented claims).

<a id="f30"></a>
#### 30. The same loft photos are captioned as a dormer, a rooflight and a hip-to-gable job

`content-loft-photo-captions-mislabel` · content · **Impact M / Effort S** · **needs owner approval** · verification: confirmed

- **Pages:** /services/velux-loft-conversions, /services/hip-to-gable-loft-conversions, /services/dormer-loft-conversions, /services/extensions-conversions
- **Problem:** Six loft photos are reused across the cluster, and the captions describe the pictured job differently on different pages. A visitor who reads more than one page will notice, and the captions imply the business has completed conversion types the photos don't show. CLAUDE.md: never invent claims, and alt text must actually describe the image.
- **Evidence:** loft-conversion-timber-balustrade-and-eaves-storage.webp: dormer page alt 'Timber balustrade and built-in eaves storage in a finished dormer loft conversion' (dormer:163); hub caption 'Inside the same dormer conversion' (extensions-conversions:179); velux caption 'A rooflight conversion keeps the original slope, so the low space at the eaves stays.' (velux:183); hip caption 'A finished loft conversion. Squaring off a hip gives you a full-height wall at the end of the room' (hip-to-gable:162). loft-conversion-staircase-and-landing-balustrade.webp on the hip page is captioned 'Squaring off the hip often creates the space to land a staircase properly' (:216). The same file is just 'a finished conversion' on the hub (:137) and costs page (:219). Gallery labels: 'Eaves Storage', 'Loft Staircase & Landing' (gallery.astro:118-119).
- **Fix:** Ask Rob which job each photo came from, then write captions that make no claim about conversion type unless it is known. Proposed: velux :183 → 'Eaves storage built into the low space beside the balustrade. Worth doing in any conversion that keeps the original slope.' Hip :162 → 'Built-in eaves storage behind a timber balustrade.' (drop the hip claim). Hip :216 → 'A staircase needs somewhere sensible to land. On a cramped hipped loft, squaring off the end often provides it.' Rewrite the alt text to match.
- **Constraint:** This is a copy change (alt text and captions), so it must be checked against PRIVATE/content-guide.md. Image files are untouched (CLAUDE.md image pipeline).

<a id="f31"></a>
#### 31. List items and sentences that only exist to repeat search phrases (8 thin pages)

`content-thin-keyword-padding` · content · **Impact M / Effort S** · **needs owner approval** · verification: confirmed

- **Pages:** /services/first-fix-carpentry, /services/second-fix-carpentry, /services/finishing, /services/outdoor-carpentry, /services/roofing-carpentry, /services/timber-hardwoods, /services/woodworm-treatment, /services/maintenance-repairs
- **Problem:** On each thin page, the first item in the services grid restates the H1 keyword, and several items pair synonyms. Five pages have an 'If you are comparing X cost or Y cost...' sentence written for a search engine rather than a customer. The pages read as generated and push useful content down: on a phone the first real paragraph sits at about 1,860–1,970px. SEO.md F01 covered the FAQs only, so these body and list instances are new.
- **Evidence:** List items: 'First fix carpentry and first fix joiner work' (first-fix:31), 'First fix carpenter packages for refurbishments' (:32), 'Stud partition walls and timber partition walls' (:34), 'Second fix carpenter and finishing joiner work' (second-fix:31), 'Door hanging and internal door hanging jobs' (:32), 'Wood floor refinishing and floor refinishing work' (finishing:35), 'Wooden garden gates and wooden gates supplied and fitted' (outdoor:36), 'Decking installer and decking repairs' (:38), 'Pergola builder and garden screening' (:39), 'Roof carpenter and cut roof carpentry' (roofing:31), 'Roof trusses, timber roof truss, and roof structure set-out' (:33), 'Oak joinery and oak joinery work' (timber-hardwoods:36), 'Woodworm treatment and woodworm repair' (woodworm:31). Sentences: second-fix:107 'If you are weighing up the cost to hang a door or interior door installation cost, the frame condition...'; finishing:106 'If you are comparing wood floor sanding prices or hardwood refinishing price...'; outdoor:114 'If you are comparing decking cost or deck replacement cost...'; woodworm:105 'If you are researching woodworm treatment cost...'; first-fix:107 'Floor joist replacement cost depends heavily on access...'; maintenance:104 'General joinery services and door repair enquiries often turn into practical joinery and carpentry problem-solving...'; woodworm:102 'Woodworm in joists, woodworm damage in roof spaces, and follow-on repairs to visible joinery all need practical timber judgement'. First prose y-position at 375px: 1,861 to 1,971px.
- **Fix:** Replace each synonym pair with one concrete item, e.g. 'Oak joinery and oak joinery work' → 'Oak doors, frames and staircases'; 'Roof carpenter and cut roof carpentry' → 'Traditional cut roofs'; 'Woodworm treatment and woodworm repair' → 'Checking whether woodworm is active'. Drop the first grid item where it only restates the H1. Rewrite the 'If you are comparing...' sentences as plain advice, e.g. outdoor:114 → 'Access, groundwork, post spacing and existing levels usually matter as much as the timber.' and second-fix:107 → 'What a door costs to hang depends on the frame, the hinge positions, the floor level and the ironmongery.' That saves about 40–70 words a page, with keywords kept once in the H1, H2s and opening.
- **Constraint:** This is a copy change, so it must be checked against PRIVATE/content-guide.md. Keep each page's primary and secondary keywords per PRIVATE/SEO/keyword-strategy.md (CLAUDE.md: 'written like a joiner talks — never keyword-stuffed'). No 'pine'.

<a id="f32"></a>
#### 32. Woodworm page never says whether Rob treats the timber himself

`content-woodworm-scope` · content · **Impact M / Effort S** · **needs owner approval** · verification: confirmed

- **Pages:** /services/woodworm-treatment
- **Problem:** The opening two sentences don't say what Rob actually does. The page variously implies he treats the timber, coordinates someone else, or assesses as a 'specialist'. Someone with woodworm needs to know whether to call Rob or a treatment firm.
- **Evidence:** Hero woodworm-treatment.astro:67 'Rob helps clients deal with woodworm treatment, woodworm repair, and wider timber treatment issues across West Yorkshire.' List :34 'Dry rot and woodworm treatment coordination' and :35 'Fungal and damp-related timber treatment'. H2 :91 'Woodworm specialist assessment before treatment'. FAQ :26 'The focus is service-led assessment, treatment, and repair'. The hero image alt reads 'Timber treatment being applied to retained roof joists'. The only linked job, /blog/flat-roof-repair-wakefield, is wet rot rather than woodworm.
- **Fix:** Rob to confirm the scope, then front-load it. Proposed hero, if Rob treats: 'Rob checks whether woodworm is active, treats the affected timber, and cuts out and replaces any joist, board or rafter that has lost strength. Where damp is behind it, that gets sorted first or the treatment is wasted.' If a specialist treats: 'Rob checks whether woodworm is active and how much timber has lost strength. Treatment is arranged where needed, and Rob carries out the joinery repairs.' Then make list items :34-35 and the H2 match.
- **Constraint:** Scope claim: CLAUDE.md says never invent claims, so only Rob can confirm who applies treatment. Check against PRIVATE/content-guide.md and keep the 'woodworm treatment' primary keyword in the H1 and opening.

<a id="f33"></a>
#### 33. The wood staining page's only cost FAQ is about floor sanding, the flooring page's keyword

`content-finishing-floor-sanding-overlap` · content · **Impact M / Effort S** · **needs owner approval** · verification: confirmed

- **Pages:** /services/finishing, /services/flooring
- **Problem:** The finishing page targets 'wood staining' (its title and H1). Yet two of its 8 list items, one of its 3 content H2s and its only cost FAQ are about floor sanding, which is /services/flooring's primary keyword. One H2 also promises content the body never delivers. SEO.md §8 ('Keep floor sanding on flooring, finishing for staining/colour/finish work') is still open.
- **Evidence:** finishing.astro:19 FAQ 'How much does sanding wooden floors cost?'; list :34 'Sanding and refinishing hardwood floors', :35 'Wood floor refinishing and floor refinishing work'; H2 :101 'Wood floor refinishing and visible repair work'. H2 :92 'Wood oiling and waxing are not afterthoughts', but the body (:94-97) never mentions oil or wax. The flooring H1 is 'Floor Sanding & Wood Flooring in Pontefract, Wakefield & West Yorkshire'.
- **Fix:** Replace the FAQ with a staining question, e.g. Q 'How much does wood staining cost?' A 'Mostly it is preparation: getting the old finish off, filling, and how many coats the timber needs. Send photos of the timber and the current finish.' Merge list items :34-35 into 'Floor refinishing alongside repairs (floor sanding has its own page)'. Rename H2 :92 to something the paragraph delivers, e.g. 'The finish is where the timber settles in', or add one oil/wax sentence. Also delete :97 'That is one reason finishing remains closely tied to the heritage specialism, even though it is just as useful on ordinary joinery and flooring work.'
- **Constraint:** This is a copy change, so it must be checked against PRIVATE/content-guide.md and PRIVATE/SEO/keyword-strategy.md (secondary keywords for finishing include wood oiling/waxing per SEO.md §7).

<a id="f34"></a>
#### 34. Counting House oak staircases are external, but the copy says they are interior

`content-cs-staircases-described-as-interior` · content · **Impact M / Effort S** · **needs owner approval** · verification: confirmed

- **Pages:** /case-studies/counting-house, /case-studies/counting-house/oak-staircases
- **Problem:** The rear oak staircases and landings stand outside in the courtyard. The case-study copy describes them as interior joinery, and the word 'external' never appears in the body of the staircase page. That is a factual error on the flagship proof page. It also loses 'external oak staircase', a different buyer intent from internal stairs.
- **Evidence:** Photos the-counting-house-rear-oak-staircase-finished.webp and the-counting-house-oak-staircase-courtyard.webp show an open courtyard stair against brick and stone walls. The parent's own alt text says "External solid oak staircase with non-slip metal treads" (counting-house/index.astro:55) and "Rear external solid oak staircase rising to the first floor" (:57). The client review on the same page says "external oak staircases and doors" (:140). Against that: the card at index.astro:329 says "…non-slip metal treads and the right weight for a historic interior."; oak-staircases.astro:28 says "…stair joinery with the substance and proportion to sit comfortably inside old walls and settled fabric."; oak-staircases.astro:27 says "…still look right within a restored historic building."
- **Fix:** index.astro:329 → "Two external oak staircases and landings in the rear courtyard, with non-slip metal treads." oak-staircases.astro:83 → "Two external oak staircases and landings, set out and fitted in the rear courtyard of one of Pontefract's oldest buildings." Delete the second sentence of oak-staircases.astro:28. Ask Rob for one true line on how the oak was finished or left to weather outdoors. Do not write that line without him.
- **Constraint:** This is a copy change: check it against PRIVATE/content-guide.md, which is not in this clone. Stick to facts Rob confirms; do not invent detail about the outdoor finish.

<a id="f35"></a>
#### 35. Award image alt says Heritage Joiners received the award, and the image is a screenshot of the Civic Society website

`content-award-alt-credits-heritage-joiners` · content · **Impact M / Effort S** · **needs owner approval** · verification: confirmed

- **Pages:** /case-studies/counting-house, /gallery
- **Problem:** The alt text says the firm received the Heritage Award. CLAUDE.md is explicit that the project won it, not Rob. Screen readers and AI crawlers read this alt text as a claim. The same image is also the Counting House og:image, and it is a screenshot of the Civic Society's own web page (its bullet heading "• Heritage Award – The Counting House" is baked into the image). It is not Rob's photo.
- **Evidence:** counting-house/index.astro:258 alt="Heritage Joiners receiving the Heritage Award for The Counting House at the Pontefract Civic Society 2025 Design Awards". The same string is on gallery.astro:88 (2 occurrences in dist/gallery.html, 3 across dist). index.astro:108 ogImage="/images/case-studies/counting-house/heritage-award-counting-house.webp". This is still open from SEO.md §F17 (gallery) and has now spread to the case study.
- **Fix:** Alt on both pages → "The Counting House in Pontefract, and the Heritage Award presentation at Pontefract Civic Society's 2025 Design Awards". Ask Rob whether he has permission to reuse the Civic Society's photo. If not, change the parent ogImage to his own the-counting-house-pontefract-historic-building.webp, which is already in the repo.
- **Constraint:** CLAUDE.md award rule: "The project won the award, not Rob". Do not edit the image file itself (image pipeline rule).

<a id="f36"></a>
#### 36. Shared 'Repair-first timber work' tagline contradicts the general-joiner positioning on 34 pages

`content-arealinks-repair-first-tagline` · content · **Impact M / Effort S** · **needs owner approval** · verification: adjusted

- **Pages:** sitewide
- **Problem:** The intro in the AreaLinks band positions the business as repair-first and timber-only. That same band sits on every area page and on all 26 service pages, including kitchens, laminate flooring, loft conversions and banister replacement. The rest of the copy leads with general joinery (homepage H2 "Proper joinery. Heritage skill when it matters."; area heroes "general carpentry and joinery"). A visitor reads two different businesses on one page.
- **Evidence:** grep -rl 'Repair-first timber work' dist returns 35 files. Repair-first wording stays appropriate on services/windows.astro:98 and repair-or-replace.astro; only the AreaLinks default (used by every page that doesn't pass its own intro) should change.
- **Original evidence (before verifier correction):** src/components/sections/AreaLinks.astro:10 intro = 'Repair-first timber work from a Pontefract base across local towns and selected listed or period projects across Yorkshire.' It is rendered on 34 dist pages (`grep -rl` count): 8 area pages plus 26 service pages via ServiceLayout.astro:45. The timber-versus-PVC inconsistency is still open from SEO.md §F03.
- **Fix:** Change the one default string: "Joinery and carpentry from an {siteConfig.address.locality} base across these towns, and further into Yorkshire for the right job." It is the same length and drops the repair-only claim. One edit fixes all 34 pages.
- **Constraint:** Positioning copy, so check PRIVATE/content-guide.md. Read the locality from siteConfig rather than hardcoding it (CLAUDE.md contact-details rule). AreaLinks is not a protected file.
- **Also reported as** `dup-arealinks-repair-first-intro` (dupes): Area band intro puts repair-first, listed-building wording on 34 pages, including kitchens, wardrobes and loft conversions. Evidence stands as written: 34 routes carry the sentence, and 34 of the 37 'repair-first' pages get it from AreaLinks.astro:10. Impact lowered from M to L. It is a positioning and copy-coherence cleanup, not a ranking issue. Preferred fix: make the intro optional (render the <p> only when `intro` is passed) and pass nothing by default. That deletes 19 words × 34 pages, with no new copy to approve.

<a id="f37"></a>
#### 37. Building Regs guide links an outdated Approved Document L, makes an uncited claim, and does not link AD B

`guide-loft-regs-sources-and-uncited-claim` · content · **Impact M / Effort S** · **needs owner approval** · verification: confirmed

- **Pages:** /guides/loft-conversion-building-regulations
- **Problem:** CLAUDE.md requires guides to link the sources actually used and to state nothing unverified. One linked source predates the current Approved Document. One specific claim has no source. The fire section, which the page calls the part with the widest effect, rests on unlinked 'council guidance' rather than Approved Document B.
- **Evidence:** Sources line (:275): the AD L link https://assets.publishing.service.gov.uk/media/60114f91e90e07143c6dafe7/AD_L_1.pdf returns last-modified 27 Jan 2021 (HEAD request). That is before the current AD L Volume 1 (2021 edition, published Dec 2021, in force June 2022), so it is either a superseded edition or a consultation draft. The page itself says "the version that applies is the one current when the work is done" (:141). Line :193 says "a government evidence review published in 2025 rated them poorly for safety against the alternatives", with no citation. Line :176 says "Council Building Control guidance commonly describes 30 minutes' fire resistance"; AD B is not linked, and the Sources line ends with unlinked text, "local authority Building Control loft conversion guidance". The "Planning Portal — Loft conversion" source points to the planning-permission page, not the building-regulations one. Line :199 says "maximum pitch of 42 degrees for a stair in a loft conversion", but 42 degrees is AD K's limit for any private stair. The other figures are correct (see strengths).
- **Fix:** Replace the direct PDF links with the gov.uk publication pages, which always serve the current edition: AD B Vol 1, AD F Vol 1, AD K (https://www.gov.uk/government/publications/protection-from-falling-collision-and-impact-approved-document-k, already used on /services/banister-replacement) and AD L Vol 1. Link the specific council guidance that was used, or delete the phrase. Either cite the 2025 review or delete the clause from "and a government evidence review…" to "…alternatives" (22 words cut). Line :199 → "a maximum pitch of 42 degrees, the limit for any private stair". Point the Planning Portal link at its loft-conversion building-regulations page.
- **Constraint:** CLAUDE.md guide accuracy rule: "Only publish figures you can verify… Link the sources you actually used." Shane or Rob must confirm the 2025 review exists before keeping that clause.

<a id="f38"></a>
#### 38. Dunster case study: duplicated paragraphs, a tense contradiction, and 'neglect' aimed at the named client

`content-dunster-duplication-and-tone` · content · **Impact M / Effort S** · **needs owner approval** · verification: confirmed

- **Pages:** /case-studies/dunster-windows
- **Problem:** This is the best page in scope, but some text is said twice, once with a contradiction, and the facts box is printed twice. It also describes the named, linked client's building as neglected for 18 years. That client wrote the 5-star review on the same page.
- **Evidence:** mainWords 1901. Spring balances appear twice: :75 "…so it is being handled separately from the exterior maintenance rather than bodged in alongside it." and :312 "…and it sits outside this maintenance package rather than being bodged in alongside it." The page says "The work is finished." at :306, which contradicts 'is being handled' at :75. "16mm double-glazed units" appears at :41 and :232. Hero :146 "The external finish had broken down, the frame sealant had failed and several opening sashes were seized" is repeated in the first H2 paragraph (:208 block). The facts box (:184-196) and Project overview (:381-401) both list Location, Building and Finish. Tone: :306 "dry, grey and neglected" and :309 "Eighteen years of neglect has been pulled back", while :208 links dunsterconsulting.com. The Wakefield Council appraisal is quoted directly (:223) but not linked.
- **Fix:** Delete the :312 paragraph, which repeats :75. Delete the hero's second sentence (:146), because the first H2 says the same. Drop "they are timber sliding sashes on spring balances with 16mm double-glazed units" from :232 and keep "a modern window in a traditional pattern". Remove the Location, Building and Finish rows from the Project overview. :309 → "Eighteen years of weather has been pulled back…" and :306 → "Timber that looked dry and grey…". Link the Wakefield Council appraisal PDF; Rob or Shane to supply the URL. Estimated 1901 → ~1570 words (-17%). Do not cut the conservation-area or splice-repair sections. They are the substance and the AI-quotable part.
- **Constraint:** Copy change: check PRIVATE/content-guide.md. The case-study exemplar structure (features rows, CTA) stays unchanged.

<a id="f39"></a>
#### 39. Leeds page lists all 18 services while the rest of the site says Leeds is selective

`content-area-leeds-overpromises` · content · **Impact M / Effort S** · **needs owner approval** · verification: confirmed

- **Pages:** /areas/leeds
- **Problem:** The Leeds hero is vague jargon about 'the right' work and a 'timber-led approach'. Below it, the page lists every service, small maintenance included, under "Services in Leeds". Other pages say Rob travels for bigger jobs only. A Leeds visitor cannot tell whether a small job is worth enquiring about, which brings wasted enquiries or missed ones.
- **Evidence:** leeds.astro:37 "Rob travels into Leeds for the right carpentry and joinery work, especially where the job needs a timber-led approach or where heritage repair experience is useful alongside general joinery skills." :52 "Heritage Joiners is a good fit where the work needs proper timber skills, practical problem-solving, and careful site judgement." The grid lists all 18 services including Maintenance & Repairs and Woodworm. yorkshire.astro:73 says "…rather than very small domestic maintenance visits". /areas hub: "Leeds: Selected timber-led joinery, built-ins, roof carpentry, and older-building repair work." CTA :100: "…whether the job fits the coverage and service mix." The heading "Typical Leeds enquiries" (:56) implies a history of Leeds enquiries, but no Leeds job is evidenced (still open from SEO.md §F04). mainWords 213.
- **Fix:** Hero → "Rob travels into Leeds for bigger joinery jobs (fitted wardrobes and built-ins, staircases, roof carpentry and repairs to older timber) rather than single small repairs." Delete the :52 paragraph. Rename :56 to "What Rob travels to Leeds for". CTA → "Send photos and the postcode for an honest first view on whether it's worth the trip." Either trim the grid to the services Rob will travel for or retitle it "All our services". About 213 → 190 words. All wording is taken from claims already on the site; Rob must confirm the list.
- **Constraint:** Copy change: check PRIVATE/content-guide.md and PRIVATE/SEO/keyword-strategy.md. The H1 must stay "Carpenter & Joiner in Leeds" per the area exemplar.

<a id="f40"></a>
#### 40. Yorkshire page's 'Recent work' repeats core-town jobs instead of showing the wider-Yorkshire work

`content-area-yorkshire-feed-and-heading` · content · **Impact M / Effort S** · **needs owner approval** · verification: confirmed

- **Pages:** /areas/yorkshire
- **Problem:** The page exists to prove that Rob travels beyond the local towns. Its job feed shows only jobs from towns that already have their own area page. The genuinely out-of-patch jobs never appear: the Bradford listed casement, the two Doncaster jobs and South Kirkby. The proof section heading also mislabels its contents.
- **Evidence:** yorkshire.astro:79 <RecentWorkInArea area="Yorkshire" matchAny />. RecentWorkInArea.astro:38 matchAny takes the newest tagged posts from anywhere. The rendered cards are Normanton oak doors (Nov 2026), Knottingley side gate (Nov 2026) and Wakefield herringbone floor (Oct 2026), all already shown on their own town pages. listed-casement-window-repair-bradford.md (2026-09-16), loft-boarding-south-kirkby.md (2026-09-13) and the two Doncaster posts never render. yorkshire.astro:106 H2 "Counting House proof" also introduces the Dunster windows paragraph.
- **Fix:** Add an optional `exclude` prop to RecentWorkInArea (one array check in the existing filter, no markup change). The Yorkshire page passes the seven area-page towns, so it shows Bradford, South Kirkby and Doncaster jobs. Rename yorkshire.astro:106 to "Pontefract proof" to match pontefract.astro:116. Note: the Doncaster PVC ensuite post would surface here, so Rob should decide in light of SEO.md §F03.
- **Constraint:** No new visual pattern; the card markup is unchanged. The heading rename is copy.

<a id="f41"></a>
#### 41. Door sizes guide: the hero gives no size, and thickness and fire caveats are repeated three times

`guide-door-sizes-frontload-and-dedupe` · content · **Impact M / Effort S** · **needs owner approval** · verification: confirmed

- **Pages:** /guides/standard-door-sizes
- **Problem:** This answers a high-volume query ("standard door sizes uk"), but the hero, the first text a searcher or answer engine reads, contains no dimension. Thickness is tabulated three times, the fire-door caveat appears three times, and all six FAQs restate body sections.
- **Evidence:** mainWords 2298; FAQ 316 words. Hero :87 "Standard door sizes in the UK are a set of commonly stocked leaf dimensions, not one universal size. The useful question is not only which door will fit between the stops…" Thickness appears in the quick-answer table, in a metric-table column (:189, "Common non-fire thickness", five rows of "40mm") and in the "Common door thicknesses" table. The fire caveat appears as "A thick door is not automatically a fire door" (:246), "Never identify a rating from thickness alone" (:250) and FAQ :39 "size and thickness alone do not establish the rating". "Door pairs and French doors" is 98 words with no figures (:301). The trimming section has a 6-bullet list starting "The maker's current instructions should state:" (:429). :401 says an 826mm leaf "is deemed to provide up to 775mm clear opening"; 'up to' weakens what AD M treats as satisfying 775mm.
- **Fix:** Hero → "The most common UK internal door sizes are 1981 × 762mm (6ft 6in × 2ft 6in) and 1981 × 838mm (6ft 6in × 2ft 9in), 35mm thick. Metric doors are 2040mm high and 40mm thick, most often 726 or 826mm wide." (figures already verified on the page). Drop the metric thickness column. Delete the "Common door thicknesses" table and move its one unique fact (certified 35mm FD30 leaves exist) into the fire section. Cut each FAQ answer to 1–2 sentences. Cut French doors to two sentences. Replace the 6 bullets with one sentence. :401 → "is deemed to satisfy the 775mm clear opening" (check against AD M). Estimated 2298 → ~1850 words (-20%). Keep every dimension table; they are why the page ranks.
- **Constraint:** This page is the guide exemplar in CLAUDE.md. Cutting duplicate prose and one table is not a visual-pattern change, but tell Rob because other guides copy this file. Copy must be checked against PRIVATE/content-guide.md.

<a id="f42"></a>
#### 42. Planning-permission guide says the LDC, party-wall, volume and front-dormer points twice or more

`guide-loft-planning-faq-duplication` · content · **Impact M / Effort S** · **needs owner approval** · verification: confirmed

- **Pages:** /guides/loft-conversion-planning-permission
- **Problem:** The figures are accurate (see strengths), but about a quarter of the words restate other sections, near-verbatim. The front-dormer rule alone appears four times. The page never says these are England's rules.
- **Evidence:** mainWords 1884; FAQ 623 words (34%) plus a 229-word "Two things worth doing" section (:236). LDC: FAQ "answered by a document rather than an opinion" vs :239 "answers that with a document rather than an opinion"; FAQ "removes a future argument cheaply" vs :239 "cheap insurance against a future argument". Party wall: FAQ "the hip sits at the free end of the house, away from the neighbour, and a detached house has no party wall at all" vs :242 "the hip is at the free end, away from the neighbour… and a detached house has no party wall to begin with". Volume: FAQ "counts any previous enlargement, including work done by a previous owner" vs :139 "including work a previous owner carried out". Front dormer appears at :105, :156-157, :224 and FAQ 4. The word "England" appears 0 times. Owner claim at :268: "we check the position for your property and handle any application as part of the project".
- **Fix:** Delete the body of "Two things worth doing…" (:236-243); FAQs 5 and 6 already answer it. Cut FAQs 1, 2 and 4 to their first 1–2 sentences. Short answer :102 → "In England, a rear dormer, a hip to gable or a rooflight conversion…". Rob to confirm the :268 claim. Estimated 1884 → ~1450 words (-23%) with no fact lost.
- **Constraint:** Copy change: check PRIVATE/content-guide.md. CLAUDE.md AI-search rule: keep FAQs genuinely question-shaped with the direct answer first. Short answers serve that better than long ones.

<a id="f43"></a>
#### 43. Building-regs guide: 5 of 6 FAQs restate body sections, and the page has three closing sections

`guide-loft-regs-faq-duplication` · content · **Impact M / Effort S** · **needs owner approval** · verification: confirmed

- **Pages:** /guides/loft-conversion-building-regulations
- **Problem:** Readers get the same explanation twice, and 'planning ≠ building regs' is made four times on one page. A separate 'We handle the approvals' section sits between the disclaimer and the CTA.
- **Evidence:** mainWords 2245; FAQ 523 words (24%). FAQ 3 says "sized to hold up a plasterboard ceiling and the weight of insulation, not people and furniture" vs the Structure section "sized to hold a plasterboard ceiling and some insulation, and nothing else". FAQ 2 says "Getting the certificate is the point of the process, not a formality" vs the approval section "Getting it is the whole purpose of the exercise." FAQ 5 repeats "A loft ladder or a pull-down stair will not do" (:193). Planning ≠ regs appears in the hero ("with no exceptions"), in the H2 at :99 (114 words) and twice in FAQ 1 ("with no exceptions"). There are three end sections: "Check before you build", "We handle the approvals as part of the job" (:283) and the CTA. Owner claim at :285: "the structural engineer, the Building Regulations application and the Building Control inspections are all arranged as part of the project".
- **Fix:** Cut FAQs 1–5 to 1–2 sentence direct answers. Cut the :99 section to two sentences plus the link to the planning guide. Fold the :283 section into the CTA paragraph ("…we arrange the engineer, the application and the inspections as part of the job"); Rob to confirm. Estimated 2245 → ~1850 words (-18%).
- **Constraint:** Copy change: check PRIVATE/content-guide.md. Keep the H2s; they carry the secondary keywords.

<a id="f44"></a>
#### 44. Skirting/mouldings guide links no sources for its stocked-size figures and makes an unverified superlative

`guide-skirting-no-sources` · content · **Impact M / Effort S** · **needs owner approval** · verification: adjusted

- **Pages:** /guides/skirting-architrave-timber-moulding-profiles
- **Problem:** CLAUDE.md requires every guide to link the sources it used. This guide publishes a table of specific stocked sizes and a 'most common in the country' claim with no source. The door guide, the exemplar, does link its sources.
- **Evidence:** Line 191 reads 'The most widely stocked traditional profile. A torus is…'; the file has no 'pine' at all. Fix: add a short 'Sources checked' line linking the merchant or manufacturer range pages the sizes came from; soften :191 to 'A widely stocked traditional profile' unless it is sourced; use the title const in the H1. Do not introduce the word 'pine'.
- **Original evidence (before verifier correction):** 0 occurrences of https:// in skirting-architrave-timber-moulding-profiles.astro. The "Commonly stocked sizes" table gives 95/119/144/169/219mm MDF heights, 58/69/95mm architrave and 15/18/25mm thickness, and says "Those are all real, commonly available sizes." The page also says "pine torus skirting is one of the most commonly stocked timber mouldings in the country" (:191). Side note: the H1 (:100) "Standard Skirting, Architrave and Timber Moulding Profiles" differs from the title const "Skirting, Architrave & Moulding Profiles", while CLAUDE.md says title is used for both.
- **Fix:** Add a one-line "Sources checked" paragraph, as the door guide has, linking 2–3 merchant or manufacturer range pages the sizes were checked against. Change :191 to "pine torus skirting is widely stocked"; this keeps the allowed keyword and drops the unprovable superlative. Use the title const in the H1.
- **Constraint:** 'Pine' is allowed here only as the product/search term (CLAUDE.md). Keep it in that materials context; do not add more.

<a id="f45"></a>
#### 45. Counting House child pages copy each other and the parent, and describe the 'Victorian cupboard door' inconsistently

`content-cs-ch-children-duplication` · content · **Impact M / Effort S** · **needs owner approval** · verification: confirmed

- **Pages:** /case-studies/counting-house, /case-studies/counting-house/beam-repair-and-restoration, /case-studies/counting-house/oak-frames-and-joinery
- **Problem:** One decorative detail appears near-verbatim on two child pages, and on the beam-repair page it is off-topic. One cupboard door is told two different ways. The parent attaches the 'restored Victorian door' claim to a photo of a different door, and that photo has a pub sweepstake notice with cash prizes pinned to the door.
- **Evidence:** Bar-stair newel: beam-repair-and-restoration.astro:59 "…shaped, fluted and given an ogee-style moulded detail — a decorative lift that keeps the piece in the building's traditional language" vs oak-frames-and-joinery.astro:38 "…fluted and given an ogee-style moulding, a small decorative lift that kept the piece in the building's traditional language". Kitchen studwork: beam :36-43 repeats parent index.astro:30-36 ("first-fix carpentry… inside a structure where the surrounding fabric was anything but regular") with the same two images. Cupboard door: beam :50/:53 ("A Victorian door to the downstairs electrical cupboard was… repaired, restored and refitted into new boxing-in") and frames :28/:31 ("A salvaged panelled door was repurposed as the front of a bespoke boxed-in cupboard") show the same door in the same ply boxing from two angles. Parent :93/:96 puts "an original Victorian door was repaired, restored and refitted" on the-counting-house-victorian-door-splice-repair.webp, a different four-panel door in a brick wall with a "Counting House Sweepstake World Cup 2026" notice and £ cash prizes pinned to it.
- **Fix:** Delete the "Shaped oak at the bar stair" section from the beam page; it belongs on the frames page. Cut the beam page's kitchen-studwork body to one line plus its images. Ask Rob which door is the restored original, then describe it once and caption the photos to match. Ask Rob for a re-shot or re-exported photo of the four-panel door without the notice; it cannot be edited here under the image pipeline rule. Beam page 360 → ~250 words.
- **Constraint:** Image pipeline: never edit or crop Rob's image. Flag it and he re-exports. Copy must be checked against PRIVATE/content-guide.md.

<a id="f46"></a>
#### 46. Two job posts never say where the job was; one is still shown as 'Recent work in Pontefract'

`content-job-location-unverified` · content · **Impact M / Effort S** · **needs owner approval** · verification: confirmed

- **Pages:** /blog/bespoke-ledged-and-braced-garden-gate, /blog/loft-room-a-frame-purlin-supports, /areas/pontefract
- **Problem:** The garden-gate post now carries areas: ["Pontefract"], so /areas/pontefract lists it under 'Recent work in Pontefract'. But the post body never says the gate was in Pontefract. SEO.md asked Rob to confirm the town before tagging (still open from SEO.md F06). The loft-room A-frame post is a real job ('the family who owns it uses it') with no town in the text and no areas tag, so it gives no local evidence and appears on no area page.
- **Evidence:** bespoke-ledged-and-braced-garden-gate.md:7 areas: ["Pontefract"]. The body's only place mentions are generic: line 112 'in Pontefract, Wakefield and surrounding parts of West Yorkshire'. dist/areas/pontefract.html links /blog/bespoke-ledged-and-braced-garden-gate in its Recent work section. loft-room-a-frame-purlin-supports.md has no areas: field (front matter lines 1-20), and none of its 1,627 words names a town. SEO.md F06: 'its actual town is not established in the post; confirm it with Rob before adding one.'
- **Fix:** Ask Rob where each job was. Gate: if it was Pontefract, add one line after the opening paragraph: 'This gate was made for a house in Pontefract.' If not, correct the tag. A-frame: add areas: ["<Town>"] and one line, 'This loft was in <Town>.' Change nothing until he confirms.
- **Constraint:** CLAUDE.md: tag the town the work was actually in, 'never tag a town the job was not in'. Tagging is Claude's job, but the town has to come from Rob.

<a id="f47"></a>
#### 47. 297-word second-fix post holds the definition the service page's own FAQ fails to give

`content-second-fix-post-thin` · content · **Impact M / Effort S** · **needs owner approval** · verification: adjusted

- **Pages:** /blog/what-is-second-fix-carpentry, /services/second-fix-carpentry
- **Problem:** The service page FAQ 'What counts as second-fix carpentry?' never says what second fix is. The answer only exists on a thin blog post. The post itself overclaims in its meta description, uses an unrelated workshop-bench photo as its OG image, and ends with a generic CTA straight above the layout's own CTA band.
- **Evidence:** Recommended: replace the service FAQ answer with a real definition, delete post lines 29-31, and fix the description. Keep the post, not a 301. Treat the merge plus 301 (with the llms.txt:61 removal) as an option for Rob only.
- **Original evidence (before verifier correction):** inventory.json: 297 main words, no body image. ogImage /images/services/bespoke-joinery/bespoke-joinery-workshop-bench-pontefract.webp. Description: 'with a practical guide to what the work covers'. Lines 29-31: '---' then 'If you need second fix carpentry — or first fix — in Pontefract or across Yorkshire, Heritage Joiners can help. [Get in touch](/contact).' Directly below it the layout renders 'Need a joiner in Pontefract or across Yorkshire?'. second-fix-carpentry.astro:19-21 FAQ 'What counts as second-fix carpentry?' answers 'Rob regularly handles second-fix carpentry for refurbishments, late-stage snagging, and isolated finishing jobs…', which is not a definition. SEO.md (line 360) judged the post's length acceptable but did not flag the service FAQ.
- **Fix:** Recommended: replace the service FAQ answer with the post's definition, about 55 words: 'Second fix is the joinery fitted after the plasterer, the work on show: hanging internal doors and their ironmongery, skirting and architrave, window boards, stair handrails and spindles, boxing-in and built-in cupboards. First fix is what gets covered up: joists, stud walls, door linings and noggins.' Then add '/blog/what-is-second-fix-carpentry /services/second-fix-carpentry 301' to public/_redirects, remove llms.txt:61 and change the link at second-fix-carpentry.astro:108. Net cut: 297 words. Minimum alternative if the post stays: fix the service FAQ anyway, delete post lines 29-31, and fix the description wording.
- **Constraint:** Copy change: check it against PRIVATE/content-guide.md. Removing a page is a content cut that needs Rob's approval. llms.txt must be updated in the same change (CLAUDE.md AI-search section).
- **Also reported as** `dup-second-fix-faq-unanswered` (dupes): Second-fix service page asks 'What counts as second-fix carpentry?' but only the thin blog post answers it. second-fix-carpentry.astro:19-21 Q "What counts as second-fix carpentry?" A "Rob regularly handles second-fix carpentry for refurbishments, late-stage snagging, and isolated finishing jobs. These jobs can look small on a list…". The blog answers "Second fix is everything that goes on after the walls are plastered and decorated: the work that's on show." 5-gram overlap between the two pages is 0.9%/0.7%. Inbound links to the blog: /blog, /sitemap and /services/second-fix-carpentry only.

<a id="f48"></a>
#### 48. Garden-gate post: keyword-stuffed phrasing, 10 FAQs restating its own sections, Title Case headings

`content-garden-gate-stuffing-duplication` · content · **Impact M / Effort S** · **needs owner approval** · verification: confirmed

- **Pages:** /blog/bespoke-ledged-and-braced-garden-gate
- **Problem:** At 2,483 words for one gate, this is the second-longest post. Search phrases are wedged into sentences where they read unnaturally. Half the FAQs repeat H2 sections word for word in meaning, and one FAQ duplicates a question on the side-gate post. It is also the only job post with Title Case H2s.
- **Evidence:** Stuffed phrasing: :42 'a braced garden gate without proper ledges'; :50 'the standard choice for a treated timber garden gate' and 'with a 4x1 timber garden gate, tanalised or not'; :56 'gives an arched wooden gate its character'; :77 'the whole case for bespoke garden gates'; :100 'There's no single figure for wooden garden gate cost'; :102 'so garden gate fitting cost reflects that'; :106 'without a full garden gate replacement'; :108 'wooden gate post replacement alongside a new gate'. FAQ duplicates: 'How much does it cost to fit…' and 'Is an arched garden gate more expensive…' = H2 :98-102; 'Can a sagging wooden garden gate be repaired?' = H2 :104-108; 'Which way should the brace run…' = :67; 'Is tanalised timber suitable…' = :50; 'Can a wooden garden gate be made to measure?' = :71-77. The FAQs total 550 words. made-to-measure-side-gate-knottingley.md also asks 'Which way should the brace run on a gate?'. H2s like 'What Is a Ledged and Braced Garden Gate?' are Title Case; 18 of the other posts use sentence case.
- **Fix:** Proposed replacements: :50 → 'which is why it's the standard choice for a garden gate' and 'still matter, tanalised or not'; :100 → 'There's no single figure, because it depends on…'; :102 → 'so it costs more than a plain square gate'; :106 → 'without replacing the gate'; :108 → 'a new post alongside the new gate is usually the better long-term fix'. Delete the H2s at :98-102 and :104-108 (their FAQs cover them). Delete FAQs 2, 3 and 5 and merge FAQs 6 and 8. Convert H2s to sentence case. Cut the closing section :110-116 to 2 sentences. Target about 1,400 words (-44%).
- **Constraint:** Copy change: check it against PRIVATE/content-guide.md and the outdoor-carpentry keywords in PRIVATE/SEO/keyword-strategy.md (neither is in this clone).

<a id="f49"></a>
#### 49. Oak-doors post repeats /services/internal-door-fitting FAQs almost word for word, in both pages' FAQPage schema

`content-oak-doors-duplicates-service-faqs` · content · **Impact M / Effort S** · **needs owner approval** · verification: confirmed

- **Pages:** /blog/oak-internal-doors-fitted-normanton, /services/internal-door-fitting
- **Problem:** Three of the post's six FAQs, and two body passages, are near-copies of the internal-door-fitting service page. Both pages emit the same questions in FAQPage JSON-LD, so the new blog post competes with the service page for the same 'how long to hang a door' answers.
- **Evidence:** 132 shared 8-word phrases (8.5% of the post). The FAQ 'How long does it take to hang an internal door?' answers 'A straightforward door into a sound, square lining is an hour to an hour and a half', the same as internal-door-fitting.astro:25. 'Can you hang new doors on the existing frames?' answers 'Usually, and it is normally the sensible thing to do…', the same as :28-30. 'Do you supply the doors…' answers 'Plenty of people buy their own doors and want a joiner to hang them', the same as :40. Body post:34 'checked for winding, which is the one people miss' ≈ service :115. Post:49 'Knowing where that limit sits on the door in front of you is most of the skill in fitting one.' = service :129 verbatim.
- **Fix:** Delete the post's three duplicated FAQs (about 250 words). Keep the job-specific ones (trimming, gap, why doors stick). Reword post:49 into this job's terms or replace it with a link to /services/internal-door-fitting. Post 1,574 → about 1,200 words.
- **Constraint:** Copy change: check it against PRIVATE/content-guide.md.

<a id="f50"></a>
#### 50. PVC and uPVC job posts contradict the 'timber side only' service copy (still open from SEO.md F03)

`content-timber-vs-pvc-positioning` · content · **Impact M / Effort S** · **needs owner approval** · verification: confirmed

- **Pages:** /blog/bathroom-wall-panels-doncaster, /blog/mock-tudor-boarding-repair-castleford, /services/cladding-panelling, /services/outdoor-carpentry
- **Problem:** Two blog posts describe plastic-panel work. The service page they link to says Rob only does timber. A visitor reading both gets two different answers about what Heritage Joiners fits.
- **Evidence:** bathroom-wall-panels-doncaster.md:28 'marble-effect PVC bathroom wall panels'. :124 'Heritage Joiners fits bathroom wall panels, [wall panelling](/services/cladding-panelling) and internal timber cladding'. mock-tudor-boarding-repair-castleford.md:60 'uPVC rather than MDF'. cladding-panelling.astro:97 'Rob stays on the timber side of the category'. outdoor-carpentry.astro:99 'Heritage Joiners stays on the timber side of outdoor work'. SEO.md F03 is unchanged in the current source.
- **Fix:** Rob decides the scope. Smallest truthful change if he still takes PVC jobs: cladding-panelling.astro:97 → 'Most of what Rob fits is timber panelling, treated as joinery rather than decoration stuck to a wall; he also fits PVC wet-wall panels as part of bathroom refits.' If he does not want PVC work, leave the posts truthful as one-offs and drop the bathroom post's link to the timber panelling page.
- **Constraint:** This is a business-scope decision. Copy change: check it against PRIVATE/content-guide.md. Do not expand into plastic-panel keywords (SEO.md F03).

<a id="f51"></a>
#### 51. /services shifts its layout when the web fonts arrive (CLS 0.206 desktop, 0.137 mobile)

`perf-services-cls-font-swap` · performance · **Impact M / Effort M** · **needs owner approval** · verification: measured

- **Pages:** /services, (likely other heroes, smaller)
- **Problem:** The Lighthouse median CLS on /services is 0.231 on desktop, which is in the "needs improvement" band, and the desktop performance score is 89. The hero text block grows from 473px to 503px tall when Fraunces and Source Serif swap in, and that pushes the section below it down.
- **Evidence:** Lighthouse x3 against production gave a desktop CLS median of 0.231 (runs 87/89/90) and mobile 0.137. A CDP layout-shift trace of production at 1350px recorded a shift of 0.206 at 732ms on the hero container `div.relative.z-10…` (height 472.75 to 503.34px). With font requests blocked the trace records **no layout shift at all**. /services/doors, with the same hero pattern, shows only 0.019. BaseLayout.astro:86-91 explains that Fraunces is deliberately not preloaded.
- **Fix:** Pick one. (a) Add a metric-matched fallback `@font-face` (local Georgia/Times with `size-adjust` / `ascent-override` tuned to Fraunces and Source Serif 4), so the swap no longer changes line heights. That is zero bytes and fixes every page, but it touches typography.css, which is protected. (b) Preload only the Fraunces latin woff2 (36 KB). The layout comment rejects this, so re-measure FCP before deciding. Either fix needs Rob to agree.
- **Constraint:** typography.css is protected, and BaseLayout records a deliberate no-preload decision.

<a id="f52"></a>
#### 52. Hero intros of 41–54 words push the CTAs below the fold on smaller phones

`ux-hero-intro-pushes-cta` · content · **Impact M / Effort M** · **needs owner approval** · verification: confirmed

- **Pages:** /, /services/doors, /services/staircases, /areas/pontefract, /guides/standard-door-sizes
- **Problem:** Hero paragraphs run to 8–10 lines on mobile, so on a 375x667 phone (iPhone SE/8 class, less again once Safari's toolbars show) the homepage's first in-page CTA is entirely below the fold, and the service-page WhatsApp button sits exactly on the fold with the phone button below it. The homepage hero text is keyword-heavy rather than a quick answer.
- **Evidence:** At 375x667: homepage first CTA at 718–774px (fold 667), hero paragraph 54 words / 306px tall; doors and staircases first CTA at 619–667px, paragraphs 48 and 54 words / 275px; Pontefract and standard-door-sizes paragraphs 41 and 50 words / 245px. index.astro:125 "If you are searching for a joiner or carpenter in West Yorkshire, Heritage Joiners provides proper joinery services and carpentry services by Rob, a fully qualified apprentice trained bench hand joiner, time served...". The homepage also adds a 3-line uppercase tagline (index.astro:128-132) before the buttons. Screenshots: agent-scratch/shots/home__m375x667__fold.png, services_doors__m375x667__fold.png.
- **Fix:** Cut each hero intro to one sentence of no more than 25 words that leads with the primary keyword, and move the rest into the first content section. On the homepage, the tagline could move below the buttons.
- **Constraint:** Copy change: must be checked against PRIVATE/content-guide.md and PRIVATE/SEO/keyword-strategy.md (primary keyword must stay in the opening words). Neither file is in this clone.

<a id="f53"></a>
#### 53. The site tells three different stories about what Rob does: period restoration, general joinery, and complete loft conversions

`content-positioning-three-identities` · content · **Impact M / Effort M** · **needs owner approval** · verification: adjusted

- **Pages:** sitewide, /, /about, /services
- **Problem:** The header tagline on every page sells restoration and 'Fine Craftsmanship'. About and the homepage FAQ say general joinery comes first. The homepage gives 37% of its words to heritage repair. The services index sells complete start-to-finish loft conversions, including electrics and plumbing, and the homepage, About, the homepage FAQ, the homepage meta description and the llms.txt summary never mention that offer. A visitor cannot tell what kind of business this is, and the likely highest-value job type is invisible on the main landing page.
- **Evidence:** There are 18 'heritage' mentions in homepage main (not 19); heritage blocks are 61 + 197 + 166 = 424 of 1,167 words. The homepage already tells visitors it is a general joiner (trust strip at index.astro:415-416). The specific gaps are: no loft conversion offer on the homepage (cards, FAQ 1, meta at :52), the About list (:30) or the llms.txt summary (line 3); and the Header.astro:26 tagline 'Specialist Joinery · Period Restoration · Fine Craftsmanship' on every page at 640px and up. Replacing the homepage Timber Repair card removes the homepage's only card link to /services/timber-repair; Rob should choose which card goes. Update llms.txt in the same change.
- **Original evidence (before verifier correction):** Header.astro:26: 'Specialist Joinery · Period Restoration · Fine Craftsmanship' (79 pages, shown at 640px and wider). about.astro:30: 'Heritage Joiners is general joinery and carpentry, not a repair-only business.' index.astro:30 (FAQ): 'No. General carpentry and joinery across West Yorkshire is the main work.' Yet the homepage's heritage blocks (Counting House 61 + six reasons 197 + 'Heritage Repair Specialist' 166) total 424 of 1,160 main words (37%), and 'heritage' appears 19 times on the homepage. services/index.astro:120: 'Complete loft conversions run start to finish — structure and steels, roof and dormer, staircase, plastering, electrics and plumbing.' extensions-conversions.astro:121: 'We run the whole thing. Heritage Joiners has the full team for a loft conversion.' The loft content is 5 service pages, 2 guides, and 2 of the 3 newest blog posts (14 Nov A-frame, 4 Nov loft type). On the homepage 'loft' appears only as 'loft stairs'. Lofts are also missing from the About 'all sit here' list (about.astro:30), homepage FAQ 1 (index.astro:25), the homepage meta description (index.astro:52) and the llms.txt summary line.
- **Fix:** Rob agrees one positioning sentence, reused in five places (header tagline, homepage hero, About paragraph 3, homepage FAQ 1, llms.txt summary). Draft: "Joinery and carpentry for homes across Pontefract, Wakefield and West Yorkshire: doors, stairs, kitchens, fitted work and complete loft conversions, with old and period timber a specialist strength." Header tagline draft: 'Joinery · Carpentry · Loft Conversions'. Drop 'Fine Craftsmanship' as self-praise. Add a Loft Conversions card to the homepage 'What we do' grid in place of the second timber-repair card (see content-home-card-labels).
- **Constraint:** Scope and positioning is Rob's decision and must be checked against PRIVATE/content-guide.md and keyword-strategy.md. CLAUDE.md says 'the heritage/restoration cluster belongs on /services/windows and /services/timber-repair only', which supports reducing heritage weight on the homepage. The llms.txt summary and key facts must be updated in the same change (CLAUDE.md AI-search section).

<a id="f54"></a>
#### 54. Sash Window Repair page has no sash repair copy, though Rob has a real sash job

`content-windows-sash-gap` · content · **Impact M / Effort M** · **needs owner approval** · verification: adjusted

- **Pages:** /services/windows
- **Problem:** The title and H1 target 'sash window repair', but the only worked example in the body is a casement repair, which is also the largest section at 376 words. 'Sash' appears only in the title, hero, list items and FAQ heading; no sentence explains sash repair. Yet the Dunster case study is a sash job: seized sliding sashes freed, splice repairs, resealing and refinishing on a Micklegate building. It also has a matching 5-star review on /reviews tagged 'Timber sash window repair and refurbishment'. The windows page describes that job only as 'we kept all eleven windows on a Pontefract office'. The hero is a golden-hour scenic shot that looks illustrative rather than a job photo. Cutting this page would hurt: it needs sash substance, not fewer words.
- **Evidence:** windows.astro:112 is the only Dunster reference. dunster-windows.astro:41: 'timber sliding sashes hung on spring balances, with 16mm double-glazed units'. :55-56: most decay filled with two-part exterior filler. :64-65: sapele splices on two front windows' sills and stile bottoms. :74-76: six upper sashes reported seized, front upper sashes released, springs/balances 'handled separately'. Any new sash paragraph must stay within those facts: seized sashes freed, local decay filled or spliced, failed frame sealant replaced, refinished. No claim of balance replacement or cord-and-pulley work. The :158 Bradford paragraph (106 words) quotes the council with no link. Add the bradford.gov.uk source link already used in listed-casement-window-repair-bradford.md rather than cutting the quote.
- **Original evidence (before verifier correction):** windows.astro:112: "On a recent commercial job we kept all eleven windows on a Pontefract office rather than replacing any of them". case-studies/dunster-windows.astro:41: "The windows are timber sliding sashes hung on spring balances"; :72-74: "Releasing seized sliding sashes… Six of the upper sliding sashes were reported as not opening". windows.astro:60 hero alt: "Timber sash windows in a Yorkshire gritstone building at golden hour, with open countryside beyond". Hero :72 claims "cords, pulleys, staff beads… boxes", and no box-sash cord job appears on the site. :158 is a 120-word Bradford Council quote paragraph with no source link on this page.
- **Fix:** Replace the :112 sentence with a 3–4 sentence sash repair paragraph drawn only from the Dunster write-up: seized sashes freed, decayed sash and sill timber spliced, failed frame sealant replaced, refinished. Link it to the case study. Don't claim cord-and-pulley work unless Rob confirms it, since the Dunster sashes run on spring balances. Optionally swap the hero to /images/case-studies/dunster-windows/sash-window-refurbishment-pontefract.webp (1920x1080, Rob's own job). To keep the length down, trim the :158 Bradford paragraph to one sentence that links the council guidance (https://www.bradford.gov.uk/environment/listed-buildings/altering-or-repairing-a-listed-building/, already used in listed-casement-window-repair-bradford.md) and the blog post. Net length stays roughly the same, about 870 words.
- **Constraint:** New copy must come from documented work only (no invented claims) and be checked against PRIVATE/content-guide.md. CLAUDE.md puts the heritage/restoration cluster on /services/windows, so this is the right page for it. The image is reused as-is.

<a id="f55"></a>
#### 55. Floor Sanding page is mostly about Pergo laminate and says nothing about how a floor is sanded

`content-flooring-primary-mismatch` · content · **Impact M / Effort M** · **needs owner approval** · verification: confirmed

- **Pages:** /services/flooring
- **Problem:** The title targets 'floor sanding', but the page's loudest content is Pergo laminate: 7 mentions in 554 words, a dark band and the only linked job. No sentence explains how Rob sands a floor (gap filling, how much wear a board has left, oil versus lacquer). The 'timber' framing (the eyebrow, plus the AreaLinks band's 'Repair-first timber work') sits over laminate. The guarantee claim needs confirming.
- **Evidence:** flooring.astro: hero :73 in bold "Pergo Certified Installer" plus "registered to fit Pergo laminate"; band :86 eyebrow, :87 H2 and :89 body repeat it; list :37 "Laminate flooring installation — Pergo Certified Installer". The only job link, :124, is herringbone laminate. Eyebrow :70: "Timber floors and floorboards". :89: "so the floor is laid right and any product guarantee is protected" (unverified). Meta description :48 omits Wakefield. A related post, herringbone-kitchen-floor-wakefield, is not linked from this page.
- **Fix:** Cut Pergo to two mentions: the hero line and the band H2/body. Remove it from the list item and the band eyebrow, saving about 40 words. Rob should confirm the guarantee wording or change it to "fitted to Pergo's installation instructions". The substantive fix needs Rob's input: a short paragraph on how a floor is sanded, covering what he checks first, what gets filled and the finish options. If Rob rarely sands floors, revisit the keyword choice against keyword-strategy.md rather than padding the page. Don't cut beyond the filler.
- **Constraint:** Primary keyword ownership is in PRIVATE/SEO/keyword-strategy.md, which is absent; SEO.md said not to change the floor-sanding primary without evidence. New copy must be checked against PRIVATE/content-guide.md.

<a id="f56"></a>
#### 56. Loft pages say most things twice: 27 of 30 FAQs restate a body section on the same page

`content-loft-faq-duplicates-body` · content · **Impact M / Effort M** · **needs owner approval** · verification: confirmed

- **Pages:** /services/extensions-conversions, /services/dormer-loft-conversions, /services/hip-to-gable-loft-conversions, /services/velux-loft-conversions, /services/loft-conversion-costs
- **Problem:** Each loft page has 6 long FAQs (86–95 words per answer on average, against 28 on the doors exemplar). Nearly all of them repeat a section already on the page, sometimes almost word for word. As a result the pages run 16–20 phone screens. The only CTA after the hero comes 12–17 screens down, and readers wade through repeated material to get there.
- **Evidence:** FAQ answer averages from faqItems: hub 90, dormer 95, hip 93, velux 86, costs 88 words (doors.astro: 28). FAQ section share of words: 25–36% (571–628 words a page). Pairs mapped by hand: hub 5/6 (only 'How long' is unique), dormer 5/6, hip 6/6, velux 5/6, costs 6/6. Near-verbatim pairs: dormer-loft-conversions.astro:88 hero 'A dormer is what turns a loft you can only stand up in the middle of into a room you can use all of.' = :21 FAQ '...which is what turns a loft you can only stand up in the middle of into a room you can use all of.' | hip-to-gable:41 'The existing hip rafters come out, a new gable wall is built up off the structure below, and the roof is extended over it with new rafters, purlin support and a new ridge section.' ≈ :230 'The existing hip rafters come out. A new gable wall is built up off sound structure below... new rafters, purlin support and a new section of ridge' | velux:26 'Paying less for a conversion that leaves you with a room you can only stand up in down the middle is not a saving.' ≈ :150 'Paying less for a room you can only stand up in down the middle is not a saving' | extensions-conversions:31 'Building Control inspect the work at stages and issue a completion certificate at the end, which you will need when you come to sell.' ≈ :194. Measured at 375px (puppeteer, heritagejoiners.test): page height 16.0–20.4 screens; closing CTA at y=9,899 (velux) to 13,496px (costs); 5–7 paragraphs over 80 words per page.
- **Fix:** Keep the FAQs: they are the quotable, schema-backed answers. Cut each answer to a 1–2 sentence direct answer of 40–50 words, and leave the explanation to the body section it duplicates. Delete dormer FAQ 'Do you build the dormer as well as the conversion?' (:44-47), because the hero (:88) and list already say it. Example rewrite, hip :39-41 (76→38 words): 'Yes — more than a dormer or rooflight conversion. The hip comes out, a new gable wall goes up and the roof is extended over it, usually with steels. A structural engineer designs it, and we arrange that.' Estimated saving is about 250–330 words a page, roughly 1,400 across the cluster.
- **Constraint:** This is a copy change, so it must be checked against PRIVATE/content-guide.md (not in this clone). The FAQ section and FAQPageSchema are part of the mandated service-page pattern. This keeps them and only shortens them.

<a id="f57"></a>
#### 57. Skirting/mouldings guide explains the same profiles three or four times

`guide-skirting-repetition` · content · **Impact M / Effort M** · **needs owner approval** · verification: confirmed

- **Pages:** /guides/skirting-architrave-timber-moulding-profiles
- **Problem:** At 3,411 words this is the longest page in scope, and roughly a third of it repeats itself. The hero opens with a definition instead of the answer.
- **Evidence:** mainWords 3411; FAQ 550 words. Scotia vs quadrant is explained 4 times: the quick table, the smaller-mouldings table, the H2 "Scotia or quadrant?" (:371, 158 words) and FAQ :40. Torus vs ogee appears in the quick table, the one-by-one H3s, the "Choosing between skirting profiles" table (:248) and FAQ :30. FAQ :45 repeats the body verbatim: "The usual approach is the same profile family on both, with the architrave narrower than the skirting is tall" vs the body "The usual approach is the same profile on both, with the architrave narrower than the skirting is tall." Bespoke runs are covered at :325, in "Standard or bespoke?" (:485) and in FAQ :57 ("new cutter tooling… whole room rather than a metre" vs :485 "new cutter tooling… whole room rather than a single length"). Salvage from a cupboard is suggested 3 times (:325, :493, FAQ). Hero :102 opens "A moulding is a length of timber or MDF with a shape machined along its edge."
- **Fix:** Hero → "Most merchants stock five skirting profiles: torus, ogee, bullnose, pencil round and square edge. Look at the board end-on to tell them apart; from the front, paint hides the shape." Delete the "Choosing between skirting profiles" table; the quick table already has a "Usually stocked?" column. Delete the FAQ items that duplicate an H2 (scotia/quadrant, should they match, MDF or timber, can an old moulding be copied) and keep the query-shaped H2s. Merge "Standard or bespoke?" into "Matching new work to old". Keep the one-by-one H3s; they target long-tail terms such as 'torus skirting board'. Estimated 3411 → ~2400 words (-30%).
- **Constraint:** Copy change: check PRIVATE/content-guide.md and keyword-strategy.md before removing any H2.

<a id="f58"></a>
#### 58. Town pages swap the town name into the same paragraphs and list the services three times

`content-area-templated-copy` · content · **Impact M / Effort M** · **needs owner approval** · verification: confirmed

- **Pages:** /areas/pontefract, /areas/wakefield, /areas/castleford, /areas/featherstone, /areas/knottingley, /areas/normanton
- **Problem:** The pages are not literal duplicates (trigram overlap 0.05–0.17), but they fail the swap test. Each 'Local building stock' paragraph would read the same with another town's name in it. Each hero rotates one sentence through synonyms. Each page states the same service range three times. The only genuinely local facts are the postcode, the suburb lists (on 3 of 6 pages) and the job cards.
- **Evidence:** The rotated hero closer: pontefract.astro:37 "…where older buildings need a more careful approach"; knottingley:37 "The service is broad, with heritage repair still available when older joinery needs a more careful approach."; normanton:37 "…when older buildings need a careful solution"; castleford:37 "…when older joinery needs a more specialist hand"; featherstone:37 "…where that extra judgement matters". Every building-stock paragraph (:52) ends by saying the town suits the business: "The common thread is practical joinery and carpentry problem-solving" (Pontefract), "That mix suits a broad carpentry and joinery offer" (Wakefield), "Small jobs and older timber both benefit from the same careful preparation" (Featherstone), "…occasional heritage-style timber problems" (Normanton). The services appear in the hero list, the 6-item "Common work" list and the 18-card grid. All 7 meta descriptions use one template: "Carpenter and joiner in {Town} for kitchens, doors, windows, staircases, flooring, roofing carpentry, repairs, and heritage timber work." Unique copy excluding grid, band and cards is 135–184 words on the six non-base towns. Featherstone, Knottingley and Normanton have no localities list; Pontefract, Wakefield and Castleford do. CTAs at featherstone:100 and normanton:102 say "Rob will advise on fit and next steps". SEO.md §F04 is still open for Featherstone (no job card); Knottingley and Normanton now have one.
- **Fix:** (1) Hero: one sentence, with no service list and the base stated from siteConfig, e.g. Featherstone → "Joinery and carpentry in Featherstone from Rob, based in Ackworth in the same WF7 postcode. Send photos on WhatsApp for an honest first view." (2) Delete the closing 'suits us' sentence of every building-stock paragraph. (3) Where a job card exists, replace the generic sentence with the job's own fact, e.g. Knottingley: "Most recently, a made-to-measure side gate for an 870mm passage in Brotherton."; Normanton: "Most recently, a houseful of oak internal doors hung into openings nowhere near square." (taken from the posts). (4) Add the localities list the exemplar has, with candidates for Rob to confirm: Featherstone (Purston, North Featherstone, Streethouse, Ackworth Moor Top), Knottingley (Ferrybridge, Brotherton), Normanton (Altofts, Snydale, Warmfield). (5) CTA → "Send a few photos for an honest first view." Net per page: about −40 to −55 filler words, +10 place names. Pontefract 462→~420, Wakefield 359→~325, Castleford 330→~295, Featherstone 213→~180, Knottingley 267→~225, Normanton 260→~220. Do not cut Featherstone further; it would be a link list. The fix there is one real tagged job.
- **Constraint:** Area exemplar is pontefract.astro. CLAUDE.md places RecentWorkInArea after the "Common work we take on in <town>" section, so keep that section. Check copy against PRIVATE/content-guide.md and keyword-strategy.md. Never invent local claims or tag towns a job was not in.
- **Also reported as** `dup-area-pages-spun-template` (dupes): Featherstone and Leeds area pages are still a reworded template with no local evidence (still open from SEO.md F04). Reworded 'Local building stock': featherstone.astro:52 "Featherstone has a strong stock of terraces, practical family homes, and older buildings where timber doors, windows, floors, and roof details still need proper joinery…". knottingley.astro:52 "Knottingley has a mix of terraces, family homes, and older property pockets where timber windows, doors, floors, and roof details all come into play…". castleford.astro:52 "Castleford has a strong mix of terraces, inter-war homes, newer housing, and pockets of older property where timber windows, doors, and roof details still matter…". Reworded CTAs: "Send photos and a short explanation of the work you need and Rob will advise on fit and next ste…

<a id="f59"></a>
#### 59. Window-repair cluster: the 5,316-word explainer retells three other pages and answers the same question as a fourth

`content-window-cluster-duplication` · content · **Impact M / Effort M** · **needs owner approval** · verification: adjusted

- **Pages:** /blog/timber-window-repair-and-restoration-west-yorkshire, /blog/can-timber-windows-be-repaired, /blog/listed-casement-window-repair-bradford, /blog/rotten-timber-window-sill-repair-pontefract, /case-studies/dunster-windows, /services/windows
- **Problem:** The window explainer is 40 phone screens long. A large part of it is copied word-for-word from the Bradford post, the sill post and the Dunster case study, and it re-runs the repair-or-replace decision that can-timber-windows-be-repaired already covers. The Bradford casement job is now told three times and the Micklegate job four times. Two blog explainers answer 'can my window be repaired' and both compete with /services/windows for the same restoration terms. This is the 'two guides answering the same question' pattern CLAUDE.md forbids. Not covered in SEO.md, which predates this post (published 19 Oct 2026).
- **Evidence:** As stated, except pillar:136 paraphrases Bradford:59 rather than copying it verbatim.
- **Original evidence (before verifier correction):** inventory.json: 5,316 main words. At 375px it is 40 screens long (fold.json); html-validate long-title (73 chars). 8-word phrase overlap (agent-scratch/union.py): 968 of the explainer's 5,265 phrases (18.4%) appear verbatim on other pages. 26.0% of the Bradford post's text and 18.5% of the sill post's text appear verbatim in the explainer, and so does 9.8% of /case-studies/dunster-windows. Verbatim pairs: Bradford.md:59 'The first job on any timber repair is finding where the sound wood starts. Decayed timber has no strength and will not hold anything' = pillar:136. sill.md:84 'Everything gets dry-fitted first…' = pillar:175. sill.md:91 'That corner is the detail worth looking at' = pillar:182. sill.md:95 'Repairing the timber and stopping there is half a job' = pillar:237. Bradford.md:120-126 (Historic England quotes + 'That is the crux of it. A repair is only as good as the person cutting it.') = pillar:273-279. Bradford.md:105 'One caution, and it is a real one.' = pillar:269. Same job retold: pillar:98-126 'Two real assessments' and can-timber-windows.md:65-76 'A Real Example'. Same decision answered twice: can-timber.md:80 'when decay has got through several of the main structural members, when the frame or sash is badly distorted' vs pillar:88 and :289. services/windows.astro:104 links both pages, as 'our guide' and 'our longer technical article'. Filler at pillar:31: 'This is a long article because timber window repair is a long subject.'
- **Fix:** Give each page one job and link to the others instead of retelling them. Explainer = how the repair is done. Keep: How timber windows fail, Splice and let-in repairs, Sashes/casements, Preparation and finishing, and a single paragraph on listed vs conservation area. Delete: the :31 roadmap paragraph. Replace :74-96 (deciding repairability) and :283-291 (repair or replace) with a sentence linking to can-timber-windows-be-repaired. Cut :98-126 to 2 sentences plus links to the Bradford post and the Dunster case study. Replace :271-281 (the Historic England quote block) with a link to the Bradford post. can-timber-windows = the decision. Cut :46-63 (repair method, splice vs resin) and :65-76 (Bradford retelling) to 2 sentences each, plus links. Leave the Bradford and sill posts as they are; they are the original accounts. Estimated cut: explainer 5,316 → about 2,600 words, can-timber 2,064 → about 1,500, and copied text across the cluster near 0. No redirect needed.
- **Constraint:** Copy change: check it against PRIVATE/content-guide.md (not present in this clone). CLAUDE.md says 'one definitive page per topic', and that the heritage/restoration cluster belongs on /services/windows and /services/timber-repair only, which this explainer's title targets. Check the explainer's role against PRIVATE/SEO/keyword-strategy.md. Do NOT shorten its title by dropping 'West Yorkshire' (titles must keep their towns). Update the public/llms.txt:60 and :65 descriptions in the same change.
- **Also reported as** `dup-window-pillar-verbatim-copy` (dupes): Window pillar post repeats about 765 words word for word from the Bradford post, the Pontefract sill post and the Dunster case study. Verified overlap (8-gram shingles of rendered main text, my run): Bradford→pillar 477 of 1,991 (24.0%), sill→pillar 297 of 1,761 (16.9%), Dunster→pillar 185 of 1,896 (9.8%). Pillar main text is 5,337 words. :269 and :237 are near-identical rather than exact. Fix unchanged (summaries plus links, each Historic England quote kept once with its source link). Rate it L impact / M effort, as a copy-tightening item in line with the user's word-cut goal rather than an SEO risk.
- **Also reported as** `cannibal-timber-window-repair-cluster` (dupes): Five pages target 'timber window repair(s) … West Yorkshire', and two blog posts answer the same repair-or-replace question. Not confirmed as cannibalisation: windows.astro's title is 'Sash Window Repair in Pontefract & Wakefield', and pillar vs can-timber-windows share only 1.8% of 8-word shingles. Do not merge or 301 without Search Console data (SEO.md §8). Cheap, safe steps: link can-timber-windows-be-repaired and the Bradford/sill job posts to the pillar (it has only 4 inbound links), and drop repeated lifespan FAQs where the page is not the most specific. Revisit a merge only if GSC shows the two URLs splitting the same queries.
- **Also reported as** `seo-cannibal-timber-window-post` (seo): 5,300-word blog post targets /services/windows' own keywords. Add to evidence: windows.astro:104 and timber-repair.astro:123 both link the post with the anchor text 'timber window repair and restoration', the service page's own target phrase. Fix, after a GSC query→page check: (1) change those two anchors to describe the post's informational angle, e.g. 'how splice repairs are cut and sashes put back into working order'; the surrounding sentence on windows.astro:104 already says this. (2) Only if GSC confirms the overlap, retitle the post and rename its md:293 H2. (3) Add a descriptive /services/windows link near the top of the post. Keep the URL, update llms.txt if the title changes, and check copy against PRIVATE/content-guide.md.

<a id="f60"></a>
#### 60. Phones download desktop-size photos: 644 of 645 <img> have no srcset

`perf-no-responsive-images` · performance · **Impact M / Effort L** · **needs owner approval** · verification: measured

- **Pages:** sitewide
- **Problem:** Every body and hero photo is served at its single 1200-1920px export, whatever the screen size. On a 375px phone at DPR 2 roughly 40-60% of each image's bytes are wasted. Images are 60-90% of page weight on most pages.
- **Evidence:** inventory.json counts 645 <img> with 1 srcset. Lighthouse image-delivery-insight estimates mobile LCP savings of 150 ms (/services), 350 ms (/gallery, oak-staircases) and 300 ms (/). Per-image wasted bytes include the Normanton landing photo (124 KB of 130 KB at its rendered size) and the stud-wall doors (100-111 KB). Mobile image bytes per page: / 769 KB, /blog 902 KB, /gallery 769 KB, oak-staircases 701 KB.
- **Fix:** Use Astro's built-in `<Image>`/`<Picture>` (sharp is already an Astro dependency, so no new package) to emit 2-3 widths plus `sizes` at build time. The source files Rob supplies are never modified. Start with hero/LCP images and the card grids.
- **Constraint:** CLAUDE.md image pipeline says never resize or re-encode Rob's images. Generating build-time derivatives leaves the source files untouched, but it changes the pipeline, so Rob decides.

<a id="f61"></a>
#### 61. Sticky header completely hides focused links when tabbing backwards (no scroll-padding)

`a11y-sticky-header-hides-focus` · accessibility · **Impact L / Effort S** · verification: adjusted

- **Pages:** sitewide
- **Problem:** When focus moves upward (Shift+Tab, or an in-page anchor), the browser scrolls the element to the top of the viewport, right under the 65-105px sticky header. The focused link can end up completely hidden, which fails WCAG 2.2 AA 2.4.11 Focus Not Obscured (Minimum).
- **Evidence:** Measured on /services/doors with Shift+Tab from the footer: 15 of 67 stops outside the header are fully hidden at 1350px (header 105px), plus 5 partly hidden. At 375px, 10 of 107 are fully hidden (header 65px), plus 4 partly hidden. Computed html scroll-padding-top is 'auto'.
- **Original evidence (before verifier correction):** Header.astro:12 `sticky top-0 z-50`. Measured header height is 65px at 375, 89px at 700 and 105px at 1350. No scroll-padding exists in src: the only fixes are per-anchor `scroll-mt-24` on contact.astro:62 and case-studies/counting-house/index.astro:253. Shift+Tab from the footer on /services/doors left 16 of 90 focus stops entirely under the header at 1350px (e.g. area card "Featherstone" rect top=0 h=60) and 8 of 100 at 375px (e.g. footer "Windows" top=42 h=20 under a 65px header). Screenshot: /private/tmp/claude-502/-Users-shanem--claude-spares-spare-Hksx6p/06b9e2a2-2716-4830-9dd2-fa771fc99485/scratchpad/agent-scratch/a11y/shots/mob-shifttab-hidden.png
- **Fix:** Add one global rule next to the component that causes this. In Header.astro add `<style is:global>html{scroll-padding-top:7rem}</style>`; 7rem covers the 105px desktop header and leaves harmless slack on mobile. The two `scroll-mt-24` classes then become redundant and can be deleted. This also stops the skip-link target and FAQ anchors landing under the header.
- **Constraint:** scroll-padding only affects scroll position. It is not a layout spacing value and no visual design changes. It goes in Header.astro rather than the protected tokens/typography/components CSS or BaseLayout.

<a id="f62"></a>
#### 62. Gallery tiles: the keyboard focus ring is clipped away on all 97 tiles

`a11y-gallery-focus-invisible` · accessibility · **Impact L / Effort S** · verification: adjusted

- **Pages:** /gallery
- **Problem:** The tile link removes the outline and uses a box-shadow ring instead. The link fills its `overflow-hidden` <article>, so the ring is clipped on three sides and only a faint 2px oak line is left under the photo. Keyboard users cannot tell which photo is focused (WCAG 2.4.7). The gallery is a key proof page.
- **Evidence:** Screenshots: /private/tmp/claude-502/-Users-shanem--claude-spares-spare-Hksx6p/06b9e2a2-2716-4830-9dd2-fa771fc99485/scratchpad/agent-scratch/verify-a11y/shots/gal-focus.png and gal-nofocus.png in the same folder.
- **Original evidence (before verifier correction):** gallery.astro:228 `<article class="group block ... overflow-hidden border ...">` wraps gallery.astro:229-231 `<a class="block gallery-open focus:outline-none focus-visible:ring-2 focus-visible:ring-oak">`. Measured: link 284px wide inside a 286px article with overflow:hidden. The focused and unfocused screenshots are practically identical: /private/tmp/claude-502/-Users-shanem--claude-spares-spare-Hksx6p/06b9e2a2-2716-4830-9dd2-fa771fc99485/scratchpad/agent-scratch/a11y/shots/focus-gallery-tile.png vs nofocus-gallery-tile.png. dist/gallery.html has 97 tiles. This is the only `outline-none` in src.
- **Fix:** Delete `focus:outline-none focus-visible:ring-2 focus-visible:ring-oak` from the <a> and draw the indicator on the article, which is not clipped by its own overflow: add `has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-oak` to the <article>. Oak on paper is 5.35:1, above the 3:1 non-text minimum.
- **Constraint:** Uses the existing oak token and only affects the focus state.

<a id="f63"></a>
#### 63. Oak eyebrow over hero photos falls below 4.5:1 on about 37 of 40 photo-hero pages (axe can't see it)

`a11y-hero-eyebrow-contrast` · accessibility · **Impact L / Effort S** · **needs owner approval** · verification: adjusted

- **Pages:** /services/*, /guides/*, /areas/*, /
- **Problem:** The standard hero puts a 16px, weight-400 oak eyebrow over the photo through a from-bone/95 via-bone/75 gradient. Oak on flat bone is 4.99:1, but the photo darkens the ground and pulls it under 4.5:1. axe skips text over images, so the baseline reports nothing here.
- **Evidence:** Independent sample of 7 pages by 2 widths: eyebrow median 3.42-4.50:1, with 48-100% of the text area below 4.5:1. Script: /private/tmp/claude-502/-Users-shanem--claude-spares-spare-Hksx6p/06b9e2a2-2716-4830-9dd2-fa771fc99485/scratchpad/agent-scratch/verify-a11y/v4.mjs
- **Original evidence (before verifier correction):** Pixel-sampled with headless Chrome: text hidden, the background measured under each text line box, on 44 photo-hero routes. The eyebrow `<p class="text-oak uppercase tracking-wide mb-4">` (computed 16px/400, rgb(126,97,64)) has 10% or more of its text area below 4.5:1 on 37/40 pages at 375px and 33/40 at 1350px. Median ratios: /services/doors 3.92 (375), /services/skirting-architrave 3.54 (375), /areas/featherstone 3.87 (375), /services/bespoke-joinery 3.95 (1350). Homepage strap index.astro:128 (text-oak, "Over 35 years' experience | ..."): median 3.75 at 375 and 3.96 at 1350. For comparison, the H1 (large, 3:1) passes on all 44 pages, and intro text-ink/80 passes on desktop and on 35/38 mobile pages (the worst, /guides/standard-door-sizes, has 13% of its area below 4.5 with p10 4.1). Data: /private/tmp/claude-502/-Users-shanem--claude-spares-spare-Hksx6p/06b9e2a2-2716-4830-9dd2-fa771fc99485/scratchpad/agent-scratch/a11y/hero2.json
- **Fix:** Recommended: change the hero eyebrow class from `text-oak` to `text-ink/80`, the colour the hero intro already uses (8.4:1 on bone, and it holds up over the gradient). Do it in the exemplar src/pages/services/doors.astro and the other hero copies with one find-and-replace of the eyebrow class string, plus index.astro:128. A solid `from-bone` first stop was considered and rejected: on mobile the text runs 70% across, into the bone/75 part of the gradient, so oak would still fail.
- **Constraint:** CLAUDE.md says the service/guide/area hero must be "identical ... no variation" and the oak eyebrow is part of that pattern. Changing it alters the accent on every hero, so Rob must agree, and the exemplar doors.astro must be updated in the same change.
- **Also reported as** `ux-hero-legibility-mobile` (ux): Hero text over photos loses contrast on mobile; homepage tagline under 4.5:1 at all sizes. Homepage tagline (index.astro:128-132, text-oak, text-sm): measured median contrast 4.27 / 3.82 / 3.34:1 per phrase at 375 (p5 down to 2.11) and 4.16 / 4.02 / 3.85:1 at 1350, failing 4.5:1 at both. The '|' separators wrap to the start of a line at both widths. Intro paragraphs at 375: median 6.2-7.3:1 on every line of /guides/standard-door-sizes, /areas/pontefract, /services/doors and /contact. Low values appear only at the 5th percentile (1.9-3.6:1) on the right-hand ends of lines where the gradient is transparent. At 1350 every line's minimum is 5.7:1 or higher. 43 src files carry 'from-bone/95 via-bone/75 to-transparent' (verified). Priority is the tagline fix (text-ink/80 + 'hidden sm:in…

<a id="f64"></a>
#### 64. Logo and "Email Rob" links have aria-labels that hide their visible text (every page)

`a11y-label-in-name` · accessibility · **Impact L / Effort S** · verification: adjusted

- **Pages:** sitewide
- **Problem:** Two links carry an aria-label that replaces their visible wording, so speech-input users who say what they see ("click Email Rob") get no match (WCAG 2.5.3 Label in Name). Both labels are unnecessary because the visible text is already a good name.
- **Evidence:** The 'Email Rob' link is the material label-in-name failure. On the logo link the name already includes 'Heritage Joiners', so that flag is technical. Both aria-label deletions are still worth doing.
- **Original evidence (before verifier correction):** axe label-content-name-mismatch (serious): 79/79 routes, 238 nodes. (1) src/components/ui/EmailLink.astro:29 `aria-label="Send Heritage Joiners an email"` overrides the visible "Email Rob" (Footer.astro:83, and index.astro:880-883 on /). (2) src/components/layout/Header.astro:16 `aria-label="Heritage Joiners - Home"` overrides the visible "Heritage Joiners / Specialist Joinery · Period Restoration · Fine Craftsmanship" (flagged at desktop, where the tagline shows). Chrome AX tree confirms the names "Send Heritage Joiners an email" and "Heritage Joiners - Home".
- **Fix:** Delete both aria-label attributes. In EmailLink.astro also add aria-hidden="true" to the decorative <svg>. In Header.astro:19 change the emblem `alt="HJ emblem"` to `alt=""` so the link's name is the visible wordmark. Deletions only. The email stays base64-encoded.
- **Constraint:** EmailLink keeps the encoded address and the plaintext email rule is unaffected. The visible text is unchanged.

<a id="f65"></a>
#### 65. Card and icon alts repeat the adjacent heading, giving 300-character link names

`a11y-alt-redundant-cards` · accessibility · **Impact L / Effort S** · **needs owner approval** · verification: adjusted

- **Pages:** /areas/wakefield, /areas/pontefract, /areas/castleford, /areas/knottingley, /areas/normanton, /areas/yorkshire, /
- **Problem:** "Recent work in <town>" cards build their alt from the post title plus "— a job by Heritage Joiners". The image sits inside the same link as the <h3> title, so screen readers read the title twice in one very long link name, and the alt says nothing about the photo itself. On the homepage, the six decorative line icons use the card heading as alt, so the heading is read twice.
- **Evidence:** Constraint note: setting alt="" conflicts with the literal CLAUDE.md rule 'Every <img> gets meaningful alt' (image pipeline, point 4). The /blog cards already break it, so Rob should approve this as a deliberate exception for images inside a link that already carries the same text. Separately, RecentWorkInArea is included on 8 area pages (pontefract, wakefield, knottingley, leeds, featherstone, castleford, normanton, yorkshire) and renders only where tagged posts exist.
- **Original evidence (before verifier correction):** RecentWorkInArea.astro:50-53 altFor() and :72 alt={altFor(post.data.title)}: 13 images on 6 area pages (inventory.json). Chrome AX name of one card link on /areas/wakefield is 303 characters: "Herringbone Kitchen Floor in Wakefield — a job by Heritage Joiners October 2026 Herringbone Kitchen Floor in Wakefield An oak herringbone laminate floor ... Read the full job →". The same images on /blog cards already use alt="". RepairVsReplacement.astro:65 alt={benefit.title}: the AX tree has an image "Cheaper than replacement" directly followed by a heading "Cheaper than replacement". The image (/images/benefits/01-cost-savings.webp) is a line-drawn £ note icon.
- **Fix:** Set alt="" on the RecentWorkInArea card image and delete the altFor helper (lines 45-53), matching the /blog cards. Set alt="" on the RepairVsReplacement icon <img> (line 65).
- **Constraint:** CLAUDE.md applies the content guide to alt text. This removes redundant alts rather than writing new ones, but it should still be checked against PRIVATE/content-guide.md.

<a id="f66"></a>
#### 66. Same photo has three conflicting alts; two describe a staircase that is not in the shot

`a11y-alt-inaccurate` · accessibility · **Impact L / Effort S** · **needs owner approval** · verification: adjusted

- **Pages:** /gallery, /services/staircases, /areas/knottingley
- **Problem:** /images/services/staircases/oak-staircase-fitted-pontefract.webp shows an oak beam with pegged curved braces and vertical oak boarding, seen from below. No stair is visible. Two of its three alts call it a staircase, including the hero of the staircase renovation page. Two alt issues from SEO.md are also still unfixed.
- **Evidence:** The gallery tile at gallery.astro:46 is the clear mismatch: 'Fitted Oak Staircase' with no stair in the shot. staircases.astro:87 ('…staircase and landing framing…') is plausibly accurate if this is the Counting House landing frame, so confirm it with Rob before changing it. Still open from SEO.md F03 (gallery.astro:59) and F17 (gallery.astro:88).
- **Original evidence (before verifier correction):** Viewed the image (1600x898). gallery.astro:46 title "Fitted Oak Staircase", alt "Bespoke oak staircase made and fitted in Pontefract". services/staircases.astro:87 alt "Solid oak staircase and landing framing at The Counting House, Pontefract". areas/knottingley.astro:25 alt "Heavy oak beam, pegged braces and solid oak timber frame built by Heritage Joiners" (accurate). Still open from SEO.md F03: gallery.astro:59 alt "Timber wall panelling made and fitted in Doncaster" on the marble-effect wet-wall job. Still open from SEO.md F17: gallery.astro:88 alt "Heritage Joiners receiving the Heritage Award ... at the Pontefract Civic Society 2025 Design Awards" does not use the approved award wording.
- **Fix:** Ask Rob what the photo shows (possibly the underside of the landing frame). Then use one accurate alt on all three pages; Knottingley's alt is a good base. Retitle the gallery tile if it is not a staircase. Correct the F03 and F17 alts once Rob confirms the material and wording.
- **Constraint:** Alt text counts as copy under CLAUDE.md, so check it against PRIVATE/content-guide.md (absent from this clone). The award wording must read exactly "Heritage Award at Pontefract Civic Society's 2025 Design Awards" and credit the project, not Rob.

<a id="f67"></a>
#### 67. Wide guide tables scroll sideways on phones but keyboard users can't scroll them

`a11y-table-scroll-focus` · accessibility · **Impact L / Effort S** · verification: adjusted

- **Pages:** /guides/standard-door-sizes, /guides/skirting-architrave-timber-moulding-profiles, /guides/loft-conversion-planning-permission
- **Problem:** On narrow screens the required `overflow-x-auto` wrappers become scroll areas, but they cannot take focus. In Safari and Firefox a keyboard user cannot reach the hidden columns. Chrome 130+ makes scroll areas focusable automatically, other browsers don't.
- **Evidence:** Affected browsers: Safari, and Chrome before 130. Firefox already makes scrollable regions keyboard-focusable. The overflow happens only at narrow widths: 12 axe nodes at 375px, 0 at 1350px.
- **Original evidence (before verifier correction):** axe scrollable-region-focusable (serious): 12 nodes on 3 guide routes at 375px. Source wrappers: standard-door-sizes.astro:103,154,184,227,279,327, skirting-architrave-timber-moulding-profiles.astro:118,249,339,399,430, loft-conversion-planning-permission.astro:120,212, loft-conversion-building-regulations.astro:121, door-fitting-costs.astro:104, loft-conversion-costs.astro:119. All 16 tables have <thead>/<th>, which is fine for 1.3.1.
- **Fix:** Add `tabindex="0" role="region" aria-labelledby="<id of the h2/h3 above>"` (or a short aria-label) to each `<div class="overflow-x-auto">`. Change the exemplar standard-door-sizes.astro first so future guides copy it.
- **Constraint:** CLAUDE.md requires the overflow-x-auto wrapper. This keeps it and only adds attributes. Update the guide exemplar so the pattern stays identical.

<a id="f68"></a>
#### 68. Star ratings put aria-label on a plain span, so screen readers read the star glyphs instead

`a11y-star-rating-aria` · accessibility · **Impact L / Effort S** · verification: confirmed

- **Pages:** /reviews, /case-studies/dunster-windows, /case-studies/counting-house
- **Problem:** aria-label is not allowed on an element with no role, so most screen readers ignore it and read the ★ characters (e.g. "black star" five times) instead of "5 out of 5 stars".
- **Evidence:** html-validate aria-label-misuse x13. reviews.astro:183 `<span class="text-lg" aria-label={`${review.rating} out of 5 stars`}>`, case-studies/dunster-windows.astro:160, case-studies/counting-house/index.astro:133. Chrome AX tree exposes StaticText "★★★★★" for these spans.
- **Fix:** Add role="img" to the three spans so the label replaces the glyphs. No other change.
- **Constraint:** Does not add or change any review content. Whether the reviews should be published is a separate CLAUDE.md/SEO.md F17 question.

<a id="f69"></a>
#### 69. Homepage fixed-background parallax ignores prefers-reduced-motion

`a11y-reduced-motion-parallax` · accessibility · **Impact L / Effort S** · verification: confirmed

- **Pages:** /
- **Problem:** Reduced motion is handled well almost everywhere: scroll-reveal, carousel, Ken Burns and the lightbox all respect it. The two fixed-background parallax bands still move against scrolling for visitors who asked for less motion. This is WCAG 2.3.3, which is AAA, so it is a polish item rather than an AA failure.
- **Evidence:** index.astro:554 and :671 `class="absolute inset-0 bg-cover ... md:bg-fixed lazy-bg"`, not gated. The contact.astro:133/146 smooth scrolls are fixed by a11y-contact-status-not-announced. Hover lifts in components.css:157-160 and :100-104 are not gated, but that file is protected.
- **Fix:** Change `md:bg-fixed` to `md:motion-safe:bg-fixed` at index.astro:554 and :671.
- **Constraint:** Leave the components.css hover transforms alone: that file is protected.

<a id="f70"></a>
#### 70. Two homepage slideshow buttons describe the wrong photo

`a11y-home-carousel-dot-labels` · accessibility · **Impact L / Effort S** · verification: confirmed

- **Pages:** /
- **Problem:** Screen-reader users hear 'Bespoke oak kitchen' for a light grey handleless kitchen, and 'Heritage oak door' for a row of sash windows.
- **Evidence:** index.astro:148 aria-label 'Slide 2: Bespoke oak kitchen', but slide 2 img alt (:77) is 'Light grey fitted kitchen with white marble effect worktops, fitted in a Wakefield rental property'. index.astro:150 aria-label 'Slide 4: Heritage oak door', but slide 4 img alt (:97) is 'Refurbished timber sash windows and entrance door on a historic building on Micklegate, Pontefract'.
- **Fix:** :148 becomes 'Slide 2: Fitted kitchen, Wakefield'. :150 becomes 'Slide 4: Refurbished sash windows, Pontefract'.
- **Constraint:** Wording is taken directly from the existing alt text, so no new copy is invented.
- **Also reported as** `ux-carousel-labels-wrong` (ux): Carousel dot labels describe different photos from the ones they show. index.astro:148 aria-label="Slide 2: Bespoke oak kitchen" vs slide img alt (index.astro ~77) "Light grey fitted kitchen with white marble effect worktops..."; index.astro:150 "Slide 4: Heritage oak door" vs img alt "Refurbished timber sash windows and entrance door on a historic building on Micklegate, Pontefract".

<a id="f71"></a>
#### 71. Gallery lightbox serialises all 98 items into a 22 KB inline script that duplicates the DOM

`perf-gallery-inline-data-duplicate` · performance · **Impact L / Effort S** · verification: adjusted

- **Pages:** /gallery
- **Problem:** The gallery script uses define:vars to embed every item's src, title and alt as JSON, even though each tile already carries exactly those values in its link, image and heading. That is a quarter of the page's compressed HTML spent on duplicate data. It also changes the script's hash on every gallery edit, which rules out a hash-based CSP.
- **Evidence:** src/pages/gallery.astro:273 define:vars embeds 97 items. The data array is 20,749 B (5,276 B gzip) inside a 22,186 B inline script. Total inline JS on the page is 23,710 B, and the script is part of that total. Dropping the data and reading the tiles from the DOM cuts dist/gallery.html from 22,855 B to about 17,571 B gzip (-23%), plus whatever the rewritten logic adds back (about 1 KB raw). Also remove src="" from #lb-img (gallery.astro:255).
- **Original evidence (before verifier correction):** src/pages/gallery.astro:273 `<script is:inline define:vars={{ items: galleryItems.map((g) => ({ src: g.image, title: g.title, alt: g.alt })) }}>`. The embedded data is 22,180 B (5,823 B gzip) of the page's 23,710 B inline script (inventory.json, the largest of any route). The same values are already in each tile's `<a href={item.image}>`, `<img alt>` and `<h3>` (gallery.astro:~228-243). dist/gallery.html is 153,817 B (22,855 B gzip); without the data it would be 131,631 B (17,065 B gzip), 25% smaller gzipped.
- **Fix:** Drop define:vars and build the list from the page: `const tiles=[...document.querySelectorAll('.gallery-open')]`. Read `a.href`, `a.querySelector('img').alt` and `a.closest('article').querySelector('h3').textContent`, and use `tiles.indexOf(a)` instead of data-index (then remove data-index). Prev/next will then follow on-screen order, which is grouped by category. Also remove `src=""` from `<img id="lb-img">` (gallery.astro:255).
- **Constraint:** Stays a small inline script with no library, as CLAUDE.md requires.

<a id="f72"></a>
#### 72. The LCP photo on 4 blog posts and /about has no fetchpriority; above-the-fold case-study cards are lazy-loaded

`perf-lcp-image-missing-fetchpriority` · performance · **Impact L / Effort S** · verification: critic-new

- **Pages:** /blog/bathroom-wall-panels-doncaster, /blog/external-timber-cladding-castleford, /blog/commercial-door-closer-replacement-wakefield, /blog/how-to-build-a-stud-partition-wall, /about, /case-studies
- **Problem:** The blog exemplar gives the lead figure fetchpriority="high" (flat-roof-repair-wakefield.md:24), and 15 posts follow it, but 4 do not, even though their lead photo is the measured LCP element. On /case-studies the first card images sit above the fold at both sizes but carry loading="lazy", which delays them.
- **Evidence:** grep -L fetchpriority src/content/blog/*.md returns bathroom-wall-panels-doncaster, commercial-door-closer-replacement-wakefield, external-timber-cladding-castleford, how-to-build-a-stud-partition-wall (and what-is-second-fix-carpentry, which has no images). A headless Chrome LCP observer reports the LCP as IMG completed-bathroom-wall-cladding-doncaster.webp at 375px and 1350px, IMG finished-garage-wall-cladding.webp at both, and IMG heritage-joiners-hand-cut-dovetails-furniture.webp on /about at 1350px, all with fetchpriority null. /case-studies: counting-house-hero.webp at top 485px on a 375x812 viewport and 494px at 1350x900, loading=lazy.
- **Fix:** Add fetchpriority="high" to the first <img> in the 4 markdown files, matching the exemplar, and to the /about dovetails image. Remove loading="lazy" from the first case-study card, or the first two on desktop.
- **Constraint:** Matches the CLAUDE.md blog exemplar and the 'hero image gets fetchpriority=high' rule.

<a id="f73"></a>
#### 73. The single 10 KB (brotli) stylesheet blocks first paint; Lighthouse estimates 100-150 ms FCP on mobile

`perf-render-blocking-css` · performance · **Impact L / Effort S** · verification: measured

- **Pages:** sitewide
- **Problem:** BaseLayout.*.css (51.5 KB raw, about 10 KB brotli) is one render-blocking request on every page.
- **Evidence:** Lighthouse render-blocking-insight flags the file on all 17 pages, with estimated FCP savings of 100-150 ms on mobile for /services, /contact, /services/doors and /blog. Mobile FCP is already 0.94-1.03 s everywhere.
- **Fix:** Optional: set `build.inlineStylesheets: 'always'` in astro.config.mjs (one line). It adds about 10 KB to each HTML file and removes the round trip. Measure before keeping it. It is low priority because FCP is already good.

<a id="f74"></a>
#### 74. No phone number in the header below 1280px; laptops at 1024–1279px get only a hamburger

`ux-header-no-phone-below-1280` · usability · **Impact L / Effort S** · verification: adjusted

- **Pages:** sitewide
- **Problem:** The desktop nav and the header phone button share one wrapper that only shows at xl (1280px+). From 768px to 1279px (tablets, iPad landscape, laptops running Windows at 125% scaling) the header is a logo and a hamburger with a lot of empty space, and no phone number. On phones, the phone number is never above the fold on 8 of the 13 audited pages (only the floating WhatsApp button is).
- **Evidence:** Header.astro:31 'hidden xl:flex' wraps <Nav/> and the header PhoneLink. Measured phone hidden and hamburger shown at 768, 1024 and 1279; phone shown at 1280. Simulated 'hidden lg:flex' at 1024/1100/1279: 0px overflow, no collision (1024: logo right 580, phone 661-831, hamburger 912-1000). Mitigation: the floating WhatsApp button is fixed on every page, and hero CTA rows carry the phone on service, area and guide pages.
- **Original evidence (before verifier correction):** Header.astro:31 <div class="hidden xl:flex ..."> wraps both <Nav /> and <PhoneLink>. Nav.astro:38 already carries its own 'hidden xl:flex'. Measured phoneInHeader=false and hamburger=true at 768, 1024 and 1279px; true at 1280. Screenshots: agent-scratch/shots/header__w1024.png (empty right half) vs header__w1280.png. Mobile pages with no tel link above the fold at 375x812: /services, /blog, /blog/flat-roof-repair-wakefield, /case-studies/counting-house, /gallery, /contact, /about, /reviews (ux-results.json ctaAboveFold). A simulated fix (wrapper shown) at 1024px: 0px overflow, phone button at x=661–831, hamburger at 912. At 768px it overflows by 45px because of the long tagline.
- **Fix:** Header.astro:31 change 'hidden xl:flex' to 'hidden lg:flex'. Nav keeps its own xl-only class, so from 1024 to 1279px the header shows the existing secondary phone button next to the hamburger. A phone icon on screens under 1024px would be a new element and needs Rob's OK.
- **Constraint:** Reuses the existing header PhoneLink button and adds no new pattern. Any phone icon on mobile would be a new visual element and needs owner approval.

<a id="f75"></a>
#### 75. Gallery is 98 photos in one column on mobile: 42,493px tall with no way to jump to a category

`ux-gallery-wall` · usability · **Impact L / Effort S** · **needs owner approval** · verification: adjusted

- **Pages:** /gallery
- **Problem:** On a phone the gallery is about 52 screens of single-column tiles across 16 category headings, with no index or jump links. Someone looking for kitchens or staircases has to scroll through doors, windows and everything else first. The only in-page CTA is at 40,273px.
- **Evidence:** gallery.astro:226 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4'. Measured 98 <img>, 16 category <h2> plus the CTA <h2>, 0 '#' anchor links, 42,493px at 375 vs 16,614px at 1350. Prefer fix (2), ids on the h2s at l.221 plus one row of anchor links under l.214, over fix (1). A 2-column phone grid leaves about 115px for text-lg titles inside p-5 cards, so titles wrap to 3-4 lines. Both are visual changes needing Rob's approval.
- **Original evidence (before verifier correction):** gallery.astro:226 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6' (1 column below 768px). Measured: 98 <img>, 16 category <h2> (Doors … Dunster Windows), 0 in-page anchor links, gallery section 39,913px tall, page 42,493px at 375 vs 16,614px at 1350, first main CTA at 40,273px. HTML is 155,821 bytes. Screenshot: agent-scratch/shots/gallery__m375__full.png.
- **Fix:** (1) gallery.astro:226 change 'grid-cols-1' to 'grid-cols-2'. Thumbnails open full size in the lightbox anyway, so this roughly halves the scroll. (2) Give each category <h2> (line 221) an id from its slug and add one line of plain anchor links to the 16 categories under the intro (line 214), using existing text-oak underline link styling.
- **Constraint:** A 2-column phone grid and a jump-link row change how the page looks. CLAUDE.md: never invent a new visual pattern, so ask first. No images are touched (image pipeline rule respected).

<a id="f76"></a>
#### 76. Mobile footer is 42 links in one column, 1,985px tall (2.4 screens)

`ux-footer-wall-mobile` · usability · **Impact L / Effort S** · **needs owner approval** · verification: adjusted

- **Pages:** sitewide
- **Problem:** Under 640px every footer list stacks in a single column: 8 nav links, 8 areas and 22 services. That adds about 2.4 phone screens to every page, and on /contact the footer is 39% of the page height. The links are 20px tall with an 8px gap. That passes WCAG 2.5.8 through the spacing exception but is still fiddly to tap.
- **Evidence:** Footer.astro:108 'sm:contents' wrapper and :139 'grid grid-cols-1 sm:grid-cols-2...'. Measured 42 links, 1,985px at 375 vs 643px at 1350. A simulated two-column services list plus a two-column Navigation/Areas wrapper gives 1,331px (-654px, -33%) with no horizontal overflow at 375. Keep every serviceLinks/areaLinks entry. Visual change, so check with Rob.
- **Original evidence (before verifier correction):** Footer.astro:64 'grid grid-cols-1 sm:grid-cols-2 ...'; :108 'sm:contents' wrapper (Navigation + Areas stack below 640); :139 services <ul> 'grid grid-cols-1 sm:grid-cols-2'. Measured 42 footer links on every page. Footer height 1,985px at 375 vs 643px at 1350. /contact total height 5,091px at 375. Footer links 20px tall. Screenshot: agent-scratch/shots/crops/contact_m_b.png.
- **Fix:** Footer.astro:139 'grid-cols-1 sm:grid-cols-2' → 'grid-cols-2', and :108 'sm:contents' → 'grid grid-cols-2 gap-8 sm:contents' so Navigation and Areas sit side by side on phones. Estimated saving is about 600px (~30%) with every link kept. Do not drop service links: CLAUDE.md uses the footer serviceLinks for registration.
- **Constraint:** Footer.astro is not protected, but this changes how the footer looks on mobile across the whole site, so check with Rob. Keep all serviceLinks/areaLinks (CLAUDE.md registers pages there).

<a id="f77"></a>
#### 77. Portrait photos in blog posts show at 832x1,480px on desktop, 1.6x the screen height

`ux-blog-portrait-taller-than-screen` · usability · **Impact L / Effort S** · verification: confirmed

- **Pages:** /blog/*
- **Problem:** At 1280px and up, post figures break out to 48rem (plus margins), so a 759x1350 portrait photo is taller than the window and readers have to scroll through one picture. The desktop post ends up taller than on mobile.
- **Evidence:** src/pages/blog/[...slug].astro:185-190 '.prose figure img { width: 100%; height: auto }', :232-237 figure width calc(100% + 14rem) at ≥1280px. Measured on /blog/flat-roof-repair-wakefield at 1350x900: 4 images at 832x1479/1480/1295px. Page 20,164px at desktop vs 17,002px at 375. 50 portrait images across 16 of the 20 posts (width<height in src/content/blog/*.md). Screenshot: agent-scratch/shots/crops/blogpost_d.png.
- **Fix:** In the [...slug].astro scoped style add: '.prose figure img { max-height: 85vh; width: auto; max-width: 100%; margin-inline: auto; }'. The files are untouched; only the display size changes, uniformly for every post.
- **Constraint:** CLAUDE.md: post styling lives in [...slug].astro and must be the same for every post; this edits that shared layout, not a post. Image files are not resized (display size only, as CLAUDE.md allows).

<a id="f78"></a>
#### 78. Floating WhatsApp button covers the carousel pause control on desktop, plus form fields and the footer privacy link

`ux-floating-button-overlaps` · usability · **Impact L / Effort S** · verification: adjusted

- **Pages:** /, /contact, sitewide
- **Problem:** The fixed 56px button at bottom-right sits on top of the homepage carousel's pause toggle when the page loads at common laptop sizes. The pause control is how people stop auto-moving content (WCAG 2.2.2). On mobile it also sits over the right edge of contact-form inputs and over the footer Privacy Policy link at the bottom of every page.
- **Evidence:** The carousel pause toggle (index.astro:146, 'absolute bottom-6 right-6 lg:bottom-10 lg:right-12') is covered by the floating WhatsApp button (fixed bottom-5 right-5, 56px) at load at 1350x900 and 1440x900 (elementFromPoint at the toggle centre hits the floating link). The dots stay clear. The footer Privacy Policy link is NOT covered: it wraps to two rects (308-358 x 717-737, 16-57 x 741-761) with a 1px overlap, centres clear. Simpler fix that keeps the controls bottom-right: change 'right-6 lg:right-12' to 'right-24' (96px), which clears the button's 20-76px zone. No footer change needed. The form-input overlap on mobile (right ~36px of inputs) is minor.
- **Original evidence (before verifier correction):** index.astro:146 'absolute bottom-6 right-6 lg:bottom-10 lg:right-12'. Toggle centre covered by the floating button at scroll 0 on 1350x900 and 1440x900, and after a small scroll on 1280x800 and 1536x864 (agent-scratch/ux3.js). Visible in agent-scratch/shots/home__d1350__fold.png. Mobile overlap scan hit INPUT, TEXTAREA (contact), 'Privacy Policy' (privacy link rect 16–358 x 718–761 vs button 299–355 x 736–792 at page bottom).
- **Fix:** index.astro:146 change 'right-6 lg:right-12' to 'left-6 lg:left-12' (controls move to the bottom-left, clear of the button). Footer.astro:152 add 'pb-16 sm:pb-0' to the bottom bar so the last line clears the button.
- **Constraint:** WhatsAppCTA.astro says the floating button stays WhatsApp green; this leaves it untouched.

<a id="f79"></a>
#### 79. Navigation never shows which section you're in

`ux-nav-no-current-page` · usability · **Impact L / Effort S** · verification: confirmed

- **Pages:** sitewide
- **Problem:** Neither the desktop nav nor the mobile menu marks the current section, so on a 79-page site with no visible breadcrumbs on hubs, visitors get no 'you are here' cue.
- **Evidence:** Nav.astro:28-46: links render with no aria-current and no active class. Measured 0 [aria-current] in the open mobile menu.
- **Fix:** Nav.astro: add aria-current={Astro.url.pathname.startsWith(link.href) ? 'page' : undefined} to each <a>, and add 'aria-[current=page]:text-oak' to the existing classes (oak is already the hover colour).
- **Constraint:** Reuses the existing oak hover colour and adds no new colour token.

<a id="f80"></a>
#### 80. 404 page shows every visitor the wrong path ('/404.html'), mentions an internal reorganisation, and offers only 'Return home'

`content-404-copy` · usability · **Impact L / Effort S** · **needs owner approval** · verification: adjusted

- **Pages:** /404
- **Problem:** Astro.url.pathname is resolved at build time, so the static 404.html always prints its own path, never the URL the visitor tried. The second line is internal history that means nothing to a customer. There is no way to reach services or ring Rob from the page.
- **Evidence:** 404.astro:8 and :17 print the build-time path, so every visitor sees '/404.html'. :20 is internal history. Header, footer phone and service links, and the floating WhatsApp button (BaseLayout.astro:141-148) are present, so navigation is not missing. Fix: delete :16-21 and replace them with one plain line (optionally linking /services). Keep 'Return home' and the noindex prop.
- **Original evidence (before verifier correction):** 404.astro:7 'const { pathname } = Astro.url;' and :17 'The page "{pathname}" wasn't found.' Rendered dist/404.html: 'The page "/404.html" wasn't found.' :20: 'It may have moved while the site was being reorganised around Rob's wider joinery and carpentry services.' :22 has a single Button 'Return home'.
- **Fix:** Delete both paragraphs (:16-21) and replace them with one line: "That page isn't here. Try the services list, or ring Rob on <PhoneLink …/>.", with /services linked. Keep 'Return home'.
- **Constraint:** Copy change: check against PRIVATE/content-guide.md. Keep the noindex prop (CLAUDE.md).
- **Also reported as** `ux-404-wrong-path` (ux): 404 page always says the page "/404.html" wasn't found, and offers only one link. src/pages/404.astro:8 'const { pathname } = Astro.url;' and :17 'The page "{pathname}" wasn't found.' curl http://heritagejoiners.test/no-such-page → HTTP 404, body: The page "/404.html" wasn't found. The page has 1 unique link in <main> (dist/404.html) and no tel:/wa.me.

<a id="f81"></a>
#### 81. Case-study related links use old service names and point at the wrong service pages

`content-cs-stale-link-labels` · usability · **Impact L / Effort S** · **needs owner approval** · verification: confirmed

- **Pages:** /case-studies/counting-house, /case-studies/counting-house/oak-front-door, /case-studies/counting-house/oak-frames-and-joinery, /case-studies/counting-house/oak-staircases
- **Problem:** Several service pages have been retargeted, but the case-study link labels were not updated. A reader on the oak front door page who clicks "Bespoke Joinery" lands on a fitted-wardrobes page. The new-build external stairs link to banister replacement.
- **Evidence:** oak-front-door.astro:121, oak-frames-and-joinery.astro:123 and index.astro:313 have "Bespoke Joinery →" linking to /services/bespoke-joinery, whose H1 is "Fitted Wardrobes in Pontefract, Wakefield & West Yorkshire". "Timber & Hardwoods →" goes to a page whose H1 is "Oak Joinery in Pontefract, Wakefield & West Yorkshire". oak-staircases.astro:131-132 has "Staircase Renovation →" and "Banister Replacement →" on a page about two new-build external oak staircases.
- **Fix:** Oak door page: delete the Bespoke Joinery link and relabel "Timber & Hardwoods" → "Oak Joinery". Frames page and parent: relabel "Bespoke Joinery" → "Fitted Wardrobes & Built-ins", or drop it. Staircases page: relabel to "Staircases" and delete the Banister Replacement link. Net change is fewer links.
- **Constraint:** Link labels are copy: check PRIVATE/content-guide.md. CLAUDE.md requires case studies to link related services and their parent; those links are kept.

<a id="f82"></a>
#### 82. No HSTS, CSP or Permissions-Policy on production; _headers comment wrongly says only clickjacking was missing

`security-missing-hsts-csp` · security · **Impact L / Effort S** · verification: confirmed

- **Pages:** sitewide
- **Problem:** The live site sends X-Frame-Options, Referrer-Policy and nosniff but no Strict-Transport-Security, Content-Security-Policy or Permissions-Policy. The comment in public/_headers claims everything else is covered by Cloudflare defaults, which is not true for HSTS.
- **Evidence:** `curl -sI` on 2 Dec 2026 against https://heritagejoiners.co.uk/, /contact and /_astro/BaseLayout.D-LCe4m6.css:
- Present: x-frame-options: SAMEORIGIN, referrer-policy: strict-origin-when-cross-origin, x-content-type-options: nosniff.
- Absent: strict-transport-security, content-security-policy, permissions-policy, cross-origin-opener-policy.

public/_headers:17-20 says "only the clickjacking header is actually missing". http:// redirects with a 301 but nothing pins HTTPS afterwards.

What a CSP has to allow:
- Third-party script origins in dist: www.googletagmanager.com (79/79 pages) and challenges.cloudflare.com (/contact).
- 8 unique inline executable scripts: 4 shared by every page, /gallery's 22,180 B define:vars script, 2 on /contact, plus the homepage.
- 0 inline on* handlers.
- 238 style="" attributes (158 from Header.astro:25-26, 79 from Header.astro:72) and 22 <style> blocks, so style-src would need 'unsafe-inline'.
- **Fix:** Add under `/*` in public/_headers, and fix the stale comment:
```
Strict-Transport-Security: max-age=31536000
Content-Security-Policy: frame-ancestors 'self'; base-uri 'self'; object-src 'none'; form-action 'self'; upgrade-insecure-requests
Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=()
```
This CSP needs no hashes and cannot break GA4 or Turnstile.

A full script policy would need:
```
script-src 'self' <8 sha256 hashes> https://www.googletagmanager.com https://challenges.cloudflare.com
connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com
img-src 'self' data: https://*.google-analytics.com https://*.googletagmanager.com
frame-src https://challenges.cloudflare.com
style-src 'self' 'unsafe-inline'
```
Trial it as Content-Security-Policy-Report-Only first: editing any inline script changes its hash. Add includeSubDomains/preload only after confirming every subdomain serves HTTPS.

<a id="f83"></a>
#### 83. Contact Function: unhandled fetch errors, silent send failures, CR/LF allowed in subject

`security-contact-function-robustness` · security · **Impact L / Effort S** · verification: adjusted

- **Pages:** /contact
- **Problem:** The enquiry handler is sound on validation and bot checks but brittle on failure. If a network call to Turnstile or Resend fails or returns a non-JSON body, it throws. If Resend rejects a send, the reason is thrown away with no log, so a lapsed API key or sender domain would fail every enquiry without Rob ever knowing. The name field reaches the email subject with only trim(). There is no rate limiting beyond Turnstile.
- **Evidence:** Keep: wrap the verify and send block in try/catch that logs and returns back('?error=1'). On !send.ok, log send.status and the response text, never the visitor's message. Optionally check outcome.hostname. Drop: the no-JS data-loss claim, because Turnstile already makes no-JS submits fail at :55, and the JS path at contact.astro:158-169 shows the error banner, keeps the fields and points to phone/WhatsApp. Also drop the CR/LF fix, which is cosmetic for the reasons above. Add as an owner follow-up: send a test enquiry after each deploy or monthly, since logging alone does not alert anyone.
- **Original evidence (before verifier correction):** - functions/api/contact.ts:56-66: `await fetch(siteverify)` and `await verify.json()` have no try/catch.
- :69-84: the Resend fetch has no try/catch, and `if (!send.ok) return back('?error=1')` discards the error body without logging. A thrown error returns Cloudflare's error page, so a no-JS visitor loses the message. (With JS, contact.astro:166-169 shows the error banner and keeps the fields.)
- :41: name is only `.trim().slice(0,200)` before it goes into `subject` (:79).
- :66: only `success` is checked, not `hostname`.
- **Fix:** - Wrap the verify and send block in `try { ... } catch (e) { console.error(e); return back('?error=1'); }`.
- On `!send.ok`, run `console.error(send.status, await send.text())` before redirecting.
- Use `name.replace(/[\r\n]+/g, ' ')`.
- Optionally require `outcome.hostname === 'heritagejoiners.co.uk'`.
- In the Cloudflare dashboard (no code): enable Workers Logs for the Pages project so the errors persist, and add one free WAF rate-limiting rule on POST /api/contact.
- **Constraint:** Keep the email address in env vars only (CLAUDE.md email rule). Do not log the visitor's message body.

<a id="f84"></a>
#### 84. llms.txt describes 6 retargeted service pages by their old scope

`seo-llms-stale-service-lines` · seo · **Impact L / Effort S** · **needs owner approval** · verification: adjusted

- **Pages:** /llms.txt, /services/cladding-panelling, /services/flooring, /services/finishing, /services/timber-hardwoods, /services/skirting-architrave, /services/outdoor-carpentry
- **Problem:** CLAUDE.md treats AI answer engines as a first-class audience and requires llms.txt to be updated whenever a page is retargeted. Six service one-liners still describe the old scope and leave out the page's primary topic. Wall panelling, one of the two highest-volume terms on the site, is described only as 'cladding'. Separately, the audit snippet in CLAUDE.md always reports the homepage as missing, which teaches people to ignore its output.
- **Evidence:** Evidence is correct as stated. Lower the impact to L: this is rule compliance and hygiene. The pages' own titles, H1s and schema already carry the new targets, so it is not a demonstrated visibility loss. The fix stands: reuse each page's existing meta description, relabel the links to the H1 keyword, and add the trailing slash on line 3 so the audit prints 'llms.txt is up to date'.
- **Original evidence (before verifier correction):** public/llms.txt (identical to dist): :43 '[Cladding & Panelling]…: interior and exterior timber cladding', but the page H1 is 'Wall Panelling…'. :32 '[Flooring]…: timber and engineered flooring; Pergo certified installation', but the H1 is 'Floor Sanding & Wood Flooring…'. :45 '[Finishing]…: preparation, finishing and decoration of joinery', but the title is 'Wood Staining…'. :46 '[Timber & Hardwoods]…: timber selection, hardwoods, oak', but the title is 'Oak Joinery…'. :36 'period profile matching and new trim', but the H1 is 'Skirting Board Fitting…'. :42 'gates, decking, garden structures', but the H1 is 'Wooden Garden Gates…'. Running the CLAUDE.md python audit against dist prints ['/'], because line 3 ends 'Website: https://heritagejoiners.co.uk' with no slash and the regex needs one.
- **Fix:** Replace each of the six one-liners with that page's existing meta description, which is already approved copy, so nothing new is written. Change each link label to the H1 keyword, e.g. '[Wall panelling]', '[Floor sanding & wood flooring]', '[Wood staining & finishing]', '[Oak joinery]'. Change line 3 to 'https://heritagejoiners.co.uk/' so the audit prints 'llms.txt is up to date'.
- **Constraint:** CLAUDE.md requires llms.txt updates on any retarget. It is still a wording change, so the content guide applies (absent here); reusing the approved meta descriptions keeps the risk minimal.

<a id="f85"></a>
#### 85. Weakly linked pages and 3 still-open SEO.md F05 links

`seo-internal-link-gaps` · seo · **Impact L / Effort S** · **needs owner approval** · verification: adjusted

- **Pages:** /blog/loft-room-a-frame-purlin-supports, /case-studies/counting-house/oak-frames-and-joinery, /guides/skirting-architrave-timber-moulding-profiles, /blog/herringbone-kitchen-floor-wakefield, /blog/flat-roof-repair-wakefield, /services/first-fix-carpentry, /services/maintenance-repairs
- **Problem:** Several pages are reachable only from their hub or parent. The newest loft post has no link from any service page and no town tag. Three links listed in SEO.md §5 F05 were never added. CLAUDE.md says to link related pages both ways.
- **Evidence:** Note in the evidence that F05's headline items (all seven area grids→/services/bespoke-joinery, /services/kitchens→kitchen post, /services/timber-repair→beam case study) are now implemented. Only SEO.md's three 'optional' links remain open, alongside the new gaps. Impact L: these pages are discoverable via their hubs and the sitemap, and the linking adds context rather than fixing orphan pages. The areas tag still needs Rob to confirm the town.
- **Original evidence (before verifier correction):** Inbound links from <main> content (excluding /sitemap), counted from the dist HTML: /blog/loft-room-a-frame-purlin-supports has 1 (/blog only). /case-studies/counting-house/oak-frames-and-joinery has 1 (its parent only), while its siblings oak-front-door and oak-staircases have 4 each. /guides/skirting-architrave-timber-moulding-profiles has 2 (/guides and /services/skirting-architrave); it links to /guides/standard-door-sizes but nothing links back, and /services/second-fix-carpentry does not link to it. /services/flooring links the hallway herringbone post but not /blog/herringbone-kitchen-floor-wakefield. Still open from F05 (each grep count 0): flat-roof-repair-wakefield.md → /areas/wakefield; services/first-fix-carpentry.astro → /services/roofing-carpentry; services/maintenance-repairs.astro → /services/doors. loft-room-a-frame-purlin-supports.md has no `areas:` frontmatter and names no town, although it is a real job; CLAUDE.md requires job posts to be tagged with their town.
- **Fix:** Add one contextual sentence link at each point: /services/extensions-conversions (or /services/roofing-carpentry) and /blog/which-type-of-loft-conversion → the A-frame post; /services/bespoke-joinery or /services/timber-hardwoods → oak-frames-and-joinery; /guides/standard-door-sizes and /services/second-fix-carpentry → the mouldings guide; /services/flooring → the herringbone kitchen post; plus the 3 F05 links. Ask Rob which town the A-frame job was in and add `areas: ["<town>"]`. No new sections or components are needed.
- **Constraint:** Anchor sentences are copy, so they must be checked against PRIVATE/content-guide.md (absent). The `areas` tag must be the real town per CLAUDE.md, never a guessed one.

<a id="f86"></a>
#### 86. Article schema uses a separate anonymous Organization; case studies still use the placeholder image

`seo-schema-article-entity` · seo · **Impact L / Effort S** · **needs owner approval** · verification: adjusted

- **Pages:** /guides/standard-door-sizes, /guides/skirting-architrave-timber-moulding-profiles, /guides/loft-conversion-building-regulations, /guides/loft-conversion-planning-permission, /case-studies/counting-house, /case-studies/counting-house/beam-repair-and-restoration, /case-studies/counting-house/oak-frames-and-joinery, /case-studies/counting-house/oak-front-door, /case-studies/counting-house/oak-staircases, /case-studies/dunster-windows, /repair-or-replace
- **Problem:** On 11 pages the Article's author and publisher are a second, anonymous 'Heritage Joiners' Organization with no @id, separate from the #localbusiness entity defined on the same page. Blog posts get this right (Rob as author, publisher by @id). The Building Regulations and planning guides are the pages answer engines are most likely to cite, and they carry neither a named author nor a modified date. The case-study Articles still use the placeholder social card and have no description, so SEO.md §6 F07 is still open.
- **Evidence:** Evidence correct. Lower the impact to L: this is entity-graph tidiness and a more specific case-study image, not a validity error. Google accepts an Organization author, and no rich result here depends on the change. Keep the fix: publisher becomes {'@id': `${url}/#localbusiness`}, and CaseStudyLayout passes description plus a real image. A Rob Person author still needs his confirmation, and dateModified should wait for F08.
- **Original evidence (before verifier correction):** src/components/schema/Article.astro:32-41 defaults author and publisher to {'@type':'Organization', name, url} with no @id, giving 22 Organization nodes across 11 pages alongside HomeAndConstructionBusiness @id https://heritagejoiners.co.uk/#localbusiness. src/components/schema/BlogPosting.astro uses Person 'Rob' plus publisher {'@id': …/#localbusiness}. src/layouts/CaseStudyLayout.astro:38 `<ArticleSchema {...articleProps} />` passes neither description nor ogImage, so all 6 case-study Articles have image /images/heritage-joiners-social-card-v2.jpg even though their og:image is a real photo. dateModified is absent from 31/31 Article and BlogPosting nodes. src/pages/repair-or-replace.astro:76-81 has no datePublished, and the five Counting House pages all say 2024-01-01 (unverified, per F07).
- **Fix:** Article.astro: replace the publisher object with {'@id': `${url}/#localbusiness`} and make the default author the same Rob Person used in BlogPosting.astro. This deletes code and needs no new component. CaseStudyLayout.astro:38: pass description={description} and image={articleProps.image ?? new URL(ogImage, url).href}. Optionally add dateModified from src/data/lastmod.json, which is still mtime-based (SEO.md F08), so use it only once Rob is happy those dates reflect real edits. Validate with the Rich Results Test afterwards.
- **Constraint:** Crediting the guides to Rob is an authorship claim he must confirm. No protected files are touched (Article.astro and CaseStudyLayout.astro are not on the never-edit list). Do not change the 2024-01-01 dates without evidence.

<a id="f87"></a>
#### 87. All 26 Service nodes use the placeholder image and category-label names

`seo-schema-service-cleanup` · seo · **Impact L / Effort S** · verification: confirmed

- **Pages:** /services/doors, /services/windows, /services/finishing, /services/cladding-panelling, /services/timber-hardwoods, /services/flooring, /services/kitchens, /services/outdoor-carpentry, /services/skirting-architrave, /services/maintenance-repairs, /services/woodworm-treatment, /services/roofing-carpentry
- **Problem:** Each service page sets a real hero photo as its ogImage, but the Service JSON-LD still points at the generic social card on all 26 pages. The Service name is an internal category label, not the service the page sells. The Service node still emits priceRange, which schema.org defines for LocalBusiness, not Service (SEO.md §6 F16, still open). It also re-types the #localbusiness node as plain LocalBusiness. Organization.astro is dead code.
- **Evidence:** src/layouts/ServiceLayout.astro:40-41 passes ogImage to BaseLayout, but <ServiceSchema> receives only schemaProps, so src/components/schema/Service.astro:35 falls back to heritage-joiners-social-card-v2.jpg on 26/26 pages. Name mismatches: finishing.astro:45 serviceName="Finishing & Specialist" (H1 'Wood Staining…'); timber-hardwoods.astro:50 "Timber & Hardwoods" (H1 'Oak Joinery…'); cladding-panelling.astro:45 "Cladding & Panelling" (H1 'Wall Panelling…'); windows.astro:47 "Windows" (H1 'Sash Window Repair…'); doors.astro:65 "Doors". Service.astro:52 priceRange '££'; :38-43 provider {'@id':…/#localbusiness, '@type':'LocalBusiness', name, url}. No page passes schema="organization", so Organization.astro (rendered only by BaseLayout.astro:131) never renders.
- **Fix:** ServiceLayout.astro:41: pass image={ogImage ? new URL(ogImage, url).href : undefined} to ServiceSchema. In Service.astro, delete line 52 (priceRange) and reduce provider to {'@id': `${providerUrl}/#localbusiness`}. On each page, set serviceName to the H1's primary keyword; it is only used in schema, so nothing visible changes. Optional: delete Organization.astro together with the import at BaseLayout.astro:12 and line 131.
- **Constraint:** The main fix touches only ServiceLayout, Service.astro and a prop on each page, none of them protected. The optional Organization.astro removal edits BaseLayout.astro, which CLAUDE.md protects, so ask Rob first. Do not add Offers or numeric prices to satisfy a validator.

<a id="f88"></a>
#### 88. og:image size hardcoded at 1200x630 on every page; 11 share images are portrait

`seo-og-image-dims` · seo · **Impact L / Effort S** · **needs owner approval** · verification: confirmed

- **Pages:** sitewide
- **Problem:** BaseLayout declares 1200x630 for every share image, but only 12 of 79 routes really use a 1200x630 image (the default card). Eleven routes use portrait photos, which Facebook, WhatsApp and X crop to a thin 1.91:1 strip in summary_large_image previews, typically the blog job posts Rob is most likely to share. og:type is 'website' on all 20 posts and the guides. SEO.md §6 F11 is still open.
- **Evidence:** src/layouts/BaseLayout.astro:110-111 og:image:width 1200 / og:image:height 630, and :104 og:type website. Real sizes (sips): /blog/bespoke-ledged-and-braced-garden-gate 1080x1920; /blog/herringbone-kitchen-floor-wakefield, /blog/herringbone-laminate-flooring-hallway, /blog/made-to-measure-side-gate-knottingley and /blog/rotten-timber-window-sill-repair-pontefract 1080x1920; /blog/oak-internal-doors-fitted-normanton 2160x3840; /gallery 619x1100; /about 748x1000; /blog/external-timber-cladding-castleford 1080x1440; /case-studies/counting-house/beam-repair-and-restoration 800x1067; /case-studies/counting-house/oak-frames-and-joinery 1080x1619; /services/windows 2880x1440. 67/79 og:images are WebP. The largest, /case-studies/dunster-windows, is 530,924 bytes.
- **Fix:** Delete BaseLayout.astro lines 110-111; platforms then read the real dimensions. This is the smallest correct change. For the 11 portrait routes, set ogImage (frontmatter or prop) to an existing landscape photo from the same post or page, choosing a different existing file without touching any image. Optionally emit og:type 'article' on blog posts. Check a few URLs in the Facebook Sharing Debugger afterwards.
- **Constraint:** BaseLayout.astro is protected ('never edit … the structure of BaseLayout.astro'). Deleting two meta lines is arguably not structural, but ask Rob. Never resize or re-encode images; only swap which existing file is referenced.

<a id="f89"></a>
#### 89. Only 3 of 23 'over 60 chars' titles actually truncate; /about repeats the brand

`seo-title-overflow` · seo · **Impact L / Effort S** · **needs owner approval** · verification: confirmed

- **Pages:** /blog/bathroom-wall-panels-doncaster, /services/dormer-loft-conversions, /blog/timber-window-repair-and-restoration-west-yorkshire, /about, /services/outdoor-carpentry, /services/skirting-architrave
- **Problem:** Measured at Google's desktop title font, 20 of the 23 titles over 60 characters fit within ~600px, so the character count overstates the problem. Three overflow, and in each only the brand suffix is cut; the keyword and towns stay visible. /about shows 'Heritage Joiners' twice in the SERP. SEO.md F09 is still open for outdoor-carpentry (title 'Outdoor Carpentry…', H1 'Wooden Garden Gates…') and skirting-architrave (title 'Skirting & Architrave…', H1 'Skirting Board Fitting…').
- **Evidence:** Canvas measureText at 20px Arial, suffix included: timber-window post 671px / 73ch; bathroom-wall-panels-doncaster 626px / 70ch; dormer-loft-conversions 614px / 68ch. The next widest is velux at 596px, which fits. The keyword-and-town parts of the three overflowing titles are 509, 464 and 452px. src/content/blog/bathroom-wall-panels-doncaster.md:2 'Fitting Bathroom Wall Panels in a Doncaster Ensuite'. src/pages/about.astro:13 title="About Heritage Joiners", rendered as 'About Heritage Joiners | Heritage Joiners'.
- **Fix:** Leave the 20 that fit. Bathroom post: 'Bathroom Wall Panels Fitted in Doncaster' (532px / 59ch with suffix; this also changes the H1). Dormer: leave it, since only 'Joiners' is cut, or use 'Dormer Loft Conversion, Pontefract & Wakefield' (588px, both towns kept). Timber-window post: see seo-cannibal-timber-window-post. /about: something like 'About Rob, Joiner in Pontefract' (440px). Revisit outdoor and skirting titles only with Search Console data, as SEO.md advises.
- **Constraint:** Never drop a town to shorten a title (CLAUDE.md); none of the proposals does. Titles are copy and keyword targets, so check them against the absent PRIVATE content guide and keyword strategy.

<a id="f90"></a>
#### 90. LocalBusiness schema doesn't link the Google Business Profile the site already uses

`seo-localbusiness-gbp-link` · seo · **Impact L / Effort S** · **needs owner approval** · verification: adjusted

- **Pages:** sitewide, /reviews
- **Problem:** The business entity's sameAs lists only Facebook. The Google Business Profile, the source of the six reviews on /reviews and the profile Google's AI results draw on, is not connected to the site's #localbusiness entity, although its URLs are already hardcoded in reviews.astro.
- **Evidence:** /reviews currently shows 11 Google reviews (reviews.astro, 11 entries with source: 'Google'), not six. Everything else stands: LocalBusiness.astro:15 sameAs → ['https://www.facebook.com/heritagejoiners/'] only, reviews.astro:12-13 hardcodes g.page/r/CfrLE3bpw7zmEBM and place_id ChIJpQJcXBn4m4kR-ssTdunDvOY (both CID 16626379331820833786). Frame the benefit as minor entity corroboration plus moving the hardcoded URLs into siteConfig.
- **Original evidence (before verifier correction):** src/components/schema/LocalBusiness.astro:15 builds sameAs from social.facebook, social.linkedin and social.instagram; src/config/site.ts:63-67 has linkedin '' and instagram ''. src/pages/reviews.astro:12-13 hardcodes 'https://g.page/r/CfrLE3bpw7zmEBM/review' and 'https://www.google.com/maps/place/?q=place_id:ChIJpQJcXBn4m4kR-ssTdunDvOY'. Both decode to the same profile CID, 16626379331820833786.
- **Fix:** Add a googleBusiness Maps URL to siteConfig.social. Have LocalBusiness.astro emit it as hasMap (and/or add it to sameAs), and have reviews.astro read both Google URLs from siteConfig instead of hardcoding them. Rob confirms the canonical Maps URL for his profile.
- **Constraint:** CLAUDE.md: contact details and socials are read from src/config/site.ts and never hardcoded, which reviews.astro currently breaks. Never add email to siteConfig or schema.

<a id="f91"></a>
#### 91. Door cluster: 'door hanging' and 'cost to hang a door' are each targeted by 3 pages; only one gives an answer

`cannibal-door-hanging-and-door-cost` · seo · **Impact L / Effort S** · **needs owner approval** · verification: adjusted

- **Pages:** /services/doors, /services/internal-door-fitting, /services/second-fix-carpentry, /services/door-fitting-costs, /services/maintenance-repairs
- **Problem:** Since the internal, external and costs door pages were added (all after SEO.md), the doors hub still aims at the same queries as its children. (1) 'door hanging' is in the doors page's title, H1 and eyebrow. It is also in /services/internal-door-fitting's meta description, schema description, eyebrow, first H2 and CTA H2. And it is in /services/second-fix-carpentry's meta and H2. The internal-door page is the closer match for that search, so the two URLs compete. (2) 'front door installation cost' and 'cost to hang a door' are targeted by a doors FAQ whose answer is just a list of search phrases, and by a second-fix sentence written the same way. Meanwhile /services/door-fitting-costs answers both with Rob's approved figures. A visitor who lands on the doors FAQ gets no number, even though one exists one click away. (3) The doors hub also repeats each child page in a 10-item list ('Internal door fitting and door hanging', 'External door fitting and front door installation', 'Fire door installation and adjustment').
- **Evidence:** Treat 'door hanging' ownership as an open question for Rob, not a confirmed problem. SEO.md §8 found no cannibalisation and rated doors/second-fix Low, and no query data exists. Actionable now: (1) doors.astro:19-21 and maintenance-repairs.astro:19-21 are keyword-list 'cost' FAQs that give no answer (same pattern as SEO.md F01, but these pages are not in its table). Delete them or replace them with a plain sentence linking /services/door-fitting-costs, with no figures, because prices are allowed only on that page. (2) Delete second-fix-carpentry.astro:107 or swap it for that link. (3) Optionally trim doors.astro:48-59 items that duplicate child pages. Do not retarget titles, H1s or eyebrows without Rob and keyword-strategy.md.
- **Original evidence (before verifier correction):** doors.astro:63/88 title/H1 "Door Hanging in Pontefract…". internal-door-fitting.astro:16 and 65 "Internal door fitting and door hanging across…", :86 eyebrow "Door hanging and internal doors", :101 H2 "Door hanging and internal door installation", :231 H2 "Need doors hanging?". second-fix-carpentry.astro:44 meta "…including door hanging…", :93 H2 "Door hanging and finishing detail". doors.astro:19-21 FAQ "How much does front door installation cost?" with the answer "Front door installation cost, interior door installation cost, and the cost to hang a door all depend on…". second-fix-carpentry.astro:107 "If you are weighing up the cost to hang a door or interior door installation cost, the frame condition…". door-fitting-costs.astro:23 FAQ "How much does it cost to hang a door?" gives "from around £60 a door". maintenance-repairs FAQ "Door repair cost, lock replacement cost, and front door lock replacement cost all depend on…". doors.astro:49 list item duplicates the child page. This is the same keyword-list FAQ pattern as SEO.md F01, but doors and maintenance-repairs are not in that table.
- **Fix:** Do the deletions first. Remove the doors.astro:19-21 FAQ, which also removes it from the FAQPage schema; the costs card on the same page already links to the answer. Delete the second-fix-carpentry.astro:107 sentence or replace it with a plain link to door-fitting-costs. Cut the doors.astro:47-58 list down to the items no child page owns (frames and linings, ironmongery, bespoke doors). Then Rob decides which single URL owns 'door hanging': either the doors hub keeps it and internal-door-fitting drops it from its meta, eyebrow, first H2 and CTA, or the hub becomes a general 'door fitting' page and the internal page takes 'door hanging'. Rewrite the maintenance-repairs cost FAQ in plain words.
- **Constraint:** doors.astro is the CLAUDE.md exemplar for all service pages. Primary keywords come from PRIVATE/SEO/keyword-strategy.md, which is not in this clone. Copy edits must be checked against PRIVATE/content-guide.md. No prices may be added outside /services/door-fitting-costs, so link to that page rather than quoting figures.

<a id="f92"></a>
#### 92. Staircases page still targets banister terms that /services/banister-replacement now owns

`cannibal-staircases-banister-residue` · seo · **Impact L / Effort S** · **needs owner approval** · verification: adjusted

- **Pages:** /services/staircases, /services/banister-replacement
- **Problem:** The split is mostly clean: 8-gram overlap is only 4.0%/3.3%, and staircases sends balustrade enquiries to the banister page. Some overlap remains, though. Staircases' meta description leads with banister terms. Its scope list repeats four balustrade items, one of them identical to a banister H2. It keeps a black-metal-spindles FAQ that duplicates the banister FAQ, and its own answer ends "See banister replacement for the detail". Both pages describe the same Wakefield job in almost the same words.
- **Evidence:** staircases.astro:75 meta leads with 'Staircase renovation and refurbishment…'. No meta change is needed. The remaining real duplication is the spindles FAQ (staircases.astro:30, which already defers to the banister page) and the Wakefield job told twice in near-identical words (staircases.astro:131 vs banister-replacement.astro:114). Fix: delete the staircases spindles FAQ and cut the staircases Wakefield paragraph to one sentence plus a link. Leave the scope list and meta alone unless Rob wants them changed.
- **Original evidence (before verifier correction):** staircases.astro:75 meta "Staircase renovation and refurbishment… Oak handrails, metal spindles, newel cladding and stair repair.". staircases.astro:61-65 list "Oak handrail and banister replacement", "Metal stair spindles, black spindles and oak spindles", "Oak newel posts and oak newel post cladding" (identical to the banister-replacement.astro:211 H2), "Landing balustrades and stairwell guarding" (identical to banister-replacement.astro:56). FAQ staircases.astro:30 "Can you fit black metal spindles to an oak staircase?" vs banister "Can you put black metal spindles on an oak handrail?". Wakefield job: staircases.astro:131 "A large staircase over three floors in Wakefield… oak newel posts, oak handrails and black metal spindles, carried up every flight and round each landing" vs banister-replacement.astro:114 "A large staircase over three floors in Wakefield, given a new balustrade of oak newel posts, oak handrails and black metal spindles, carried up every flight and round each landing…".
- **Fix:** Delete the staircases spindles FAQ, since its answer already points to the banister page. Collapse the four balustrade bullets into one 'Banister replacement' link. Reword the staircases meta description to lead with renovation, oak tread and riser cladding, and stair repair. On staircases, keep the Wakefield job to one sentence plus a link to the banister page, where it is written up in full.
- **Constraint:** Commit c2b5e9c deliberately retargeted staircases to 'staircase renovation'. Keywords come from PRIVATE/SEO/keyword-strategy.md and copy from PRIVATE/content-guide.md; neither is in this clone.

<a id="f93"></a>
#### 93. Schema publishes a full postcode and pinpoint geo for a sole trader that the visible pages never show; check against the Google Business Profile

`seo-schema-full-postcode-and-geo` · seo · **Impact L / Effort S** · **needs owner approval** · verification: critic-new

- **Pages:** sitewide
- **Problem:** Every page's LocalBusiness JSON-LD gives postalCode 'WF7 7LH' and a 4-decimal latitude/longitude, but the visible footer and llms.txt say only 'Ackworth, Pontefract' / 'WF7'. If the Google Business Profile is set up as a service-area business with the address hidden, as most sole-trader joiners do for a home base, the schema publishes the location the profile hides, and the two NAP records disagree. If the profile does show the address, the visible site should match it. It could not be verified here because the GBP is not accessible.
- **Evidence:** src/config/site.ts: postcode 'WF7 7LH', geo 53.6492 / -1.2806. src/components/schema/LocalBusiness.astro:31 `postalCode: address.postcode`. 'WF7 7LH' appears in 77 dist pages, only inside JSON-LD. Footer.astro:74 renders address.full = 'Ackworth, Pontefract, West Yorkshire'. llms.txt: 'Ackworth, Pontefract, West Yorkshire, WF7'.
- **Fix:** Rob checks how the GBP lists the business. If the address is hidden, set postcode to 'WF7' (outward code only) and round geo to 2 decimals in site.ts, which is the single source. If it is shown, leave the schema as it is.
- **Constraint:** Contact details must come from src/config/site.ts (they do). This is a privacy and NAP decision for Rob.

<a id="f94"></a>
#### 94. Dead components and config, including an unused pricing block with £ figures

`hygiene-dead-components-and-config` · hygiene · **Impact L / Effort S** · verification: adjusted

- **Pages:** sitewide
- **Problem:** Several source files and config keys feed nothing. One of them, PricingAnchor, is a ready-made section full of unverified £ prices that breaks the no-prices rule the moment anyone imports it. The Plausible scaffolding adds 534 attributes to the built HTML that no analytics reads, while GA4 (the live analytics) records no phone-click event.
- **Evidence:** Split the work into two parts.
(1) No approval needed: delete PricingAnchor.astro (it removes a latent breach of the no-prices rule) and Organization.astro, plus its import, the 'organization' branch and the union member in BaseLayout. Also fix the two stale comments in site.ts (:21-24 and :43).
(2) Needs Rob's decision, because site.ts:4 says empty values are intentional placeholders: the Plausible switch (site.ts:70-72, BaseLayout.astro:120-127) and the three data-plausible-event attributes (PhoneLink.astro:46, WhatsAppCTA.astro:40,53), plus the company.registrationNumber/vatNumber placeholders. Those two keys are read nowhere, so they should either be wired into schema or deleted.
The GA4 point stands: WhatsApp (wa.me) clicks can become a key event in GA4 admin with no code, while tel: clicks stay untracked unless a gtag event is added.
- **Original evidence (before verifier correction):** - src/components/sections/PricingAnchor.astro: 0 imports anywhere. It contains 5 £ figures (e.g. "£2,500–£4,000", "£350–£800", a "£6,000–£11,000" savings claim) plus unsourced claims. It also keeps 6 otherwise-unused utilities in the CSS (items-end, max-w-6xl, lg:p-12, -top-4, border-2, border-patina/30).
- src/components/schema/Organization.astro, imported at BaseLayout.astro:12 and used at :131: no page passes schema="organization" (only schema="none", at privacy-policy.astro:28 and facebook-data-deletion.astro:22), and nothing references its #organization @id.
- Plausible: site.ts:70 has `plausible: { domain: '' }`, so BaseLayout.astro:120-127 never renders. Yet PhoneLink.astro:46 and WhatsAppCTA.astro:40,53 emit data-plausible-event, which produces 534 dead attributes in dist (346 phone-click, 188 whatsapp-click). There is no gtag('event') call anywhere in src.
- siteConfig keys with 0 references: company.registrationNumber and company.vatNumber (site.ts:87-88), addressFull (:46), whatsapp.display (:18).
- Stale comments: site.ts:21-24 says siteConfig ships to the browser via WhatsAppCTA (no client components exist); site.ts:43 says "email is above".
- .card-base, .btn-primary and .btn-secondary (components.css) and .font-ui (typography.css) have 0 uses in markup.
- **Fix:** - Delete PricingAnchor.astro and Organization.astro, plus the import, the 'organization' branch and the union member in BaseLayout's Props.
- Delete the Plausible block (BaseLayout.astro:120-127), the `plausible` key and the three data-plausible-event attributes.
- If Rob wants WhatsApp/phone enquiries counted, mark the outbound wa.me click as a key event in the GA4 admin (enhanced measurement already logs outbound clicks; no code needed). Note that tel: clicks stay untracked.
- Remove the four unused siteConfig keys and the two stale comments.
- Leave the dead rules in components.css/typography.css for an approved pass; they are protected and only about 1 KB gzip.
- **Constraint:** Deleting PricingAnchor removes a latent breach of the no-prices rule (CLAUDE.md allows £ only on /services/loft-conversion-costs and /services/door-fitting-costs). The BaseLayout edits remove dead head lines only and do not change its structure.
- **Also reported as** `dup-dead-pricinganchor-component` (dupes): Unused PricingAnchor component holds repair and replacement £ prices that the site forbids. `grep -rln PricingAnchor src` matches only the file itself. PricingAnchor.astro:37 "£2,500–£4,000", :41 "£1,200–£2,500", :73 "£350–£800", and the savings line "£6,000–£11,000". Its header comment reads "The most powerful conversion tool on the site".

<a id="f95"></a>
#### 95. React, react-dom, lucide-react and @astrojs/react installed but unused and unregistered

`hygiene-unused-react-dependencies` · hygiene · **Impact L / Effort S** · verification: confirmed

- **Pages:** sitewide
- **Problem:** package.json still carries the full React toolchain from an old island that was replaced with plain HTML. None of it is imported or registered, but every Cloudflare Pages build installs it and it widens the dependency/audit surface.
- **Evidence:** - package.json dependencies include @astrojs/react ^7.1.0, react ^19.2.5, react-dom ^19.2.5, lucide-react ^1.11.0, @types/react ^19.2.14 and @types/react-dom ^19.2.3.
- `grep -rniE "react|lucide|jsx|client:" src functions scripts astro.config.mjs` finds only a comment at src/components/ui/WhatsAppCTA.astro:4 ("replaces the old React island").
- There are no .tsx/.jsx files. astro.config.mjs registers only `integrations: [sitemap(...)]`.
- tsconfig.json still sets "jsx": "react-jsx" and "jsxImportSource": "react".
- Walking the package-lock graph: removing these 6 drops 9 packages (also @vitejs/plugin-react, scheduler, csstype), about 39.3 MB of node_modules. lucide-react alone is 38 MB on disk.
- No .js files in dist/_astro, so 0 bytes reach visitors.
- SEO.md §11 saw this but scoped it out ("removing packages is outside this audit").
- **Fix:** Run `npm uninstall @astrojs/react react react-dom lucide-react @types/react @types/react-dom` and delete the two jsx compilerOptions from tsconfig.json. Then run `npm run build` and diff dist against the current build; the HTML and CSS should be byte-identical.
- **Constraint:** Aligns with CLAUDE.md: "No React, no client frameworks" and "No new JS libraries". It only removes packages.

<a id="f96"></a>
#### 96. Inter is declared site-wide but only ever loads to draw three lightbox arrows

`hygiene-inter-font-unused` · hygiene · **Impact L / Effort S** · **needs owner approval** · verification: confirmed

- **Pages:** sitewide, /gallery
- **Problem:** Inter is imported, declared in 7 @font-face rules and shipped as 14 files, but no page text uses it. Its only consumer is the unlayered `button{font-family:var(--font-ui)}` rule. Opening the gallery lightbox downloads 24 KB of Inter just to render ×, ‹ and ›.
- **Evidence:** - typography.css:4 `@import "@fontsource/inter/500.css"` produces 7 @font-face rules (2,242 B of the CSS, 647 B gzip) and 14 files in dist/_astro (224,024 B).
- axe.json: all 158 runs fetched exactly 3 fonts totalling 76,816 B. That is Fraunces latin 36,620 + Source Serif 4 latin 20,088 + Libre Baskerville latin 20,108; Inter is never fetched.
- Chrome on /gallery: clicking a tile fetched inter-latin-500-normal.woff2 (24,272 B), and .lb-close computed `font-family: Inter`.
- The contact submit is the only text button, and it overrides the font with .font-display.
- `.font-ui` has 0 uses.
- **Fix:** Remove the Inter import (typography.css:4), `--font-ui` (tokens.css:20), `.font-ui` (typography.css:57-63) and `font-family: var(--font-ui)` (components.css:145). Then `npm uninstall @fontsource/inter` and update CLAUDE.md's font list. The lightbox glyphs fall back to the body serif.
- **Constraint:** Touches the protected tokens.css, typography.css and components.css. CLAUDE.md lists Inter as one of the site's four fonts.

<a id="f97"></a>
#### 97. 17 images (1.34 MB) in public/ are deployed but referenced by nothing

`hygiene-unreferenced-public-images` · hygiene · **Impact L / Effort S** · **needs owner approval** · verification: confirmed

- **Pages:** sitewide
- **Problem:** These photos are copied into every deploy but no page, CSS file, sitemap, llms.txt or the web manifest references them. Most look like superseded homepage hero/carousel variants and blog photos that were dropped from their posts.
- **Evidence:** Every public/ file was compared against all dist .html/.css/.xml/.txt/.webmanifest: 17 of 299 files are unreferenced, 1,335,646 B in total. The largest:
- images/homepage/bespoke-oak-kitchen-pontefract.webp (143,592 B) plus its -1200 (96,730 B) and -800 (50,924 B) variants
- images/homepage/listed-timber-splice-repair-yorkshire.webp (142,636 B)
- images/services/kitchens/bespoke-oak-kitchen-fitted-pontefract.webp (121,322 B)
- images/services/extensions-conversions/hipped-roof-extension-carpentry-yorkshire.webp (116,356 B)
- images/blog/flat-roof-wakefield/08-new-6x2-flat-roof-joists-installed.webp and 09-flat-roof-insulation-between-new-joists.webp
- 3 images in images/blog/stud-partition/
- images/homepage/service-windows.webp and service-doors.webp
- images/gallery/splice-repair.webp
- images/homepage/heritage-oak-door-restoration-yorkshire.webp with its -1200 and -800 variants

linkinator found 0 broken links, so nothing live depends on them.
- **Fix:** Show Rob the list. Delete the files he does not intend to reuse soon; keep any earmarked for an upcoming post. This is deletion only; no code changes.
- **Constraint:** These are Rob's processed photos (CLAUDE.md image pipeline), so he should confirm before deletion.

<a id="f98"></a>
#### 98. Root clutter and stale or contradictory agent docs (icon-pack, guide.md, duplicate AGENTS.md)

`hygiene-repo-clutter-and-stale-docs` · hygiene · **Impact L / Effort S** · **needs owner approval** · verification: confirmed

- **Pages:** sitewide
- **Problem:** The repo root holds 4.9 MB of source artwork and a finished work order whose rules now contradict CLAUDE.md. The agent instructions exist twice as separate files. CLAUDE.md itself states three facts that are no longer true. None of this ships, but these files steer every future edit, and a stale rule can make an agent undo approved work.
- **Evidence:** - icon-pack/ (4.9 MB: six 0.79-1.01 MB PNGs, a 23 KB .zip duplicating the heritage_joiners_transparent_icon_pack/ folder beside it, and a README) is in .git/index and outside public/. Its web copies already live in public/images/benefits and public/images/icons.
- guide.md (16,747 B) is the completed Codex brief for /guides (4 guides are now live). guide.md:20 says "No prices. No £ figures anywhere. grep -rE \"£[0-9]\" dist must return zero", but CLAUDE.md approves £ on two pages, both present in dist.
- AGENTS.md and CLAUDE.md are byte-identical (23,791 B each; cmp reports no difference) and both are tracked.
- CLAUDE.md:122 says "Area pages currently showing the section: wakefield only", but all 8 area pages import RecentWorkInArea (src/pages/areas/*.astro:7).
- CLAUDE.md:14 says the email "lives base64-encoded in EmailLink.astro only", but EmailLink.astro:13 holds the plaintext literal and encodes it at build time. dist is clean. Still open from SEO.md F17.
- CLAUDE.md:18 lists Inter, which is unused.
- .idea/ is untracked and not in .gitignore (session git status: `?? .idea/`).
- **Fix:** - Move icon-pack/ and guide.md into PRIVATE/ (already gitignored), or delete them.
- Replace AGENTS.md with a symlink: `ln -sf CLAUDE.md AGENTS.md`.
- Correct CLAUDE.md lines 14, 18 and 122.
- In EmailLink.astro, store the base64 string literally instead of encoding a plaintext literal, so the source obeys the stated rule.
- Add `.idea/` to .gitignore.
- Rob commits the result.
- **Constraint:** CLAUDE.md is the owner's binding config. guide.md and icon-pack belong to the owner. Do not copy anything from PRIVATE/ into the site when moving files there.

<a id="f99"></a>
#### 99. html-validate: only 3 of 13 rule types (243 of 1,233 messages) are worth a fix

`hygiene-html-validate-fixables` · hygiene · **Impact L / Effort S** · verification: adjusted

- **Pages:** /gallery, /contact, sitewide
- **Problem:** Most of the 1,233 html-validate messages are stylistic and harmless, and should not drive work. Three trace to single lines in shared components and are trivial to fix.
- **Evidence:** no-dup-class (80 = 79 headers + 1 contact): Header.astro:112 and contact.astro:187 pass `class="w-full justify-center"` to PhoneLink variant="primary", whose base classes at PhoneLink.astro:20 already include justify-center. Pass `class="w-full"` at both. The other two fixes are unchanged: remove src="" at gallery.astro:255 and add type="button" to #mobile-menu-open and #mobile-menu-close (Header.astro:41, 84). No user-visible effect; validator hygiene only.
- **Original evidence (before verifier correction):** Breakdown across 79 files: tel-non-breaking 346, no-inline-style 238, unique-landmark 158, no-implicit-button-type 158, void-style 134, no-raw-characters 81, no-dup-class 80, valid-id 14, aria-label-misuse 13, element-required-attributes 4, long-title 4, presentation-role-style 2, attribute-allowed-values 1.

Worth fixing:
- attribute-allowed-values: gallery.astro:255 `<img id="lb-img" src="" alt="" />`.
- no-dup-class (80): Header.astro:112 and contact.astro:187 pass `class="w-full justify-center"` into WhatsAppCTA and PhoneLink, whose base classes already include justify-center (WhatsAppCTA.astro:54, PhoneLink.astro:20-21).
- no-implicit-button-type (158): #mobile-menu-open and #mobile-menu-close in Header.astro have no type.

Not worth fixing:
- void-style: `<img />` in the blog markdown is valid HTML5.
- valid-id: digit-leading heading ids in how-to-build-a-stud-partition-wall are valid HTML5.
- long-title: titles are kept long to retain all three towns.
- element-required-attributes: the homepage carousel's deliberate data-src slides (SEO.md F14).

unique-landmark (two unlabelled <nav> in Header) and aria-label-misuse (aria-label on star-rating <span>s, reviews.astro:183 and two case studies) are for the accessibility review.
- **Fix:** Remove `src=""` from #lb-img. Pass `class="w-full"` only at Header.astro:112 and contact.astro:187. Add `type="button"` to the two mobile-menu buttons. Ignore the remaining rules.
- **Constraint:** Do not shorten the 4 long titles to satisfy long-title. CLAUDE.md forbids dropping a town from a title.

<a id="f100"></a>
#### 100. The same 18-link service grid is hand-copied into 8 area pages and has drifted; new service pages are missing

`dup-area-service-grid-drift` · hygiene · **Impact L / Effort S** · verification: adjusted

- **Pages:** /areas/castleford, /areas/featherstone, /areas/knottingley, /areas/leeds, /areas/normanton, /areas/pontefract, /areas/wakefield, /areas/yorkshire
- **Problem:** Each area page hard-codes its own list of service anchors (featherstone.astro:75-92 is 18 near-identical <a> lines). The copies have diverged. Normanton links 20 services (it has internal and external door fitting added), Yorkshire links 15, and the other six link 18. None links /services/banister-replacement, the three loft-type pages or the two cost pages, even though the area exemplar pattern is 'links to all service pages'. This 36-word grid is the single biggest source of verbatim repeated text on the area pages.
- **Evidence:** Six pages share an identical 18-link grid. Yorkshire (15, 'Representative services across Yorkshire') and Normanton (+internal/external door fitting) differ on purpose. Fix: extract the 18-link default into one shared array (site.ts or reuse Footer serviceLinks), with optional per-page extras or overrides for Normanton and Yorkshire. Adding banister-replacement or loft-type pages to the grid is a visible content change and needs Rob's approval.
- **Original evidence (before verifier correction):** grep counts of distinct /services/ hrefs: castleford 18, featherstone 18, knottingley 18, leeds 18, normanton 20, pontefract 18, wakefield 18, yorkshire 15. There are 27 .astro files in src/pages/services, which is 26 services plus the index. The grid paragraph cluster appears verbatim on 6 area routes (para_exact_near).
- **Fix:** Move the list into one shared array in src/config/site.ts or the existing footer serviceLinks, and map over it in each area page. That deletes about 140 duplicated lines across 8 files, and the grid then stays in step whenever a service page is added. Which services go in it is Rob's call.
- **Constraint:** This is a markup refactor and changes no visual pattern. CLAUDE.md area pattern: "links to all service pages". Do not edit tokens, typography or components CSS.

<a id="f101"></a>
#### 101. Google Analytics cookies run on every page with no consent or opt-out control; the policy just says 'block cookies in your browser'

`hygiene-privacy-ga-cookies` · hygiene · **Impact L / Effort S** · **needs owner approval** · verification: confirmed

- **Pages:** /privacy-policy, sitewide
- **Problem:** The privacy policy accurately says GA4 sets cookies, but the site gives visitors no way to refuse them other than their browser settings. The UK rule for analytics cookies changed with the Data (Use and Access) Act 2025. I have not verified which requirement applies today, so this needs checking rather than assuming either way. GA4 is also the site's only third-party tracker.
- **Evidence:** BaseLayout.astro:86-97 loads googletagmanager.com/gtag/js?id=G-G5BC6EPE36, present in all 79 dist pages (grep). privacy-policy.astro:77: 'Google Analytics sets cookies in your browser to do this.' :83: 'You can block or delete cookies through your browser settings; the site will still work.' No consent banner or opt-out link exists in dist.
- **Fix:** Owner decision. (a) If Rob doesn't actually use the GA reports, delete the gtag block. That removes the only third-party script, the cookie question and a policy paragraph, which is the less-is-more option. (b) If GA stays, check current ICO guidance on analytics cookies and update the policy and site to match, without adding any consent library.
- **Constraint:** GA lives in BaseLayout.astro, whose structure CLAUDE.md says must not be edited without asking. 'No new JS libraries' rules out a consent-management package. CLAUDE.md also says never state a regulation as fact without verifying it, hence 'confirm against ICO guidance'.

<a id="f102"></a>
#### 102. "Based in Ackworth" is hardcoded on the door guide and 5 service pages instead of read from siteConfig

`hygiene-hardcoded-ackworth` · hygiene · **Impact L / Effort S** · verification: confirmed

- **Pages:** /guides/standard-door-sizes, /services/doors, /services/internal-door-fitting, /services/external-door-fitting, /services/staircases, /services/banister-replacement
- **Problem:** CLAUDE.md says contact and address details must always come from src/config/site.ts. The base locality is typed out in six files. It will go stale if the address changes, and it sits oddly beside the 'Pontefract base' wording elsewhere.
- **Evidence:** standard-door-sizes.astro:488 "Based in Ackworth, covering <a href=\"/areas/pontefract\"…"; the same literal appears in doors.astro:184, internal-door-fitting.astro:221, external-door-fitting.astro:194, staircases.astro:275 and banister-replacement.astro:308. site.ts has address.locality: 'Ackworth'.
- **Fix:** Replace the literal with `Based in {siteConfig.address.locality}` in all six files. The rendered output stays identical.
- **Constraint:** CLAUDE.md hard rule: "Contact details: always read from src/config/site.ts… Never hardcode."

<a id="f103"></a>
#### 103. CLAUDE.md blog notes are out of date (bare-img exceptions, which area pages show recent work)

`hygiene-claude-md-stale-blog-notes` · hygiene · **Impact L / Effort S** · **needs owner approval** · verification: confirmed

- **Pages:** sitewide
- **Problem:** CLAUDE.md still tells future edits that two posts use bare <img>, and that only the Wakefield area page shows recent work. Both are now wrong.
- **Evidence:** CLAUDE.md: 'bespoke-ledged-and-braced-garden-gate.md and can-timber-windows-be-repaired.md still use bare <img>'. Measured: 0 <img> outside <figure> in all 20 posts (also SEO.md line 530). CLAUDE.md: 'Area pages currently showing the section: wakefield only'. Actual: RecentWorkInArea is on 8 area pages (pontefract.astro:86, wakefield.astro:86, castleford.astro:85, knottingley.astro:69, leeds.astro:69, featherstone.astro:69, normanton.astro:69, yorkshire.astro:79).
- **Fix:** Delete the bare-img note and change the area-page line to list the 8 pages. The bare-img item is closed and needs no post change.
- **Constraint:** Edits Rob's project instructions file (CLAUDE.md), so he approves it.

<a id="f104"></a>
#### 104. 19 byte-identical copies of 17 photos (2.56 MB) are deployed under different names and described differently

`hygiene-duplicate-image-files` · hygiene · **Impact L / Effort S** · verification: critic-new

- **Pages:** /case-studies/dunster-windows, /blog/rotten-timber-window-sill-repair-pontefract, /blog/listed-casement-window-repair-bradford, /services/windows, /gallery
- **Problem:** The same photo has been copied into several folders under different SEO filenames. A visitor who goes from the Dunster case study to the sill-repair post (they link to each other) downloads the same 8 photos again, because the URLs differ and the browser cache cannot help. The renames also drift in meaning. One photo is filed both as 'repaired-timber-window-sill-finished' and as 'finished-timber-sash-window-mahogany-finish'. Another is saved three times as a 'dry-fitted' splice, a 'window sill' splice and a plain 'window' splice. This is separate from the existing '17 unused images' finding: these files are all in use.
- **Evidence:** md5 over dist/images: 17 hash groups, 19 surplus files, 2,561,032 bytes. Examples: 47b0aaa1… = gallery/sapele-splice-repair-window-sill-pontefract.webp = blog/timber-window-sill-repair/sapele-splice-repair-window-sill-dry-fitted.webp = case-studies/dunster-windows/sapele-window-splice-repair-pontefract.webp. 8b83b53a… is in 3 folders (blog/listed-casement…, services/timber-repair, services/windows). 9 of the 17 groups pair blog/timber-window-sill-repair with case-studies/dunster-windows.
- **Fix:** For each group keep one file, preferably the case-study or service copy. Point every <img> at that path and delete the other copies from public/images. No re-encoding is involved.
- **Constraint:** No image is altered, only de-duplicated. The CLAUDE.md per-area folder convention is bent for shared photos, so mention it to Rob.

<a id="f105"></a>
#### 105. The '512x512' manifest icon is really 640x628, not square, and 204 KB

`hygiene-manifest-icon-wrong-size` · hygiene · **Impact L / Effort S** · verification: critic-new

- **Pages:** sitewide
- **Problem:** site.webmanifest declares /android-chrome-512x512.png as 512x512, but the file is 640x628. Chrome reports a size mismatch, a non-square icon gets letterboxed on Android home screens, and at 204 KB it is the heaviest file in public/ root. The manifest also has no start_url or id.
- **Evidence:** sips: android-chrome-512x512.png 640x628, 204,213 bytes. The 192 icon is a true 192x192 (42,117 bytes). public/site.webmanifest has the icons array with sizes "512x512" and no start_url.
- **Fix:** Have Rob, or whoever made the icon set, re-export a true 512x512 icon. Add "start_url": "/" to the manifest.
- **Constraint:** This is an icon asset, not one of Rob's job photos, but follow the same 'do not re-encode, ask for a re-export' spirit.

<a id="f106"></a>
#### 106. CLAUDE.md says noindex exists only on the 404 page; two other pages are deliberately noindexed

`hygiene-claudemd-noindex-statement-wrong` · hygiene · **Impact L / Effort S** · **needs owner approval** · verification: critic-new

- **Pages:** /privacy-policy, /facebook-data-deletion
- **Problem:** The hard rule reads '`noindex` exists only on the 404 page'. /privacy-policy and /facebook-data-deletion are also noindex, deliberately (Meta requires the latter). CLAUDE.md's own llms.txt audit mentions 'the three deliberately noindexed pages', so the doc contradicts itself. A future agent following the hard rule could remove the noindex or flag it as a bug.
- **Evidence:** src/pages/privacy-policy.astro:26-27 `noindex robots="noindex, follow"`. src/pages/facebook-data-deletion.astro:20-21, same, with the header comment 'Required by Meta for the private "heritage integration" app'. Both are excluded from sitemap-0.xml (76 of 79 routes).
- **Fix:** Change the CLAUDE.md line to 'noindex exists only on /404, /privacy-policy and /facebook-data-deletion (via the noindex prop)'. Fold this into the existing stale-agent-docs finding.
- **Constraint:** Edits CLAUDE.md, which is the owner's instruction file.

<a id="f107"></a>
#### 107. /repair-or-replace repeats the same price line four times, uses four identical 'Related service →' links (one to the wrong page), and restates its own intro

`content-repair-or-replace-repeats` · content · **Impact L / Effort S** · **needs owner approval** · verification: adjusted

- **Pages:** /repair-or-replace
- **Problem:** Every stage card carries the same sentence and the same vague link text. The stage 3 card shows a window sill splice but links to Doors. 'The honest position' repeats the H1 intro almost word for word, the intro double-hedges, and the stock line 'Good joinery is problem-solving' turns up again.
- **Evidence:** Simplest fix: delete :120-123 (the price line and the per-card link) from the stage cards, because the 'Related services' grid at :251-262 already links timber-repair, windows, doors and roofing. Keep the CLAUDE.md steer 'send photos for an honest first view' once, in the closing CTA at :271. Delete 'The honest position' (:161-169) and the opening 'Good joinery is problem-solving.' at :246. Fix the double hedge at :91 ('can often'). Stage 3's /services/doors link is defensible given its trigger text at :38. Change it only if the window image stays.
- **Original evidence (before verifier correction):** repair-or-replace.astro:121 'No two jobs price the same — send photos for an honest first view.' renders 4 times. :123 'Related service →' renders 4 times. Stage 3 (:33-39) image 'New sapele shaped and fitted where a decayed window sill section had failed' has link '/services/doors'. :91 'Most period timber can often be repaired, but not all timber should be repaired at any cost.' :164 'The honest position' (35 words): 'Repair-first does not mean repair-at-any-cost…'. 'Why Rob starts with the timber' opens 'Good joinery is problem-solving.' That phrase appears 5 times across /, /about, /repair-or-replace and /services. Page is 686 main words.
- **Fix:** Delete :121 (the page already ends with 'Send photos before you decide'). Name the links: stage 1 'Window repair →', stage 2 'Timber repair →', stage 3 'Window repair →' with the link changed to /services/windows, stage 4 'Timber repair →'. H1 intro becomes: "Most period timber can be repaired, but not at any cost. Rob keeps what is sound and recommends selective or full replacement only when too little good timber is left for an honest repair." Delete the 'The honest position' section and the 'Good joinery is problem-solving.' sentence. Result about 565 words (−18%). Do not cut the four stages or the Greengates example: they are the page's substance.
- **Constraint:** 'send photos for an honest first view' is the CLAUDE.md canonical steer. Keep it once in the closing CTA, not four times. Check copy against PRIVATE/content-guide.md.

<a id="f108"></a>
#### 108. Homepage: two slogan bands repeat 'Practical joinery and carpentry', and the coverage block names 7 towns but links only 4

`content-home-filler-bands-coverage` · content · **Impact L / Effort S** · **needs owner approval** · verification: confirmed

- **Pages:** /
- **Problem:** Two parallax bands each add one slogan and one sentence that is said elsewhere on the page. The second band lists towns immediately before the 'Yorkshire Coverage' section lists them again. Three section intros start with the same phrase. The coverage section links Pontefract, Wakefield, Castleford and Featherstone, but not Knottingley, Normanton or Leeds, even though it names them.
- **Evidence:** index.astro:568-571: 'Proper joinery. Heritage skill when it matters.' / 'Practical joinery and carpentry across West Yorkshire, backed by traditional timber skills.' index.astro:685-688: 'A Yorkshire trade.' / 'Practical joinery and carpentry across Pontefract, Wakefield, Castleford, Leeds, and the wider West Yorkshire area.' The very next section (:701) says 'Heritage Joiners covers Pontefract, Wakefield, Castleford, Featherstone, Knottingley, Normanton, and Leeds…'. 'Practical joinery and carpentry' opens :444, :571 and :688. 'practical' appears 9 times on the homepage. Town cards are at :704-707, 4 of 7.
- **Fix:** Delete both band sub-paragraphs (:570-572 and :687-689), keeping the images and headlines if Rob wants the visual rhythm. Coverage text becomes: "Based in Ackworth, Pontefract. Rob covers Pontefract, Wakefield, Castleford, Featherstone, Knottingley, Normanton and Leeds, and travels further for the right job." Add the three missing town cards by copying an existing <a> card.
- **Constraint:** Removing the bands entirely would change the homepage look, so ask first (user rule and CLAUDE.md). Copy must be checked against PRIVATE/content-guide.md.

<a id="f109"></a>
#### 109. Homepage FAQ: filler lines, a cliché, a duplicate question, and the whole FAQ written out twice in the source

`content-home-faq` · content · **Impact L / Effort S** · **needs owner approval** · verification: confirmed

- **Pages:** /
- **Problem:** The answers contain lines that say nothing, plus 'No job too small'. Q3 repeats Q2. Q4 repeats 'How to Get Started' steps 1–3, which /contact repeats a third time. The FAQ text is hand-copied in two places in index.astro (the schema array and the <details> markup), so any edit has to be made twice or the schema and the page drift apart.
- **Evidence:** index.astro:25 and :813: 'The work is practical joinery and carpentry problem-solving, not a generic builder list.' :45 and :853: 'No job too small.' :35: 'Rob is very experienced with older and decayed timber.' (compare Q2 at :30). FAQ data is in homepageFaqItems at :21-47 (feeding FAQPageSchema at :55) and again as literal markup at :806-855. FAQ section is 240 words.
- **Fix:** Render the <details> by mapping homepageFaqItems (deletes about 50 lines and keeps the schema and the page identical). Delete Q3. Q1 becomes: "Kitchens, doors, windows, staircases, flooring, first and second fix, roofing carpentry, fitted furniture, loft conversions, outdoor work, small repairs and old-timber repair. The services page has the full list." Drop 'No job too small.' from Q5. Result about 150 words.
- **Constraint:** Copy change: check against PRIVATE/content-guide.md. Adding loft conversions to Q1 depends on the positioning decision in content-positioning-three-identities.

<a id="f110"></a>
#### 110. Homepage services grid has two timber-repair cards, one of them mislabelled

`content-home-card-labels` · content · **Impact L / Effort S** · **needs owner approval** · verification: confirmed

- **Pages:** /
- **Problem:** The 'Roofing & Timber Repair' card links to roofing carpentry. Two cards later, a separate 'Timber Repair' card links to timber repair. Visitors see the same service twice and no loft conversions. Everywhere else the roofing page is labelled 'Roofing & Roof Carpentry'.
- **Evidence:** index.astro:488 h3 'Roofing &amp; Timber Repair' → /services/roofing-carpentry, description 'Roof carpentry, rafters, dormers, structural timber, and repair-led work where older sections can still be kept.' index.astro:524 h3 'Timber Repair' → /services/timber-repair. Footer.astro:37 and services/index.astro label the roofing page 'Roofing & Roof Carpentry'.
- **Fix:** Rename the card to 'Roofing & Roof Carpentry' and cut its description to 'Cut roofs, rafters, dormers and structural timber.' If Rob agrees, replace one card with 'Loft Conversions' → /services/extensions-conversions, reusing the services-index card text.
- **Constraint:** Check against PRIVATE/content-guide.md. The loft card depends on the positioning decision.

<a id="f111"></a>
#### 111. About page: same line used as heading and closing sentence, a defensive paragraph, and the brand name twice in the title

`content-about-repetition` · content · **Impact L / Effort S** · **needs owner approval** · verification: adjusted

- **Pages:** /about
- **Problem:** 'Good joinery is problem-solving' is the H2 and also the last sentence of the paragraph under it. Paragraph 3 argues against a misconception ('not a repair-only business') instead of saying plainly what Rob does, and its subject and verb don't agree. The eyebrow repeats the H1, the title tag reads 'About Heritage Joiners | Heritage Joiners', and the headings say 'we' while the body says 'I'.
- **Evidence:** Keep the /services link and its 'carpentry and joinery services' anchor in any rewrite of about.astro:30. Fix the agreement error ('…services for homes across Yorkshire come first' or recast the sentence). If Rob confirms the positioning, add loft conversions to the list. The title change to 'About Rob' needs a keyword-strategy check.
- **Original evidence (before verifier correction):** about.astro:48 H2 'Good joinery is problem-solving' plus :50 '…Good joinery is problem-solving.' :30: 'Heritage Joiners is general joinery and carpentry, not a repair-only business… but practical carpentry and joinery services for homes across Yorkshire comes first.' :59: 'especially where old-building experience, hardwood and softwood knowledge, or workshop-trained and site-proven joinery is useful.' :18 eyebrow {name} = 'Heritage Joiners' above H1 'About Heritage Joiners'. inventory title: 'About Heritage Joiners | Heritage Joiners' (41 chars).
- **Fix:** Delete the last sentence of :50. Rewrite :30 as: "Most of my work is everyday joinery and carpentry: doors, kitchens, stairs, skirting, first and second fix, roofs, floors, fitted work and small repairs. Old buildings need extra judgement, and that's where the heritage side comes in." Rewrite :59 from 'I also travel…' to: "I also travel wider across Yorkshire for the right timber-led job." Change the title prop to 'About Rob' (renders 'About Rob | Heritage Joiners'). Result about 560 words. Do not cut the work history or credentials.
- **Constraint:** Copy and title change: check against PRIVATE/content-guide.md and keyword-strategy.md. Keep the NVQ, Pergo and named-site facts exactly as written; they are owner-verified claims.

<a id="f112"></a>
#### 112. 'fully qualified apprentice trained bench hand joiner, time served' is repeated on 18 pages, unhyphenated and in three different forms

`content-stock-credential-phrase` · content · **Impact L / Effort S** · **needs owner approval** · verification: adjusted

- **Pages:** /, /about, /areas, /services, sitewide
- **Problem:** The credential line is pasted into hub intros where it adds nothing, it reads awkwardly ('apprentice trained' unhyphenated, 'time served' tacked on), and the site and llms.txt word it three different ways.
- **Evidence:** The line is at services/index.astro:103 (not :108) and areas/index.astro hero intro. The uniform repetition suggests a content-guide canonical phrase. Recommend only that Rob choose one punctuation form (hyphenated 'apprentice-trained', 'time-served') for site and llms.txt consistency. Do not remove it from the hubs unless the content guide allows it.
- **Original evidence (before verifier correction):** grep of dist finds 18 pages with 'apprentice trained bench hand joiner': /, /about, /areas, /services, 9 service pages and 5 blog posts. about.astro:13 meta uses 'fully qualified, time-served bench hand joiner'. llms.txt line 3 uses 'apprentice-trained bench hand joiner, time served'.
- **Fix:** Agree one hyphenated form, e.g. 'a fully qualified, apprentice-trained and time-served bench hand joiner', and find-replace it in the 18 source files. Remove it from the /services hero (services/index.astro:108-ish) and the /areas intro, where the About page already carries it.
- **Constraint:** This may be Rob's canonical phrase in PRIVATE/content-guide.md. Confirm before changing wording, not just hyphenation.

<a id="f113"></a>
#### 113. Services index: the loft intro repeats the card beneath it, a wrong idiom, and keyword-prefixed card openers

`content-services-index-copy` · content · **Impact L / Effort S** · **needs owner approval** · verification: adjusted

- **Pages:** /services
- **Problem:** Small edits make the hub read like a joiner wrote it rather than a keyword list.
- **Evidence:** Keep the four prefixes. They are the target pages' primary keywords (SEO.md:374 kitchen fitter, :377 first fix joiner, :378 second fix carpenter, :379 roof carpenter) inside link anchors. Do only these: change 'stand out in' to 'stand up to' (:55); reduce the loft intro at :120 to a pointer with its links; trim the 'Good joinery is problem-solving.' opener at :112.
- **Original evidence (before verifier correction):** services/index.astro:120 H2 intro: 'Complete loft conversions run start to finish — structure and steels, roof and dormer, staircase, plastering, electrics and plumbing.' The first card directly below says: 'Complete loft conversions managed start to finish — structure and steels, dormers and rooflights, staircase, plastering, electrics and plumbing.' :55 'built from timber chosen to stand out in Yorkshire weather' ('stand up to' is meant). Keyword prefixes: :41 'First fix joiner work:', :42 'Second fix carpenter work:', :45 'Kitchen fitter work:', :49 'Roof carpenter work:'. :112 hero paragraph 2 opens 'Good joinery is problem-solving.' (fifth use sitewide). H2 'Doors' contains H3 'Doors'.
- **Fix:** Loft intro becomes: "Pick the type that suits your roof, or start with complete loft conversions." (keep both links). Change 'stand out in' to 'stand up to'. Drop the four 'X work:' prefixes; the service pages own those keywords. Cut hero paragraph 2 to its last sentence with the repair-or-replace link. Result about 820 words, from 944.
- **Constraint:** The prefixes may have been added for keyword-strategy.md terms. Check before removing, and check copy against PRIVATE/content-guide.md.

<a id="f114"></a>
#### 114. The guides hub, its meta description and llms.txt promise timber, finishes and timber-problem guides that don't exist, and skip the two loft guides

`content-guides-overpromise` · content · **Impact L / Effort S** · **needs owner approval** · verification: confirmed

- **Pages:** /guides
- **Problem:** There are four guides: door sizes, moulding profiles, loft Building Regulations and loft planning permission. The intro and meta description advertise topics with no page behind them and leave out half of what is there. The first intro sentence is generic filler.
- **Evidence:** guides/index.astro:109: 'These guides explain things clearly, helping you understand the work involved, make informed decisions and get the details right.' :118: 'Door sizes, moulding profiles, timber types, finishes, and the problems that come with old timber.' :88 meta: '…covering door sizes, timber, mouldings, finishing and repairs…'. llms.txt Reference Guides line: 'reference material on sizes, profiles, timber and finishes'. Rendered guide cards: Standard Door Sizes UK, Moulding Profiles, Loft Conversion Building Regulations, Loft Conversion Planning Permission.
- **Fix:** :109 becomes 'Reference pages from 35 years on the bench and on site.' :118 becomes 'Door sizes, moulding profiles, and the planning and Building Regulations rules for loft conversions: proper names, real measurements, and the sources behind them.' Meta: 'Carpentry and joinery guides from Heritage Joiners: UK door sizes, skirting and architrave profiles, and loft conversion planning and Building Regulations.' (155 chars). Update the llms.txt line to match. Result about 120 words, from 196.
- **Constraint:** llms.txt must be updated in the same change (CLAUDE.md). Copy must be checked against PRIVATE/content-guide.md.

<a id="f115"></a>
#### 115. 'Rated 5.0 from 11 reviews on Google' is computed from the hand-copied list, not from Google

`content-reviews-rating-claim` · content · **Impact L / Effort S** · **needs owner approval** · verification: confirmed

- **Pages:** /reviews
- **Problem:** The line states Google's total and average. It is only true while every Google review, including any future one below five stars, is pasted into the array. SEO.md §6 F17 already asked for the totals to be verified against the Business Profile, and nothing ties the number to it.
- **Evidence:** reviews.astro:121-122 'const reviewCount = reviews.length; const averageRating = …' over the 11 local entries. :175 renders 'Rated {averageRating} from {reviewCount} reviews on Google'.
- **Fix:** Change the line to 'Every review below is copied word for word from Google.' and keep the 'Read all our reviews on Google →' link. Or keep the rating line and check the Business Profile total each time a review is added.
- **Constraint:** CLAUDE.md says never invent claims and that star ratings need approval. Check wording against PRIVATE/content-guide.md.

<a id="f116"></a>
#### 116. The HTML sitemap labels pages from their URL slugs ('Extensions Conversions', 'Cladding Panelling', 'Repair Or Replace')

`content-sitemap-labels` · content · **Impact L / Effort S** · verification: confirmed

- **Pages:** /sitemap
- **Problem:** The main Loft Conversions page is listed as 'Extensions Conversions', and several other labels read as mangled slugs.
- **Evidence:** sitemap.astro label() title-cases the last slug segment. The rendered list includes 'Extensions Conversions', 'Cladding Panelling', 'Maintenance Repairs', 'Repair Or Replace' and 'Timber Hardwoods'. Footer.astro:38 calls the same page 'Loft Conversions'.
- **Fix:** Add a small override map in sitemap.astro for the handful of slugs whose label differs, reusing the existing footer labels, e.g. {'/services/extensions-conversions':'Loft Conversions','/services/cladding-panelling':'Cladding & Panelling','/repair-or-replace':'Repair or Replace?'}.
- **Constraint:** Labels reuse the existing footer wording, so no new copy is introduced.

<a id="f117"></a>
#### 117. Door fitting costs page says 'the frame sets the price' five times

`content-door-costs-repetition` · content · **Impact L / Effort S** · **needs owner approval** · verification: adjusted

- **Pages:** /services/door-fitting-costs
- **Problem:** At 1,877 words this is the longest of the 13 pages. Three points are each made 4–5 times across the hero, table, a paragraph, the 'things that move the price' cards and the FAQ: frame condition can double the cost, one door costs more per door than eight, and the door is not included. The table states the figures clearly; the repetition buries them and makes the page read padded.
- **Evidence:** Keep the bold :101 'not included' line, the table and the FAQs as questions. Safe cuts: delete the :139 paragraph, since table row 1 already says in bold 'Assumes a sound lining'. Shorten the :157 card and the FAQ :30 and :35 answers, but keep each as a standalone answer. Expect about 1,877 → 1,600 words, not 1,400. Owner approval needed.
- **Original evidence (before verifier correction):** Frame condition: :86 hero "the state of the frame sets the price more than the door does"; :117 table "can double it"; :139 "These figures assume the frame is sound… it can comfortably double what that door costs to fit. A frame that is past saving is a different job again and gets quoted as one."; :157 card "…which can double the cost of that door. A frame past saving is a replacement and a separate price."; :30 FAQ, 126 words, "…so it can double what the door costs to fit… a separate job and gets quoted as one." One versus eight doors: :25, :35 (a 105-word FAQ), :122, :161. Door not included: :25, :50, :101, :205. The 'What it costs' and 'Things that move the price' sections share 16 identical 8-word runs. The FAQ is 676 of the 1,877 words.
- **Fix:** Keep the hero, the table, the bold line at :101 ("These are fitting prices. The door itself is not included."), 'What these cover' and 'How to compare quotes'. Delete the :139 paragraph. Cut the :157 card to: "The single biggest variable. A twisted, loose or dropped lining is put right before the door goes in, and that can double the cost of that door." Cut the frame-condition FAQ to: "Yes, more than anything else. Every figure here assumes a sound, square lining; putting a bad one right can double the cost of that door, and a rotten frame is quoted separately." Delete the FAQ "Why is fitting one door more expensive per door than fitting eight?" because FAQ 1, table row 2 and 'How many doors' already answer it. Cut the 'Does the price include the door?' answer to: "No. Every figure on this page is fitting only. The door is on top, whether you buy it or Rob supplies it." Roughly 1,877 → 1,400 words before the national section is removed (see content-door-costs-national-figures).
- **Constraint:** CLAUDE.md says this page must keep saying 'fitting only, door not included' prominently. The fix keeps the bold :101 line, the table and a dedicated FAQ. Rates are unchanged (£60 / £150 / £200). The llms.txt key facts are unaffected.

<a id="f118"></a>
#### 118. 'How that compares nationally' adds other sites' prices and an unsourced claim

`content-door-costs-national-figures` · content · **Impact L / Effort S** · **needs owner approval** · verification: adjusted

- **Pages:** /services/door-fitting-costs
- **Problem:** This section adds eight £ figures that are not Rob's, such as '£150 and £450'. A skim reader or an answer engine can attribute them to Heritage Joiners, which is the 'figures mislead' risk CLAUDE.md guards against on this page. It states 'West Yorkshire sits below the national average' with no source. Two of its three sources are platforms competing for the same customer: Housekeep is a handyman booking platform, and Checkatrade is a lead-generation directory. CLAUDE.md approves this page for Rob's own fitting rates; broad industry ranges are the loft-costs page's exception.
- **Evidence:** Minimum fix: delete or source the :191 claim 'West Yorkshire sits below the national average'. Whether to keep the section, and whether to cite Housekeep (a handyman booking platform), is Rob's decision. The section appears in the llms.txt:26 description of the approved page. If it is removed, llms.txt:26 must be updated in the same change.
- **Original evidence (before verifier correction):** door-fitting-costs.astro:188: "…roughly £80 to £150 a door, with batch rates of about £60 to £100… Fire doors are generally quoted at £130 to £200 of labour, and external doors between £150 and £450". :191: "West Yorkshire sits below the national average, and a one-man business carries less overhead than a firm with an office". :194 links pricingpenguin.co.uk, housekeep.com/cost-guide/handyman/door-fitting/ and checkatrade.com. The section is 136 words; 8 of the page's 14 £ figures are third-party.
- **Fix:** Delete the section (136 words). The table plus 'How to compare door fitting quotes' already do the job. If Rob wants to keep a comparison, cut it to one sentence with no figures, e.g. "Published UK cost guides put door-hanging labour above these rates, partly because many are London-weighted." Keep only a neutral source link and drop the unsourced West Yorkshire claim.
- **Constraint:** CLAUDE.md pricing rule: this page is approved for Rob's own rates; third-party guide ranges are explicitly approved only on /services/loft-conversion-costs. Also 'never name competitors', which arguably applies to Housekeep, since it sells door fitting.

<a id="f119"></a>
#### 119. External door FAQs repeat the body almost word for word and contradict it

`content-external-door-duplication` · content · **Impact L / Effort S** · **needs owner approval** · verification: adjusted

- **Pages:** /services/external-door-fitting
- **Problem:** The FAQ is 525 of the page's 1,309 words. Four of its five answers restate a body section, the multipoint-lock sentence appears three times, and the Counting House sentence is copied verbatim from the doors page. Worse, the page contradicts itself: a timber door can be repaired 'in a hundred years' in the FAQ but 'in fifty years' in the body.
- **Evidence:** The :35 vs :126 contradiction ('hundred' vs 'fifty' years) is the priority fix: pick one figure or drop the number. Remove the multipoint sentence from FAQ :45 (it is also at :118 and inside :25). Trim the FAQ answers but keep each one a standalone direct answer. :172 shares only its opening clause with doors.astro:150; it is not a verbatim copy.
- **Original evidence (before verifier correction):** The FAQ shares 24 identical 8-word runs with 'External door frame repair' and 17 with 'Why an external door is a slower job'. FAQ :40 "Rot in an external frame almost always starts at the foot of the jambs… the top two thirds of the frame can be perfectly sound… cut back to sound timber and a new piece spliced in and matched, rather than taking out a whole frame that is mostly fine" repeats body :152-155. Multipoint at :45 ("a multipoint lock that is a couple of millimetres out will not throw cleanly and will get worse as the door settles"), at :118, and again in the :25 answer. Contradiction: :35 "it can be repaired in a hundred years rather than replaced" versus :126 "can be repaired in fifty years rather than skipped". :172 repeats doors.astro:150 verbatim.
- **Fix:** Keep the body sections, which are the better versions, and cut the FAQ answers to the direct answer plus one reason. HOW LONG: "Most of a day for a like-for-like door into a sound frame, and longer if the frame is going too. The frame, threshold, lock and weathering all have to be right together." ROTTEN FRAME: "Often. Rot starts at the foot of the jambs, so the bottom is cut back to sound timber and a new piece spliced in, rather than taking out a frame that is mostly sound." TIMBER OR COMPOSITE: "Composite on most modern houses. On a period property, timber suits the building, can be made to a non-standard opening and can be repaired rather than replaced. Rob will say which suits your house." LOCKS: "Yes. Multipoint locks, cylinders, letterplates and thresholds are fitted with the door, and on an external door they are a large part of the time." EXISTING FRAME: end the answer after "…do not match what is already cut." Pick one lifespan figure in the body, or drop the number. Roughly 1,309 → 985 words (-25%), with every topic still on the page once.
- **Constraint:** Copy change: must be checked against PRIVATE/content-guide.md. The FAQ text feeds the FAQPage schema, so edit faqItems only.

<a id="f120"></a>
#### 120. Timber repair FAQs repeat four body sections; one heading makes no sense

`content-timber-repair-duplication` · content · **Impact L / Effort S** · **needs owner approval** · verification: adjusted

- **Pages:** /services/timber-repair
- **Problem:** The FAQ is 662 of the page's 1,801 words (37%), and four of its six answers repeat body sections in the same order. The H2 'Splice repair logic stays the same' looks left over from an earlier version: the same as what? The FAQ now gives real answers (SEO.md F01 is fixed here), but it over-corrected into duplication.
- **Evidence:** Rename the :115 H2 (e.g. 'How a timber repair is decided'). Keep the wet/dry rot FAQ as a short standalone answer. Trim the overlapping lines in the FAQ :41 sills answer (its 'decay is nearly always at the bottom… sound timber directly above it to splice onto' repeats body :229 almost word for word). Owner approval needed.
- **Original evidence (before verifier correction):** Wet versus dry rot: FAQ :31 "Both are fungal decay and both need water… Wet rot stays where the moisture is… Dry rot can spread through masonry… stop the water. Treatment alone does not put strength back…" repeats body :155-161 point for point. Sills and frames: FAQ :41 "Because the decay is nearly always at the bottom, there is usually sound timber directly above it to splice onto" versus body :229 "Because the decay is nearly always low down, there is usually sound timber directly above it to splice onto" (13 shared 8-word runs). Repair versus replace: FAQ :26 "decay has gone through the structural cross-section" versus :140 "If a structural cross-section has failed". Process: FAQ :21 versus :117 "identify the moisture cause, establish how much sound timber is left". Heading at :115. The word 'honest' appears 5 times on the page.
- **Fix:** Delete the FAQs "What is the difference between wet rot and dry rot?" and "Can a rotten door frame or window sill be repaired?". Both are fully answered in sections whose headings carry the same keywords. Cut "Can you repair rotting wood without replacing it?" to its first two sentences, and "What does a timber repair job involve?" to the four steps without the restated conditions. Keep "What is a splice repair?" and the resin FAQ, which add new information. Rename the :115 H2 to "How a timber repair is decided". Roughly 1,801 → 1,465 words (-19%). The wet rot and dry rot secondary keywords stay in an H2.
- **Constraint:** The H2 rename and copy changes must be checked against PRIVATE/content-guide.md. Secondary keywords should be checked against PRIVATE/SEO/keyword-strategy.md.

<a id="f121"></a>
#### 121. Staircase and banister pages tell the same Wakefield job and spindle answer twice

`content-stairs-banister-overlap` · content · **Impact L / Effort S** · **needs owner approval** · verification: adjusted

- **Pages:** /services/staircases, /services/banister-replacement
- **Problem:** The two pages share 23 identical 8-word runs. The Wakefield job is described in the same words with the same photo on both. The black-metal-spindles question is answered on both pages' FAQs and a third time in the banister body. The service lists overlap by half. Within each page, most FAQs restate a body section.
- **Evidence:** Keep the Wakefield job and photo on both pages, but reword one description. Staircases: renovation angle (structure kept, whole hall changed). Banister: balustrade detail (spindle set-out run by run, newels lining through). Delete the black-metal-spindles FAQ on staircases, since the banister page owns it. Keep the balustrade list items on staircases unless keyword-strategy.md says otherwise.
- **Original evidence (before verifier correction):** Wakefield job: staircases.astro:131 and banister-replacement.astro:114 both say "A large staircase over three floors in Wakefield… oak newel posts, oak handrails and black metal spindles, carried up every flight and round each landing". Both use the same photo, oak-landing-balustrade-black-metal-spindles-staircase-renovation-wakefield.webp (staircases:143, banister:142). Spindles: staircases FAQ :30-32 ("one of the most asked-for changes… cut to the rake of the stair and set out so the gaps are even along the whole flight"), banister FAQ :28-30 ("the most asked-for combination… gaps are even along the whole flight") and banister body :196-202. Lists: 5 of 10 items overlap (staircases:61-65 and banister:50-59). Within-page repeats: staircases FAQ :37 repeats body :211; banister FAQ :35 repeats :216-219, and FAQ :45 repeats :267-270. Word counts: staircases 1,231, banister 1,425.
- **Fix:** Give banister-replacement the handrail, spindle and newel detail, and give staircases renovation versus replacement, tread cladding and new stairs. On staircases: cut the Wakefield section to "Our own recent job: a three-storey staircase in Wakefield, structure kept, new oak newels, handrails and black metal spindles throughout. More photos on the banister replacement page." Delete the black-metal-spindles FAQ. Cut the oak-cladding FAQ to "Yes, over the existing treads and risers. The bottom and top step heights have to be allowed for before anything is cut." Remove the five balustrade items from staircaseServices; they are one click away via the card. On banister: delete the FAQ "Can the banister be replaced without replacing the staircase?" (the hero already says it) and cut the newel-cladding FAQ to one sentence. Staircases roughly 1,231 → 960 words; banister roughly 1,425 → 1,225.
- **Constraint:** Copy changes must be checked against PRIVATE/content-guide.md. Images are reused as-is.

<a id="f122"></a>
#### 122. Most stair and banister photos are a supplier's, credited only at the foot of the page

`content-supplier-photos-stairs` · content · **Impact L / Effort S** · **needs owner approval** · verification: adjusted

- **Pages:** /services/banister-replacement, /services/staircases
- **Problem:** These pages exist to prove Rob does this work, but 5 of the 9 photos on banister-replacement and 3 of the 5 on staircases are product photos from Fiximer, an oak stair-parts store. They sit beside copy about how Rob does the job, with alt text written as if they show his work, and the only credit is one line near the bottom. The oak tread and riser cladding section is illustrated only by a supplier photo, and no tread-cladding job of Rob's appears on the site. The three real Wakefield photos are diluted by the supplier shots.
- **Evidence:** Priority: Rob confirms he offers oak tread and riser cladding (staircases section 'Oak tread and riser cladding', FAQ :37). It is illustrated only by a Fiximer photo (:197). Optional: move the credit to a 'Photo: Fiximer' caption under each supplier image using the existing small-caption pattern.
- **Original evidence (before verifier correction):** Banister supplier images (600x600) at banister-replacement.astro:170, :185, :224, :239 and :278; credit at :313-315: "The other photographs of handrails, spindles and newels on this page are courtesy of Fiximer". Staircases supplier images at :182, :197 and :236; credit at :277-279. Alt text at staircases:198: "Winder staircase clad in oak treads and risers, with a rounded bottom step". The fiximer.co.uk page title is "FIXIMER: Stair Parts | Oak Joinery Store". The outbound credit link has no nofollow.
- **Fix:** Smallest change: put the credit where each photo is, as a short caption under each supplier image ("Photo: Fiximer"), using the existing small-caption pattern <p class="text-ink/60 text-sm mt-3"> from timber-repair.astro:133. Then delete the bottom-of-page credit line. Banister can drop 2–3 supplier images now without leaving a gap, because the Wakefield trio already shows spindles, newels and the landing. Replace the rest one for one as Rob's own photos arrive. Rob should confirm he offers oak tread and riser cladding; if he has not done it, soften the section to 'can be done' or remove it.
- **Constraint:** Uses an existing caption pattern, not a new visual pattern (CLAUDE.md golden rule). 'Never name competitors': Fiximer is a parts supplier, not an installer, so this is probably fine, but the owner should confirm.

<a id="f123"></a>
#### 123. Filler 'what photos help' FAQs repeat the CTA a few lines below

`content-faq-filler-photo-questions` · content · **Impact L / Effort S** · **needs owner approval** · verification: adjusted

- **Pages:** /services/windows, /services/skirting-architrave, /services/cladding-panelling, /services/bespoke-joinery, /services/kitchens, /services/flooring
- **Problem:** Six pages pad a two-question FAQ with a non-question whose answer is 'send photos'. That repeats the CTA paragraph just below it and is also emitted as FAQPage schema. CLAUDE.md asks for FAQs that are genuinely question-shaped. The kitchens FAQ asks a real question and then doesn't answer it.
- **Evidence:** Fix the two real defects: get the kitchens refresh-vs-replace answer from Rob (or delete the question), and rewrite or delete the circular skirting FAQ. Fold the photo guidance on the other pages into the rewritten cost answers only if those rewrites happen. Otherwise leave it.
- **Original evidence (before verifier correction):** windows.astro:24 "What photos help with timber window repairs?" versus the CTA at :214. skirting-architrave.astro:24-26: Q "What helps Rob give a clearer first answer?", A "Photos… usually help Rob give a clearer first answer" (circular), versus the CTA at :139. cladding-panelling.astro:24. bespoke-joinery.astro:24 (17 words) and :29 (Q "Can you get built-in storage made around the room?" answered with a list copied from bespokeServices). flooring.astro:24 (17 words). kitchens.astro:24-26: Q "When is an older kitchen worth refreshing rather than replacing?", A "Good photos and a rough plan help Rob separate straight fitting work from bespoke joinery, and he can advise when…" (no answer).
- **Fix:** Delete FAQ 2 on windows, skirting, cladding, bespoke and flooring, and FAQ 3 on bespoke. Their photo guidance is folded into the rewritten cost answers (content-faq-cost-keyword-lists) and stays in each CTA. Kitchens: either delete it or have Rob answer it, e.g. "When the carcasses are sound and the layout still works, new worktops and doors, with the hinges and drawers re-set, are often enough. Swollen units or a layout that does not work mean a refit." That is about 110 words cut across the pages.
- **Constraint:** Any new kitchens answer must come from Rob (no invented claims) and be checked against PRIVATE/content-guide.md. Deleting faqItems entries also removes them from the FAQPage schema, which is intended.

<a id="f124"></a>
#### 124. Internal door page makes the fire door, lining and sticking-door points twice each

`content-internal-door-duplication` · content · **Impact L / Effort S** · **needs owner approval** · verification: confirmed

- **Pages:** /services/internal-door-fitting, /services/door-fitting-costs
- **Problem:** Three FAQ answers restate body sections on the same page, and the fire-door wording appears a third time on the costs page. The body versions are good; the FAQ copies add about 200 words and nothing new.
- **Evidence:** FAQ :35 "…one tested assembly, the margins are tighter and specified rather than a matter of judgement, and how much can be trimmed off the leaf is set by the manufacturer… Fire doors in rented and multi-occupancy property carry legal duties, so the specification for your building should be confirmed before anything is ordered." repeats body :181-184 (15 shared 8-word runs). The same wording appears again in door-fitting-costs.astro:40. FAQ :30 (linings) repeats :115. FAQ :45 (moisture, or hinges not let in) repeats :193. "supply them, which tends to work out better where a whole house needs to match" appears both here (:40) and in door-fitting-costs.astro:50.
- **Fix:** FIRE DOORS: "Yes. A fire door is a tested assembly (leaf, lining, seals, hinges and closer), so it is fitted to the manufacturer's limits, and the specification for your building should be confirmed before anything is ordered." This keeps the regulation caveat. EXISTING FRAMES: "Usually, if the lining is sound and firmly fixed. It is checked for plumb and twist first; a twisted lining can often be packed and refixed rather than replaced." STICKING: "Either it has taken up moisture, from being stored somewhere damp or hung before the plaster dried, or the hinges were not let in deep enough. The first settles or gets eased; the second means re-cutting the hinge recesses." Roughly 1,396 → 1,180 words.
- **Constraint:** The fire-door 'confirm the specification' caveat must stay (CLAUDE.md accuracy rule). Copy must be checked against PRIVATE/content-guide.md.

<a id="f125"></a>
#### 125. Doors exemplar carries an off-topic garden-gate paragraph and filler lines

`content-doors-exemplar-filler` · content · **Impact L / Effort S** · **needs owner approval** · verification: adjusted

- **Pages:** /services/doors
- **Problem:** doors.astro is the template every service page is copied from, so its filler spreads. It has a garden-gate construction paragraph on the door-hanging page, and a 'timber-led' sentence that says nothing and clashes with the composite doors offered on the external-door page.
- **Evidence:** Delete :136. Rewrite :142 to tie it to the adjacent photo (the oak door shown is ledged and braced; the brace runs up from the bottom hinge) and drop the garden-gate link, or keep the paragraph as it is. The :147 rewrite is fine. Owner approval needed because doors.astro is the CLAUDE.md exemplar.
- **Original evidence (before verifier correction):** doors.astro:142 (47 words): "Ledged and braced construction is the same whether it is hung on a house or a garden wall… A made-to-measure ledged and braced gate shows…". outdoor-carpentry.astro already links that post. :136: "The work is timber-led joinery and carpentry, with careful preparation and no shortcut workmanship." Versus external-door-fitting.astro:53: "Composite and hardwood external doors fitted". :147: "Heritage Joiners still carries its repair background into this service."
- **Fix:** Delete :142 and :136. Change :147 to: "If a period door or frame can be repaired soundly, Rob will say so before recommending a replacement." For the hero, see content-credential-phrase-hero. Saves about 75 words (604 → about 530) and stops these lines being copied into new pages.
- **Constraint:** doors.astro is the CLAUDE.md exemplar. This is a copy-only change with no structural or visual change, but it is checked against PRIVATE/content-guide.md and the owner should approve edits to the template.

<a id="f126"></a>
#### 126. Skirting page H2 promises dado, coving and picture rails, then talks about cost

`content-skirting-heading-mismatch` · content · **Impact L / Effort S** · **needs owner approval** · verification: adjusted

- **Pages:** /services/skirting-architrave
- **Problem:** An H2 sets an expectation its paragraph never meets, and a list item uses jargon that means nothing to a buyer. The page is only 423 words and the title still lacks its primary keyword (still open from SEO.md F09).
- **Evidence:** skirting-architrave.astro:105 mentions 'picture rail' once ('Matching existing skirting, architrave, or picture rail…'). Dado rail and coving are not mentioned under that H2. The H2 rename or the added sentence stands, subject to Rob confirming he fits coving. For the title, follow SEO.md F09: no change without query data, and any change must use the full 'Pontefract, Wakefield & West Yorkshire' pattern.
- **Original evidence (before verifier correction):** skirting-architrave.astro:103 H2: "Dado rail, coving and picture rail fitting". The body at :104-109 never mentions dado, coving or picture rail; it covers profile matching and "If you are looking up architrave fitting cost…". :36: "Coving fitting and coving repairs in timber-led interiors". Title at :45: "Skirting & Architrave in Pontefract & Wakefield" (primary keyword 'skirting board fitting' absent).
- **Fix:** Rename the H2 to "Matching period skirting and architrave profiles", which is what the paragraph actually says. Alternatively keep the heading and add one sentence that earns it, but only if Rob confirms the work, e.g. "Picture rails and dado rails are fitted at a consistent height round the room and returned neatly at doors and corners." Change :36 to "Coving fitting", or remove it if Rob doesn't fit plaster coving. Don't cut beyond the filler.
- **Constraint:** H2s carry secondary keywords per PRIVATE/SEO/keyword-strategy.md (absent). Any title change must keep all three towns (CLAUDE.md).

<a id="f127"></a>
#### 127. Every service page lists the same towns twice and hardcodes 'Based in Ackworth'

`content-duplicate-coverage-blocks` · content · **Impact L / Effort S** · **needs owner approval** · verification: adjusted

- **Pages:** /services/doors, /services/internal-door-fitting, /services/external-door-fitting, /services/door-fitting-costs, /services/windows, /services/timber-repair, /services/staircases, /services/banister-replacement, /services/skirting-architrave, /services/cladding-panelling, /services/bespoke-joinery, /services/kitchens, /services/flooring
- **Problem:** Each page has its own '<Service> across West Yorkshire' paragraph linking 7 towns. One CTA later, ServiceLayout adds the 'Where we work' band linking the same towns again. The locality is hardcoded in copy, and the shared band's 'Repair-first timber work' line sits under laminate and PVC content.
- **Evidence:** Keep the coverage sections as they are (exemplar pattern). Narrow fix: (1) Read 'Based in …' from siteConfig.address.locality, per the CLAUDE.md rule to read contact details from site.ts. (2) Ask Rob whether leaving Leeds out of timber-repair:263 is deliberate. (3) Optionally pass a neutral AreaLinks intro on the laminate/PVC-heavy pages; that is a prop change, not a structural one.
- **Original evidence (before verifier correction):** ServiceLayout.astro:45 renders AreaLinks, which links 8 places (AreaLinks.astro:14-23), on all 13 pages after page-level town lists such as doors.astro:184. "Based in Ackworth" is hardcoded at doors:184, internal-door-fitting:221, external-door-fitting:194, staircases:275 and banister-replacement:308, while site.ts holds address.locality 'Ackworth'. AreaLinks.astro:10 intro: "Repair-first timber work from a Pontefract base…". timber-repair.astro:263 omits Leeds, which the other pages include.
- **Fix:** Keep each page's coverage section (it is part of the exemplar pattern) but drop its town list. Let it carry only the related-job and sibling-page links that doors, internal, external and costs already include; the 'Where we work' band covers the towns. If 'Based in…' stays, read it from siteConfig.address.locality. Saves about 25–35 words and 7 duplicate links per page.
- **Constraint:** Changes the exemplar's coverage section, so the owner must approve. CLAUDE.md requires contact details to be read from src/config/site.ts, never hardcoded. AreaLinks is a shared component, not a protected file.
- **Also reported as** `content-coverage-linkwalls` (content-services-b): Each page lists the towns twice, and the loft pages end in 14–18-link walls. The doors exemplar's coverage section links all 7 towns (doors.astro:184), so town links in coverage sections are the mandated pattern and should stay. The real issue is limited to the extra service/guide/blog link run on the 4 loft type pages and the costs page. Trim that to one 'Related:' line. The AreaLinks intro tweak via a ServiceLayout prop remains optional and needs Rob's approval.
- **Also reported as** `dup-service-coverage-section-redundant` (dupes): 26 service pages have a one-sentence coverage band that repeats the town links in the area band just below it. 26 matches for `across West Yorkshire</h2>` in src/pages/services/*.astro. Example: kitchens.astro:130-137 "Kitchen fitters across West Yorkshire" / "Kitchen fitting is available across Pontefract, Wakefield, Castleford, Featherstone, Knottingley, Normanton, and Leeds.". The stock phrase "available across pontefract wakefield castleford featherstone knottingley normanton" appears on 20 service pages, and "Based in Ackworth, covering…" on 5 service pages plus the guide. guides/standard-door-sizes.astro:486-496 has H2 "Door fitting across West Yorkshire" and "Send a photo of the opening, the door, and any frame issue and Rob will point you in the right direction.", identical to doors.

<a id="f128"></a>
#### 128. Orphan and non-sequitur sentences left over from link insertion

`content-nonsequiturs-orphans` · content · **Impact L / Effort S** · **needs owner approval** · verification: confirmed

- **Pages:** /services/outdoor-carpentry, /services/roofing-carpentry, /services/extensions-conversions, /services/maintenance-repairs
- **Problem:** Several sentences don't follow from the one before. They look like links or fragments dropped in later, and they read as errors.
- **Evidence:** outdoor-carpentry.astro:105 'See how a bespoke arched garden gate was built from 4x1 treated timber.' This has no link and repeats the post linked in the sentence before it. | roofing-carpentry.astro:107 'The rooflight frame and finished reveal affect both structure and daylight into the room, especially where woodworm in joists needs dealing with before the roof is closed up.' (woodworm has nothing to do with daylight) | roofing-carpentry.astro:98 'That repair judgement comes directly from Rob's old-building experience and is especially useful on older roofs.' (circular) | extensions-conversions.astro:250 'Where a job is really a structural timber problem rather than a conversion, what drives the cost of a loft conversion sets out what moves the price' (a cost page offered for a non-conversion job) | maintenance-repairs.astro:69 hero opens 'Rob also handles the smaller, practical side of the business' ('also' relative to nothing on the page).
- **Fix:** Delete outdoor :105 sentence 2. Roofing :107 → 'Rooflights and dormers should be planned into the roof set-out, not added after tiling.' and move the woodworm link to the repair paragraph (:95). Delete roofing :98. Hub :250 → 'Where a job is really a structural timber problem rather than a conversion, first fix carpentry covers joists, partitions and floor structures, and timber repair covers decayed beams and roof timbers.' (drop the cost link here; costs is linked elsewhere). Maintenance :69 → 'Rob handles the smaller jobs too: ...'
- **Constraint:** This is a copy change, so it must be checked against PRIVATE/content-guide.md. If the woodworm link moves, keep the roofing→woodworm internal link.

<a id="f129"></a>
#### 129. Roofing page opens with a list of roof parts instead of saying what Rob does

`content-roofing-jargon-hero` · content · **Impact L / Effort S** · **needs owner approval** · verification: confirmed

- **Pages:** /services/roofing-carpentry
- **Problem:** The hero and the main body paragraph are strings of technical terms. A homeowner with a sagging or leaking roof isn't told what Rob does or what to send until the CTA.
- **Evidence:** roofing-carpentry.astro:69 hero 'Rob covers roof carpenter work across West Yorkshire, including traditional cut roofs, timber roof truss work, common rafters, hip and valley rafters, purlins, dormer construction, flat roof joists and targeted rafter repair. A roof is problem-solving in timber: pitch, spans, loads, birdsmouth cuts, plumb cuts, trimmed openings and reveals all have to line up.' :104 'Ridge boards, common rafters, hip rafters, valley rafters, jack rafters, purlins, collars, struts, wall plates, birdsmouth cuts, rafter centres and C16/C24 graded timber all need setting out correctly...' (about 25 terms in two paragraphs).
- **Fix:** Proposed hero: 'Rob builds and repairs roof timbers across West Yorkshire: traditional cut roofs, rafters and purlins, flat roof joists, and the structure behind a dormer. On older roofs he finds the timber that has actually failed and repairs that, rather than stripping more than he needs to.' Cut :104 to one sentence: 'In a cut roof every rafter, purlin and wall plate is set out by hand, so the loads end up where they should.' This saves about 50 words and keeps 'roof carpenter' in the H1.
- **Constraint:** This is a copy change, so it must be checked against PRIVATE/content-guide.md and keyword-strategy.md (primary 'roof carpenter'). Keep secondary terms such as cut roof and rafters once, naturally.

<a id="f130"></a>
#### 130. Timber page says 'not a timber yard' five ways and names materials nothing else on the site shows

`content-timber-hardwoods-hedging` · content · **Impact L / Effort S** · **needs owner approval** · verification: confirmed

- **Pages:** /services/timber-hardwoods
- **Problem:** Much of the page is spent saying what the business is NOT, five times over. It lists Accoya windows and iroko worktops, which appear on no other page, job or case study. The meta description advertises 'Accoya windows'.
- **Evidence:** timber-hardwoods.astro: H2 :110 'Reclaimed timber advice, not a timber yard'; :112 'Heritage Joiners is not a timber yard.'; :115 '...not a merchant list.'; list :43 'Material advice that fits the job rather than a merchant list'; FAQ :21 '...does not sell timber by the yard.' Accoya and iroko: a grep of src/pages and src/content finds them only in timber-hardwoods.astro and services/index.astro, with no mention on /services/windows or /services/kitchens. Description :49 'Oak joinery, hardwood joinery, reclaimed timber, Accoya windows, and material-led timber advice...'
- **Fix:** Say 'not a timber yard' once (keep the H2 or the :112 sentence) and delete the other four. Ask Rob whether he supplies Accoya windows and iroko worktops. If not, remove them from :40-41, :74, :100, :112 and the description. Let the Counting House oak door and staircases paragraph (:106) lead the section, as it's the page's real proof. Estimated cut about 90 words (481→about 390).
- **Constraint:** Copy and description changes must be checked against PRIVATE/content-guide.md. CLAUDE.md: never invent claims, so Accoya and iroko need Rob's confirmation. The description must stay 130–165 chars.

<a id="f131"></a>
#### 131. An unsourced 'most common' claim, a filler answer and a repeated grammar slip

`content-loft-minor-claims-grammar` · content · **Impact L / Effort S** · **needs owner approval** · verification: confirmed

- **Pages:** /services/dormer-loft-conversions, /services/extensions-conversions, /services/hip-to-gable-loft-conversions, /services/velux-loft-conversions
- **Problem:** Small accuracy and editing issues on pages that answer engines quote.
- **Evidence:** dormer-loft-conversions.astro:21 'It is the most common type of loft conversion in this part of Yorkshire' (a local statistic with no source). extensions-conversions.astro:46 'From first survey to finished room it is usually a matter of weeks rather than days' (says nothing). hip-to-gable:236 'Rob's own trade is the joinery — a fully qualified apprentice trained bench hand joiner' and velux:199 'This is where Rob's own trade earns its keep — a fully qualified apprentice trained bench hand joiner' (the appositive describes a person but is attached to 'trade').
- **Fix:** Dormer :21 → 'It suits most terraced and semi-detached houses, which is why it is the one we are asked about most.' Only use this if true; otherwise delete the sentence. Hub :46 → start at 'It depends on the type: a rooflight conversion is quickest, then a dormer, then a hip to gable...' and delete the first clause. Hip :236 → 'The joinery is Rob's own trade. He is a fully qualified apprentice trained bench hand joiner...' and make the same fix at velux :199.
- **Constraint:** Keep the credential phrase exactly as the content guide words it (check PRIVATE/content-guide.md). CLAUDE.md: 'never state a regulation or figure you have not verified'.

<a id="f132"></a>
#### 132. Counting House parent lists the scope 5 times and the award 5 times

`content-cs-counting-house-repetition` · content · **Impact L / Effort S** · **needs owner approval** · verification: confirmed

- **Pages:** /case-studies/counting-house
- **Problem:** The flagship page repeats its own facts box and re-lists the full scope in an 'Outcome' paragraph. The repetition makes the page read longer than its substance.
- **Evidence:** mainWords 1006. The scope appears in the hero facts box (:168), the "The work" H3s, Outcome :243 ("The rear oak staircases and landings, the solid oak front door and frame, the internal frames and boxing-ins, kitchen studwork, beam repairs, toilet-area details and restored original timber all work together…"), Project overview "Key work" (:295) and the "This project in detail" cards. The award appears at :119, :173, :246, :255 (H2) and :303. "one of Pontefract's oldest buildings" appears at :119, :165, :184 and :287. The Location, Building and Recognition rows appear in both the hero box (:160-173) and the Project overview (:282-303).
- **Fix:** Delete the Location, Building and Recognition rows from the Project overview; keep its unique Main materials and Restoration rows. Outcome :243 → "The Counting House is a working town-centre bar and restaurant again, with the new oak and the old fabric sitting together." Mention the award once in the hero and once in its own section, and drop the sentence at :246. Estimated 1006 → ~800 words.
- **Constraint:** This file is the CLAUDE.md case-study exemplar. Removing duplicate rows is not a new pattern, but Rob must agree because future case studies copy it. Award wording must stay exact.

<a id="f133"></a>
#### 133. Area pages: duplicate H2 on Pontefract, a wrong postcode range, a mislabelled heading and drifted service grids

`content-area-small-slips` · content · **Impact L / Effort S** · **needs owner approval** · verification: confirmed

- **Pages:** /areas/pontefract, /areas/wakefield, /areas/yorkshire, /areas/normanton
- **Problem:** Small accuracy and consistency slips on the area pages. Each is cheap to fix.
- **Evidence:** Pontefract has two H2s reading "Nearby areas we cover": pontefract.astro:56 (the village list) and the AreaLinks band (:135). The Wakefield eyebrow (wakefield.astro:34) says "Wakefield WF1-WF4" but the list underneath includes Ossett, which is WF5. pontefract.astro:117 and yorkshire.astro:107 use a spaced hyphen: "Counting House in Pontefract - a project later recognised…". The services grid is hand-copied into 8 files and has drifted: Normanton has 20 links (normanton.astro:76-77 add Internal and External Door Fitting), the other town pages have 18, and Yorkshire has 15 with different labels ("Bespoke Joinery", "Finishing"). None link the 8 newer service pages (loft conversions, banister replacement, door fitting).
- **Fix:** pontefract.astro:56 → "Areas we cover around Pontefract" (matches the Wakefield and Castleford wording). Wakefield eyebrow → "Wakefield WF1–WF5", or move Ossett out; Rob to say which. Use an em dash in the two proof sentences. Agree one service list with Rob and apply it identically to all town pages.
- **Constraint:** Area exemplar is pontefract.astro. Heading text is copy, so check PRIVATE/content-guide.md.

<a id="f134"></a>
#### 134. 19 posts end with a templated '<service> in <town> and West Yorkshire' keyword list, then a second CTA band

`content-templated-closing-sections` · content · **Impact L / Effort S** · **needs owner approval** · verification: adjusted

- **Pages:** sitewide (all /blog/* except /blog/what-is-second-fix-carpentry)
- **Problem:** Each post closes with an H2 section that lists services and towns. It reads as keyword padding, it is near-identical between related posts, and the layout then adds its own CTA band straight after it. Readers get two stacked sign-offs.
- **Evidence:** Trim the keyword-list sentences, but keep the service and area links. For example, keep the [area] links in the herringbone closings, and link /services/... in the loft closing, rather than replacing everything with one contact line.
- **Original evidence (before verifier correction):** Final sections total about 2,440 words across 19 posts (avg about 128 words, 2-11 town mentions each). Examples: external-timber-cladding-castleford.md:88 'across Castleford, Pontefract, Wakefield and the wider West Yorkshire area, as a joiner in Castleford and across the surrounding towns'. loft-boarding-south-kirkby.md:136 'loft boarding, loft storage flooring, raised loft floors and loft ladder fitting around South Kirkby, Pontefract, Wakefield and the wider West Yorkshire area'. herringbone-kitchen-floor-wakefield.md:107 and herringbone-laminate-flooring-hallway.md:97 share the same sentence with 6 town links. can-timber-windows-be-repaired.md:112 lists 7 places. The pillar closing section runs to 263 words. The layout band follows at [...slug].astro:71-73.
- **Fix:** Keep each closing H2 (it names the job town) but cut the body to 2 sentences: where the job was, then the tailored photo request. Example for loft boarding: 'This loft was in South Kirkby. If you want yours boarded, [send Rob a few photos](/contact) — the loft, the hatch and the landing below — for an honest first view.' Saves about 1,500 words across the posts.
- **Constraint:** Copy change: check it against PRIVATE/content-guide.md. Keep the town names in the H2s for local relevance.
- **Also reported as** `dup-blog-closing-pitch-double-cta` (dupes): Job posts end with a templated service-and-town pitch, then a second photo request straight after it. Narrow the fix: keep each closing section's 'This one was in X' line, the service-page link and the job-specific photo list, since they are exemplar structure and internal links. Drop only the generic multi-town list sentence, and de-duplicate the two herringbone closers. Do not add a frontmatter photo-list mechanism. Because flat-roof-repair-wakefield.md is the binding blog exemplar, Rob must approve before any change to all posts. Saving is roughly 30-50 words per post, not 60-100.

<a id="f135"></a>
#### 135. The two gate posts give opposite advice on maintaining treated timber

`content-contradictory-treated-timber-advice` · content · **Impact L / Effort S** · **needs owner approval** · verification: confirmed

- **Pages:** /blog/bespoke-ledged-and-braced-garden-gate, /blog/made-to-measure-side-gate-knottingley
- **Problem:** One post says pressure-treated timber still needs maintenance; the other says it doesn't. Both are about the same product.
- **Evidence:** Garden gate FAQ (md:14): 'treatment resists decay, it doesn't make the timber maintenance-free'. :50 'pressure treatment isn't a guarantee of zero maintenance… periodic maintenance still matter'. Side gate :77: 'It resists rot without needing a maintenance routine nobody will stick to'. FAQ (md:18): 'It does not need it to survive'.
- **Fix:** Change side gate :77 to 'It resists rot for far longer than untreated timber without needing paint, and it is a fraction of the cost of a hardwood that would want oiling.' This drops the 'no maintenance routine' claim. Leave the garden-gate wording as it is.
- **Constraint:** Copy change: check it against PRIVATE/content-guide.md. Rob should confirm which advice he actually gives.

<a id="f136"></a>
#### 136. Credentials sentence repeated in 5 post bodies right under the byline; one copy has no verb

`content-credentials-boilerplate` · content · **Impact L / Effort S** · **needs owner approval** · verification: confirmed

- **Pages:** /blog/commercial-door-closer-replacement-wakefield, /blog/external-timber-cladding-castleford, /blog/kitchen-fitting-wakefield-rental-property, /blog/made-to-measure-side-gate-knottingley, /blog/timber-window-repair-and-restoration-west-yorkshire
- **Problem:** Every post already shows a byline, 'By Rob — bench hand joiner, time served', linking to /about. Five posts repeat the full credentials sentence in the body as well, where it reads as boilerplate. In one it is a broken sentence.
- **Evidence:** [...slug].astro:39 byline on all 20 posts. Body copies: commercial.md:89 'Planned maintenance or one-off repairs, across Wakefield, Pontefract and West Yorkshire, by a fully qualified apprentice trained bench hand joiner, time served.' (no verb); cladding.md:92; kitchen.md:99; side-gate.md:114; pillar.md:300.
- **Fix:** Delete the sentence from the five bodies; the byline and /about carry it. If Rob wants it kept in one place per post, fix commercial.md:89 to 'Planned maintenance or one-off repairs across Wakefield, Pontefract and West Yorkshire.'
- **Constraint:** The phrase also appears on /about and on 9 service pages, so it is probably a canonical phrase in PRIVATE/content-guide.md. Confirm with Rob before removing it from posts.

<a id="f137"></a>
#### 137. Filler lead-ins and stray lines to delete (exact list)

`content-filler-lines` · content · **Impact L / Effort S** · **needs owner approval** · verification: confirmed

- **Pages:** /blog/timber-window-repair-and-restoration-west-yorkshire, /blog/made-to-measure-side-gate-knottingley, /blog/external-timber-cladding-castleford, /blog/loft-room-a-frame-purlin-supports, /blog/loft-boarding-south-kirkby, /blog/listed-casement-window-repair-bradford, /blog/mock-tudor-boarding-repair-castleford, /blog/can-timber-windows-be-repaired
- **Problem:** Throat-clearing phrases come up over 30 times across the posts ('it is worth', 'worth being straight about'), and a few lines are internal notes or non-sequiturs.
- **Evidence:** 'it is worth' ×20; 'worth being straight/precise/plain/accurate' ×8; 'that is the whole…' ×5. Lines to delete or cut: side-gate:108 'The species of the softwood was not recorded, so it is not claimed here.' (internal note); side-gate:104 'Worth being straight about the scope.'; side-gate:51 '…, and it is worth being precise about which one this is.'; A-frame:77 'Worth being straight about, because the distinction matters and plenty of people selling this work are not straight about it.'; loft-boarding:124 'Worth being straight about this, because the two get mixed up…'; Bradford:38 'Worth being straight about one thing:'; pillar:233 'No shortcut workmanship.' (standalone fragment); cladding:90 'Treated timber outdoors is the same material question either way —' (non-sequitur); mock-tudor:94 repeats the /repair-or-replace link already given at :92; can-timber:76 'More on how we approach casement and sash window repair, and on repair or replace as a decision.' (verbless fragment).
- **Fix:** Delete the listed lines and lead-in clauses and keep the sentence that follows each one. For example, side-gate:51 → 'There are three ways to build a gate like this.' Cladding:90 → 'Another treated-timber job is this [bespoke ledged and braced garden gate](…), built from 4x1 tanalised timber with an arched top.' Mock-tudor: delete the first clause of :94.
- **Constraint:** Copy change: check it against PRIVATE/content-guide.md. 'No shortcut workmanship' is a homepage badge phrase; keep it where it sits in a full sentence (loft-boarding:88).

<a id="f138"></a>
#### 138. Small factual mismatches: alt vs caption, closing heading town, 'Almost completed' heading, 'piece of oak'

`content-accuracy-nits` · content · **Impact L / Effort S** · **needs owner approval** · verification: adjusted

- **Pages:** /blog/oak-internal-doors-fitted-normanton, /blog/external-timber-cladding-castleford, /blog/mock-tudor-boarding-repair-castleford
- **Problem:** A few lines say something different from the photo or from another post.
- **Evidence:** Drop the mock-tudor 'piece of oak' item; the text is not present. The oak-doors H2 is an optional tweak, not an error. Keep the alt fix and the cladding:73 H2 fix.
- **Original evidence (before verifier correction):** oak-doors.md:24-25: the alt says 'Two oak internal doors hung off a landing' while the caption says 'Three off one landing.' The image shows two doors plus the edge of a third. oak-doors.md:86: the H2 says 'Oak doors and door hanging across Wakefield' for a Normanton job; every other post's closing H2 names the job town. cladding.md:73: the H2 says 'Almost completed garage wall cladding in Castleford' above the caption 'Top and base detailing finished' and the line 'The finished cladding changed the wall completely'. mock-tudor.md:92: '…instead of a piece of oak', but the Bradford rail's timber species is never stated (that post says only 'New timber').
- **Fix:** Alt → 'Two oak internal doors, and the edge of a third, off a landing with white moulded architraves'. H2 :86 → 'Oak door fitting in Normanton and West Yorkshire'. Cladding H2 :73 → 'Finishing the garage wall cladding'. Mock-tudor :92 → '…just on a modern house with a uPVC board instead of a timber rail.'
- **Constraint:** Copy and alt-text change: check it against PRIVATE/content-guide.md.

<a id="f139"></a>
#### 139. Customer's first name and a listed cottage's street are published

`content-customer-privacy` · content · **Impact L / Effort S** · **needs owner approval** · verification: confirmed

- **Pages:** /blog/made-to-measure-side-gate-knottingley, /blog/listed-casement-window-repair-bradford, /blog/can-timber-windows-be-repaired, /blog/timber-window-repair-and-restoration-west-yorkshire
- **Problem:** One post names a private customer together with her village. Three posts name the street of the Bradford listed cottage and link its Historic England entry, which narrows down a homeowner's property. There is no sign in the repo that either customer agreed to this.
- **Evidence:** side-gate.md:28 'This was a side passage gate for Tracy, at a house in Brotherton, Knottingley.' Bradford.md:30-32 'A Grade II listed cottage on Carr Bottom Road' / 'on Carr Bottom Road in Greengates, Bradford'; it is also named at can-timber.md:67 and pillar.md:117, and the list entry 1133270 is linked at Bradford.md:136 and pillar.md:306.
- **Fix:** Side gate :28 → 'This was a side passage gate at a house in Brotherton, Knottingley.' For Bradford: Rob confirms the owner is happy with the road being named. If not, use 'a Grade II listed cottage in Greengates, Bradford' in all three posts. The list-entry link can stay, since it covers the whole row.
- **Constraint:** Copy change: check it against PRIVATE/content-guide.md.

<a id="f140"></a>
#### 140. Blog meta description promises 'what jobs cost', which no post gives

`content-blog-index-cost-promise` · content · **Impact L / Effort S** · **needs owner approval** · verification: confirmed

- **Pages:** /blog
- **Problem:** The /blog description promises costs. The no-prices rule means every post answers cost with 'it depends', and 16 of the 20 posts are job write-ups rather than advice.
- **Evidence:** src/pages/blog/index.astro:15: 'Practical carpentry and joinery advice from Heritage Joiners — what good workmanship looks like, what jobs cost, and how things should be done properly.' 0 '£' figures in src/content/blog. Cost FAQs (e.g. loft-boarding 'How much does loft boarding cost?') answer 'It depends on the loft'.
- **Fix:** Replace with (162 chars): 'Real carpentry and joinery jobs from Heritage Joiners, written up from the bench: how the work is done, what good workmanship looks like and what moves the price.'
- **Constraint:** Copy change: check it against PRIVATE/content-guide.md. CLAUDE.md no-prices rule: wording only, no figures.

<a id="f141"></a>
#### 141. Photo-CTA wording varies; the layout band does not use the canonical 'honest first view'

`content-cta-wording-inconsistent` · content · **Impact L / Effort S** · **needs owner approval** · verification: adjusted

- **Pages:** sitewide (all /blog/*)
- **Problem:** CLAUDE.md's steer is 'send photos for an honest first view'. The posts use five variants, the shared CTA band uses a sixth, and four posts end on a bare 'get in touch' with no photo prompt.
- **Evidence:** The band text is at [...slug].astro:75; 'honest first view' is used in 6 posts.
- **Original evidence (before verifier correction):** [...slug].astro:73 'Send photos first and Rob can usually give an initial view.' 'honest first opinion': commercial.md:87, cladding.md:94. 'initial view' / 'initial discussion': garden-gate.md:102 and :116. 'practical first view': stud.md:205. Bare '[get in touch](/contact)': second-fix.md:31, garden-gate.md:116, can-timber.md:114, stud.md:205. 'honest first view' is used in 7 posts.
- **Fix:** Band text → 'Send Rob a few photos first for an honest first view.' In the four posts above, replace the bare link with the tailored pattern used elsewhere, e.g. garden-gate :116 → '[Send Rob photos](/contact) of the opening and rough measurements for an honest first view.'
- **Constraint:** Copy change: check it against PRIVATE/content-guide.md. The [...slug].astro template edit is copy only, not structure.

<a id="f142"></a>
#### 142. Stud-wall how-to restates itself twice at the end; only post written in the first person

`content-stud-wall-recap` · content · **Impact L / Effort S** · **needs owner approval** · verification: confirmed

- **Pages:** /blog/how-to-build-a-stud-partition-wall
- **Problem:** After 10 numbered steps, the post repeats them as a 'Key points' list and then restates the introduction. It is also the only post that switches to 'I'. That may be deliberate, since /about is also in Rob's first person, but it is inconsistent with the other 19 posts.
- **Evidence:** Lines 180-193: the 'Key points' list repeats steps 1-10. Lines 195-199 'Why accurate setting out matters' restate line 17 ('the setting out decides how the whole job goes'). First person at :87 'I prefer', :89 'In my experience', :133 'I also like'; elsewhere the post says 'we'. html-validate valid-id ×14: the numbered H2s ('## 1. Planning…') generate ids that start with a digit.
- **Fix:** Delete the 'Key points' list or the :195-199 section, not both (about 150 words). Ask Rob whether the 'I' voice is wanted; if not, change it to 'we'. Optionally drop the numbers from the H2 text (the order is already clear).
- **Constraint:** Copy change: check it against PRIVATE/content-guide.md.

<a id="f143"></a>
#### 143. 10 service and 6 area meta descriptions are keyword lists or templates

`seo-meta-desc-keyword-lists` · seo · **Impact L / Effort M** · **needs owner approval** · verification: adjusted

- **Pages:** /services/windows, /services/timber-repair, /services/finishing, /services/cladding-panelling, /services/bespoke-joinery, /services/maintenance-repairs, /services/outdoor-carpentry, /services/skirting-architrave, /services/timber-hardwoods, /services/woodworm-treatment, /areas/castleford, /areas/featherstone, /areas/knottingley, /areas/leeds, /areas/normanton, /areas/wakefield
- **Problem:** The meta description is the snippet people read before choosing a result. On 10 money pages it is a comma list of search phrases ending in the same 'across Pontefract, Wakefield and West Yorkshire.', with no reason to click: none of the send-photos offer, the 35 years or the repair-first approach. Google tends to replace list-like descriptions with its own snippet. Six area pages share one description that differs only by town name.
- **Evidence:** 7 area pages (castleford, featherstone, knottingley, leeds, normanton, pontefract, wakefield), not 6, share one template description differing only by town. Five further service descriptions (kitchens, first-fix-carpentry, roofing-carpentry, second-fix-carpentry, doors) use the same 'X services across …, including a, b, c' list pattern. Impact L: there is no ranking effect and no Search Console CTR baseline. Do this as an opportunistic rewrite, prioritising pages GSC shows with high impressions and low CTR, with all copy checked against PRIVATE/content-guide.md.
- **Original evidence (before verifier correction):** windows.astro:46 'Sash window repair, timber window repairs, draught proofing windows, and timber window restoration across Pontefract, Wakefield and West Yorkshire.' timber-repair.astro:66 'Timber repair, wood rot repair, wet rot repair, dry rot repair, splice repair, and timber restoration across …'. finishing.astro:44 'Wood staining, wood oiling, timber finishing, French polishing, and sanding and refinishing across …'. cladding-panelling.astro:44 'Wall panelling, tongue and groove panelling, stair wall panelling, and external timber cladding across …'. Same pattern on bespoke-joinery, maintenance-repairs, outdoor-carpentry, skirting-architrave, timber-hardwoods and woodworm-treatment. areas/castleford.astro:18 'Carpenter and joiner in Castleford for kitchens, doors, windows, staircases, flooring, roofing carpentry, repairs, and heritage timber work.' is identical apart from the town on featherstone, knottingley, leeds, normanton and wakefield.
- **Fix:** Rewrite each as: the primary keyword plus town(s), one concrete thing from that page, then the canonical CTA 'Send photos for an honest first view', at 130–165 chars. Example direction for windows (153 chars): 'Sash window repair in Pontefract & Wakefield: rotten sills spliced, sashes freed and draught-proofed, not replaced. Send photos for an honest first view.' For area pages, use one real local detail per town, such as a job already shown in Recent work where one exists. Never drop a town.
- **Constraint:** Copy change: must be checked against PRIVATE/content-guide.md and keyword-strategy.md (both absent). No prices. 'Pine' is banned in prose. Keep all towns.

<a id="f144"></a>
#### 144. Unlayered typography/button CSS silently overrides Tailwind size, margin and padding classes site-wide

`hygiene-unlayered-css-overrides-utilities` · hygiene · **Impact L / Effort M** · **needs owner approval** · verification: adjusted

- **Pages:** sitewide
- **Problem:** typography.css (body, h1-h6, p, .font-display) and components.css (button, a[role=button], .btn) compile outside any cascade layer. Every Tailwind utility lives inside @layer utilities, and unlayered CSS always beats layered CSS. So the text-*, mb-* and max-w-* classes on headings and paragraphs, and the p-* classes on buttons, have no effect. What renders is the clamp() scale in typography.css, not the scale CLAUDE.md documents. Wherever an author asked for a small heading, it renders at full section-heading size.
- **Evidence:** Same evidence, with one addition I verified. `p{max-width:65ch}` (unlayered) overrides max-w-* utilities in both directions. On the homepage at 1350px, a `max-w-2xl` paragraph computes to 687.7px instead of 672px, and a `max-w-xl` paragraph to 618.9px instead of 576px, because 65ch at 18-20px is wider than the utility. Impact on visitors is L. The value is governance: correct CLAUDE.md now with option (b), S effort and no visual change, and treat option (a) as a separate owner-approved visual pass with QA at 375px and 1350px.
- **Original evidence (before verifier correction):** dist/_astro/BaseLayout.D-LCe4m6.css: `body{` (offset 49158), `h1{` (49418) and `button,a[role=button],.btn{font-family:var(--font-ui);...padding:1rem 2rem;font-size:.875rem;text-transform:uppercase}` (50727) sit at brace depth 0, while utilities are inside `@layer utilities`. Computed in headless Chrome at 1350px:
- Every h2 is 44px. That includes /services/doors h2s classed `text-2xl lg:text-3xl` (meant to be 30px) and the /contact card headings "Phone", "WhatsApp", "Office hours" and "Our workshop" classed `text-lg` (meant to be 18px).
- Every h1 is 56px, whether classed lg:text-5xl (48px) or lg:text-6xl (60px).
- Every heading's mb-* resolves to 24px. The gallery category h2 `text-2xl mb-2` renders at 44px with a 24px margin.

At 375px, h1 is 32px and h2 is 28px. Other effects:
- The mobile menu button `p-2` (Header.astro) gets 16px/32px padding and renders 88x56px instead of 40x40.
- `p{max-width:65ch}` caps `max-w-3xl` paragraphs at 550px.
- The contact submit button classed `text-base` renders at 14px uppercase.
- The gallery lightbox close button, meant to be 44px wide, renders 64px wide.

Build-wide, 79 h1, 498 h2 and 602 h3 elements carry text-size classes that do nothing, and 159 buttons have dead padding utilities. SEO.md F17 noticed H1s "exceed the stated scale" but not this cause.
- **Fix:** Owner decision, two options.
(a) The real fix: wrap the element rules in typography.css in `@layer base { ... }` and the button/.btn rules in components.css in `@layer components { ... }`, so the authored classes win. This visibly changes every page (desktop h2s drop from 44px to 30px; small card headings shrink to their intended size), so it needs page-by-page visual QA at 375 and 1350.
(b) No visual change: keep the current rendering and correct CLAUDE.md's 'Headings' rule to say typography.css sets h1-h3 size and margin, and stop adding text-*/mb-* to headings.
Decide before more pages are copied from exemplars on the false assumption that the classes work.
- **Constraint:** typography.css and components.css are on CLAUDE.md's never-edit list. Option (a) changes the site's visual rhythm, which CLAUDE.md says to ask about first. Option (b) edits CLAUDE.md itself.

<a id="f145"></a>
#### 145. Oak door and staircase pages swap facts for abstract praise

`content-cs-abstract-prose-door-stairs` · content · **Impact L / Effort M** · **needs owner approval** · verification: confirmed

- **Pages:** /case-studies/counting-house/oak-front-door, /case-studies/counting-house/oak-staircases
- **Problem:** Both child pages are about 300–360 words, and much of that is atmosphere ('honest', 'presence', 'belonged') rather than the joinery facts a buyer or answer engine would use. The door page has one number (over 60mm thick).
- **Evidence:** "made to look as though it had always belonged" appears 4 times (index.astro:64, :334; oak-front-door.astro:48, :71). "honest" twice (oak-front-door :27 "a heavy, honest door", :38 "felt honest to the building"). oak-staircases :50 "The oak still leads the eye: grain, weight, landing lines and hand-finished edges all doing their part." :60 "…allow them to feel as though the building was waiting for them." mainWords: door 302, stairs 364.
- **Fix:** Cut the abstract sentences: door :38 second sentence, :48 second clause; stairs :50 second paragraph, :60 second paragraph. That is about 70–90 words per page. Ask Rob for 3–4 hard facts each. Stairs: number of flights or treads, how the treads are fixed, finish for outdoor oak. Door: board width and section, how ledges and braces are jointed or fixed, ironmongery, finish. Add only what he confirms.
- **Constraint:** Voice rule: concrete and physical, no hype. Never invent detail; facts must come from Rob.

<a id="f146"></a>
#### 146. FAQ blocks are about 21% of all blog words and mostly restate the post body

`content-faq-restates-body` · content · **Impact L / Effort M** · **needs owner approval** · verification: adjusted

- **Pages:** sitewide (17 posts with faqs)
- **Problem:** Most FAQ answers repeat a section of the same post in different words. That makes posts longer without adding information, and the FAQ section adds a second full copy of the argument after the CTA. Google has shown FAQ rich results only for authoritative government and health sites since Aug 2023, so the duplication gains little in search.
- **Evidence:** The FAQ section renders collapsed <details> between the article and the CTA band ([...slug].astro:51-81), so it adds little visible length. Prune only the true duplicates, for example the loft-boarding FAQs 2-4, which give one answer three times.
- **Original evidence (before verifier correction):** 7,773 FAQ words across 17 posts (36,532 blog words in total). Same-post restatements: bathroom FAQ 'Why does the first bathroom wall panel matter so much?' ('a lean of a couple of millimetres… gets passed along the wall and multiplies… wedge-shaped gap') ≈ body :49. External cladding FAQ 'Should timber cladding be screwed or nailed?' ≈ :67-71 (16.2% verbatim 6-grams). Bradford FAQ 1 (about 120 words) restates the consent section :89-105. Side-gate FAQ 1 (about 130 words) restates :51-59. Loft-boarding FAQs 2, 3 and 4 give one answer three times ('Can you board over loft insulation?', 'How do you board a loft with insulation already down?', 'Can loft boarding be raised above the insulation?') and restate :62-75. Herringbone kitchen FAQs 'Which way should herringbone flooring run?' and 'Why lay the boards out loose' restate :34-47. Which-type FAQ 'Do I need a dormer or will rooflights be enough?' restates :31-37. Flat roof FAQ 'Can you just board over an old flat roof?' restates :47 and :77.
- **Fix:** Per post, keep the FAQs that answer something the body does not: cost drivers, consent, 'do you supply doors', padlock, gap sizes. Delete the ones that restate a section. Aim for 3-4 per post. Where a body section exists only to answer a cost or repair question (garden gate :98-108), delete the body section and keep the FAQ, which is question-shaped and quotable. Saves about 2,500 words.
- **Constraint:** Copy change: check it against PRIVATE/content-guide.md. CLAUDE.md wants FAQs to be genuinely question-shaped, and the kept ones are.

## Word-count budget (the 30–50% question)

The content auditors were asked where a 30-50% cut is real. Their verdict: about **21-29%** across most clusters can go as genuine repetition (restated FAQs, duplicated coverage blocks, templated closing pitches, keyword-list sentences). Pushing to 30-50% would cut into substance that the service pages need in order to rank. Per-cluster detail:

### Word budget: where a 30–50% cut is genuine filler and where cutting would hurt

The user's goal is 30–50% fewer words. Only the homepage and the guides hub are genuinely padded at that scale. Elsewhere the copy is mostly substance, legal text or verbatim reviews, and a blanket cut would remove ranking or trust content.

Measured main words: / 1,167 (hero section 81, not 98), /reviews 1,055 (990 in 'What customers say'), /contact 269, /gallery 887. Other figures match. Exclude the /services card prefixes from the cuts, because they are the target pages' primary keywords in anchor text (SEO.md:377-379). Keep the mapped homepage secondaries in the hero rewrite.

**Plan:** Apply the page-level cuts in the other content-* findings, as a diff for Rob to approve. Do not cut service-index card text below one concrete sentence per card: the cards are the hub's topical coverage and internal-link anchor context. Do not touch review text or the legal pages' substance.

### Word budget: where a 30–50% cut is real and where it would hurt

The 13 pages carry 12,818 main-content words (inventory.json mainWords; about 65 per page of that is the fixed CTA plus the 'Where we work' band). Repetition is concentrated in the six long pages, where FAQs restate the body. The five short pages are thin for high-volume terms; cutting them further would cost rankings.

Use this as a scoping note, not a scored finding. Baseline is 12,818 words across 13 pages (inventory.json). With the tempered cuts (FAQ questions kept, body and FAQ wording trimmed), expect about a 10–15% total reduction, not 20%. The biggest cuts are on door-fitting-costs, external-door-fitting and timber-repair. Do not cut skirting, cladding, bespoke, kitchens or flooring below their filler.

**Plan:** Apply the specific cuts in the other content-* findings. Only door-fitting-costs reaches the 30–50% target honestly, with external close behind at 25%. Elsewhere the remaining words are mostly genuine trade detail. Do NOT cut skirting, cladding, bespoke, kitchens or flooring below their filler: at 420–550 words they need real job content added (wardrobe photos, timber panelling, sanding detail), not removed. Present every cut to Rob as a diff for approval.

### Word budget per page, and a verdict on merging: cut the loft cluster about 29%, keep and fix the thin pages

You asked for 30–50% fewer words where they are filler, and for thin pages to be merged or deleted. The loft cluster can meet the target through the duplication cuts. The thin pages can't lose much without falling well short of the doors exemplar, and none should be merged without search data.

mainWords (inventory.json) → estimated after the cuts in the other findings: hub 1,932→~1,375 (−29%); dormer 1,759→~1,200 (−32%); hip 2,026→~1,385 (−32%); velux 1,660→~1,140 (−31%); costs 2,308→~1,760 (−24%). Loft cluster total 9,685→~6,860 (−29%). Thin pages, net after replacing the junk FAQs with real answers: first-fix 414→~375, second-fix 439→~375, finishing 426→~335, maintenance 390→~335, outdoor 446→~380, roofing 465→~365, timber-hardwoods 481→~390, woodworm 422→~360. Thin total 3,483→~2,915 (−16%). Doors exemplar: 604. Merge candidates weighed: first-fix+second-fix (separate primaries 'first fix joiner' / 'second fix carpenter', SEO.md §7), finishing→flooring (SEO.md §8 'keep'), woodworm→timber-repair (timber-repair already links woodworm twice, at timber-repair.astro:143 and :161), timber-hardwoods→bespoke-joinery (bespoke owns 'fitted wardrobes').

**Plan:** Do not merge or delete any of the 8 thin pages now. Each owns a researched primary keyword, CLAUDE.md says all 18 service pages are being brought up to the doors template as photos arrive, and there is no Search Console data showing any page is dead weight. Cut the filler (other findings) and spend the space on real answers and job links instead. The one merge worth revisiting with GSC data is timber-hardwoods, if 'oak joinery' shows no impressions after the rewrite. Don't cut the costs page below about 1,700 words, because its cost explanation is what answer engines cite.

### Word-cut budget: about 21% of these 19 pages is genuine repetition; 30–50% would cut into substance

The brief asks for a 30–50% cut. On these pages, about 21% is repetition or filler that can go without losing meaning. Cutting further would remove reference tables, conservation evidence or the last real content on thin town pages.

Treat it as a summary or target table for the content diff rather than a standalone finding; the per-page issues are already covered by the individual findings.

**Plan:** Use the per-page targets above when drafting the diff for Rob. Present each page's cuts as before/after text for approval. Do not apply a blanket percentage.

### Per-post word budget: about 10,000 of 36,500 blog words (27%) can go without losing meaning

The cuts are concentrated in a few places: the window explainer, the garden-gate post, FAQ duplication and the closing boilerplate. Most job posts are already tight. Cutting them by 30-50% would remove the method detail that makes them credible and quotable.

Roll-up of the other content findings; the targets are estimates.

**Plan:** Apply as one diff per post for Rob to approve, in this order: the window cluster, then the garden gate, then FAQ trimming, then the closing sections. Do not cut the job-method sections, photo captions, or the cited consent and regulations passages; they are the posts' evidence and what answer engines quote.

## What is already good (keep it)

- [a11y] lang="en-GB" on 79/79 routes and exactly one <h1> on 79/79 (inventory.json). The only heading skip is /404, already noted in SEO.md F17.
- [a11y] The skip link is the first tab stop, becomes visible on focus (ink on bone with an oak outline, BaseLayout.astro:135-140) and moves focus into <main>. Verified: Tab, Enter, Tab lands on the first CTA in main.
- [a11y] Outlines are not removed globally. The only outline-none in src is gallery.astro:231. Browser focus rings show clearly on header nav, phone/WhatsApp buttons, service cards and footer links on the dark band (puppeteer screenshots). Contact inputs add their own 2px oak focus-visible outline.
- [a11y] Reflow: 0 of 79 routes scroll horizontally at 320px (puppeteer sweep, images loaded).
- [a11y] Target size (WCAG 2.5.8): 0 failures across 79 routes at 375px. Hero dots are exactly 24x24 and the footer link lists pass the spacing exception.
- [a11y] Homepage carousel: a Pause/Play toggle whose aria-label updates, 24px dots with aria-pressed, and autoplay plus Ken Burns both off under prefers-reduced-motion (index.astro:215-345). Site-wide scroll-reveal is also skipped under reduced motion and only applied by JS (BaseLayout.astro:158-174).
- [a11y] The gallery lightbox is a native <dialog> opened with showModal: focus is trapped, Esc closes it, focus is restored, arrow keys page through, buttons are labelled, and tiles fall back to plain links without JS (gallery.astro:250-300).
- [a11y] Contact form: every field has a visible <label for>, autocomplete=name/email is set, native required is used, the honeypot is aria-hidden with tabindex=-1, and typed text is kept on error (contact.astro:73-176).
- [a11y] Alt text: 0 of 645 <img> lack alt. In a 40-image sample nearly all alts are specific and physical (e.g. "20mm expansion gap left between the OSB boards on the flat roof deck"), with no filename-style or "image of" alts. Card images on /blog correctly use alt="".
- [a11y] All 16 data tables (guides plus the two pricing pages) use <thead> with <th> column headers. Mobile menu button has aria-expanded and aria-controls, sends focus to Close on open, and Esc closes it and returns focus (Header.astro:41-47, 123-144).
- [seo] Canonicals: 79/79 routes have exactly one absolute, self-referencing HTTPS canonical with no trailing slash (root keeps '/'), matching trailingSlash:'never'. og:url equals the canonical on every route.
- [seo] Open Graph and Twitter: all 13 tags (og:type/site_name/url/title/description/image/width/height/locale, twitter:card/title/description/image) are present on 79/79 routes. og:title and og:description match the page title and description, and every og:image file exists in dist.
- [seo] Titles and descriptions are unique on all 79 routes. 78/79 descriptions are 130–165 chars; the only exception is the noindex /facebook-data-deletion (114). Exactly one <h1> on every route.
- [seo] Robots meta is used only where intended: /404 (noindex, nofollow), /privacy-policy and /facebook-data-deletion (noindex, follow). The two legal pages are filtered out of the XML sitemap in astro.config.mjs.
- [seo] XML sitemap: 76 URLs, exactly the 76 indexable routes, with no noindexed or missing pages. Every entry has a lastmod equal to src/data/lastmod.json, and lastmod is never earlier than a post's pubDate. /blog now shows 2026-11-23, the newest post's date, so SEO.md F08's stale /blog date is fixed (dependency tracking was added to scripts/update-lastmod.mjs).
- [seo] Production 404 handling is correct: one curl to /services/audit-missing-page-20261202 returned HTTP 404 with the custom 'Page Not Found' page, noindex and cache-control: no-store. There is no soft 404.
- [seo] robots.txt on production is byte-identical to dist (Allow: / plus the sitemap line), so Cloudflare's managed robots.txt is not injecting anything. A GPTBot user agent got 200 for /llms.txt.
- [seo] Internal URL hygiene is clean: across all 79 pages there are 0 internal links with a trailing slash, .html, a query string or an absolute self-domain URL. Linkinator found 531 links with 0 broken and 0 redirects.
- [seo] The /sitemap HTML page links all 76 indexable routes and no noindexed ones. rss.xml has 20/20 posts with clean links, descriptions and pubDates, and every page head advertises it.
- [seo] JSON-LD: all 312 blocks parse. One HomeAndConstructionBusiness definition is byte-identical across all 77 pages that carry it (geo, Mon–Fri 09:00–17:00 hours, 10 areaServed, priceRange, Facebook sameAs). There is no Review or AggregateRating anywhere. Service appears only on /services/*, Article on all 4 guides (no Service), and BlogPosting on all 20 posts.
- [seo] FAQPage schema matches the visible text in 226 of 227 questions. Across 48 pages, every BreadcrumbList URL resolves, positions are sequential and the last crumb equals the canonical. The ItemList on /services covers all 26 service pages.
- [seo] llms.txt lists every sitemap URL except the homepage, which only appears as an unslashed 'Website:' line (see the llms finding). The key facts are accurate: the award wording is exact, and the pricing line matches CLAUDE.md's two-page exception including the door-fitting rates.
- [seo] SEO.md items now done: F06 (Doncaster stud-wall post tagged; the gate post is tagged Pontefract), F18 /gallery title (now 'Carpentry & Joinery Gallery in West Yorkshire'), and 6 of 9 F05 links (town grids to bespoke-joinery, extensions, finishing and timber-hardwoods; kitchens to the kitchen post; gallery to services and projects; timber-hardwoods to the oak door and staircase case studies; timber-repair to beam repair). F08 is partly done.
- [ux] No horizontal overflow on any of the 13 audited pages at 375px or 320px (scrollWidth == clientWidth everywhere). Guide tables scroll inside their own wrappers. Measured by /private/tmp/claude-502/-Users-shanem--claude-spares-spare-Hksx6p/06b9e2a2-2716-4830-9dd2-fa771fc99485/scratchpad/agent-scratch/ux.js; results are in agent-scratch/ux-results.json and screenshots in agent-scratch/shots/.
- [ux] Line length is good. At 1350px the longest body paragraph on any audited page is 78 characters per line (/about), with medians of 72–76. On mobile it is 39–49 characters. Body text is 16–18px with roughly 1.7 line-height, and blog posts use a 17px body on a 34rem column.
- [ux] Layout is stable: CLS was 0 on 25 of 26 page/viewport loads, and the worst was /blog on desktop at 0.038. The homepage and service-page LCP element is the hero image, which has fetchpriority=high, a srcset and explicit dimensions. The carousel loads its later slides only after the page has loaded.
- [ux] Service, area and guide pages have WhatsApp and phone buttons in the hero, 48–56px tall, visible above the fold at 375x812 (doors and staircases at 619px/683px; Pontefract and standard-door-sizes at 550px/614px). A 56x56 floating WhatsApp button is on every page.
- [ux] The contact form has very little friction: 3 labelled fields (name, email, message), autocomplete on name and email, a properly hidden honeypot, and a Turnstile check. The submit script keeps everything the visitor typed when sending fails. The submit button is 58px tall.
- [ux] Mobile menu items are 53px tall with clear dividers. Escape closes the menu, focus moves to the close button when it opens and returns to the menu button when it closes, and the menu closes itself when the window is resized to desktop width.
- [ux] The gallery lightbox uses a native <dialog> with no library, the tiles still work as plain links without JS, arrow keys work, and every category blurb links to its service page.
- [ux] The carousel has a pause control, and both the carousel and the scroll-reveal respect prefers-reduced-motion. The scroll-reveal leaves the first section alone, so the hero is never hidden.
- [hygiene] Zero JS bundles: dist/_astro has no .js files at all. Every page carries only 4 small inline scripts totalling 1,530 B (GA4 config 175 B, mobile menu 676 B, email decode 140 B, scroll-reveal 539 B). React is installed but never shipped.
- [hygiene] Fonts are self-hosted and all 18 @font-face rules use font-display:swap. Because of unicode-range, every one of the 158 axe runs (79 routes at 375px and 1350px) fetched exactly 3 latin woff2 files totalling 76,816 B. The cyrillic, greek and vietnamese subsets and the 15 .woff fallbacks (266,576 B) sit in the deploy but no modern browser downloads them, so pruning them is not worth doing.
- [hygiene] Production caching is right for every asset class (one curl each, 2 Dec 2026). HTML: `public, max-age=0, must-revalidate`. /_astro CSS and fonts: `max-age=31536000, immutable`, served as cf-cache-status HIT. /images/*: `max-age=2592000`. HTML is served with brotli. http:// and www each redirect once (301) to https://heritagejoiners.co.uk/. Trailing-slash and .html variants get a 308 to the clean URL.
- [hygiene] The CSS bundle is tight: 51,542 B raw, 9,376 B gzip. Only 33 class rules (5,367 B, 10.4%) match no class in any built page, so purging is not worth the effort beyond deleting dead source files.
- [hygiene] The contact Function gets the fundamentals right. Turnstile is verified server-side and a honeypot is checked. Fields are length-capped (contact.ts:41-43). The email regex excludes whitespace, so reply_to cannot carry header injection. Secrets live only in env vars, the redirect-only responses leak no error detail, and the body is plain text. The JS submit path (contact.astro:156-170) keeps the visitor's text when a send fails.
- [hygiene] The CSP attack surface is small: 2 third-party script origins (www.googletagmanager.com on 79/79 pages, challenges.cloudflare.com on /contact only). There is no third-party CSS, font, image or iframe in the markup and 0 inline on* event handlers, so a script-src policy is feasible.
- [hygiene] No plaintext business email in dist (0 matches). The 404 is a real 404, and linkinator found 0 broken links out of 531. RSS is hand-rolled to avoid a dependency (rss.xml.ts:4).
- [dupes] Very little verbatim boilerplate in body copy. Only 2.6% of all words inside <main> (2,307 of 88,086 across 79 routes) are paragraphs repeated word for word on 5 or more pages. By section: guides 0.1%, case studies 0.2%, blog 1.8%, services 2.9%. Area pages are the exception at 31%. Script: /private/tmp/claude-502/-Users-shanem--claude-spares-spare-Hksx6p/06b9e2a2-2716-4830-9dd2-fa771fc99485/scratchpad/agent-scratch/dup/analyse.py, output in out/report.json.
- [dupes] No pair of pages shares more than 40% of its main text (8-word shingle containment). The highest is /areas/featherstone to /areas/knottingley at 38.4%, and that comes from the shared service grid and area band. The highest pair of body copy is /blog/listed-casement-window-repair-bradford to the window pillar post at 27.3%.

## Dropped by the verifiers (not worth doing)

- **Floating WhatsApp button sits outside every landmark**: The fact is right: axe 'region' fires on all 79 routes for the floating link at BaseLayout.astro:148. But axe tags 'region' as best-practice, with no WCAG criterion (its tags array in axe.json is empty), and Lighthouse does not score it. The link stays reachable: it is the last Tab stop and the last item in reading order. Nearly every page also has the same WhatsApp CTA inside <main>'s CTA block, so landmark users lose nothing. The only fix touches the protected BaseLayout structure. That means no measurable user benefit in exchange for an owner-approval change to a protected file. Not worth doing.
- **Small semantics clean-up: unlabelled navs, no-op role=presentation, /404 heading skip**: None of the three items affects users. (1) The 'two unnamed navs' is an html-validate static artefact. The desktop nav (hidden xl:flex) and the mobile nav (inside #mobile-menu, hidden) are never displayed together, and axe, which tests the rendered page, found 0 landmark-unique violations across all 158 runs. (2) role="presentation" at index.astro:556 and :673 sits on empty background divs, where it does nothing either way. Deleting it is harmless tidying, not an accessibility fix. (3) The /404 heading skip is already in SEO.md F17, and the finding itself recommends leaving it alone because typography.css is protected. If index.astro is being edited anyway, fold the role=presentation deletion into a hygiene batch. It does not belong in the a11y findings.
- **Sticky header permanently takes 105px (12–15% of a laptop screen)**: The measurement is right (105px at 1024 and up, 89px at 768, logo lg:h-20 at Header.astro:22), but the change is not worth making. It gains 16px of vertical space (105 to 89) at the cost of shrinking the brand logo on every page, which is a visual identity change that needs Rob's OK. A 105px sticky header with the phone button is within normal range for a trade site, and no visitor harm was shown.
- **Scroll-reveal keeps content in the bottom 80px of the screen invisible and fades every section in over 0.7s**: I could not reproduce any visitor harm. At load at 375x812 on /, /services/doors, /contact, /about and /areas/pontefract, no .reveal element inside the viewport was left hidden (0 cases). The script skips the hero, honours prefers-reduced-motion (BaseLayout.astro:158-159) and only applies with JS. The cited evidence, that full-page screenshots needed reveals forced on, is a tooling artefact, not a visitor problem. CLAUDE.md documents scroll-reveal as a deliberate site-wide feature, and both files involved are protected.
- **A full Libre Baskerville font (20 KB) loads on every page for two uppercase header lines**: The usage facts reproduce. Libre Baskerville is referenced only by the inline styles at Header.astro:25-26. The latin woff2 is 20,108 B and was fetched on all 158 axe runs, but those were cold-cache runs. The claim that "every page view downloads" it is wrong. A live `curl -sI` on /_astro/libre-baskerville-latin-400-normal.C42RasBZ.woff2 returns `cache-control: public, max-age=31536000, immutable`, so each visitor downloads it once. It is also font-display:swap, so it never blocks rendering, and the wordmark is not the LCP element. The saving is about 15-18 KB once per visitor, under 1% of the 2,081,899 B mobile homepage weight in axe.json. Against that: M effort, an edit to protected typography.css, a new hand-made font file outside the build, and a fragile glyph list. If the wordmark or tagline text ever changes, missing glyphs silently fall back to Georgia, mixing two fonts in one word. Not worth doing for a lean, owner-maintained site.
- **Blog meta description promises 'what jobs cost', which the no-prices rule means the blog can't deliver**: The premise that the no-prices rule means the blog 'can't deliver' cost content is wrong. 13 posts discuss cost drivers without £ figures, which is within the rule. The garden gate post explicitly covers 'wooden garden gate cost' ('no single figure for wooden garden gate cost, because it depends on…'), and posts link to the approved /services/door-fitting-costs page. grep for £ figures in dist matches only the two approved pages. Cost guidance without figures is exactly what CLAUDE.md allows, so the meta description is not misleading. A blog index meta description has negligible ranking or enquiry impact. Not worth doing.
- **Heroes open with the same stacked credential phrase instead of the job**: The 18 occurrences are confirmed by grep. But the four hero intros open with the primary keyword, not the credential: 'Internal door fitting by a fully qualified…', 'External door fitting by…', 'Staircase renovation by…', 'Banister replacement by…'. That is exactly what CLAUDE.md asks for: primary keyword in the opening words. The phrase is canonical, used verbatim in the llms.txt key facts (:3, :14), and is a deliberate trust signal for a time-served joiner against handymen. A visitor lands on one service page, so repetition across pages barely matters. The finding itself concedes the phrase is probably canonical. Not worth changing.

## Decisions needed before Phase 2

1. **Commits.** The brief says to commit per batch, but the repo's CLAUDE.md says never to run git because Rob commits. Which applies here?
2. **Copy changes** (about 60% of findings) need `PRIVATE/content-guide.md` and `PRIVATE/SEO/keyword-strategy.md`, which are not in this clone. Either get them from Rob, or limit Phase 2 to non-copy fixes and present copy changes as a diff only.
3. **Protected files.** The font-swap CLS fix (typography.css), responsive images (image pipeline) and colour changes all need Rob's yes.
4. **Title convention.** "Pontefract & Wakefield" (25 pages) or "Pontefract, Wakefield & West Yorkshire" (the CLAUDE.md template)?
5. **GA4.** Keep it and add call/WhatsApp event tracking, or remove it (179 KB, cookies, consent question)?
6. **Public repo.** The business email is in plaintext in `EmailLink.astro` and the GitHub repo is public. Make the repo private, or accept it (it is already in git history either way).

## Phase 2 results (code fixes only, no commits)

_Scope agreed with Shane: code fixes only. No copy changes, no protected files (tokens/typography/components CSS), no image re-encoding, no git. Seven batches of fixes ran in parallel, each owning its own files, followed by a sitewide contrast pass. A skeptic reviewer checked every batch diff (0 blockers; the useful nits were applied), then the site was rebuilt and re-measured. 51 files changed, +404/−382 lines (plus package-lock.json). The full diff against the pre-change snapshot was kept in the session scratchpad._

### Before / after scorecard

**Accessibility and validation, all 79 routes:**

| Check | Before | After |
|---|--:|--:|
| axe `color-contrast` (serious) | 43 pages / 521 nodes | **1 page / 12 nodes** (homepage persona tags; copy decision, see #19) |
| axe `label-content-name-mismatch` (serious) | 79 pages / 238 nodes | **0** |
| axe `scrollable-region-focusable` (serious) | 3 pages / 12 nodes | **0** |
| axe `region` (best-practice only) | 79 / 158 | 79 / 158 (verifier: not WCAG, left alone) |
| axe `heading-order` | 1 page (/404) | 1 page (left alone, no user impact) |
| html-validate messages | 1,233 | **998** (no-implicit-button-type 158→0, no-dup-class 80→0, aria-label-misuse 13→0, attribute-allowed-values 1→0; +16 `prefer-native-element` for `div role=region` table wrappers, which is the standard scrollable-table pattern) |
| Broken links (internal + external) | 0 / 531 | 0 / 530 |
| Pages whose visible text changed | — | 2, both intended: /sitemap labels now use real page names; /404 shows the real requested path |

**Lighthouse, old build vs new build, served identically** (local brotli server, same machine, median of 3 runs each). The production baseline above cannot be re-measured until Rob deploys, so this is the fair comparison:

| Page | Form | Perf | A11y | BP | LCP s | CLS | KB | Req |
|---|---|--:|--:|--:|--:|--:|--:|--:|
| `/about` | mobile | 99 | 100 | 100 | 0.78 → 0.78 | 0.066 → 0.066 | 395 → 396 | 12 |
| `/about` | desktop | 100 | 100 | 100 | 0.44 → 0.44 | 0.024 → 0.024 | 515 → 515 | 13 |
| `/blog/flat-roof-repair-wakefield` | mobile | 96 | 96 → **100** | 100 | 2.79 → 2.86 | 0.029 → 0.029 | 824 → 825 | 15 |
| `/blog/flat-roof-repair-wakefield` | desktop | 100 | 95 → **100** | 100 | 0.53 → 0.53 | 0.001 → 0.001 | 607 → 608 | 13 |
| `/contact` | mobile | 98 → **99** | 100 | 96 → **100** | 2.31 → 2.16 | 0.045 → 0.045 | 635 → 385 | 17 → **11** |
| `/contact` | desktop | 100 | 100 | 96 → **100** | 0.55 → 0.28 | 0.038 → 0.038 | 633 → 385 | 17 → **11** |
| `/gallery` | mobile | 90 | 100 | 100 | 3.38 → 3.32 | 0.089 → 0.089 | 1060 → 1059 | 19 |
| `/gallery` | desktop | 100 | 100 | 100 | 0.25 → 0.21 | 0.002 → 0.002 | 2919 → 2918 | 38 |
| `/guides/standard-door-sizes` | mobile | 98 | 100 | 100 | 2.38 → 2.38 | 0.015 → 0.015 | 426 → 426 | 12 |
| `/guides/standard-door-sizes` | desktop | 100 | 100 | 100 | 0.53 → 0.53 | 0.017 → 0.010 | 457 → 457 | 13 |
| `/` | mobile | 98 | 100 | 100 | 2.34 → 2.34 | 0.012 → 0.012 | 1055 → 1055 | 30 |
| `/` | desktop | 100 | 100 | 100 | 0.63 → 0.64 | 0.023 → 0.023 | 1490 → 1491 | 34 |
| `/reviews` | mobile | 100 | 100 | 100 | 0.79 → 0.79 | 0.003 → 0.000 | 304 → 304 | 10 |
| `/reviews` | desktop | 100 | 100 | 100 | 0.23 → 0.24 | 0.028 → 0.028 | 304 → 304 | 10 |
| `/services` | mobile | 88 → **95** | 100 | 100 | 2.78 → 2.79 | 0.176 → 0.059 | 944 → 944 | 18 |
| `/services` | desktop | 99 | 100 | 100 | 0.75 → 0.77 | 0.060 → 0.060 | 1761 → 1762 | 29 |
| `/services/doors` | mobile | 97 | 100 | 100 | 2.29 → 2.29 | 0.077 → 0.077 | 440 → 440 | 12 |
| `/services/doors` | desktop | 100 | 100 | 100 | 0.50 → 0.24 | 0.030 → 0.030 | 440 → 441 | 12 |

Reading this honestly:
- **/contact** dropped from 17 to 11 requests and from 635 KB to 385 KB locally, and Best Practices went from 96 to 100 (no Turnstile console error on load). On production the saving is larger: the baseline measured **about 1.9 MB** of Turnstile there, which now loads only when someone touches the form. A browser check confirmed no request to challenges.cloudflare.com before focus, and the request fires after focus.
- **Blog post a11y** went from 95/96 to **100** (contrast).
- **/gallery** LCP barely moved (3.38 → 3.32 s mobile) even though the LCP tile is now eager with high priority. Its LCP is limited by image bytes, not discovery, so the real fix is #10 / #60 (Rob). Inline JS on the page fell from about 22 KB to **3.3 KB**.
- **/services mobile CLS 0.176 → 0.059** (perf 88 → 95) was observed, but nothing in this batch targeted the font-swap shift, so treat it as possibly run-to-run noise. The desktop CLS is unchanged. The real fix (#51) touches typography.css and is waiting on Rob.
- Every other page is unchanged within noise, as expected, since these fixes were not about performance.

**Behaviour checks (headless Chrome, new build):**

| Check | Result |
|---|---|
| Mobile menu is a modal (`role=dialog aria-modal=true`) | pass |
| Page behind the open menu is `inert` | pass |
| Tab never reaches page content while the menu is open (25 presses; the only stop outside the menu is BODY, which is the browser toolbar) | pass |
| Menu scrolls at 375×548; phone button reachable | pass (it was unreachable before) |
| Escape closes the menu, focus returns to the button, inert cleared | pass |
| Current section marked with `aria-current="page"` (desktop and mobile nav) | pass |
| Turnstile not requested until the form is focused | pass |
| Contact banners have `role=status` / `role=alert` | pass |
| Gallery: first tile eager + high priority, second eager, rest lazy | pass |
| Gallery lightbox opens the clicked photo, ArrowRight goes to the next, Escape closes | pass (now reads from the DOM) |
| Homepage slideshow labels match their photos | pass |
| No fixed-background parallax under `prefers-reduced-motion: reduce` | pass (0 elements) |
| 404 shows the real requested path | pass |
| Guide tables are keyboard-scrollable regions (6 on door sizes) | pass |
| `scroll-padding-top` clears the sticky header | pass (112px) |
| JS errors | none (only the expected localhost Turnstile 110200, and the 404 response itself) |

The CLAUDE.md verification checks all pass: build OK; `£` only on the 2 approved pages; the one "pine" is the pre-existing mouldings-guide keyword exception; no plaintext email anywhere in src/dist/public/functions; exactly one `<h1>` on all 79 pages.

### What changed

**Accessibility**

- Muted secondary text `text-ink/40`, `/50`, `/60` → `text-ink/70` (the documented body colour); blog figcaption mix 60% → 70%; flooring eyebrow `text-patina` → `text-brass`; homepage case-study button `text-ink` → `text-bone` on patina. Existing tokens only; dates and captions are slightly darker. (#5)
- Mobile menu: `role=dialog`, `aria-modal`, `aria-label`, background `inert` while open (Header.astro). (#6)
- Mobile menu scrolls on short screens (`overflow-y-auto overscroll-contain`, `min-h-full`). (#11)
- Logo link and "Email Rob" link: accessible names now match the visible text (removed overriding aria-labels; emblem alt and envelope SVG made decorative). (#64)
- `aria-current="page"` plus the existing oak colour on the current nav section. (#79)
- `scroll-pt-28` on `<html>` so the sticky header no longer hides focused elements. (#61)
- Contact form success/error banners are live regions and receive focus. (#7)
- Gallery tile focus ring no longer clipped; the tile's own default ring suppressed in favour of the oak outline. (#62)
- Guide tables: scroll wrappers are `tabindex=0 role=region` with a label taken from the table heading. (#67)
- Star ratings: `role=img` with the existing label; glyphs hidden from screen readers. (#68)
- Homepage parallax uses `md:motion-safe:bg-fixed`. (#69)
- Homepage slideshow labels are generated from each slide's own alt, so they match the photo. (#70)

**Performance**

- Turnstile loads on first form interaction (`render=explicit`), on submit attempt or on a `#contact-form` link, and retries if the script fails to load. (#9)
- Gallery: first two tiles eager, first `fetchpriority=high`. (#8)
- Gallery lightbox reads from the tiles instead of a duplicated 22 KB inline JSON (inline JS about 22 KB → 3.3 KB). (#71)
- `fetchpriority="high"` on the lead image of 4 blog posts and /about; above-the-fold case-study cards no longer lazy. (#72)

**Security and hygiene**

- `EmailLink.astro` holds only the precomputed base64; no plaintext address in source. Rendered output is byte-identical. (The address remains in the public repo's git history.) (#15)
- `_headers`: added HSTS (1 year, includeSubDomains, no preload), Permissions-Policy, X-Content-Type-Options, COOP, and a **report-only** CSP covering self, GA4 and Turnstile. Fixed the stale comment. Cache rules untouched. (#82)
- `functions/api/contact.ts`: CR/LF stripped from header and subject values, field length caps, outbound fetches wrapped with generic errors, send-response status checked, server-side Turnstile verification kept. (#83)
- Removed unused `react`, `react-dom`, `@astrojs/react`, `lucide-react`, `@types/react*` (no imports, never registered); tsconfig React JSX settings removed. (#95)
- Deleted dead `PricingAnchor.astro` (unused, and it held £ figures). (#94)
- html-validate fixables: button types, duplicate classes (PhoneLink now de-duplicates its classes), aria-label misuse, the empty `src` on the lightbox image. (#99)
- "Ackworth" now comes from `siteConfig` on the door guide and 5 service pages (rendered text identical). (#102)

**SEO and structured data**

- Service schema uses each page's real hero/OG image and real name instead of the placeholder and category label. (#87)
- Article/BlogPosting publisher references the site's existing Organization `@id`; case studies use their real image. (#86)
- `og:image:width/height` 1200×630 emitted only for the default social card, not for photos of other sizes. (#88)
- /sitemap labels use real page names (e.g. "Loft Conversions", not "Extensions Conversions"). (#116)
- 404 shows the real requested path (client-side `textContent`, wraps long paths). (#80, path bug only; the copy part is still open)

### Deliberately not done (and why)

- **All copy changes** (about 95 findings: homepage and contact hero intros, persona tags, keyword-list FAQs, duplicated loft planning rules, area page templating, wardrobe proof, the PVC/timber positioning, customer names, alt-text accuracy, titles, meta descriptions, llms.txt lines). Out of scope by your choice, and they need `PRIVATE/content-guide.md`, which is not in this clone. They remain in the prioritised list above, with exact quotes and proposed wording, ready to become a diff for Rob.
- **Hero phone/CTA additions** on /contact, /services and hub pages: these are layout and copy decisions. The highest-impact item on the list (#1-#3), but it is Rob's call.
- **Font-swap CLS fix** (#51): needs `typography.css` (protected) or reversing a documented no-preload decision.
- **Responsive images / srcset** (#60): changes Rob's image pipeline.
- **Oversized photos** (#10): per CLAUDE.md these go back to Rob to re-export, not re-encoded here. List of 21 files in the finding.
- **Duplicate and unreferenced images** (#104, #97): Rob's assets; deletion is his call.
- **Call/WhatsApp tracking and GA4** (#18, #101): waits on the keep-or-remove-GA4 decision.
- **Manifest icon** (#105): no correctly sized 512×512 icon exists. Needs a new export.
- **Enforcing CSP:** shipped as report-only on purpose. Switch to enforcing after a week of clean reports.
- **Header phone below 1280px, floating WhatsApp overlap, blog portrait heights, footer/gallery length:** visual layout changes, so they need Rob's sign-off.
- **Unlayered CSS overriding Tailwind** (#144): lives in protected CSS files.
- **No commits:** per your instruction and the repo's CLAUDE.md. Everything is left as uncommitted working-tree changes for Rob to review.

### Follow-ups for you or Rob

- **Deploy, then re-run Lighthouse on production** to confirm the /contact saving (expect about 2.3 MB → about 0.4 MB on mobile).
- **Watch the CSP reports** (browser console / Cloudflare) for a week; if clean, rename `Content-Security-Policy-Report-Only` to `Content-Security-Policy`. If Plausible is ever enabled, add `https://plausible.io` first.
- **Decide on GA4.** Either set up key events for phone/WhatsApp taps (GA4 admin: enhanced measurement outbound clicks + key events), or remove it and drop the cookie question entirely.
- **Public repo:** make `ShaneMuir/heritagejoiners` private, or accept that the email is in its history.
- **Search Console:** submit the sitemap, check Core Web Vitals field data (CrUX), and watch the "Page indexing" report after the copy changes.
- **Google Business Profile:** link it from LocalBusiness `sameAs` and keep the name, address and phone identical to `site.ts`.
- **Ask Rob to re-export the 21 oversized photos** and to approve the copy diff (start with findings #1-#3: the hero intros and putting the reviews on the homepage).
- **Turnstile hostname:** add `heritagejoiners.test` in the Turnstile dashboard if you want the form to work locally.

## Local environment note

The local vhost `heritagejoiners.test` serves `dist/` with `DirectorySlash Off` plus a `.html` rewrite, so `/services` serves `services.html` the way Cloudflare does. Without `DirectorySlash Off`, Apache redirects `/services` to `/services/` and returns 403, which produced false "broken link" and axe results in the first pass (since corrected).

## Phase 3: visual and navigation redesign (no commits)

Asked for after Phase 2: "a decent revamp", option B header, a better hero slider and a sticky nav that shrinks on scroll. Brand colours, fonts, logo artwork and page copy are unchanged, except the homepage hero intro and the hero's trust line.

### What changed

| Area | Before | After |
|---|---|---|
| Header | One crowded bar: logo with a three-part tagline, 8 nav links and a phone button | Two tiers. A slim ink top bar carries the trust line, WhatsApp and phone. Below it the emblem and wordmark sit on their own (tagline removed), with 5 nav items and a solid "Get a quote" button |
| Sticky behaviour | Static sticky bar | Top bar collapses and the main bar tightens, with the logo scaling down and a shadow added, once the page scrolls past 24px. rAF-throttled, no layout shift (homepage CLS 0.023 → 0.001 desktop) |
| Navigation | Services, Gallery, About, Case Studies, Blog, Guides, Areas, Contact | Services (mega menu, 26 services in 5 groups), Our work (case studies, gallery, reviews), Advice (guides, blog, repair or replace), About, Areas. Menus open on hover and keyboard focus and close with Escape. Data lives in `src/data/nav.ts` |
| Mobile menu | Flat link list | Full-screen dialog with grouped, two-column services, Call and WhatsApp buttons, and the page behind made inert |
| Mobile contact | Floating WhatsApp bubble only | Fixed bottom bar: Call Rob, WhatsApp, Get a quote. It hides while scrolling down and returns on scroll up or after a pause. The floating bubble is now desktop only |
| Homepage hero | Pale wash over the photo, five dots, long intro | Dark cinematic overlay, slow Ken Burns zoom, captioned "Recent work" link per slide, segmented progress bar, prev/next/pause, swipe and arrow keys, pauses on hover and focus, and stills under reduced motion. Trust row: Google rating, Heritage Award, 35+ years |
| Reviews | Only on /reviews | Homepage strip of all 11 Google reviews, scroll-snap with arrows. Reviews moved to `src/data/reviews.ts` so both pages share one source |
| Trust strip | Dark band that merged into the hero | Light band with dividers |
| Page transitions | None | Cross-fade between pages using the native View Transitions API (CSS only, skipped under reduced motion) |
| Global button rule | Unlayered, so it overrode Tailwind on every `<button>` and every button jumped on hover | In `@layer components`. The hover lift applies only to `.btn` and `a[role=button]` |

New files: `src/data/nav.ts`, `src/data/reviews.ts`, `src/components/layout/MobileActionBar.astro` and `src/components/sections/ReviewsStrip.astro`. Deleted: `src/components/layout/Nav.astro`. No new dependencies and no JS bundles; everything is inline scripts.

### Measured after the redesign

Lighthouse, median of 3 runs, served locally with brotli, Phase 2 build vs redesign:

| Page | Form | Perf | LCP | CLS | a11y |
|---|---|---|---|---|---|
| Home | mobile | 98 → 97 | 2345 → 2566ms | 0.012 → 0.020 | 100 → 100 |
| Home | desktop | 100 → 100 | 629 → 653ms | 0.023 → 0.001 | 100 → 100 |
| Doors | mobile | 97 → 97 | 2290 → 2315ms | 0.077 → 0.075 | 100 → 100 |
| Doors | desktop | 100 → 100 | 241 → 525ms | 0.030 → 0.029 | 100 → 100 |
| Contact | mobile | 99 → 98 | 2166 → 2223ms | 0.045 → 0.044 | 100 → 100 |

- **axe-core, 79 pages × 2 viewports:** the only remaining violation is a `heading-order` on /404. It was already there after Phase 2.
- **Behaviour checks pass:**
  - Menu dialog role and inert background.
  - Escape closes the menu.
  - `aria-current` is set.
  - Carousel slide labels are present.
  - Lightbox works.
  - Turnstile loads lazily.
- **Turnstile error 110200 locally is expected.** The site key isn't valid on the local host.

### Follow-ups

- Homepage mobile LCP rose by about 220ms, still green. The likely cause is the hero text's entrance animation (not confirmed). Try dropping the `hero-rise` delay on the `<h1>` if that matters.
- Guides, contact, blog index, the areas index (its hero is a map, which a dark overlay would hide) and case studies still use the light hero style.
- `CLAUDE.md` still documents the light hero as the service and area page template, so update it before any new page is copied from it.
- The hero intro sentence and trust line are new copy. Rob should read them before they go live.

### Dark hero extended to service and area pages

All 27 service pages, including `/services`, and the 8 town area pages now use the same dark photo hero as the homepage:
- Ink overlay.
- Brass tracked eyebrow.
- Bone heading and intro.
- Oak WhatsApp button, with the phone button as a new `outline-light` variant of `PhoneLink`.

The change was a class swap inside each hero block. No copy changed.

A slow zoom on the hero photo was tried and taken out. It pushed mobile LCP on /services/doors from 2314ms to 3460ms (median of 3 runs).

Without the zoom, mobile Lighthouse figures (median of 3 runs) are:

| Page | Perf | LCP | CLS |
|---|---|---|---|
| /services/doors | 97 | 2314ms | 0.078 |
| /areas/wakefield | 93 | 3166ms | 0.018 |

Wakefield's LCP was already 3098ms on the Phase 2 build, so it is not caused by this change. The likely cause is the size of its hero image (not confirmed).

axe across all 79 pages at both viewports still shows only the old /404 `heading-order` issue. The `£` check still matches only the two approved pricing pages.

### Footer rebuilt (option A, the quiet three-tier layout)

**Before:** 38 links shown at equal weight across Navigation, Areas and two Services columns. The Services list had only 22 of the 26 services. There was no call to action, and the footer was 1985px tall on mobile.

**After:**
- **Top:** a call to action ("Got a job in mind? Send Rob a photo.") with WhatsApp and phone buttons.
- **Middle:** a brand column with the address, hours, email and Facebook, then three short link columns:
  - Services: seven common services plus "All services".
  - Our work.
  - Company.
- **Bottom:** areas shown as small tags, then a legal line carrying the Google rating and the award wording.
- **On phones:** each link column is a `<details>` element that starts collapsed. The HTML ships with the columns open, so every link is still visible if JS fails.

**Results:**
- 29 internal links, none broken.
- The mobile footer is 1143px tall, down from 1985px.
- axe is now clean on all 79 pages at both viewports. The /404 `heading-order` issue came from the old footer's `<h3>`s, so it has gone too.

Footer links no longer cover every service page. The header mega menu now links all 26 from every page. `CLAUDE.md`'s "register in footer `serviceLinks`" step is out of date and should be updated.

### Areas page rebuilt (option A, the interactive map)

**Before:** the illustrated map was cropped and faded behind the hero text, which made its own title show through. Below it sat eight plain text cards and an uncaptioned photo.

**After:**
- **Map:** shown in full beside a town list, with gold pins over each town's printed dot. Hovering or focusing a town lights its pin, and the reverse. The pins duplicate links already in the list, so they are `tabindex="-1"` and `aria-hidden`.
- **"Is my town covered?" postcode checker:** inline JS, and nothing is sent anywhere. It only answers yes for the districts the site already names (WF1–4, WF6–11), says "selected work" for LS, and says "may still be covered, send photos" for any other WF district. For everything else it says "outside the usual patch". The section stays hidden until its script runs.
- **Counting House:** now a captioned case-study card using the exact award wording.
- **CTA band:** added at the end of the page.

**Measured (Lighthouse mobile, median of 3 runs, Phase 2 build vs now):**

| | Perf | LCP | CLS | a11y |
|---|---|---|---|---|
| Phase 2 build | 98 | 2286ms | 0.011 | 100 |
| Now | 98 | 2419ms | 0.016 | 100 |

axe is clean across all 79 pages at both viewports.

### Dropdown hover gap fixed

The Services mega panel hangs off the bottom of the header bar, not off the link, so moving the pointer down crossed a dead strip of roughly 20px and the menu closed. Two changes fix it:
- An invisible bridge under each dropdown link.
- A 0.2s grace period before a menu closes. Moving onto a different menu still closes the old one at once.

A scripted pointer walk from each link down into its panel now keeps all three menus open, both at the top of the page and when scrolled.

### About page reworked

Rob's wording is kept and rearranged. No new claims have been added.

New sections:
1. Dark intro with a portrait photo.
2. Four key facts: 35+ years, NVQ Level 2, Pergo Certified Installer and the Heritage Award, which links to the case study.
3. A four-step "bench to building" timeline.
4. "Good joinery is problem-solving" beside the workshop photo.
5. Three numbered approach steps.
6. "Where the work has been" as tags, plus Counting House and Dunster Windows case-study cards.
7. The reviews strip.
8. Area tags.
9. CTA.

The old intro had lost its paragraph spacing and read as one block. That is fixed.

**Results:**
- axe is clean on all 79 pages.
- Lighthouse mobile, median of 3 runs: perf 99 → 99, CLS 0.066 → 0.066, a11y 100.
- LCP went from 793ms to 1997ms, still in the green. The likely reason is that the largest element is now the hero photo rather than the old block of text (not confirmed).

### Services dropdown flush with the header

- The mega panel now sits directly against the main bar, with no top padding. The measured gap is -1px.
- The close delay is kept under reduced motion as well, so a fast diagonal move into the Doors column no longer closes the panel.

### Contact page reworked

- **Hero:** dark, matching the service and area pages. The eyebrow reads "Contact".
- **"Three ways to reach Rob":** a sticky column of cards.
  - WhatsApp, marked "Quickest".
  - Call Rob, with an "Open now" / "Closed now" badge. The badge is worked out in UK time from `siteConfig.hours`.
  - Email, still through EmailLink, so the address stays base64 only.
  - Office hours and the workshop address.
- **Form:** sits in a white card beside the cards.
  - New optional fields: phone, postcode, and "What's the job?".
  - `functions/api/contact.ts` reads the new fields and puts them in the email. The job and postcode also go in the subject line.
- **"What to send" and "What happens next":** new sections below the form.
- **"Get a quote" buttons:** in the header and the mobile action bar, they now go to `/contact#contact-form`. That lands on the form and loads Turnstile straight away.

**Checked:**
- Turnstile only loads once a field is focused, or when the page is opened at the form.
- Sending without the security check shows the hint, sends nothing, and keeps everything typed.
- axe is clean on all 158 page and viewport runs.
- The `£` check matches only the two approved pages.

**Not checked:** the Function itself. Apache only serves static files locally, so the new email fields need testing on a Cloudflare preview deploy.

Lighthouse, /contact, Phase 2 build vs now:

| | Perf | LCP | CLS |
|---|---|---|---|
| Mobile, Phase 2 | 96 | 2660ms | 0.045 |
| Mobile, now | 94 | 2775ms | 0.055 |
| Desktop, Phase 2 | 100 | 646ms | 0.039 |
| Desktop, now | 100 | 816ms | 0.030 |

Two runs each. One desktop run failed and is not counted.

### Case studies reworked (index, Counting House + 4 sub-pages, Dunster)

New shared components live in `src/components/case-study/`, so all seven pages are built from the same parts:

| Component | What it does |
|---|---|
| `CaseStudyHero` | Dark hero with a visible breadcrumb trail, an optional award badge and an optional facts strip. `cover` puts a landscape photo full-bleed; `split` frames a portrait photo, as on the about page. |
| `FeatureRows` | Numbered alternating rows. Image rules are as before, and a three-photo row now shows one wide tile with two below, with no orphan tile. |
| `ReviewBand` | A Google review as a pull quote. The text is passed in word for word. |
| `AwardBand` | Dark band with the award photo and the exact award wording. |
| `CountingHouseParts` | Photo cards for the four sub-pages. Each sub-page shows the other three, plus a link back to the overview. |
| `CaseStudyCTA` | Related-service chips and the WhatsApp and phone buttons on ink. |

- **Index:** a large card for each project, with scope chips and the award pill on The Counting House, then the award band, a "More of the work" row (gallery, blog, reviews) and the CTA.
- **Copy:** all existing copy is kept, apart from three new lines that need Rob to check them:
  - the index hero eyebrow, "Real jobs, written up";
  - the intro under "The work" on The Counting House;
  - the "More of the work" card text.

**Checked:**
- axe is clean on all 158 runs. The step numbers were changed from brass to oak for contrast.
- Every page has exactly one `<h1>`, and every image path resolves.
- The `£` check matches only the two approved pages.

Lighthouse, mobile, Phase 2 build vs now:

| Page | Perf | LCP |
|---|---|---|
| Counting House | 92 → 95 | 3429ms → 2944ms |
| Dunster | 83 → 83 | about 4.7s both times |

Dunster's slow LCP was there before this work. Its hero `sash-window-refurbishment-pontefract.webp` is 520 KB, about five times the usual export, and Rob should re-export it.

### Gallery and reviews reworked

**Gallery**
- **Hero:** the shared dark hero, with a facts strip showing the photo count, section count, area and "tap to enlarge".
- **Filter chips:** one per section, each with its photo count.
  - Without JS they are plain jump links.
  - With JS they filter the grid in place and set the `#hash`, so `/gallery#g-flooring` opens pre-filtered.
  - A polite live region announces how many photos are showing.
- **Tiles:** square, with the caption over a gradient and an enlarge icon that appears on hover and always shows on touch.
- **Lightbox:** only steps through the photos currently shown, e.g. "1 of 10" for Staircases.
- **Ending:** the shared CTA band.

**Reviews**
- **Hero:** dark, with the Google and Facebook buttons and a framed rating card. The rating is still worked out from `src/data/reviews.ts`.
- **Cards:** every review sits in a masonry grid, word for word, with initials and the job.
- **Ending:** a CTA with related links.

**Checked:**
- The filter, the hash deep link, the no-JS fallback and the lightbox all behave as described.
- axe is clean on all 158 runs.

Lighthouse, mobile:

| Page | Perf | LCP |
|---|---|---|
| Gallery | 90 → 89 | 3.3s → 3.8s |
| Reviews | 100 → 100 | unchanged |

The gallery's LCP is now the hero photo, not a tile, which is why it rose.

### Guides and blog reworked

**Guides (index + 4 guides)**
- **Heroes:** all five now use the shared dark hero (`CaseStudyHero`) in place of the light `from-bone/95` fade. Each guide has a visible "Guides / title" breadcrumb.
- **On this page:** new `GuideContents` component under each guide's hero. It is a numbered jump list built from the guide's own h2s, which now carry ids and `scroll-mt-28`. Plain anchors, so it needs no JS. The guides run to 8–16 sections.
- **Ending:** the shared CTA band, keeping each guide's original CTA wording, with a "Related reading" row of the matching services and the other guides. `CaseStudyCTA` gained an optional `relatedLabel` prop.
- **Index:** one 2×2 grid of large cards with the category on each card. With only four guides, grouping by category left half-empty rows. `guideCards` and the ItemList schema are unchanged, so new guides still register the same way.

**Blog index**
- **Hero:** dark, with a facts strip built from the posts themselves (post count, real-job count, town count, latest date).
- **Latest post:** shown as a wide feature card.
- **Two sections:** "Real jobs, written up" (posts with `areas`, with a town badge on the photo) and "Advice and explainers" (untagged). Both newest first.

**Post template (`blog/[...slug].astro`, all 20 posts)**
- **Header:** a dark header with a breadcrumb (Blog / Real job or Advice), town chips from `areas`, the h1, the description as a lead, and a byline / date / read-time row.
  - It deliberately does not use the photo, because every post already opens with its `ogImage` as the first figure.
- **Body:** the prose styling is untouched.
- **After the body:**
  - an author line and "All posts" link;
  - "More from the blog", three posts with same-town posts first;
  - the shared CTA band, whose related links include "Joiner in <town>" when that area page exists.

**Checked:**
- One `<h1>` per page.
- £ figures only on the two approved pages.
- No `rob@` in `dist`.
- The only "pine" is the existing "pine torus skirting" keyword line.
- axe is clean on all 158 runs.

Lighthouse, mobile, median of 2 runs:

| Page | Perf | LCP |
|---|---|---|
| /guides | 91 → 91 | 3.4s → 3.3s |
| /guides/standard-door-sizes | 98 → 97 | 2.4s → 2.6s |
| /blog | 89 → 91 | 3.8s → 3.5s |
| Normanton doors post | 95 → 92 | one outlier run; the other run was 2.93s → 2.94s |

Desktop scores are 100 on all four pages.

**For Rob:**
- The blog hero photo (`heritage-joiners-pontefract-blog.webp`, 1200×541, 14 KB) looks soft at full width. A larger export would sharpen it.
- New wording to check:
  - "From the van" / "Real jobs, written up" / "Advice and explainers", and their intro lines;
  - "Proper names, real measurements" on the guides index;
  - "Got a question these don't answer?"

### Repair-or-replace and utility pages reworked

**Repair or replace**
- **Hero:** the shared dark hero, using the splice-repair photo. The facts strip lists the four stages.
- **Four stages:** a "least intervention → most intervention" scale above four cards in one row. Each card has a numbered badge on its photo, a "Stage n" label and the stage name.
  - Each "Related service" link now names its service: Timber windows, Timber repair, Doors.
  - All copy is unchanged.
- **Ending:** the "Related services" tile row and the old light CTA are merged into the shared dark CTA band. It keeps the "Send photos before you decide" wording and adds a link to the Dunster windows case study.

**Shared header:** new `src/components/sections/PageHeader.astro`, a dark text-only header with the same type and colours as the photo heroes. It is used on the site map, privacy policy and Facebook data deletion pages. The legal pages keep their noindex settings and body text untouched; "Last updated" sits in the header.

**Site map:** the dark header with a page count, then each group as a white card in a three-column masonry layout with a link count, then the shared CTA band. The route discovery and label logic are unchanged.

**404:** a dark full-width section with a large brass 404 and the original wording, including the inline script that shows the missing path. It has "Return home" and phone buttons plus a row of popular-page chips. It no longer uses `Button.astro`.

**Checked:**
- One `<h1>` per page.
- No "pine".
- £ figures only on the two approved pages.
- No `rob@` in `dist`.
- noindex is still on the 404 and both legal pages.
- axe is clean on all 158 runs.

Lighthouse, mobile, median of 2 runs:

| Page | Perf | LCP |
|---|---|---|
| Site map | 100 → 100 | |
| Privacy policy | 100 → 100 | |
| Repair or replace | 100 → 87 | 0.8s → 4.1s |

Desktop scores are 99–100.

Why repair-or-replace dropped:
- The LCP was text and is now the 94 KB hero photo.
- On mobile, Chrome also starts fetching the three lazy stage photos just below the fold (95–98 KB each), and they share the bandwidth.

It is in line with the other photo-hero pages (gallery 89, blog 91). If the score matters more than the photo, swap the hero for `PageHeader`.
