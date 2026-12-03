import { defineConfig } from 'vite'
import type { Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { loadEnv } from 'vite'
import { serviceDetails } from './src/data/serviceDetails'

function servicePageMetadata(siteUrl: string): Plugin {
  const origin = new URL(siteUrl).origin
  const image = new URL('/og-image.svg', origin).href
  const escape = (value: string) =>
    value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

  return {
    name: 'grovix-service-page-metadata',
    apply: 'build',
    closeBundle() {
      const indexPath = path.resolve(__dirname, 'dist/index.html')
      const template = readFileSync(indexPath, 'utf8')
      const productionTemplate = template.replace(/https:\/\/www\.yourdomain\.com/g, origin)
      writeFileSync(indexPath, productionTemplate)

      for (const detail of serviceDetails) {
        const title = `${detail.title} | GROVIX`
        const url = new URL(`/services/${detail.slug}`, origin).href
        const html = productionTemplate
          .replace(/<title>[\s\S]*?<\/title>/, `<title>${escape(title)}</title>`)
          .replace(/<meta name="description" content="[^"]*"\s*\/>/, `<meta name="description" content="${escape(detail.metaDescription)}" />`)
          .replace(/<link rel="canonical" href="[^"]*"\s*\/>/, `<link rel="canonical" href="${url}" />`)
          .replace(/<meta property="og:title" content="[^"]*"\s*\/>/, `<meta property="og:title" content="${escape(title)}" />`)
          .replace(/<meta property="og:description" content="[^"]*"\s*\/>/, `<meta property="og:description" content="${escape(detail.metaDescription)}" />`)
          .replace(/<meta property="og:url" content="[^"]*"\s*\/>/, `<meta property="og:url" content="${url}" />`)
          .replace(/<meta property="og:image" content="[^"]*"\s*\/>/, `<meta property="og:image" content="${image}" />`)
          .replace(/<meta name="twitter:title" content="[^"]*"\s*\/>/, `<meta name="twitter:title" content="${escape(title)}" />`)
          .replace(/<meta name="twitter:description" content="[^"]*"\s*\/>/, `<meta name="twitter:description" content="${escape(detail.metaDescription)}" />`)
          .replace(/<meta name="twitter:card" content="[^"]*"\s*\/>/, `<meta name="twitter:card" content="summary_large_image" />\n    <meta name="twitter:image" content="${image}" />`)
          .replace(/"url":\s*"[^"]*"/, `"url": "${url}"`)

        const outputPath = path.resolve(__dirname, 'dist', 'services', `${detail.slug}.html`)
        mkdirSync(path.dirname(outputPath), { recursive: true })
        writeFileSync(outputPath, html)
      }

      const urls = [
        `<url><loc>${origin}/</loc><changefreq>monthly</changefreq><priority>1.0</priority></url>`,
        ...serviceDetails.map((detail) => `<url><loc>${origin}/services/${detail.slug}</loc><changefreq>monthly</changefreq><priority>0.8</priority></url>`),
      ]
      const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  ${urls.join('\n  ')}\n</urlset>\n`
      writeFileSync(path.resolve(__dirname, 'dist/sitemap.xml'), sitemap)
      writeFileSync(path.resolve(__dirname, 'dist/robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`)
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    plugins: [react(), servicePageMetadata(env.VITE_SITE_URL || 'https://www.yourdomain.com')],
    resolve: { alias: { '@': path.resolve(__dirname, 'src') } },
    build: {
      outDir: 'dist',
      rollupOptions: {
        output: {
          manualChunks: {
            react: ['react', 'react-dom'],
            motion: ['framer-motion'],
          },
        },
      },
    },
  }
})
