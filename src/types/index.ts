export type ServiceKey = 'web' | 'seo' | 'social' | 'ads' | 'bizdev' | 'automation' | 'strategy' | 'audit'

export interface Service {
  key: ServiceKey
  title: string
  description: string
  capabilities: string[]
  /** Value preselected in the contact form when "Learn more" is clicked */
  inquiryValue: string
  /** Detail page: /services/<slug> */
  slug: string
}

export interface Project {
  id: string
  name: string
  industry: string
  services: string[]
  description: string
  /** Mark illustrative work honestly. Set to 'client' only for real, approved client work. */
  kind: 'concept' | 'client'
  /** Visual style of the generated mockup (used when no `image` is provided) */
  mockup: 'saas' | 'store' | 'local' | 'agency'
  /** Optional real screenshot, e.g. '/projects/acme.webp' (put the file in /public/projects) */
  image?: string
  /** Optional live URL. If absent, "View Project" opens the detail panel. */
  url?: string
}

export interface Founder {
  name: string
  linkedin: string
  github: string
  image?: string
}

export interface Testimonial {
  quote: string
  name: string
  designation: string
  company: string
  logo?: string
}

export interface ServiceGroup {
  title: string
  blurb: string
  items: { label: string; inquiryValue: string; slug: string }[]
}

export interface Faq {
  q: string
  a: string
}

export interface InquiryInput {
  fullName: string
  email: string
  companyName: string
  websiteUrl: string
  selectedServices: string
  estimatedBudget: string
  projectDescription: string
}
