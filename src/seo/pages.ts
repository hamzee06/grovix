/**
 * Single source of truth for per-page SEO.
 * Used at BUILD time (vite-plugins/seo.ts writes real HTML for every route, plus sitemap.xml and robots.txt)
 * and at RUNTIME (src/seo/useSeo.ts keeps the <head> correct during client-side navigation).
 * Keep this file free of browser APIs and `@/` imports so Node can load it.
 */
import { serviceBySlug, serviceDetails } from '../data/serviceDetails'

export interface SeoContext {
  siteUrl: string
  email?: string
  /** Public profile URLs (LinkedIn, Instagram, Facebook) — only added to schema when configured */
  sameAs?: string[]
}

export interface Tag { tag: 'meta' | 'link'; attrs: Record<string, string> }

export interface PageSeo {
  path: string
  kind: 'home' | 'service' | 'privacy' | 'review' | 'projects' | 'notfound'
  title: string
  description: string
  canonical: string
  robots: string
  tags: Tag[]
  jsonLd: Record<string, unknown>[]
  /** Plain-text fallback shown to crawlers/no-JS users (rendered into <noscript>) */
  noscript: { h1: string; text: string }
}

export const BRAND = 'VIXROG'
export const HOME_TITLE = 'VIXROG | Web Development, SEO & Digital Marketing Agency'
export const HOME_DESCRIPTION =
  'VIXROG is a digital growth agency for businesses in Pakistan and worldwide: website development, SEO, social media, Meta Ads, AI automation and n8n workflows.'
export const OG_IMAGE_PATH = '/og-image.png'
export const OG_IMAGE_ALT = 'VIXROG: Built for Growth.'

const INDEX = 'index,follow,max-image-preview:large,max-snippet:-1'
const trim = (u: string) => u.replace(/\/+$/, '')
const abs = (ctx: SeoContext, path: string) => `${trim(ctx.siteUrl)}${path === '/' ? '/' : path}`

export function servicePath(slug: string) { return `/services/${slug}` }

/** Every canonical, indexable URL path on the site (drives the sitemap). */
export function indexablePaths(): string[] {
  return ['/', '/privacy-policy', '/projects', ...serviceDetails.map((s) => servicePath(s.slug))]
}

function organization(ctx: SeoContext) {
  const org: Record<string, unknown> = {
    '@type': 'Organization',
    '@id': `${abs(ctx, '/')}#organization`,
    name: BRAND,
    url: abs(ctx, '/'),
    slogan: 'Built for Growth.',
    description: 'Digital growth agency offering website development, SEO, social media marketing, Meta Ads, business development, AI automation and digital strategy.',
    logo: { '@type': 'ImageObject', url: abs(ctx, '/logo-512.png'), width: 512, height: 512 },
  }
  if (ctx.email) org.email = ctx.email
  if (ctx.sameAs?.length) org.sameAs = ctx.sameAs
  return org
}

function tagsFor(ctx: SeoContext, p: { title: string; description: string; canonical: string; robots: string; ogType: string }): Tag[] {
  const image = abs(ctx, OG_IMAGE_PATH)
  return [
    { tag: 'meta', attrs: { name: 'description', content: p.description } },
    { tag: 'meta', attrs: { name: 'robots', content: p.robots } },
    { tag: 'link', attrs: { rel: 'canonical', href: p.canonical } },
    { tag: 'meta', attrs: { property: 'og:type', content: p.ogType } },
    { tag: 'meta', attrs: { property: 'og:site_name', content: BRAND } },
    { tag: 'meta', attrs: { property: 'og:locale', content: 'en_US' } },
    { tag: 'meta', attrs: { property: 'og:title', content: p.title } },
    { tag: 'meta', attrs: { property: 'og:description', content: p.description } },
    { tag: 'meta', attrs: { property: 'og:url', content: p.canonical } },
    { tag: 'meta', attrs: { property: 'og:image', content: image } },
    { tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
    { tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
    { tag: 'meta', attrs: { property: 'og:image:alt', content: OG_IMAGE_ALT } },
    { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' } },
    { tag: 'meta', attrs: { name: 'twitter:title', content: p.title } },
    { tag: 'meta', attrs: { name: 'twitter:description', content: p.description } },
    { tag: 'meta', attrs: { name: 'twitter:image', content: image } },
    { tag: 'meta', attrs: { name: 'twitter:image:alt', content: OG_IMAGE_ALT } },
  ]
}

export function getPageSeo(path: string, ctx: SeoContext): PageSeo {
  const clean = path.length > 1 ? path.replace(/\/+$/, '') : path

  if (clean === '/') {
    const canonical = abs(ctx, '/')
    return {
      path: '/', kind: 'home', title: HOME_TITLE, description: HOME_DESCRIPTION, canonical, robots: INDEX,
      tags: tagsFor(ctx, { title: HOME_TITLE, description: HOME_DESCRIPTION, canonical, robots: INDEX, ogType: 'website' }),
      jsonLd: [
        { '@context': 'https://schema.org', ...organization(ctx) },
        { '@context': 'https://schema.org', '@type': 'WebSite', '@id': `${canonical}#website`, url: canonical, name: BRAND, description: HOME_DESCRIPTION, inLanguage: 'en', publisher: { '@id': `${canonical}#organization` } },
      ],
      noscript: {
        h1: 'VIXROG: Built for Growth.',
        text: 'VIXROG is a digital growth agency offering website development, SEO, social media marketing, Meta Ads management, business development, AI automation and n8n workflow automation.',
      },
    }
  }

  if (clean === '/privacy-policy') {
    const path = '/privacy-policy'
    const canonical = abs(ctx, path)
    const title = `Privacy Policy | ${BRAND}`
    const description = 'Learn how VIXROG Technologies collects, uses, stores and protects information submitted through its website.'
    return {
      path, kind: 'privacy', title, description, canonical, robots: INDEX,
      tags: tagsFor(ctx, { title, description, canonical, robots: INDEX, ogType: 'website' }),
      jsonLd: [],
      noscript: { h1: 'Privacy policy', text: 'Learn how VIXROG Technologies handles information collected through this website.' },
    }
  }

  // Review page: shareable with clients, but kept out of search results and the sitemap
  if (clean === '/review') {
    const canonical = abs(ctx, '/review')
    const title = `Leave a Review | ${BRAND}`
    const description = `Worked with ${BRAND}? Share your experience with a written or video review.`
    return {
      path: '/review', kind: 'review', title, description, canonical, robots: 'noindex,follow',
      tags: tagsFor(ctx, { title, description, canonical, robots: 'noindex,follow', ogType: 'website' }),
      jsonLd: [],
      noscript: { h1: 'Leave a review', text: description },
    }
  }

  if (clean === '/projects') {
    const canonical = abs(ctx, '/projects')
    const title = `Our Projects | ${BRAND}`
    const description = `Explore websites and digital experiences created by ${BRAND}.`
    return {
      path: '/projects', kind: 'projects', title, description, canonical, robots: INDEX,
      tags: tagsFor(ctx, { title, description, canonical, robots: INDEX, ogType: 'website' }),
      jsonLd: [],
      noscript: { h1: 'Our projects', text: description },
    }
  }

  const m = clean.match(/^\/services\/([^/]+)$/)
  const detail = m ? serviceBySlug(m[1]) : undefined
  if (detail) {
    const title = `${detail.seoTitle} | ${BRAND}`
    const canonical = abs(ctx, servicePath(detail.slug))
    return {
      path: servicePath(detail.slug), kind: 'service', title, description: detail.metaDescription, canonical, robots: INDEX,
      tags: tagsFor(ctx, { title, description: detail.metaDescription, canonical, robots: INDEX, ogType: 'website' }),
      jsonLd: [
        {
          '@context': 'https://schema.org', '@type': 'Service', '@id': `${canonical}#service`,
          name: detail.title, serviceType: detail.category, description: detail.metaDescription, url: canonical,
          provider: { '@id': `${abs(ctx, '/')}#organization` },
        },
        {
          '@context': 'https://schema.org', '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: abs(ctx, '/') },
            { '@type': 'ListItem', position: 2, name: detail.title, item: canonical },
          ],
        },
      ],
      noscript: { h1: detail.title, text: `${detail.tagline} ${detail.overview[0]}` },
    }
  }

  // Unknown route: a real 404 that must not be indexed
  const title = `Page not found | ${BRAND}`
  const description = 'The page you are looking for does not exist.'
  return {
    path: clean, kind: 'notfound', title, description, canonical: '', robots: 'noindex,follow',
    // no canonical and no og:url on an error page
    tags: tagsFor(ctx, { title, description, canonical: '', robots: 'noindex,follow', ogType: 'website' })
      .filter((t) => !(t.tag === 'link' && t.attrs.rel === 'canonical') && t.attrs.property !== 'og:url'),
    jsonLd: [],
    noscript: { h1: 'Page not found', text: description },
  }
}
