/**
 * One page per service at /services/<slug>.
 * Edit copy freely. `relatedProjectIds` must match `id` values in data/content.ts `projects`.
 * Leave `relatedProjectIds` empty until you have genuine work to show — the page handles it honestly.
 *
 * SEO notes:
 *  - `seoTitle` is the <title> (the brand is appended automatically). Aim for roughly 60 characters in total.
 *  - `metaDescription` is the search-result snippet. Aim for 120–155 characters.
 *  - `title` is the page's single H1.
 *  - This file must stay free of imports so the build-time prerender can read it.
 */
export interface ServiceDetail {
  slug: string
  title: string
  seoTitle: string
  category: string
  /** Value preselected in the contact form */
  inquiryValue: string
  tagline: string
  metaDescription: string
  overview: string[]
  /** Customer problems this service solves */
  problems: string[]
  fit: string[]
  includes: { title: string; text: string }[]
  approach: { title: string; text: string }[]
  /** Outcomes the client can expect (no guarantees) */
  benefits?: string[]
  /** Typical situations where the service is used */
  useCases?: { title: string; text: string }[]
  faqs: { q: string; a: string }[]
  /** Slugs of closely related services, used for internal links */
  related: string[]
  relatedProjectIds: string[]
}

const approach4 = (a: string, b: string, c: string, d: string) => [
  { title: 'Discover', text: a },
  { title: 'Plan', text: b },
  { title: 'Deliver', text: c },
  { title: 'Improve', text: d },
]

export const serviceDetails: ServiceDetail[] = [
  {
    slug: 'ai-generated-website-audit-fix-deployment',
    title: 'AI Website Audit, Fix & Deployment',
    seoTitle: 'AI Website Audit, Fix & Deployment Services',
    category: 'Website Recovery',
    inquiryValue: 'AI Website Audit',
    tagline: 'Turn an AI-built prototype into a secure, reliable website that is ready for real customers.',
    metaDescription: 'Audit, fix and deploy AI-built websites: we resolve bugs, security risks, mobile issues and deployment errors in sites made with Lovable, Bolt or v0.',
    overview: [
      'Built your site with Lovable, Bolt, v0, Cursor, Replit or ChatGPT, but it is still breaking, leaking configuration or failing to launch? You do not need to start over.',
      'We inspect the code, repair the weak points and take your AI prototype through to a stable production launch. You get direct answers, practical fixes and a maintainable website without needing to understand every technical detail.',
    ],
    problems: [
      'The prototype works on your screen but breaks on phones or other browsers.',
      'Forms, logins, APIs or the database connection fail, and the AI keeps making it worse.',
      'You are not sure whether API keys or other secrets are exposed in the code.',
      'Deployment fails, or the live site behaves differently from the preview.',
    ],
    fit: ['Founders stuck after building a first version with AI', 'Teams facing broken layouts, forms, APIs or database connections', 'Businesses preparing an AI prototype for a public launch'],
    includes: [
      { title: 'Code & security audit', text: 'We find exposed keys, broken responsiveness, fragile code, security gaps and performance bottlenecks.' },
      { title: 'Bug fixing & refactoring', text: 'We resolve UI glitches, form and API failures, database issues and mobile problems while cleaning up unnecessary complexity.' },
      { title: 'Production deployment', text: 'We configure Vercel, Netlify, Render or another host, domains, SSL and environment variables for a dependable launch.' },
      { title: 'Scalability handover', text: 'We leave cleaner, maintainable code and a clear handover so future updates are less likely to break the site.' },
      { title: 'Release testing', text: 'We test critical journeys and screen sizes before handoff, with known issues made explicit.' },
      { title: 'Post-launch clarity', text: 'You receive a plain-English summary of what changed, what was deployed and what to update next.' },
    ],
    approach: approach4('We review your prototype, launch goals and the failures blocking progress.', 'We prioritize fixes by risk and impact and agree the delivery scope.', 'We repair, test and deploy the approved changes.', 'We hand over the production setup and document the next sensible improvements.'),
    benefits: [
      'A clear list of what is wrong and what is risky, in plain English',
      'Fixes prioritised by risk, so the most important problems go first',
      'A stable launch on hosting you control',
      'Cleaner code that is easier to change later',
    ],
    faqs: [
      { q: 'Do I need to rebuild my AI-generated website from scratch?', a: 'Usually not. We audit what you have first. Many prototypes can be repaired and launched, and we will tell you honestly if a part is better rewritten.' },
      { q: 'Which AI tools do you work with?', a: 'We work with code produced by tools such as Lovable, Bolt, v0, Cursor, Replit and ChatGPT. If you can export or share the code, we can review it.' },
      { q: 'Can you check whether my site is secure?', a: 'We look for common problems such as exposed keys, unsafe configuration and fragile forms or APIs. This is a practical review, not a formal penetration test or a guarantee against all attacks.' },
      { q: 'Where will my site be hosted?', a: 'Wherever suits you, for example Vercel, Netlify or Render. We set up the domain, SSL and environment variables, and you keep ownership of the accounts.' },
    ],
    related: ['custom-website-development', 'seo', 'digital-strategy-consulting'],
    relatedProjectIds: [],
  },
  {
    slug: 'custom-website-development',
    title: 'Custom Website Development',
    seoTitle: 'Custom Website Development Services',
    category: 'Website Development',
    inquiryValue: 'Website Development',
    tagline: 'A website designed around your business, not squeezed into a template.',
    metaDescription: 'Custom website design and development for businesses: fast, mobile-friendly, SEO-ready websites built around your goals and your customers.',
    overview: [
      'A custom website is designed and built from scratch around your brand, your customers and the actions you want them to take. There are no template limits, so structure, design and functionality can match exactly how your business works.',
      'We combine design, development and performance so your site looks credible, loads quickly and turns visitors into enquiries. Search-friendly structure is built in from the start rather than added later.',
    ],
    problems: [
      'Your current site looks dated or does not reflect the quality of your business.',
      'Visitors arrive but do not call, message or fill in a form.',
      'The site is slow, hard to use on a phone or impossible to update without a developer.',
      'A template or website builder cannot support the features or workflow you need.',
    ],
    fit: ['Businesses that need a distinctive, professional presence', 'Companies with specific features or workflows', 'Brands outgrowing a template or DIY builder'],
    includes: [
      { title: 'Strategy-led design', text: 'Page structure and messaging planned around your audience and goals.' },
      { title: 'Responsive build', text: 'Layouts crafted for phones, tablets and desktops, not just shrunk down.' },
      { title: 'Performance & SEO basics', text: 'Fast loading, clean code and search-friendly structure from day one.' },
      { title: 'Lead capture', text: 'Forms, calls to action and integrations that turn visits into conversations.' },
      { title: 'Content management', text: 'Where needed, a way for you to update content without a developer.' },
      { title: 'Launch & handover', text: 'Testing, deployment and a clear walkthrough so you are never left guessing.' },
    ],
    approach: approach4('We learn your business, customers and competitors.', 'We agree sitemap, messaging and design direction.', 'We design, build, test and launch the site.', 'We review performance and refine what matters.'),
    benefits: [
      'A credible first impression on every device',
      'Faster pages that keep visitors from leaving',
      'A clear path from landing on the site to getting in touch',
      'A solid technical base for SEO and advertising later',
    ],
    useCases: [
      { title: 'Company or service website', text: 'Present what you do, show your work and make it easy to enquire.' },
      { title: 'Landing pages for campaigns', text: 'Focused pages built for one offer, ready to receive ad or search traffic.' },
      { title: 'Custom web applications', text: 'Portals, dashboards and tools where a standard template will not do.' },
    ],
    faqs: [
      { q: 'How long does a custom website take?', a: 'It depends on the number of pages, the features needed and how quickly content and feedback are shared. We agree a realistic timeline with you before work begins.' },
      { q: 'Will my website be mobile-friendly?', a: 'Yes. Every site is designed for phones first and tested on common screen sizes, because most visitors now browse on mobile.' },
      { q: 'Will the website help me appear on Google?', a: 'We build with clean structure, fast loading and correct metadata, which gives search engines what they need. Rankings depend on many factors, so ongoing SEO is a separate, continuing effort.' },
      { q: 'Can I edit the website myself afterwards?', a: 'If you need that, we set up a simple way to update content, and we walk you through it at handover.' },
    ],
    related: ['seo', 'ecommerce-website-development', 'meta-ads-management'],
    relatedProjectIds: ['Oms', 'oxyphi', 'MyFineTutors', 'TheTrinketBloom'],
  },
  {
    slug: 'ecommerce-website-development',
    title: 'E-commerce Website Development',
    seoTitle: 'E-commerce Website Development Services',
    category: 'Website Development',
    inquiryValue: 'Website Development',
    tagline: 'Online stores that are easy to shop and ready to sell.',
    metaDescription: 'E-commerce website development: fast, mobile-first online stores with clear product browsing, smooth checkout and search-ready pages.',
    overview: [
      'An online store needs to do more than display products. It has to build trust, make browsing effortless and remove friction from checkout.',
      'We build e-commerce websites that are fast on mobile, clear to navigate and structured so your products can be found in search.',
    ],
    problems: [
      'Shoppers add products to the basket but abandon at checkout.',
      'Your products are hard to find or compare on the current site.',
      'You rely on marketplaces and want a store you control.',
      'The store is slow on mobile, where most customers browse.',
    ],
    fit: ['Brands launching their first online store', 'Retailers moving from marketplaces to their own site', 'Stores that want a better shopping experience'],
    includes: [
      { title: 'Product & catalogue structure', text: 'Categories, filters and product pages that help people find and choose.' },
      { title: 'Smooth checkout', text: 'A clear path from basket to payment with the options your customers expect.' },
      { title: 'Mobile-first shopping', text: 'Designed for the way most customers browse: on their phones.' },
      { title: 'Payments & shipping setup', text: 'Integration with your chosen payment and delivery providers.' },
      { title: 'Search-ready pages', text: 'Titles, structure and speed set up to help products be discovered.' },
      { title: 'Analytics foundations', text: 'Tracking in place so you can see what is working.' },
    ],
    approach: approach4('We understand your products, customers and sales goals.', 'We plan catalogue structure and the buying journey.', 'We build, connect payments and test every step.', 'We monitor, learn and refine the store.'),
    faqs: [
      { q: 'Which platform should my store use?', a: 'It depends on your catalogue size, budget and how much customisation you need. We recommend a platform after understanding your business, whether that is Shopify, WordPress with WooCommerce or a custom build.' },
      { q: 'Can you connect local payment and delivery options?', a: 'We integrate the payment and delivery providers you choose, subject to what each provider supports for your market.' },
      { q: 'Will my products show up in search?', a: 'We set up product pages with clean structure, speed and metadata so they can be indexed. Ranking is earned over time and is helped by ongoing SEO.' },
    ],
    related: ['shopify-store-development', 'seo', 'meta-ads-management'],
    relatedProjectIds: ['TheTrinketBloom'],
  },
  {
    slug: 'shopify-store-development',
    title: 'Shopify Store Development',
    seoTitle: 'Shopify Store Development & Setup',
    category: 'Website Development',
    inquiryValue: 'Website Development',
    tagline: 'A Shopify store set up properly, so you can focus on selling.',
    metaDescription: 'Shopify store development and setup: theme customisation, product structure, payments and optimisation for a store that looks great and converts.',
    overview: [
      'Shopify is a fast route to a reliable online store. The difference between an average store and a strong one is in the setup: theme, structure, apps and details.',
      'We set up and customise your Shopify store to fit your brand and make buying simple.',
    ],
    problems: [
      'Your store uses an unmodified theme that looks like everyone else’s.',
      'Too many apps are slowing the store down.',
      'You are moving from another platform and do not want to lose products or search visibility.',
      'You are unsure how to configure payments, shipping and taxes for your market.',
    ],
    fit: ['New brands launching on Shopify', 'Existing stores that look dated or convert poorly', 'Businesses migrating from another platform'],
    includes: [
      { title: 'Store setup', text: 'Products, collections, navigation, policies and settings configured correctly.' },
      { title: 'Theme customisation', text: 'Design tailored to your brand rather than an unmodified template.' },
      { title: 'Apps & integrations', text: 'Only the apps you need, connected and tested.' },
      { title: 'Payments & shipping', text: 'Configured for the markets you sell to.' },
      { title: 'Speed & mobile polish', text: 'A lean, fast experience on every device.' },
      { title: 'Training & handover', text: 'We show you how to manage products and orders confidently.' },
    ],
    approach: approach4('We review your products, brand and goals.', 'We choose theme, structure and apps.', 'We build, populate and test the store.', 'We refine based on how customers behave.'),
    faqs: [
      { q: 'Can you migrate my existing store to Shopify?', a: 'Yes. We plan the move so products, pages and links carry over carefully, and set up redirects where needed to protect your search visibility.' },
      { q: 'Do I need a lot of apps?', a: 'Usually not. We keep the app list small and purposeful so the store stays fast.' },
      { q: 'Will I be able to manage the store myself?', a: 'Yes. We finish with a walkthrough of adding products, handling orders and making routine changes.' },
    ],
    related: ['ecommerce-website-development', 'meta-ads-management', 'seo'],
    relatedProjectIds: [],
  },
  {
    slug: 'wordpress-website-development',
    title: 'WordPress Website Development',
    seoTitle: 'WordPress Website Development Services',
    category: 'Website Development',
    inquiryValue: 'Website Development',
    tagline: 'A flexible WordPress site you can manage yourself.',
    metaDescription: 'WordPress website development: professional, easy-to-manage sites built for performance, SEO foundations and security basics.',
    overview: [
      'WordPress gives you a flexible, widely supported platform with a content editor your team can use. Done well, it is fast, tidy and easy to grow.',
      'We build WordPress sites that are properly structured, performance-minded and simple for you to update.',
    ],
    problems: [
      'Your WordPress site is slow, cluttered with plugins or behaving unpredictably.',
      'Only one person knows how to update it, and they are not always available.',
      'You want a blog or regularly updated pages but the current theme makes that hard.',
      'You are worried about security and backups.',
    ],
    fit: ['Businesses that want to manage their own content', 'Sites with blogs, news or regularly updated pages', 'Companies upgrading an outdated WordPress site'],
    includes: [
      { title: 'Design & theme build', text: 'A tailored look and feel instead of a generic theme.' },
      { title: 'Easy content editing', text: 'Clear editing areas so updates are simple and safe.' },
      { title: 'Plugin selection', text: 'A small, well-chosen set of plugins rather than a pile of extras.' },
      { title: 'Performance tuning', text: 'Optimised images, clean code and sensible caching.' },
      { title: 'SEO foundations', text: 'Structure and settings that help search engines understand your site.' },
      { title: 'Security & backups basics', text: 'Sensible protections set up at launch.' },
    ],
    approach: approach4('We learn your goals and content needs.', 'We plan structure, design and editing workflow.', 'We build, test and launch.', 'We maintain and improve as you grow.'),
    faqs: [
      { q: 'Is WordPress good for SEO?', a: 'It can be, when it is set up well. Clean structure, fast loading and correct metadata matter more than the platform itself, and we handle those foundations.' },
      { q: 'Can you fix or redesign my existing WordPress site?', a: 'Yes. We review what you have, then recommend whether to refresh, restructure or rebuild.' },
      { q: 'Do you provide maintenance after launch?', a: 'We can discuss ongoing updates, backups and improvements after launch. Tell us what you need on the enquiry form.' },
    ],
    related: ['custom-website-development', 'seo', 'social-media-marketing'],
    relatedProjectIds: [],
  },
  {
    slug: 'seo',
    title: 'Search Engine Optimization (SEO)',
    seoTitle: 'SEO Services: Technical, On-Page & Local SEO',
    category: 'Digital Marketing',
    inquiryValue: 'SEO',
    tagline: 'Be the business people find when they are ready to buy.',
    metaDescription: 'SEO services covering technical SEO, on-page optimisation, keyword research, local SEO and audits to help the right customers find your business.',
    overview: [
      'SEO helps people who are already searching for what you offer find your business. It combines technical health, relevant content and local presence.',
      'We focus on sound, sustainable practices. Search engines decide rankings, so we never promise positions, but we do build the foundations that earn visibility over time.',
    ],
    problems: [
      'Your website exists but people searching for your services do not find it.',
      'You do not know which keywords your customers actually use.',
      'Technical issues such as slow pages, missing metadata or crawl errors hold the site back.',
      'Competitors appear in local results and you do not.',
    ],
    fit: ['Local service businesses that want enquiries from search', 'Websites that are not getting found', 'Businesses planning a site rebuild or launch'],
    includes: [
      { title: 'SEO audit', text: 'A clear review of technical issues, content gaps and opportunities.' },
      { title: 'Keyword research', text: 'The terms your customers actually use, mapped to your pages.' },
      { title: 'Technical SEO', text: 'Speed, structure, indexing and mobile experience fixed at the source.' },
      { title: 'On-page optimisation', text: 'Titles, headings and content shaped for people and search engines.' },
      { title: 'Local SEO', text: 'Area pages and local signals for businesses that serve a region.' },
      { title: 'Reporting', text: 'Plain-language updates on what was done and what is next.' },
    ],
    approach: approach4('We audit your site, competitors and search landscape.', 'We prioritise fixes and content by likely impact.', 'We implement technical and on-page improvements.', 'We track, report and keep refining.'),
    benefits: [
      'A site search engines can crawl, understand and index properly',
      'Pages written around what your customers actually search for',
      'Better visibility for local and service-specific searches over time',
      'Clear reporting, so you know what was done and why',
    ],
    useCases: [
      { title: 'Local service businesses', text: 'Be found for services in the areas you cover, supported by service and location pages that are genuinely useful.' },
      { title: 'Online stores', text: 'Structure categories and product pages so they can be discovered through search.' },
      { title: 'Site launches and rebuilds', text: 'Plan structure, redirects and metadata so you do not lose existing visibility.' },
    ],
    faqs: [
      { q: 'How long does SEO take to work?', a: 'SEO is gradual. Technical fixes can help quickly, but ranking improvements typically build over months and depend on competition, content and the site’s history. We do not promise specific positions.' },
      { q: 'Do you guarantee first-page rankings?', a: 'No. Nobody can honestly guarantee that, because search engines make the decision. We focus on sound practices that improve your chances over time.' },
      { q: 'Do you do local SEO?', a: 'Yes. We help with local keyword targeting, location-aware page structure and guidance on Google Business Profile where your business is eligible.' },
      { q: 'What do I get in an SEO audit?', a: 'A prioritised review of technical issues, on-page gaps and content opportunities, explained in plain language with recommended next steps.' },
    ],
    related: ['custom-website-development', 'social-media-marketing', 'digital-strategy-consulting'],
    relatedProjectIds: ['MZCleaners', 'MZWorks', 'TheTrinketBloom'],
  },
  {
    slug: 'social-media-marketing',
    title: 'Social Media Marketing (SMM)',
    seoTitle: 'Social Media Marketing Services',
    category: 'Digital Marketing',
    inquiryValue: 'Social Media Marketing',
    tagline: 'A consistent, on-brand presence that people want to follow.',
    metaDescription: 'Social media marketing services: strategy, content planning, page management and audience engagement to build your brand and attract customers.',
    overview: [
      'Social media works when it is consistent, relevant and recognisably yours. That takes strategy and a steady content rhythm, not occasional posting.',
      'We plan and manage your social presence so it supports your brand and your business goals.',
    ],
    problems: [
      'You post irregularly because nobody has the time.',
      'Your pages look inconsistent and do not reflect your brand.',
      'You get little engagement and do not know why.',
      'You are not sure which platforms are worth your effort.',
    ],
    fit: ['Brands that want to build awareness and trust', 'Businesses without time to post consistently', 'Companies refreshing an inactive or unfocused presence'],
    includes: [
      { title: 'Social strategy', text: 'Platforms, audience and tone chosen to match your goals.' },
      { title: 'Content planning', text: 'A calendar of content themes so you always know what is coming.' },
      { title: 'Content creation support', text: 'Post concepts and copy aligned to your brand voice.' },
      { title: 'Community management', text: 'Replying and engaging with your audience.' },
      { title: 'Brand positioning', text: 'A consistent look and message across channels.' },
      { title: 'Performance review', text: 'We look at what resonates and adjust.' },
    ],
    approach: approach4('We study your brand, audience and competitors.', 'We set strategy and a content calendar.', 'We create, schedule and publish content.', 'We review engagement and refine.'),
    benefits: [
      'A steady posting rhythm without the daily scramble',
      'A recognisable look and voice across platforms',
      'More meaningful conversations with the people you want to reach',
      'Content decisions backed by what your audience responds to',
    ],
    useCases: [
      { title: 'Brand awareness', text: 'Introduce a new or little-known business to the right audience.' },
      { title: 'Supporting a product launch', text: 'Build a content plan around an offer, event or new product.' },
      { title: 'Rescuing an inactive page', text: 'Reset tone, structure and cadence so the page works for the business again.' },
    ],
    faqs: [
      { q: 'Which social platforms do you manage?', a: 'We choose platforms based on where your customers are, commonly Facebook, Instagram and LinkedIn. We would rather do fewer channels well than all of them poorly.' },
      { q: 'Do I need to supply content?', a: 'You can, but you do not have to. We plan the content, and you review and approve it. Photos and product details from you always make it stronger.' },
      { q: 'What is the difference between social media marketing and Meta Ads?', a: 'Social media marketing builds your organic presence over time. Meta Ads is paid promotion to defined audiences. Many businesses benefit from both.' },
    ],
    related: ['meta-ads-management', 'seo', 'digital-strategy-consulting'],
    relatedProjectIds: [],
  },
  {
    slug: 'meta-ads-management',
    title: 'Meta Ads Management',
    seoTitle: 'Meta Ads Management: Facebook & Instagram Ads',
    category: 'Digital Marketing',
    inquiryValue: 'Meta Ads',
    tagline: 'Put your offer in front of the right people on Facebook and Instagram.',
    metaDescription: 'Meta Ads management for Facebook and Instagram: campaign strategy, lead generation, retargeting and ongoing optimisation based on real data.',
    overview: [
      'Meta Ads let you reach defined audiences on Facebook and Instagram. Results depend on audience, creative and offer, so the work is in testing and improving.',
      'We plan, launch and manage campaigns, and refine them using real performance data.',
    ],
    problems: [
      'You boosted posts and spent money without clear results.',
      'Leads come in, but they are low quality or too expensive.',
      'You are unsure whether your tracking is set up correctly.',
      'You do not have time to test creative and audiences properly.',
    ],
    fit: ['Businesses that want leads or sales from social', 'Brands with an offer ready to promote', 'Advertisers whose current campaigns are underperforming'],
    includes: [
      { title: 'Campaign strategy', text: 'Objectives, audiences and budget planned before spend begins.' },
      { title: 'Ad creative direction', text: 'Messages and visuals built to stop the scroll and earn the click.' },
      { title: 'Lead generation campaigns', text: 'Forms and landing paths designed to capture enquiries.' },
      { title: 'Retargeting', text: 'Re-engaging people who have already shown interest.' },
      { title: 'Tracking setup', text: 'Pixel and event tracking so results can be measured.' },
      { title: 'Ongoing optimisation', text: 'Testing and adjustments to improve efficiency over time.' },
    ],
    approach: approach4('We understand your offer, customers and goals.', 'We build the campaign and tracking plan.', 'We launch and manage campaigns.', 'We test, learn and optimise continuously.'),
    benefits: [
      'Spend planned against a clear objective',
      'Tracking that shows which campaigns produce enquiries',
      'Regular testing of audiences, messages and creative',
      'Plain-language reports on spend and results',
    ],
    useCases: [
      { title: 'Lead generation for service businesses', text: 'Drive enquiry forms or messages from people in the areas you serve.' },
      { title: 'Retargeting website visitors', text: 'Bring back people who looked at your services but did not get in touch.' },
      { title: 'Promoting a new offer or launch', text: 'Reach a defined audience quickly with a focused campaign.' },
    ],
    faqs: [
      { q: 'How much should I spend on Meta Ads?', a: 'It depends on your goals, market and offer. We recommend a testing budget that gives enough data to learn from, and agree it with you before launch. Ad spend is paid to Meta, separately from our management.' },
      { q: 'Can you guarantee leads or sales?', a: 'No. Results depend on the offer, audience, creative, competition and your follow-up. We focus on testing and measurement so performance improves over time.' },
      { q: 'Do you set up tracking?', a: 'Yes. We set up the Meta pixel and conversion events so we can see which campaigns produce enquiries.' },
      { q: 'Do you manage both Facebook and Instagram?', a: 'Yes, campaigns run across both through Meta’s advertising platform, with placements chosen to suit your goals.' },
    ],
    related: ['performance-marketing', 'social-media-marketing', 'lead-generation-prospecting'],
    relatedProjectIds: ['MZCleaners', 'MZWorks'],
  },
  {
    slug: 'performance-marketing',
    title: 'Performance Marketing',
    seoTitle: 'Performance Marketing Services',
    category: 'Digital Marketing',
    inquiryValue: 'Meta Ads',
    tagline: 'Marketing measured by outcomes, not just activity.',
    metaDescription: 'Performance marketing: measurable, data-led campaigns focused on leads and sales, with clear tracking, testing and transparent reporting.',
    overview: [
      'Performance marketing ties spend to measurable outcomes such as enquiries and sales. It depends on clean tracking, clear goals and steady optimisation.',
      'We set up the measurement first, then run and refine campaigns against the targets that matter to your business.',
    ],
    problems: [
      'You cannot tell which marketing channel is bringing in customers.',
      'Reports show clicks and impressions but not enquiries or sales.',
      'Spend keeps rising without a clear return.',
    ],
    fit: ['Businesses that want clear accountability for marketing spend', 'Teams unsure which channels are working', 'Companies ready to scale what works'],
    includes: [
      { title: 'Goal & KPI definition', text: 'Agreeing what success looks like before anything launches.' },
      { title: 'Tracking & analytics', text: 'Conversion tracking so you can see what each channel delivers.' },
      { title: 'Campaign management', text: 'Planning, launching and managing paid activity.' },
      { title: 'Landing page recommendations', text: 'Advice to improve how visitors convert.' },
      { title: 'Testing programme', text: 'Structured tests of audiences, creative and offers.' },
      { title: 'Transparent reporting', text: 'Clear reporting tied to your goals.' },
    ],
    approach: approach4('We define goals and review current performance.', 'We set up tracking and a test plan.', 'We run and manage campaigns.', 'We analyse results and scale what works.'),
    faqs: [
      { q: 'What does performance marketing mean?', a: 'It means judging marketing by measurable results, such as enquiries or sales, rather than activity such as impressions or follower counts.' },
      { q: 'Which channels do you use?', a: 'We choose channels based on your audience and goals. Meta Ads is a common starting point, alongside search and your own website.' },
      { q: 'How do I know it is working?', a: 'We agree targets and tracking first, then report against them in plain language.' },
    ],
    related: ['meta-ads-management', 'seo', 'digital-strategy-consulting'],
    relatedProjectIds: ['MZCleaners', 'MZWorks'],
  },
  {
    slug: 'lead-generation-prospecting',
    title: 'Lead Generation & Prospecting',
    seoTitle: 'Lead Generation & Prospecting Services',
    category: 'Business Development',
    inquiryValue: 'Business Development',
    tagline: 'A steadier flow of qualified conversations.',
    metaDescription: 'Lead generation and prospecting: define your ideal customer, build outreach and funnels, and create a steadier flow of qualified conversations.',
    overview: [
      'Growth needs a reliable stream of the right enquiries. Lead generation combines clear targeting, strong messaging and a funnel that follows up.',
      'We help you define your ideal customer, build the outreach and funnel, and keep the pipeline moving.',
    ],
    problems: [
      'New business comes mostly from referrals, so it is unpredictable.',
      'You do not have a defined process for finding and following up leads.',
      'Promising enquiries go cold because follow-up is inconsistent.',
    ],
    fit: ['Service and B2B businesses that rely on new enquiries', 'Teams with no consistent lead process', 'Companies entering a new market or segment'],
    includes: [
      { title: 'Ideal customer profile', text: 'Who to target, and why they are a good fit.' },
      { title: 'Prospect research', text: 'Building focused lists of relevant businesses and contacts.' },
      { title: 'Outreach messaging', text: 'Clear, relevant messages worth replying to.' },
      { title: 'Funnel design', text: 'A path from first contact to booked conversation.' },
      { title: 'Follow-up process', text: 'Systems so no promising lead is forgotten.' },
      { title: 'Pipeline reporting', text: 'Visibility of where leads come from and where they stall.' },
    ],
    approach: approach4('We define your ideal customers and offer.', 'We design outreach and funnel stages.', 'We run prospecting and follow-up.', 'We review results and sharpen targeting.'),
    faqs: [
      { q: 'What is the difference between lead generation and prospecting?', a: 'Lead generation attracts people who come to you, for example through search or ads. Prospecting is going out to find and approach suitable businesses directly. Most pipelines use both.' },
      { q: 'Can follow-up be automated?', a: 'Often, in part. Routine steps such as lead capture, notifications and reminders can be automated, while the conversations stay personal.' },
      { q: 'Do you promise a number of leads?', a: 'No. Lead volume depends on your market, offer and follow-up. We focus on targeting well, measuring honestly and improving.' },
    ],
    related: ['meta-ads-management', 'n8n-workflow-automation', 'b2b-partnerships-alliances'],
    relatedProjectIds: [],
  },
  {
    slug: 'b2b-partnerships-alliances',
    title: 'B2B Partnerships & Alliances',
    seoTitle: 'B2B Partnerships & Alliances Consulting',
    category: 'Business Development',
    inquiryValue: 'Business Development',
    tagline: 'Grow faster by working with the right partners.',
    metaDescription: 'B2B partnerships and alliances: identify, approach and structure partnerships that open new markets, shared audiences and new opportunities.',
    overview: [
      'The right partnership can open doors that advertising alone cannot: shared audiences, complementary services and new markets.',
      'We help you identify suitable partners, approach them professionally and shape arrangements that work for both sides.',
    ],
    problems: [
      'You know partnerships could help but are unsure who to approach.',
      'Past outreach to potential partners went unanswered.',
      'You lack clear materials explaining what a partnership would involve.',
    ],
    fit: ['Businesses looking for referral or channel partners', 'Companies expanding into new markets', 'Firms with complementary services to bundle'],
    includes: [
      { title: 'Partner mapping', text: 'Identifying organisations whose customers and goals align with yours.' },
      { title: 'Partnership proposition', text: 'A clear case for why working together benefits both sides.' },
      { title: 'Outreach & introductions', text: 'Professional first approaches and follow-up.' },
      { title: 'Deal structuring support', text: 'Help shaping simple, fair partnership terms.' },
      { title: 'Collateral & materials', text: 'Concise materials that explain the opportunity.' },
      { title: 'Relationship tracking', text: 'Keeping partnerships active and productive.' },
    ],
    approach: approach4('We clarify who you want to reach and why.', 'We map and prioritise potential partners.', 'We approach and open conversations.', 'We nurture relationships and review outcomes.'),
    faqs: [
      { q: 'What kinds of partnerships do you help with?', a: 'Referral arrangements, channel and reseller partnerships, and complementary-service alliances between businesses.' },
      { q: 'Do you handle contracts?', a: 'We help shape the commercial structure and terms of a partnership. Legal agreements should be reviewed by a qualified legal professional.' },
      { q: 'How do you choose partners to approach?', a: 'We look for businesses that serve the same customers without competing, and that have a real reason to work with you.' },
    ],
    related: ['lead-generation-prospecting', 'digital-strategy-consulting', 'seo'],
    relatedProjectIds: [],
  },
  {
    slug: 'digital-strategy-consulting',
    title: 'Digital Strategy & Consulting',
    seoTitle: 'Digital Strategy & Consulting for Growth',
    category: 'Strategy',
    inquiryValue: 'Digital Strategy',
    tagline: 'Smarter digital decisions, aligned with your business goals.',
    metaDescription: 'Digital strategy and consulting: marketing strategy, growth planning, competitor research and practical digital roadmaps for your business.',
    overview: [
      'Before spending on tools, ads or a new site, it helps to know where you are, where you want to be and the most sensible route between.',
      'We review your position, research your market and give you a practical roadmap you can act on, with us or on your own.',
    ],
    problems: [
      'You are unsure whether to invest in a website, SEO, ads or automation first.',
      'You are spending on several channels without a shared plan.',
      'You want an outside, honest view of your digital presence.',
    ],
    fit: ['Businesses unsure where to invest first', 'Teams planning a rebrand, relaunch or expansion', 'Owners who want an outside, strategic view'],
    includes: [
      { title: 'Digital review', text: 'An honest look at your site, channels and current results.' },
      { title: 'Competitor research', text: 'How others in your market present and promote themselves.' },
      { title: 'Marketing strategy', text: 'Priorities, channels and messaging aligned to your goals.' },
      { title: 'Growth planning', text: 'Realistic targets and the steps to reach them.' },
      { title: 'Digital roadmap', text: 'A phased plan covering what to do first, next and later.' },
      { title: 'Advisory support', text: 'Ongoing guidance as you put the plan into action.' },
    ],
    approach: approach4('We review your business, market and current state.', 'We define goals and strategic priorities.', 'We deliver a clear, phased roadmap.', 'We support execution and revisit the plan.'),
    faqs: [
      { q: 'Do I have to hire VIXROG to carry out the plan?', a: 'No. The roadmap is yours. We are glad to help carry it out, but you can use it with your own team or other providers.' },
      { q: 'Who is strategy consulting for?', a: 'Owners and teams who want to decide where to invest first, before committing budget to a website, SEO, advertising or automation.' },
      { q: 'What will I receive?', a: 'A clear review of where you are, research on your market and a phased roadmap with priorities.' },
    ],
    related: ['seo', 'ai-automation', 'performance-marketing'],
    relatedProjectIds: [],
  },
  {
    slug: 'ai-automation',
    title: 'AI Automation & Workflow Integration',
    seoTitle: 'AI Automation & Workflow Integration Services',
    category: 'AI & Automation',
    inquiryValue: 'AI Automation',
    tagline: 'Hand the repetitive work to automation, and keep your time for the work that needs you.',
    metaDescription: 'AI automation and workflow integration for businesses: automate inquiries, follow-ups, data entry and reporting by connecting the tools you already use.',
    overview: [
      'Most businesses lose hours every week to tasks that follow the same steps each time: copying details between tools, answering the same questions, chasing follow-ups and building reports by hand. Automation connects your tools so those steps happen on their own.',
      'We map how work currently flows through your business, then design and build integrations, and where it genuinely helps, AI-assisted steps such as drafting replies, sorting inquiries or summarising information. A person stays in control of anything important.',
    ],
    problems: [
      'Staff spend hours copying information between spreadsheets, email, forms and chat.',
      'New inquiries sit unanswered because nobody noticed them straight away.',
      'Follow-ups depend on someone remembering to send them.',
      'Reports are assembled by hand each week.',
      'You are curious about AI but unsure where it would actually help.',
    ],
    fit: ['Small and growing businesses with repetitive admin', 'Teams handling many inquiries, bookings or leads', 'Companies using several tools that do not talk to each other'],
    includes: [
      { title: 'Workflow audit', text: 'We map the tasks that repeat in your business and pick the ones worth automating first.' },
      { title: 'Tool integrations', text: 'Connect forms, email, spreadsheets, CRMs, messaging apps and other tools you already use.' },
      { title: 'Lead and inquiry handling', text: 'Capture, sort, notify and acknowledge new inquiries automatically.' },
      { title: 'AI-assisted steps', text: 'Drafting, classifying or summarising where it helps, with human review where it matters.' },
      { title: 'Notifications and reporting', text: 'Alerts and scheduled summaries delivered to email or chat.' },
      { title: 'Documentation and handover', text: 'A plain description of what each automation does and how to change it.' },
    ],
    approach: approach4('We map your current process and find the repeatable steps.', 'We design the workflow, the tools involved and where a person stays in the loop.', 'We build, test with real examples and launch.', 'We monitor, fix and extend the automations as your needs change.'),
    benefits: [
      'Less time spent on repetitive admin',
      'Faster responses to new inquiries',
      'Fewer manual errors when moving information between tools',
      'Processes that run the same way every time',
    ],
    useCases: [
      { title: 'Website inquiry to follow-up', text: 'When a contact form is submitted, notify the team, log the lead and send an acknowledgement.' },
      { title: 'Customer inquiry triage', text: 'Sort incoming messages by topic and urgency and draft suggested replies for a person to approve.' },
      { title: 'Reporting', text: 'Pull numbers from several tools into one regular summary.' },
      { title: 'Order and booking admin', text: 'Update sheets, send confirmations and reminders without manual steps.' },
    ],
    faqs: [
      { q: 'What can be automated in my business?', a: 'Anything that follows repeatable steps: lead capture, follow-ups, notifications, data entry, document handling and reporting. We start with a short audit to find what is worth automating first.' },
      { q: 'Will AI replace my team?', a: 'That is not our aim. Automation takes over routine steps so your team can focus on work that needs judgement and relationships. Important decisions and customer-facing messages can always stay with a person.' },
      { q: 'Which tools can you connect?', a: 'Most modern tools with an API or an integration, including forms, email, spreadsheets, CRMs and messaging apps. We confirm what is possible for your stack during the audit.' },
      { q: 'Is my business data safe?', a: 'We design automations to use only the data they need, store credentials securely and avoid sending sensitive information to services you have not approved. We explain how each workflow handles data.' },
      { q: 'What is the difference between this and n8n automation?', a: 'AI automation and workflow integration is the broader service. n8n is one of the tools we use to build the workflows, and it has its own page.' },
    ],
    related: ['n8n-workflow-automation', 'lead-generation-prospecting', 'digital-strategy-consulting'],
    relatedProjectIds: [],
  },
  {
    slug: 'n8n-workflow-automation',
    title: 'n8n Workflow Automation',
    seoTitle: 'n8n Workflow Automation Services',
    category: 'AI & Automation',
    inquiryValue: 'AI Automation',
    tagline: 'Custom workflows that connect your apps, built on n8n.',
    metaDescription: 'n8n workflow automation services: custom, self-hostable workflows that connect your apps, handle leads and inquiries, and remove repetitive manual work.',
    overview: [
      'n8n is a workflow automation platform that connects apps and services through visual workflows. A trigger, such as a new form submission, starts a chain of steps: filter, enrich, notify, update, reply. Because n8n can be self-hosted and supports custom logic and code, it suits businesses that want more control than simple off-the-shelf connectors offer.',
      'We design, build and document n8n workflows around your processes, and can set up hosting and error alerts so they keep running.',
    ],
    problems: [
      'Simple automation tools hit their limits when your process needs branching logic or custom steps.',
      'Per-task pricing makes automation expensive as volume grows.',
      'You want control over where your data is processed.',
      'Your tools do not connect directly, so people copy information between them by hand.',
    ],
    fit: ['Businesses that outgrew basic automation tools', 'Teams that want self-hosted or more controllable automation', 'Companies connecting several apps in a custom process'],
    includes: [
      { title: 'Workflow design', text: 'A clear map of triggers, steps, conditions and outcomes before anything is built.' },
      { title: 'n8n build', text: 'Workflows built and tested using real data from your tools.' },
      { title: 'API and webhook connections', text: 'Connect apps that have an API or webhook, including your own website or database.' },
      { title: 'Error handling and alerts', text: 'Failed runs are caught and reported, so problems are not silent.' },
      { title: 'Hosting setup', text: 'Help setting up n8n on cloud or your own server, or using n8n’s hosted option.' },
      { title: 'Documentation and training', text: 'Each workflow is documented, and your team learns how to adjust it.' },
    ],
    approach: approach4('We list the tools and steps in the process you want automated.', 'We design the workflow, data flow and error handling.', 'We build and test in n8n with real examples, then launch.', 'We monitor runs and improve or extend workflows over time.'),
    benefits: [
      'Workflows tailored to your process rather than a generic template',
      'Flexibility to add custom logic when a standard connector is not enough',
      'The option to host automation where you control it',
      'Documented workflows your team can understand',
    ],
    useCases: [
      { title: 'Website form to CRM and alerts', text: 'Send each new inquiry to your CRM, notify the team in chat and email the customer an acknowledgement.' },
      { title: 'Lead enrichment and routing', text: 'Add company details to new leads and assign them to the right person.' },
      { title: 'Scheduled reports', text: 'Collect data from several tools and send a weekly summary.' },
      { title: 'AI-assisted replies', text: 'Classify incoming messages and draft replies for a person to review before sending.' },
    ],
    faqs: [
      { q: 'What is n8n?', a: 'n8n is a workflow automation platform. You build workflows visually by connecting triggers and actions across apps. It can be self-hosted and supports custom code for logic that standard connectors cannot handle.' },
      { q: 'How is n8n different from Zapier or Make?', a: 'All three connect apps. n8n offers more flexibility for complex logic and can be self-hosted, which can give you more control over data and costs. The best fit depends on your process and volume, and we will tell you honestly if a simpler tool is enough.' },
      { q: 'Do I need technical knowledge to use the workflows?', a: 'No. We document each workflow and show you how to read it and make routine changes. We can also keep maintaining it for you.' },
      { q: 'Can n8n connect to my website’s contact form?', a: 'Yes. A form can send its data to an n8n webhook, which then notifies you, updates a sheet or CRM and replies to the customer.' },
    ],
    related: ['ai-automation', 'lead-generation-prospecting', 'custom-website-development'],
    relatedProjectIds: [],
  },
]

export const serviceBySlug = (slug: string) => serviceDetails.find((s) => s.slug === slug)
