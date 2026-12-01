# GROVIX SEO Strategy & Handover

> **Data honesty note.** No search volumes, keyword-difficulty scores or ranking data appear in this document, because none were measured. "Competition" labels are **qualitative estimates** from search intent and how generic a phrase is. Verify every keyword in Google Search Console, Google Keyword Planner (free with an Ads account), Ubersuggest, Semrush or Ahrefs before committing content budget.
> GROVIX is a new site with no backlinks yet, so the plan favours specific, lower-competition phrases first.

---

## 1. Initial audit findings (before this work)

| # | Finding | Impact |
|---|---|---|
| 1 | Client-side rendered SPA: every URL returned the **same** `<head>` (one title, one description, one canonical). Per-page tags were only set by JavaScript after load. | High. Social crawlers (WhatsApp, LinkedIn, Facebook) and some search bots never saw service-page metadata. |
| 2 | Canonical, `og:url`, schema URL, `sitemap.xml` and `robots.txt` all pointed at the placeholder `www.yourdomain.com`. | High. Tells Google the real site is a domain that does not exist. |
| 3 | Social image was an SVG. Facebook, LinkedIn, X and WhatsApp do not render SVG previews. | Medium. |
| 4 | Unknown URLs returned the home page with HTTP 200 (catch-all rewrite). | Medium. Soft-404s waste crawl budget. |
| 5 | Project screenshots were 0.65–1.1 MB PNGs (about 3 MB total). | Medium. Slows mobile loading and LCP. |
| 6 | No pages for AI Automation or n8n, two of the seven core services. | High (missing keyword targets). |
| 7 | Service pages had no FAQs, problem statements, use cases or related-service links. | Medium. Thin content and weak internal linking. |
| 8 | Home hero described the brand but never said plainly what GROVIX sells. | Medium. |
| 9 | Single generic schema block (`ProfessionalService`) with a placeholder URL. | Low–Medium. |
| 10 | No analytics or Search Console hooks. | Medium (cannot measure). |

Already good: semantic HTML, one H1 per page, skip link, descriptive alt text on founder photos, lazy-loaded Firebase, code-split routes, mobile layout, security headers.

## 2. What was implemented

**Rendering decision.** Google can render JavaScript, but social crawlers cannot, and metadata that arrives late is unreliable. Migrating to Next.js was **not** necessary. Instead, a small build step (`vite-plugins/seo.ts`) writes a real HTML file for **every route** with its own title, description, canonical, robots, Open Graph, Twitter tags and JSON-LD. The React app still takes over in the browser, and a `useSeo` hook keeps tags correct during in-app navigation.

- **Per-route HTML:** `/`, 13 service pages and `404.html`, each with unique metadata. All parts of the page's `<head>` live in one source file: `src/seo/pages.ts`.
- **Real 404:** the catch-all rewrite was removed; unknown URLs now get the 404 page with HTTP 404 and `noindex`.
- **Sitemap and robots.txt:** generated at build from the same route list, so the sitemap can never contain a page that does not exist. They use your real site URL automatically (see "Site URL" below).
- **Redirect:** `/services/paid-social` → `/services/meta-ads-management` (301) in `vercel.json`. Clean URLs, no trailing slash.
- **Structured data:** `Organization` (+ `WebSite`) on the home page; `Service` + `BreadcrumbList` on each service page. Email and `sameAs` profiles appear only if configured. **Not** included: address, phone, ratings, reviews, awards, founding year, client counts, or `LocalBusiness` (no eligible address). `FAQPage` markup was deliberately skipped because Google now shows FAQ rich results only for a few site types.
- **New service pages:** AI Automation & Workflow Integration; n8n Workflow Automation. Meta Ads is now `/services/meta-ads-management` (was "Paid Social").
- **Richer service pages:** every page now has problems solved, approach, FAQs and related-service links; the priority pages also have benefits and use cases. Copy contains no invented stats or guarantees.
- **Images:** project screenshots converted to WebP at 1200 px (about 3 MB → 145 KB). A 1200×630 PNG social card and a 512 px logo were created. Descriptive alt text and intrinsic sizes added.
- **Conversion:** sticky mobile contact bar (Let's Talk, plus WhatsApp when configured), hero text that states the services, internal links between related services, an AI & Automation group in the Services menu.
- **Analytics hooks:** GA4 (`VITE_GA_MEASUREMENT_ID`) loads only if set, after the page is idle, sends page views on route changes, and fires a `generate_lead` event on a successful form submission. Search Console verification tag via `VITE_GSC_VERIFICATION`.

### Site URL

Canonical URLs use, in order: `VITE_SITE_URL` (if it is a real URL, not the placeholder) → Vercel's production URL → `https://grovix-ruby.vercel.app`. **When you connect your real domain, set `VITE_SITE_URL` in Vercel to it (e.g. `https://www.grovix.com`) and redeploy.** Everything updates by itself.

## 3. Keyword strategy

Markets: Pakistan first, international second. Intent: **C** = commercial/transactional, **I** = informational, **L** = local.

### 3.1 Primary keywords (one per service page)

| Keyword | Intent | Competition (est.) | Target page |
|---|---|---|---|
| website development services | C | High | `/services/custom-website-development` |
| custom website development | C | Medium–High | `/services/custom-website-development` |
| SEO services | C | High | `/services/seo` |
| social media marketing services | C | High | `/services/social-media-marketing` |
| Meta Ads management / Facebook ads management | C | Medium–High | `/services/meta-ads-management` |
| AI automation services | C | Medium (growing) | `/services/ai-automation` |
| n8n workflow automation | C/I | Low–Medium | `/services/n8n-workflow-automation` |
| digital marketing agency | C | Very high | Home (supporting term only) |

### 3.2 Secondary keywords

e-commerce website development · Shopify store development · WordPress website development · technical SEO · on-page SEO · Instagram ads · lead generation services · performance marketing · digital strategy consulting · business process automation · workflow integration.

### 3.3 Long-tail keywords (best early opportunities)

- n8n automation for small business · n8n workflow developer · connect website form to CRM automatically
- automate customer inquiries with AI · automate lead follow-up
- Shopify store setup for small business · migrate WooCommerce to Shopify
- local SEO for service businesses · SEO audit for small business website
- Facebook lead generation ads for service businesses · Meta Ads vs Google Ads for small business
- how to get more leads from a website

### 3.4 Commercial-intent phrases

hire n8n developer · n8n automation agency · web development company for small business · Shopify developer for hire · SEO agency for small business · Meta Ads agency · AI automation agency · get a quote for a website.

### 3.5 Local keywords (Pakistan)

Combine a service with **a city you can genuinely serve**, for example "web development company in Lahore". Do not create location pages unless there is real value to say about that city (clients served there, a team presence, local pricing context). Until then, rely on the "businesses in Pakistan and worldwide" wording already on the home page. Candidate phrases (verify): *website development Pakistan*, *SEO services Pakistan*, *Meta Ads agency Pakistan*, *digital marketing agency Pakistan*.

### 3.6 Informational keywords (blog targets)

See section 5.

### 3.7 Keyword → page map

| Page | Primary | Secondary / supporting |
|---|---|---|
| `/` | digital growth agency · web development, SEO & digital marketing | digital marketing agency Pakistan |
| `/services/custom-website-development` | custom website development | website development services, business website design |
| `/services/ecommerce-website-development` | e-commerce website development | online store development |
| `/services/shopify-store-development` | Shopify store development | Shopify setup, Shopify migration |
| `/services/wordpress-website-development` | WordPress website development | WordPress developer, redesign |
| `/services/seo` | SEO services | technical SEO, local SEO, SEO audit |
| `/services/social-media-marketing` | social media marketing services | content calendar, social media management |
| `/services/meta-ads-management` | Meta Ads management | Facebook ads management, Instagram ads, retargeting |
| `/services/performance-marketing` | performance marketing | conversion tracking, lead generation ads |
| `/services/lead-generation-prospecting` | lead generation services | B2B prospecting, sales funnel |
| `/services/b2b-partnerships-alliances` | B2B partnerships | referral/channel partnerships |
| `/services/digital-strategy-consulting` | digital strategy consulting | marketing roadmap, growth planning |
| `/services/ai-automation` | AI automation services | business process automation, AI for small business |
| `/services/n8n-workflow-automation` | n8n workflow automation | n8n developer, workflow integration |

One keyword → one page. Blog posts should **support** these pages with links, not compete with them.

## 4. Rendering / technical notes

- Initial JS is split: React and Framer Motion are separate cached chunks; the Firebase SDK (the largest, about 470 KB) loads only when someone submits the form.
- Remaining performance work you can do later: self-host the two fonts to remove the Google Fonts request; convert the founder photo to WebP; measure with PageSpeed Insights after deployment.
- `public/team/placeholder.jpg` is referenced in `content.ts` for two founders but **does not exist**. Add real photos at `/public/team/<name>.jpg` or remove the `image` field.

## 5. Blog plan (15 articles)

The blog **infrastructure was not built**. Publishing thin placeholder articles would hurt more than help, and the current architecture is data-driven pages. When you are ready to write, the quickest fit is a `src/data/posts.ts` file plus a `/blog/<slug>` route using the same prerender step. Ask and I will add it. Write articles from real experience, with examples from your own projects.

| # | Target keyword | Intent | SEO title | Meta description | Slug | Link to |
|---|---|---|---|---|---|---|
| 1 | how much does a business website cost | I/C | How Much Does a Business Website Cost? | What affects the price of a business website, from pages and features to platform, and how to budget sensibly. | `business-website-cost` | custom-website-development |
| 2 | why small businesses need SEO | I | Why Small Businesses Need SEO | How SEO brings in customers who are already searching, and where a small business should start. | `why-small-businesses-need-seo` | seo |
| 3 | SEO vs paid ads | I/C | SEO vs Paid Advertising: Which Should You Choose? | The differences in cost, speed and results, and how to combine both. | `seo-vs-paid-advertising` | seo, meta-ads-management |
| 4 | how to get leads from a website | I | How to Generate More Leads Through Your Website | Practical changes to pages, forms and follow-up that turn visitors into enquiries. | `generate-leads-from-website` | custom-website-development, lead-generation-prospecting |
| 5 | AI automation for small business | I | How AI Automation Can Save Your Business Time | Real examples of tasks small businesses can automate and where a person should stay involved. | `ai-automation-save-time` | ai-automation |
| 6 | what is n8n | I | What Is n8n Workflow Automation? | A plain-English explanation of n8n, how it works and when it is a good fit. | `what-is-n8n` | n8n-workflow-automation |
| 7 | automate customer inquiries | I | How to Automate Customer Inquiries | Capture, sort and answer enquiries faster without losing the personal touch. | `automate-customer-inquiries` | ai-automation, n8n-workflow-automation |
| 8 | website mistakes small businesses make | I | Common Website Mistakes Small Businesses Make | Slow pages, unclear calls to action and other fixable problems. | `common-website-mistakes` | custom-website-development, seo |
| 9 | n8n vs zapier | I/C | n8n vs Zapier vs Make: Which Automation Tool? | A fair comparison of flexibility, hosting and cost. | `n8n-vs-zapier-vs-make` | n8n-workflow-automation |
| 10 | local SEO checklist | I | Local SEO Checklist for Service Businesses | Google Business Profile, citations, reviews and local pages in order. | `local-seo-checklist` | seo |
| 11 | Shopify vs WooCommerce | I/C | Shopify vs WooCommerce: Choosing for Your Store | Cost, control and effort compared. | `shopify-vs-woocommerce` | shopify-store-development, ecommerce-website-development |
| 12 | Facebook ads for lead generation | I | Facebook Lead Ads: A Beginner's Guide for Service Businesses | How to plan an offer, audience and follow-up. | `facebook-lead-ads-guide` | meta-ads-management |
| 13 | how to connect website form to CRM | I | How to Send Website Form Leads to Your CRM Automatically | A step-by-step automation example with n8n. | `website-form-to-crm-automation` | n8n-workflow-automation, ai-automation |
| 14 | website redesign checklist | I | Website Redesign Checklist: Protect Your SEO | What to keep, redirect and test so a new site does not lose traffic. | `website-redesign-seo-checklist` | seo, custom-website-development |
| 15 | what is performance marketing | I | What Is Performance Marketing? | Measuring marketing by leads and sales instead of clicks. | `what-is-performance-marketing` | performance-marketing, meta-ads-management |

Search intent and titles above are hypotheses; check the live results page for each keyword before writing.

## 6. Local SEO plan

1. **Google Business Profile.** Eligibility depends on having a real business location or a service-area business with a verifiable address, and Google may require video verification. If GROVIX qualifies, create it with the **exact same name** used on the site. Hide the address if you work from home (service-area business). Do not use a virtual office or fake address.
2. **Consistent details (NAP).** Use one business name, one email and one phone number everywhere. The site's contact details come from `VITE_*` variables, so update them in one place.
3. **Citations.** Only list GROVIX on reputable, relevant directories (LinkedIn company page, Clutch, GoodFirms, Pakistan business directories). Keep details identical.
4. **Reviews.** Ask real clients to leave a Google or Clutch review. Never buy, fake or incentivise reviews. Only add `AggregateRating` schema if real, visible reviews exist on the page.
5. **Location pages.** Create one only when it carries genuine, unique value (see 3.5).
6. **International.** Keep English content global. Consider hreflang only if you later publish translated or region-specific versions.

## 7. Google Search Console & GA4 setup

### Search Console

1. Go to <https://search.google.com/search-console> and choose **Add property**.
2. Choose **Domain** (recommended) once your domain is connected, and add the DNS TXT record Google gives you at Hostinger. Or choose **URL prefix** and use the **HTML tag** method: copy only the `content="…"` value into `VITE_GSC_VERIFICATION` in Vercel and redeploy.
3. Click **Verify**.
4. **Sitemaps** → enter `sitemap.xml` → **Submit**. It lists the 14 canonical pages.
5. **URL inspection** → paste the home URL → **Request indexing**. Repeat for the main service pages.
6. **Pages** report shows indexed vs not indexed and why. **Performance** shows queries, impressions, clicks, average position. Review weekly.

### GA4

1. Create a property at <https://analytics.google.com> and a **Web data stream**.
2. Copy the Measurement ID (`G-…`) into `VITE_GA_MEASUREMENT_ID` in Vercel and redeploy. Nothing loads until it is set.
3. In **Admin → Events**, mark `generate_lead` as a **key event**. That is your contact-form conversion, fired when a submission succeeds. `cta_click` fires from the mobile bar.
4. Link GA4 to Search Console (**Admin → Product links**) to see organic queries beside conversions.
5. Privacy: if you target the UK/EU, add a cookie-consent banner before enabling analytics.

## 8. Remaining manual tasks

- [ ] Buy/connect the domain, set `VITE_SITE_URL` in Vercel, redeploy. Then verify in Search Console.
- [ ] Set `VITE_GA_MEASUREMENT_ID` and `VITE_GSC_VERIFICATION`.
- [ ] Update `VITE_WHATSAPP_NUMBER` in Vercel.
- [ ] Add real founder photos or remove the missing `placeholder.jpg` references.
- [ ] Decide whether the contact email in public schema should be a business address. It currently comes from `VITE_CONTACT_EMAIL`.
- [ ] Add the Oms project screenshot. Review each service page's copy for accuracy (especially AI and n8n).
- [ ] Set `showPlaceholderHints` to `false` in `src/data/site.ts` before launch.
- [ ] Delete test inquiries in Firestore (including the one from the SEO verification, named "SEO Audit Test").
- [ ] Create a Google Business Profile if eligible; create LinkedIn, Clutch and similar profiles.
- [ ] Ask existing clients for genuine reviews or written permission for case studies.

## 9. 90-day roadmap

**Days 1–14 (foundation).** Connect the domain; set env variables; verify Search Console; submit the sitemap; request indexing for the 14 pages; install GA4; fix founder photos; run PageSpeed Insights on home and one service page; confirm all pages are indexed.
**Days 15–30 (measure and tighten).** Review Search Console queries; compare real queries with section 3 and adjust titles/descriptions; build LinkedIn, Clutch and directory profiles; set up Google Business Profile if eligible; collect first genuine reviews.
**Days 31–60 (content).** Add blog infrastructure; publish articles 6, 9, 13, 5 and 7 first (n8n/AI, lowest competition, most distinctive to GROVIX); turn one real client project into a written case study with permission; link each article to its service page.
**Days 61–90 (authority and iteration).** Publish articles 1–4 and 10; pursue a few quality backlinks (guest posts, partner pages, directories, relevant communities); expand or merge service pages according to Search Console data; self-host fonts; review conversions for `generate_lead`; update this plan from real data.

Expect SEO to take months. No agency can promise rankings, and this plan does not.
