import type { Service, ServiceGroup } from '@/types'

export const services: Service[] = [
  {
    key: 'audit',
    title: 'AI Website Audit, Fix & Deployment',
    description: 'Built your site with AI but hit broken layouts, security concerns, or deployment errors? We turn your prototype into a reliable, production-ready website.',
    capabilities: ['Code & Security Audit', 'Bug Fixing & Refactoring', 'Production Deployment', 'Scalable Handover'],
    inquiryValue: 'AI Website Audit',
    slug: 'ai-generated-website-audit-fix-deployment',
  },
  {
    key: 'web',
    title: 'Website Design & Development',
    description: 'We create beautiful, high-performing websites that turn visitors into customers.',
    capabilities: ['Business Websites', 'Landing Pages', 'E-commerce Websites', 'Custom Web Applications', 'Responsive Web Design', 'Website Optimization'],
    inquiryValue: 'Website Development',
    slug: 'custom-website-development',
  },
  {
    key: 'seo',
    title: 'Search Engine Optimization',
    description: 'Improve your search visibility and help potential customers discover your business.',
    capabilities: ['Technical SEO', 'On-page SEO', 'Keyword Research', 'Content Optimization', 'Local SEO', 'SEO Audits'],
    inquiryValue: 'SEO',
    slug: 'seo',
  },
  {
    key: 'social',
    title: 'Social Media Marketing',
    description: 'Build a stronger online presence through strategic social media marketing.',
    capabilities: ['Social Media Strategy', 'Content Planning', 'Social Media Management', 'Brand Positioning', 'Audience Engagement', 'Content Optimization'],
    inquiryValue: 'Social Media Marketing',
    slug: 'social-media-marketing',
  },
  {
    key: 'ads',
    title: 'Meta Ads & Paid Advertising',
    description: 'Reach the right audience and turn advertising budgets into meaningful business opportunities.',
    capabilities: ['Facebook Advertising', 'Instagram Advertising', 'Lead Generation', 'Retargeting', 'Campaign Management', 'Performance Optimization'],
    inquiryValue: 'Meta Ads',
    slug: 'meta-ads-management',
  },
  {
    key: 'bizdev',
    title: 'Business Development',
    description: 'Identify opportunities, strengthen your business strategy, and create sustainable growth.',
    capabilities: ['Business Growth Strategies', 'Lead Generation', 'Sales Funnel Optimization', 'Market Research', 'Competitor Analysis', 'Business Expansion Strategies'],
    inquiryValue: 'Business Development',
    slug: 'lead-generation-prospecting',
  },
  {
    key: 'automation',
    title: 'AI Automation & n8n Workflows',
    description: 'Automate repetitive work and connect your tools so inquiries, follow-ups and reports run on their own.',
    capabilities: ['Workflow Automation', 'n8n Workflows', 'AI-assisted Replies', 'Lead & Inquiry Handling', 'Tool Integrations', 'Automated Reporting'],
    inquiryValue: 'AI Automation',
    slug: 'ai-automation',
  },
  {
    key: 'strategy',
    title: 'Digital Strategy & Consulting',
    description: 'Make smarter digital decisions with strategies aligned with your business goals.',
    capabilities: ['Digital Transformation', 'Marketing Strategy', 'Growth Planning', 'Competitor Research', 'Digital Roadmaps', 'Business Consulting'],
    inquiryValue: 'Digital Strategy',
    slug: 'digital-strategy-consulting',
  },
]

/** The three expandable service categories shown under the cards. Edit items freely. */
export const serviceGroups: ServiceGroup[] = [
  {
    title: 'Website Development',
    blurb: 'From custom builds to ready-to-sell stores.',
    items: [
      { label: 'AI Website Audit, Fix & Deployment', inquiryValue: 'AI Website Audit', slug: 'ai-generated-website-audit-fix-deployment' },
      { label: 'Custom Website Development', inquiryValue: 'Website Development', slug: 'custom-website-development' },
      { label: 'E-commerce Website Development', inquiryValue: 'Website Development', slug: 'ecommerce-website-development' },
      { label: 'Shopify Store Development', inquiryValue: 'Website Development', slug: 'shopify-store-development' },
      { label: 'WordPress Website Development', inquiryValue: 'Website Development', slug: 'wordpress-website-development' },
    ],
  },
  {
    title: 'Digital Marketing',
    blurb: 'Get found, get followed, get customers.',
    items: [
      { label: 'Search Engine Optimization (SEO)', inquiryValue: 'SEO', slug: 'seo' },
      { label: 'Social Media Marketing (SMM)', inquiryValue: 'Social Media Marketing', slug: 'social-media-marketing' },
      { label: 'Meta Ads Management', inquiryValue: 'Meta Ads', slug: 'meta-ads-management' },
      { label: 'Performance Marketing', inquiryValue: 'Meta Ads', slug: 'performance-marketing' },
    ],
  },
  {
    title: 'Business Development',
    blurb: 'Open new doors and grow your pipeline.',
    items: [
      { label: 'Lead Generation & Prospecting', inquiryValue: 'Business Development', slug: 'lead-generation-prospecting' },
      { label: 'B2B Partnerships & Alliances', inquiryValue: 'Business Development', slug: 'b2b-partnerships-alliances' },
    ],
  },
  {
    title: 'AI & Automation',
    blurb: 'Save time by automating routine work.',
    items: [
      { label: 'AI Automation & Workflow Integration', inquiryValue: 'AI Automation', slug: 'ai-automation' },
      { label: 'n8n Workflow Automation', inquiryValue: 'AI Automation', slug: 'n8n-workflow-automation' },
    ],
  },
]
