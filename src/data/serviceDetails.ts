/**
 * One page per service at /services/<slug>.
 * Edit copy freely. `relatedProjectIds` must match `id` values in data/content.ts `projects`.
 * Leave `relatedProjectIds` empty until you have genuine work to show — the page handles it honestly.
 */
export interface ServiceDetail {
  slug: string
  title: string
  category: string
  /** Value preselected in the contact form */
  inquiryValue: string
  tagline: string
  metaDescription: string
  overview: string[]
  fit: string[]
  includes: { title: string; text: string }[]
  approach: { title: string; text: string }[]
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
    category: 'Website Recovery',
    inquiryValue: 'AI Website Audit',
    tagline: 'Turn an AI-built prototype into a secure, reliable website that is ready for real customers.',
    metaDescription: 'Audit, fix and deploy AI-generated websites. GROVIX resolves bugs, security risks, responsiveness issues and deployment errors.',
    overview: [
      'Built your site with Lovable, Bolt, v0, Cursor, Replit or ChatGPT, but it is still breaking, leaking configuration or failing to launch? You do not need to start over.',
      'We inspect the code, repair the weak points and take your AI prototype through to a stable production launch. You get direct answers, practical fixes and a maintainable website without needing to understand every technical detail.',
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
    relatedProjectIds: [],
  },
  {
    slug: 'custom-website-development',
    title: 'Custom Website Development',
    category: 'Website Development',
    inquiryValue: 'Website Development',
    tagline: 'A website designed around your business, not squeezed into a template.',
    metaDescription: 'Custom website design and development from GROVIX: fast, responsive, conversion-focused websites built around your business goals.',
    overview: [
      'A custom website is designed and built from scratch around your brand, your customers and the actions you want them to take. There are no template limits, so structure, design and functionality can match exactly how your business works.',
      'We combine design, development and performance so your site looks credible, loads quickly and turns visitors into enquiries.',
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
    relatedProjectIds: ['Oms', 'oxyphi', 'TheTrinketBloom'],
  },
  {
    slug: 'ecommerce-website-development',
    title: 'E-commerce Website Development',
    category: 'Website Development',
    inquiryValue: 'Website Development',
    tagline: 'Online stores that are easy to shop and ready to sell.',
    metaDescription: 'E-commerce website development from GROVIX: fast, mobile-first online stores with smooth product browsing and checkout.',
    overview: [
      'An online store needs to do more than display products. It has to build trust, make browsing effortless and remove friction from checkout.',
      'We build e-commerce websites that are fast on mobile, clear to navigate and structured so your products can be found in search.',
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
    relatedProjectIds: ['TheTrinketBloom'],
  },
  {
    slug: 'shopify-store-development',
    title: 'Shopify Store Development',
    category: 'Website Development',
    inquiryValue: 'Website Development',
    tagline: 'A Shopify store set up properly, so you can focus on selling.',
    metaDescription: 'Shopify store development from GROVIX: setup, theme customisation and optimisation for a store that looks great and converts.',
    overview: [
      'Shopify is a fast route to a reliable online store. The difference between an average store and a strong one is in the setup: theme, structure, apps and details.',
      'We set up and customise your Shopify store to fit your brand and make buying simple.',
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
    relatedProjectIds: [],
  },
  {
    slug: 'wordpress-website-development',
    title: 'WordPress Website Development',
    category: 'Website Development',
    inquiryValue: 'Website Development',
    tagline: 'A flexible WordPress site you can manage yourself.',
    metaDescription: 'WordPress website development from GROVIX: professional, easy-to-manage websites built for performance, security basics and growth.',
    overview: [
      'WordPress gives you a flexible, widely supported platform with a content editor your team can use. Done well, it is fast, tidy and easy to grow.',
      'We build WordPress sites that are properly structured, performance-minded and simple for you to update.',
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
    relatedProjectIds: [],
  },
  {
    slug: 'seo',
    title: 'Search Engine Optimization (SEO)',
    category: 'Digital Marketing',
    inquiryValue: 'SEO',
    tagline: 'Be the business people find when they are ready to buy.',
    metaDescription: 'SEO services from GROVIX: technical SEO, on-page optimisation, keyword research, local SEO and audits to improve search visibility.',
    overview: [
      'SEO helps people who are already searching for what you offer find your business. It combines technical health, relevant content and local presence.',
      'We focus on sound, sustainable practices. Search engines decide rankings, so we never promise positions, but we do build the foundations that earn visibility over time.',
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
    relatedProjectIds: ['MZCleaners', 'MZWorks', 'TheTrinketBloom'],
  },
  {
    slug: 'social-media-marketing',
    title: 'Social Media Marketing (SMM)',
    category: 'Digital Marketing',
    inquiryValue: 'Social Media Marketing',
    tagline: 'A consistent, on-brand presence that people want to follow.',
    metaDescription: 'Social media marketing from GROVIX: strategy, content planning, management and audience engagement to build your brand online.',
    overview: [
      'Social media works when it is consistent, relevant and recognisably yours. That takes strategy and a steady content rhythm, not occasional posting.',
      'We plan and manage your social presence so it supports your brand and your business goals.',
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
    relatedProjectIds: [],
  },
  {
    slug: 'paid-social',
    title: 'Paid Social',
    category: 'Digital Marketing',
    inquiryValue: 'Meta Ads',
    tagline: 'Put your offer in front of the right people on Facebook and Instagram.',
    metaDescription: 'Paid social and Meta Ads from GROVIX: Facebook and Instagram advertising, lead generation and retargeting, managed and optimised.',
    overview: [
      'Meta Ads let you reach defined audiences on Facebook and Instagram. Results depend on audience, creative and offer, so the work is in testing and improving.',
      'We plan, launch and manage campaigns, and refine them using real performance data.',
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
    relatedProjectIds: ['MZCleaners', 'MZWorks'],
  },
  {
    slug: 'performance-marketing',
    title: 'Performance Marketing',
    category: 'Digital Marketing',
    inquiryValue: 'Meta Ads',
    tagline: 'Marketing measured by outcomes, not just activity.',
    metaDescription: 'Performance marketing from GROVIX: measurable, data-led campaigns focused on leads and sales, with clear tracking and optimisation.',
    overview: [
      'Performance marketing ties spend to measurable outcomes such as enquiries and sales. It depends on clean tracking, clear goals and steady optimisation.',
      'We set up the measurement first, then run and refine campaigns against the targets that matter to your business.',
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
    relatedProjectIds: ['MZCleaners', 'MZWorks'],
  },
  {
    slug: 'lead-generation-prospecting',
    title: 'Lead Generation & Prospecting',
    category: 'Business Development',
    inquiryValue: 'Business Development',
    tagline: 'A steadier flow of qualified conversations.',
    metaDescription: 'Lead generation and prospecting from GROVIX: identify ideal customers, build outreach and funnels, and create a steady pipeline.',
    overview: [
      'Growth needs a reliable stream of the right enquiries. Lead generation combines clear targeting, strong messaging and a funnel that follows up.',
      'We help you define your ideal customer, build the outreach and funnel, and keep the pipeline moving.',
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
    relatedProjectIds: [],
  },
  {
    slug: 'b2b-partnerships-alliances',
    title: 'B2B Partnerships & Alliances',
    category: 'Business Development',
    inquiryValue: 'Business Development',
    tagline: 'Grow faster by working with the right partners.',
    metaDescription: 'B2B partnerships and alliances from GROVIX: identify, approach and structure partnerships that open new markets and opportunities.',
    overview: [
      'The right partnership can open doors that advertising alone cannot: shared audiences, complementary services and new markets.',
      'We help you identify suitable partners, approach them professionally and shape arrangements that work for both sides.',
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
    relatedProjectIds: [],
  },
  {
    slug: 'digital-strategy-consulting',
    title: 'Digital Strategy & Consulting',
    category: 'Strategy',
    inquiryValue: 'Digital Strategy',
    tagline: 'Smarter digital decisions, aligned with your business goals.',
    metaDescription: 'Digital strategy and consulting from GROVIX: marketing strategy, growth planning, competitor research and digital roadmaps.',
    overview: [
      'Before spending on tools, ads or a new site, it helps to know where you are, where you want to be and the most sensible route between.',
      'We review your position, research your market and give you a practical roadmap you can act on, with us or on your own.',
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
    relatedProjectIds: [],
  },
]

export const serviceBySlug = (slug: string) => serviceDetails.find((s) => s.slug === slug)
