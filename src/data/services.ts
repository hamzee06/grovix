import type { Service, ServiceGroup } from '@/types'

export const services: Service[] = [
  {
    key: 'web',
    title: 'Website Design & Development',
    description: 'We create beautiful, high-performing websites that turn visitors into customers.',
    capabilities: ['Business Websites', 'Landing Pages', 'E-commerce Websites', 'Custom Web Applications', 'Responsive Web Design', 'Website Optimization'],
    inquiryValue: 'Website Development',
  },
  {
    key: 'seo',
    title: 'Search Engine Optimization',
    description: 'Improve your search visibility and help potential customers discover your business.',
    capabilities: ['Technical SEO', 'On-page SEO', 'Keyword Research', 'Content Optimization', 'Local SEO', 'SEO Audits'],
    inquiryValue: 'SEO',
  },
  {
    key: 'social',
    title: 'Social Media Marketing',
    description: 'Build a stronger online presence through strategic social media marketing.',
    capabilities: ['Social Media Strategy', 'Content Planning', 'Social Media Management', 'Brand Positioning', 'Audience Engagement', 'Content Optimization'],
    inquiryValue: 'Social Media Marketing',
  },
  {
    key: 'ads',
    title: 'Meta Ads & Paid Advertising',
    description: 'Reach the right audience and turn advertising budgets into meaningful business opportunities.',
    capabilities: ['Facebook Advertising', 'Instagram Advertising', 'Lead Generation', 'Retargeting', 'Campaign Management', 'Performance Optimization'],
    inquiryValue: 'Meta Ads',
  },
  {
    key: 'bizdev',
    title: 'Business Development',
    description: 'Identify opportunities, strengthen your business strategy, and create sustainable growth.',
    capabilities: ['Business Growth Strategies', 'Lead Generation', 'Sales Funnel Optimization', 'Market Research', 'Competitor Analysis', 'Business Expansion Strategies'],
    inquiryValue: 'Business Development',
  },
  {
    key: 'strategy',
    title: 'Digital Strategy & Consulting',
    description: 'Make smarter digital decisions with strategies aligned with your business goals.',
    capabilities: ['Digital Transformation', 'Marketing Strategy', 'Growth Planning', 'Competitor Research', 'Digital Roadmaps', 'Business Consulting'],
    inquiryValue: 'Digital Strategy',
  },
]

/** The three expandable service categories shown under the cards. Edit items freely. */
export const serviceGroups: ServiceGroup[] = [
  {
    title: 'Website Development',
    blurb: 'From custom builds to ready-to-sell stores.',
    items: [
      { label: 'Custom Website Development', inquiryValue: 'Website Development' },
      { label: 'E-commerce Website Development', inquiryValue: 'Website Development' },
      { label: 'Shopify Store Development', inquiryValue: 'Website Development' },
      { label: 'WordPress Website Development', inquiryValue: 'Website Development' },
    ],
  },
  {
    title: 'Digital Marketing',
    blurb: 'Get found, get followed, get customers.',
    items: [
      { label: 'Search Engine Optimization (SEO)', inquiryValue: 'SEO' },
      { label: 'Social Media Marketing (SMM)', inquiryValue: 'Social Media Marketing' },
      { label: 'Paid Social', inquiryValue: 'Meta Ads' },
      { label: 'Performance Marketing', inquiryValue: 'Meta Ads' },
    ],
  },
  {
    title: 'Business Development',
    blurb: 'Open new doors and grow your pipeline.',
    items: [
      { label: 'Lead Generation & Prospecting', inquiryValue: 'Business Development' },
      { label: 'B2B Partnerships & Alliances', inquiryValue: 'Business Development' },
    ],
  },
]
