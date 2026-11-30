const env = import.meta.env

/**
 * Central, editable business information.
 * Fill the VITE_* variables in .env.local (and in Vercel) — or edit the fallbacks here.
 * Empty values render as clearly-marked placeholders and never as fake contact details.
 */
export const site = {
  name: 'GROVIX',
  tagline: 'Built for Growth.',
  url: (env.VITE_SITE_URL as string | undefined) || 'https://www.yourdomain.com',
  email: (env.VITE_CONTACT_EMAIL as string | undefined) || '',
  /** digits only incl. country code, e.g. 15551234567 */
  whatsapp: (env.VITE_WHATSAPP_NUMBER as string | undefined) || '',
  linkedin: (env.VITE_LINKEDIN_URL as string | undefined) || '',
  instagram: (env.VITE_INSTAGRAM_URL as string | undefined) || '',
  facebook: (env.VITE_FACEBOOK_URL as string | undefined) || '',
  /** Shows small "placeholder" hints on unfilled content. Set to false at launch. */
  showPlaceholderHints: true,
}

export const nav = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Our Work', href: '#work' },
  { label: 'About Us', href: '#about' },
  { label: 'Contact', href: '#contact' },
]
