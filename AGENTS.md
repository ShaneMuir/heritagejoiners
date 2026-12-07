# Heritage Joiners — build conventions

Astro static site, deployed via GitHub → Cloudflare Pages. No React, no client frameworks — plain Astro components and small inline scripts only. The owner (Rob) commits and pushes himself.

**This file is the rulebook. If any other file disagrees with it — notes in `PRIVATE/`, old work orders, anything in `PRIVATE/archive/` — this file wins.** `AGENTS.md` and `CLAUDE.md` are identical copies; whenever one is changed, copy it over the other so they never drift. Finished one-off work orders live in `PRIVATE/archive/` for history only — never follow them.

**Golden rule: never invent a new visual pattern. Every new page is built by copying the exemplar file for its type (listed below) and swapping the content.**

The whole site is one theme. Same layouts, same heading scale, same fonts, same section rhythm, same colour tokens — on every page, every time. If a change would make one page look different from the rest, stop and ask first.

**Never edit these:** `src/styles/tokens.css`, `src/styles/typography.css`, `src/styles/components.css`, or the structure of `src/layouts/BaseLayout.astro`. Never add a new colour, font, heading size or spacing value — use the tokens and the scale below.

**The site was redesigned in December 2026** (Shane's revamp, merged 07/12/2026): a dark photo hero on every page, a two-tier sticky header with a services mega menu, a mobile call/WhatsApp bar, and shared components for case studies and guides. Everything in this file describes that design. `components.css` and `BaseLayout.astro` as merged are the baseline — still never edit them without asking. Shane's full audit of the site is kept privately in `PRIVATE/shane-site-audit-2026-12.md` (reference only, like everything in `PRIVATE/`).

## Hard rules

- **Git:** never run git commands (no add/commit/push/status). When asked for a commit message, output message text only.
- **Email:** the business email must never appear in plaintext anywhere (HTML, JS, schema, config). It lives base64-encoded in `src/components/ui/EmailLink.astro` only. Never add `email` back to `siteConfig`.
- **Contact details:** always read from `src/config/site.ts` (phone, address, WhatsApp, socials). Never hardcode.
- **A published URL must never break.** Once a page is live, Google knows its URL, and a 404 shows up as an error in Search Console. Never rename, move or delete a live page, or change a blog post's filename. If Rob asks for a change anyway, add a permanent 301 from the old URL to the new page in `public/_redirects` in the same change, update every internal link and `llms.txt`, then confirm after the build that the old URL redirects and nothing on the site links to a missing page.
  **This is enforced automatically:** `npm run build` ends with `scripts/check-urls.mjs` (the `postbuild` hook). Every URL ever published is listed in `src/data/lastmod.json` — new pages are added on build and entries are never removed — and the check fails the build, naming the URL, if any of them has no page and no redirect, if a redirect points at a missing page, or if any internal link is broken. On Cloudflare a failed build is never deployed, so the live site stays as it was. Never delete an entry from `lastmod.json` to make the check pass — fix the cause. A warning that an internal link "goes through a redirect" means update that link to the new URL. Run it on its own with `npm run check-urls`.
- **robots/noindex:** the site is fully indexable. `noindex` exists on exactly three pages, deliberately: the 404 page, `/privacy-policy` and `/facebook-data-deletion` (via the `noindex` prop). Never add noindex anywhere else, never add site-wide noindex, and never edit `public/robots.txt` without being asked.
- **PRIVATE/ folder:** gitignored, owner's private notes. Never copy anything from it into `src/` or `public/`, never reference it in site code.
- **Fonts:** self-hosted via @fontsource (Fraunces, Source Serif 4, Inter, Libre Baskerville). Never add Google Fonts CDN links or any third-party CDN.
- **No new JS libraries.** The site ships zero JS bundles apart from small inline scripts.

## Content guardrails (non-negotiable)

- **Before writing or editing ANY copy on the site, read `PRIVATE/content-guide.md` in full and follow it.** It is the voice guide — tone, canonical phrases to use, clichés to avoid, per-page notes. It beats `PRIVATE/about.md` where they disagree. This applies to every wording change, however small: page copy, headings, card descriptions, alt text, meta titles and descriptions. Read the file, don't work from memory of it.
- **"Pine" is a keyword-only word.** In ordinary prose never write it — say "original timber", "original exterior frame", "original Victorian door", "softwood" or "redwood". The single exception is where it is genuinely the search term people use for a product (e.g. "pine skirting" on the mouldings guide). Even then, use it sparingly and in a materials context, never as general description. If in doubt, write softwood.
- Award wording, exactly: **"Heritage Award at Pontefract Civic Society's 2025 Design Awards"** — never "restoration award". The **project** won the award, not Rob — never "award-winning joiner".
- **Reviews: real Google reviews only, word for word.** They all live in `src/data/reviews.ts`, which feeds `/reviews`, the homepage reviews strip, and the star rating and review count in the header and footer — so adding one there updates the whole site. Add a review only when Rob supplies it; never edit, shorten or tidy its wording (spelling and line breaks are the reviewer's own). A review quoted on a case study goes in `ReviewBand`, also word for word. **Never add review schema** (`Review`/`AggregateRating`) — self-serving review markup breaks Google's rules. Never invent quotes, prices or claims.
- **No prices anywhere on the site**, with two exceptions. No £ figures, price bands or
  estimates on any page — steer to "send photos for an honest first view" instead.
  **The only two exceptions are `/services/loft-conversion-costs` and
  `/services/door-fitting-costs`.** Both are deliberate, Rob-approved exceptions, and
  they are not the same kind of figure:
  - `/services/loft-conversion-costs` carries **broad industry guide ranges** by
    conversion type. Not Heritage Joiners quotations, and the page says so.
  - `/services/door-fitting-costs` carries **Rob's own fitting rates** (approved
    23/11/2026): internal doors from £60 a door when several are done together, fire
    doors from £150, external doors up to £200. **Fitting only — the door itself is
    never included**, and the page must keep saying so prominently or the figures
    mislead. If Rob changes his rates, this page is the one to update.

  Never extend pricing to a third page without asking. Verification:
  `grep -rlE "£[0-9]" dist --include=*.html` should match only those two pages.
  `dist/llms.txt` also carries figures, deliberately — the key facts block quotes the
  door fitting rates so AI crawlers get them right. The `priceRange` schema value is
  not a figure and is expected site-wide.
- Never name competitors.
- Voice: plain, proud, traditional Yorkshire trade voice. Concrete and physical (timber, oak, setting out, fitting). No marketing hype, no "best in", no "master craftsman".

## Design system

- **Every page starts with a dark hero** (`bg-ink`, light `text-bone` text). Which hero to use depends on the page type:
  - **Service, area, contact and similar pages:** the photo hero written into the page — copy it from `src/pages/services/doors.astro` (full snippet under "Service page" below).
  - **Case studies and guides:** the `CaseStudyHero` component (`src/components/case-study/CaseStudyHero.astro`).
  - **Text-only utility and legal pages** (site map, privacy, data deletion): the `PageHeader` component (`src/components/sections/PageHeader.astro`) — the same dark header without a photo.
- **Backgrounds:** below the hero, sections alternate `bg-paper` / `bg-bone` / `bg-white`. Dark bands use `bg-ink text-bone`.
- **Text:** body `text-ink/70`; headings `text-ink`; accent links `text-oak`. On dark backgrounds: headings `text-bone`, body `text-bone/85` (hero intro) or `text-bone/70`.
- **Brass vs oak (contrast rule):** `text-brass` is for dark (`bg-ink`) backgrounds only. On light backgrounds use `text-oak` — brass on cream fails contrast and was fixed site-wide in the revamp.
- **Eyebrow** (small label above a heading): `uppercase tracking-[0.2em] text-xs` — `text-brass mb-5` in a dark hero, `text-oak mb-3` on light sections.
- **Headings:** one `<h1>` per page, `font-display text-4xl lg:text-5xl` (`text-bone mb-5` in the dark heroes). Section `<h2>`: `font-display text-2xl lg:text-3xl text-ink mb-4`. CTA heading: `text-3xl`. Don't invent new sizes. (The homepage hero is the one deliberate exception and is not to be copied.)
- **Section rhythm:** `py-16` (heroes `py-16 lg:py-24`), container `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8` (narrow text pages use `max-w-3xl`/`max-w-5xl`).
- **Phone button variants:** `variant="outline-light"` on dark backgrounds (heroes, ink bands); `variant="secondary"` on light backgrounds.
- **Closing CTA.** Service and area pages end with the light CTA section (copy the last section of `doors.astro`):
  ```astro
  <div class="flex flex-wrap justify-center gap-4">
    <WhatsAppCTA />
    <PhoneLink phone={phone.tel} display={phone.display} variant="secondary" />
  </div>
  ```
  Case studies and guides end with the dark `CaseStudyCTA` component instead (`title`, `text`, `related` links shown as chips, optional `whatsappMessage`).
- **Header, footer and mobile bar are automatic** via BaseLayout — the sticky header and mega menu, the footer, and the mobile call/WhatsApp bar. Never add per-page navigation or a second CTA bar.
- **Scroll-reveal** is automatic site-wide via BaseLayout (first section of each page is skipped). Never add animation libraries or extra reveal code.

## Navigation and registration

- **Menus come from one file: `src/data/nav.ts`.** It feeds the desktop header, its dropdowns and the mobile menu, so they can never drift apart. A new **service** page goes into the right group of `serviceNavGroups` there (the Services mega menu) — that is what puts it in the header on every page.
- **The footer** (`src/components/layout/Footer.astro`) deliberately lists only the main services plus "All services". Do not add every new service to it. Its `areaLinks` list does need every area page.
- **No "Home" link** anywhere in the navigation — the logo links home.

## Images — mandatory pipeline

1. Source images live outside the repo; copies go in `public/images/<area>/` (`homepage/`, `about/`, `gallery/`, `case-studies/<case-study-name>/`).
2. Filename: kebab-case, descriptive, SEO-bearing (e.g. `the-counting-house-oak-staircase.webp`). Respect content guardrails in filenames too.
3. **NEVER resize, convert or re-encode an image Rob gives you. Copy it across as-is and rename it.**
   Rob processes his own photos before handing them over: he converts them from JPEG/PNG to `.webp`,
   keeps the resolution (usually 1080px) and compresses them to roughly 100 KB. They arrive finished.
   Re-encoding an already-compressed webp only throws away quality for nothing.
   - **1080px is normal, not too small.** The `1500`/`844` figures in the code examples on this page
     are placeholders — always use the file's real dimensions. Never flag or "fix" a 1080px photo.
   `cp "$SRC/original.webp" "public/images/<area>/<seo-name>.webp"` — that is the whole job.
   - Check the file size. If it is around 100 KB, do nothing but rename it.
   - If it is **not** around 100 KB (e.g. a raw phone photo at 4032px / several MB), **stop and flag it
     to Rob**. Do not silently fix it. He will re-export it himself.
   - Read the real dimensions with `identify` and put those exact numbers in `width`/`height`.
   - Never run `convert ... -resize ...` on his images. Never lower `-quality` to hit a size target.
   - **File size and display size are different things.** The file on disk is never altered. How large
     the image *appears* is controlled by the `width`/`height` attributes and the CSS classes — that
     part is yours to set, and it is how an image is shown at the right size without touching the file.
4. Every `<img>` gets meaningful `alt`. Below-the-fold images get `loading="lazy"`; a page's hero image gets `fetchpriority="high"` and explicit `width`/`height`.
5. Pass a real photo as `ogImage` on the layout when the page has one; otherwise the default social card is used automatically.

## Page types — exemplar files (copy these, swap content)

### Blog post — exemplar: `src/content/blog/flat-roof-repair-wakefield.md`
**Every blog post must match this structure exactly. Copy the exemplar and swap the content — never restyle a post, never add per-post CSS, never wrap a post in custom markup.** The layout, fonts, heading scale and prose styling all come from `src/pages/blog/[...slug].astro` and are the same for every post; nothing in a post's markdown may override them.

Markdown file in `src/content/blog/`. Frontmatter:
- `title`, `description` (130–165 chars), `pubDate: YYYY-MM-DD`, `draft: false` — all required
- `ogImage` — the post's best photo, required whenever the post has images
- `faqs` — optional `question`/`answer` pairs; adds FAQPage schema and a "Common questions" section automatically

Body rules:
- Headings in the body start at `##` (h2). The post title is the h1 and is rendered by the layout — never write an `#` h1 in the markdown.
- **Images always use `<figure>` with a `<figcaption>`**, never a bare `<img>`:
  ```html
  <figure>
    <img src="/images/blog/<topic>/<seo-name>.webp" alt="Meaningful description" width="1500" height="844" />
    <figcaption>Short plain caption.</figcaption>
  </figure>
  ```
  Always include `alt`, `width` and `height`. Images live in `public/images/blog/<topic>/` and follow the image pipeline above.
- Everything else is automatic: the page, its dark header with byline and read time, the social image from `ogImage`, BlogPosting schema, "More from the blog", the sitemap, the blog index and the /sitemap page. No registration needed.

**`areas` — tag every job post with its town. This is your job, never Rob's.**
Any post about a job done in a real place gets an `areas` array in its frontmatter:
```yaml
areas: ["Wakefield"]          # one town
areas: ["Castleford", "Normanton"]   # or more than one
```
That does three things automatically:
- puts the job into the **"Recent work in <town>"** section on the matching area page, via
  `src/components/sections/RecentWorkInArea.astro` (newest first, three max, cards built from the
  post's own `ogImage`, `title` and `description` — nothing is written twice);
- shows the town as a tag on the post and labels it a "Real job";
- links the post to that town's area page ("Joiner in <town>") when one exists.

- Tag with the town the work was actually in, not the nearest big name. If the job was in East
  Ardsley and the post says Wakefield because that is the district, tag `["Wakefield"]` — but never
  tag a town the job was not in.
- General explainers with no location (`what-is-second-fix-carpentry`, `can-timber-windows-be-repaired`)
  get **no** `areas` field. The field is optional and untagged posts simply never appear.
- **Tag it even if the town has no area page yet** (e.g. Bradford, Doncaster, South Kirkby). Tagging
  costs nothing, the post still shows the town tag, and an area page picks it up the moment it exists.

**All eight area pages show the section** (`/areas/yorkshire` uses `matchAny`, so it shows the newest
jobs from any town). A new area page gets it by copying the exemplar:
```astro
import RecentWorkInArea from '../../components/sections/RecentWorkInArea.astro';
...
<RecentWorkInArea area="Castleford" background="bg-bone" />
```
It sits after the "Common work we take on in <town>" section and before the services list, with the
`background` that keeps the band rhythm alternating. It renders nothing when no posts match.

### Case study — exemplars: standalone `src/pages/case-studies/dunster-windows.astro`, parent `src/pages/case-studies/counting-house/index.astro`, sub-page `src/pages/case-studies/counting-house/beam-repair-and-restoration.astro`
Case studies are assembled from the shared components in `src/components/case-study/` — never hand-write the hero, the feature rows or the closing band.

Pattern: `CaseStudyLayout` (pass `title`, `description`, `ogImage` and `articleProps`; the Article schema then uses the page's own description and photo automatically) +
1. `CaseStudyHero` — `eyebrow`, `title`, `image` (real width/height), `trail` (visible breadcrumbs), optional `facts` strip, optional `award` badge (Counting House only), intro paragraphs in the slot. `layout="cover"` (default) for a landscape photo behind the text; `layout="split"` for a portrait photo beside it.
2. Optional `ReviewBand` — a real review, word for word, in the slot (see the reviews rule).
3. `FeatureRows` — the **features array**: `{ title, body: [paragraphs], images: [{ src, alt, width, height, portrait? }] }`. It numbers the rows, alternates text and image, and picks the image layout itself (one portrait = 4/5 crop, landscapes shown whole, several = tiles). Mark portrait photos `portrait: true`.
4. `CaseStudyCTA` — the closing dark band, with `related` links to the matching service pages (and the parent case study on a sub-page).

`AwardBand` and `CountingHouseParts` belong to the Counting House pages only.
Register: add a card to the `caseStudies` array in `src/pages/case-studies/index.astro`, and images in `public/images/case-studies/<name>/`.

### Service page — exemplar: `src/pages/services/doors.astro`
**Doors is the template for all 18 service pages. Copy its structure exactly and swap the content.** The other 17 are being brought up to it as photos become available — until then some are still text-only, so copy doors, not whichever page you happen to open.

Pattern: `ServiceLayout` (auto-provides breadcrumbs, Service schema, AreaLinks band) + `FAQPageSchema slot="schema"` + **hero section with a background image** + 2–3 content sections whose H2s carry secondary keywords + FAQ section + coverage + CTA.

**Hero** — the dark photo hero, identical on service and area pages, no variation:
```astro
<section class="relative overflow-hidden bg-ink min-h-[420px] lg:min-h-[540px] flex items-center">
  <img src="/images/..." alt="..." width="1500" height="844" fetchpriority="high"
       class="absolute inset-0 w-full h-full object-cover" />
  <div class="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/65 to-ink/10 pointer-events-none"></div>
  <div class="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/60 to-transparent pointer-events-none"></div>
  <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 w-full">
    <div class="max-w-2xl">
      <p class="text-brass uppercase tracking-[0.2em] text-xs mb-5">Eyebrow</p>
      <h1 class="font-display text-4xl lg:text-5xl text-bone mb-5">…</h1>
      <p class="text-lg text-bone/85 leading-relaxed mb-8">…</p>
      <div class="flex flex-wrap gap-4">
        <WhatsAppCTA message="…" />
        <PhoneLink phone={phone.tel} display={phone.display} variant="outline-light" />
      </div>
    </div>
  </div>
</section>
```
Hero image: a landscape photo, at its real dimensions (Rob's are usually 1080px). `fetchpriority="high"`, never `loading="lazy"` — it is the LCP element. The two ink gradients keep the white text readable over any photo — never remove or lighten them. The text column is `max-w-2xl`. Set the page's `ogImage` to the same hero image.

**Body images** — one to five per page, placed beside the copy they illustrate, not dropped in at random. Put them in the right-hand column of an existing `lg:grid-cols-2` content section. Portrait images use the case-study container:
```astro
<div class="w-full aspect-[4/5] overflow-hidden rounded-xl shadow-lg">
  <img src="…" alt="…" width="563" height="1000" loading="lazy" class="w-full h-full object-cover" />
</div>
```
Landscape body images use `class="w-full h-auto rounded-xl shadow-lg"` instead. All body images are `loading="lazy"` with explicit `width`/`height`.

Images live in `public/images/services/<service-slug>/`. Copy them across as-is — never resize or re-encode (see the image pipeline above). Put the file's real dimensions in `width`/`height`, and control how large it appears with the CSS classes, never by altering the file.
Title/H1 lead with the page's primary keyword: `"<Primary Keyword> in Pontefract, Wakefield & West Yorkshire | Heritage Joiners"` (keyword data lives in the owner's local `PRIVATE/SEO/keyword-strategy.md` — ask Rob for targets if unavailable).
Register: add the page to the right group in `serviceNavGroups` in `src/data/nav.ts` (the header mega menu) and to the `serviceGroups` array in `src/pages/services/index.astro`. Do not add it to the footer — see "Navigation and registration".

### Guide page — exemplar: `src/pages/guides/standard-door-sizes.astro`
**Every guide follows this file exactly — same format, same style. Copy it and swap the content.** Guides are `.astro` pages, not Markdown. They are reference material (sizes, profiles, timber types, finishes, timber problems), and they are laid out like a service page, not like a blog post.

Pattern: `BaseLayout` + `ArticleSchema` + `BreadcrumbSchema` + `FAQPageSchema` + `CaseStudyHero` + `GuideContents` ("On this page") + content sections in alternating `bg-bone` / `bg-white` / `bg-paper` bands, each with a real `<h2>` + FAQ section + coverage section + `CaseStudyCTA`.

**Do not use `ServiceLayout`** — it injects Service schema and the AreaLinks band, neither of which belongs on a guide. Build the breadcrumbs yourself: Home → Guides → guide title.

Frontmatter-equivalent consts at the top of the file: `title`, `description` (130–165 chars), `canonicalUrl`, `heroImage`, `breadcrumbs`, `faqItems`.

**Hero** — the `CaseStudyHero` component, copied from the exemplar: `eyebrow` ("<category> guide"), `title`, `image` (`heroImage` at its real width/height — the component sets `fetchpriority="high"`), `trail={[{ name: 'Guides', href: '/guides' }]}`, a `whatsappMessage`, and the direct-answer intro paragraph in the slot.

**"On this page"** — straight after the hero, `<GuideContents background="bg-paper" items={contents} />`. `contents` is a const array of `{ id, text }`, one per section `<h2>`, in page order. **Every section `<h2>` needs a matching `id` and the class `scroll-mt-28`** (so the heading isn't hidden under the sticky header when jumped to):
```astro
<h2 id="how-to-measure-a-door-opening" class="scroll-mt-28 font-display text-2xl lg:text-3xl text-ink mb-4">How to measure a door opening</h2>
```
Add a section, add its entry to `contents`; rename a heading, update both. A jump link with no matching id is a broken link.

**Closing** — the guide ends with `CaseStudyCTA`, its `related` links pointing at the matching service pages.

**Images** — portrait images go in the right-hand column of a `lg:grid-cols-2` section, in the case-study container:
```astro
<div class="w-full aspect-[4/5] overflow-hidden rounded-xl shadow-lg">
  <img src="…" alt="…" width="800" height="1000" loading="lazy" class="w-full h-full object-cover" />
</div>
```
Landscape body images use `class="w-full h-auto rounded-xl shadow-lg"`. All body images lazy with explicit `width`/`height`. Images live in `public/images/guides/<guide-slug>/`.

**Tables** — every table wrapped in `<div class="overflow-x-auto">` so it scrolls on a phone instead of breaking the layout. Check at 375px.

**Title** — `title` is used for both the `<h1>` and the `<title>` tag, so it must work as both and stay near 60 characters once `| Heritage Joiners` is appended. Do not write a separate SEO title; there is nowhere to put it.

**URLs** — `/guides/<slug>`, never a trailing slash (`astro.config.mjs` sets `trailingSlash: 'never'`).

**Accuracy** — guides are reference pages people act on. Only publish figures you can verify; leave one out rather than approximate it. Do not state regulations as fact beyond common convention, and say that the specification for a given job should be confirmed. Link the sources you actually used.

Register: add an entry to the `guideCards` array in `src/pages/guides/index.astro` — `href`, `title`, `description`, `category`, and optional `image` / `alt`. The card then appears automatically. `category` must match one of these strings exactly:
`Doors & Windows` · `Skirting, Architrave & Mouldings` · `Timber & Sheet Materials` · `Wood Finishing` · `Timber Problems & Repairs` · `Carpentry Explained`

Do not create two guides answering the same question — one definitive page per topic, or they cannibalise each other.

### Area page — exemplar: `src/pages/areas/pontefract.astro`
Pattern: `BaseLayout`, the dark photo hero (same snippet as the service page, eyebrow = the town's postcodes), H1 `"Carpenter & Joiner in <Town>"`, local intro, `RecentWorkInArea`, links to all service pages, light closing CTA.
Register: add to `src/pages/areas/index.astro`, the footer `areaLinks`, and (if a main coverage town) `siteConfig.serviceArea` + the LocalBusiness `areaServed` follows from it.

### Gallery entry — file: `src/pages/gallery.astro`
Append to the `galleryItems` array: `{ title, category, image: '/images/gallery/<seo-name>.webp', alt, width, height }`. Copy the image across as-is per the pipeline — never resize it. Nothing else to register.

### One-off pages
Use `BaseLayout` with the dark photo hero (service-page snippet), or `PageHeader` if the page is text-only. Check `/sitemap` page picks it up automatically (it does, from the pages folder).

## SEO conventions

- **Before writing or editing any page copy, read `PRIVATE/SEO/keyword-strategy.md` and use that page's primary keyword.** It lists the primary keyword, secondary keywords and search volume for all 18 service pages plus the site-wide hire-intent terms. The primary keyword goes in the `title`, the `<h1>` and the opening words of the copy. Secondary keywords go in H2s and body text, written like a joiner talks — never keyword-stuffed. Two notes from the strategy: the heritage/restoration cluster belongs on `/services/windows` and `/services/timber-repair` only, not spread across every page; and `fitted wardrobes` and `wall panelling` are the highest-volume terms on the site by roughly ten to one.
- **Never drop a town from a page title to shorten it.** Pontefract, Wakefield and West Yorkshire are primary local keywords. Google indexes the full title even when it truncates the display, so trimming a town costs ranking and gains nothing. Shorten the keyword phrasing instead. Measure title length with HTML entities decoded — `&amp;` is one character, not five.
- Unique `title` ≤ ~60 chars, primary keyword first, suffix `| Heritage Joiners` (layouts append it — check the exemplar).
- Unique meta `description` 130–165 chars.
- One H1 matching the title's keyword. H2s carry secondary keywords naturally — written like a joiner talks, not keyword strings.
- Internal links: every new page links to related service pages; case studies link back to their parent.

## Sitemap lastmod

Per-page last-modified dates live in **`src/data/lastmod.json`**, committed to the repo, and are read by `astro.config.mjs` at build time. A route missing from the map gets **no** `lastmod` at all — saying nothing is better than stamping today's date on a page that has not changed, which teaches Google to ignore the field.

**This is automatic.** `npm run build` runs it first via the `prebuild` hook, so a normal local build keeps the dates current. To run it on its own: `npm run lastmod`.

It only ever moves a date forward, so touching a file without changing it cannot rewrite history.

**In CI it skips itself.** A fresh clone resets every mtime, which would stamp the whole site with today's date and recreate the bug. The script detects that and exits cleanly without touching anything — `lastmod.json` is committed precisely so CI never needs to compute it.

The one gap: if a page is edited and committed **without a local build**, its date lags until the next build.

## AI search and discoverability (check on every content change)

A growing share of enquiries arrives through AI answer engines rather than blue links —
one customer in Oct 2026 rang because Heritage Joiners came top of Google's AI results.
Treat AI crawlers as a first-class audience, not an afterthought.

**`public/llms.txt` is the guided tour for AI crawlers and it goes stale silently.**
It is a hand-maintained Markdown index of the whole site. Nothing regenerates it, so it
only stays correct if you update it.

**Whenever you add, rename, retarget or materially rewrite a page, update `llms.txt` in
the same change.** Add the new URL to the right section with a one-line description of
what the page actually answers, and fix any "Key facts" line the change has falsified.

Sections in the file: Services · Reference Guides · Advice Articles · Real Jobs ·
Case Studies · Proof & Background · Contact & Areas · Optional.

**Audit it periodically** — every URL in `dist/sitemap-0.xml` should appear in
`llms.txt`, except the three deliberately noindexed pages:

```bash
python3 - <<'EOF'
import re
llm=set(re.findall(r'https://heritagejoiners\.co\.uk(/[a-z0-9\-/]*)', open('dist/llms.txt').read()))
sm=set(re.findall(r'<loc>https://heritagejoiners\.co\.uk(/[^<]*)</loc>', open('dist/sitemap-0.xml').read()))
norm=lambda s:{u.rstrip('/') or '/' for u in s}
print(sorted(norm(sm)-norm(llm)) or 'llms.txt is up to date')
EOF
```

Also check on the same pass:

- **Key facts block** at the top of `llms.txt` — phone, hours, service area, credentials,
  award wording and the pricing line. The pricing line changed in Nov 2026 when loft
  conversion guide ranges were published; facts like that go out of date quietly.
- **`public/robots.txt`** still allows all user agents and declares the sitemap. Never
  block AI user agents — the file says so explicitly and that is deliberate.
- **New pages reach the XML sitemap and the `/sitemap` page.** Both are automatic, but
  confirm rather than assume.
- **Schema is present and correct for the page type** — Service pages get Service, guides
  get Article and must NOT get Service, blog posts get BlogPosting. AI answer engines read
  this.
- **Internal links both ways.** A page nothing links to is a page an AI crawler may never
  reach. When adding a cluster of related pages, link every page to every other one.

Answer-engine content rules: lead with the direct answer, keep FAQs genuinely
question-shaped, cite real sources with links, and never state a regulation or figure you
have not verified. Being quotable and correct is what gets cited.

## Verify before finishing (all must pass)

```bash
npm run build                        # must complete with no errors, ending "URL check passed"
grep -ri "pine" dist/<new-page>.html # 0 matches
# every image path referenced by the new page resolves in dist/
# the new URL appears in public/llms.txt (see AI search section above)
```
Also confirm: no plaintext `rob@` email anywhere, exactly one `<h1>`, heading classes match the scale above, no `text-brass` on a light background, and on a guide every "On this page" link has a matching `<h2 id>`.
