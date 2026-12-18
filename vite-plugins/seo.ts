import fs from 'node:fs'
import path from 'node:path'
import { createServer, loadEnv, type Plugin } from 'vite'

const PLACEHOLDER = /yourdomain\.com/i
const FALLBACK_URL = 'https://www.vixrog.com'

/**
 * Resolve the public site URL used for canonicals, Open Graph, schema, sitemap and robots.txt.
 * Order: VITE_SITE_URL (if it is a real URL) → Vercel's production URL → fallback.
 */
export function resolveSiteUrl(env: Record<string, string | undefined>): string {
  const explicit = (env.VITE_SITE_URL || '').trim()
  if (/^https?:\/\//.test(explicit) && !PLACEHOLDER.test(explicit)) return explicit.replace(/\/+$/, '')
  const vercel = (env.VERCEL_PROJECT_PRODUCTION_URL || '').trim()
  if (vercel) return `https://${vercel.replace(/^https?:\/\//, '').replace(/\/+$/, '')}`
  return FALLBACK_URL
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const escText = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const ldSafe = (o: unknown) => JSON.stringify(o).replace(/</g, '\\u003c')

type PageModule = typeof import('../src/seo/pages')
type Page = ReturnType<PageModule['getPageSeo']>

function renderHead(seo: Page, extra: string) {
  const tags = seo.tags.map((t) => `<${t.tag} ${Object.entries(t.attrs).map(([k, v]) => `${k}="${esc(v)}"`).join(' ')} data-seo>`)
  const ld = seo.jsonLd.map((d) => `<script type="application/ld+json" data-seo>${ldSafe(d)}</script>`)
  return `<title>${escText(seo.title)}</title>\n    ${[...tags, ...ld, extra].filter(Boolean).join('\n    ')}`
}

const START = '<!--seo-head-start-->'
const END = '<!--seo-head-end-->'

export function seoPlugin(): Plugin {
  let root = process.cwd()
  let outDir = 'dist'
  let env: Record<string, string> = {}
  let siteUrl = FALLBACK_URL

  const ctx = () => ({
    siteUrl,
    email: env.VITE_CONTACT_EMAIL || undefined,
    sameAs: [env.VITE_LINKEDIN_URL, env.VITE_INSTAGRAM_URL, env.VITE_FACEBOOK_URL].filter(Boolean) as string[],
  })
  // Public Search Console tokens (visible in page source anyway). Several can coexist, e.g. one per
  // property or Google account; VITE_GSC_VERIFICATION (if set) is added on top.
  const GSC_TOKENS = [
    'LquklWN_RE77ZuW5iXjaO4e5AZxwp4TeScwBnIC1cg8',
    env.VITE_GSC_VERIFICATION,
  ].filter((t, i, a): t is string => !!t && a.indexOf(t) === i)
  const verification = () =>
    GSC_TOKENS.map((t) => `<meta name="google-site-verification" content="${esc(t)}" />`).join('\n    ')

  let cached: Promise<{ pages: PageModule; details: typeof import('../src/data/serviceDetails') }> | undefined
  /** Load the TypeScript SEO data through a throwaway Vite SSR server (handles TS without a separate build). */
  function loadPages() {
    cached ??= (async () => {
      const server = await createServer({ root, configFile: false, appType: 'custom', logLevel: 'silent', server: { middlewareMode: true, hmr: false, ws: false }, optimizeDeps: { noDiscovery: true, include: [] } })
      try {
        return {
          pages: (await server.ssrLoadModule('/src/seo/pages.ts')) as PageModule,
          details: (await server.ssrLoadModule('/src/data/serviceDetails.ts')) as typeof import('../src/data/serviceDetails'),
        }
      } finally {
        await server.close()
      }
    })()
    return cached
  }

  /**
   * A throwaway Vite SSR server that stays open while pages render (lazy page chunks are imported
   * on demand), then is closed. Same alias/env/define as the real build so server output matches the browser's.
   */
  async function startRenderer() {
    const server = await createServer({
      root,
      configFile: false,
      mode: 'production',
      appType: 'custom',
      logLevel: 'error',
      resolve: { alias: { '@': path.resolve(root, 'src') } },
      define: { 'import.meta.env.VITE_SITE_URL': JSON.stringify(siteUrl) },
      server: { middlewareMode: true, hmr: false, ws: false },
      optimizeDeps: { noDiscovery: true, include: [] },
    })
    try {
      const pages = (await server.ssrLoadModule('/src/seo/pages.ts')) as PageModule
      const details = (await server.ssrLoadModule('/src/data/serviceDetails.ts')) as typeof import('../src/data/serviceDetails')
      const entry = (await server.ssrLoadModule('/src/entry-server.tsx')) as { render: (path: string) => Promise<string> }
      return { pages, details, render: entry.render, close: () => server.close() }
    } catch (e) {
      await server.close()
      throw e
    }
  }

  return {
    name: 'vixrog-seo',
    config(_, { mode }) {
      env = loadEnv(mode, process.cwd(), '') as Record<string, string>
      // loadEnv ignores real process env on some hosts; merge the build-host values we care about
      for (const k of ['VITE_SITE_URL', 'VERCEL_PROJECT_PRODUCTION_URL']) if (process.env[k]) env[k] = process.env[k]!
      siteUrl = resolveSiteUrl(env)
      // make the resolved URL the single value the client bundle sees
      return { define: { 'import.meta.env.VITE_SITE_URL': JSON.stringify(siteUrl) } }
    },
    configResolved(c) {
      root = c.root
      outDir = c.build.outDir
    },
    // Home head for dev + as the template for every prerendered page
    async transformIndexHtml(html) {
      const { pages } = await loadPages()
      const home = pages.getPageSeo('/', ctx())
      const head = `${START}\n    ${renderHead(home, verification())}\n    ${END}`
      return html.replace(new RegExp(`${START}[\\s\\S]*?${END}`), head)
    },
    async closeBundle() {
      const indexFile = path.join(root, outDir, 'index.html')
      if (!fs.existsSync(indexFile)) return
      const template = fs.readFileSync(indexFile, 'utf8')
      const { pages, details, render, close } = await startRenderer()

      try {
        const write = async (rel: string, urlPath: string) => {
          const seo = pages.getPageSeo(urlPath, ctx())
          const head = `${START}\n    ${renderHead(seo, verification())}\n    ${END}`
          let html = template.replace(new RegExp(`${START}[\\s\\S]*?${END}`), head)
          // Real page content, rendered by React at build time, so crawlers and no-JS visitors get the full page.
          const app = await render(urlPath)
          if (!html.includes('<div id="root"></div>')) throw new Error('[vixrog-seo] <div id="root"></div> not found in index.html')
          html = html.replace('<div id="root"></div>', () => `<div id="root">${app}</div>`)
          const file = path.join(root, outDir, rel)
          fs.mkdirSync(path.dirname(file), { recursive: true })
          fs.writeFileSync(file, html)
        }

        // Home (rewrites index.html), the other pages, one file per service, and a real 404 page
        await write('index.html', '/')
        await write('privacy-policy/index.html', '/privacy-policy')
        await write('review/index.html', '/review')
        await write('projects/index.html', '/projects')
        for (const s of details.serviceDetails) await write(`services/${s.slug}/index.html`, `/services/${s.slug}`)
        await write('404.html', '/404')

        // sitemap.xml: only canonical, indexable pages
        const lastmod = new Date().toISOString().slice(0, 10)
        const urls = pages.indexablePaths().map((p) => `  <url><loc>${esc(siteUrl + (p === '/' ? '/' : p))}</loc><lastmod>${lastmod}</lastmod></url>`)
        fs.writeFileSync(path.join(root, outDir, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`)
        fs.writeFileSync(path.join(root, outDir, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`)
        console.log(`\n[vixrog-seo] site URL: ${siteUrl}\n[vixrog-seo] prerendered ${details.serviceDetails.length + 4} pages + 404.html, sitemap.xml, robots.txt`)
      } finally {
        await close()
      }
    },
  }
}
