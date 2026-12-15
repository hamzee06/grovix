import assert from 'node:assert/strict'
import { readdir, readFile, stat } from 'node:fs/promises'
import path from 'node:path'
import { preview } from 'vite'

const root = process.cwd()
const dist = path.join(root, 'dist')
const server = await preview({ preview: { host: '127.0.0.1', port: 0 }, logLevel: 'silent' })
const address = server.httpServer.address()
if (!address || typeof address === 'string') throw new Error('Vite preview did not bind to a TCP port')
const origin = `http://127.0.0.1:${address.port}`

async function get(pathname) {
  const response = await fetch(new URL(pathname, origin))
  assert.equal(response.status, 200, `${pathname} returned ${response.status}`)
  return response.text()
}

try {
  const home = await get('/')
  assert.match(home, /<title>VIXROG/)
  const canonical = home.match(/<link rel="canonical" href="([^"]+)"/)?.[1]
  assert.ok(canonical, 'homepage should have a canonical URL')
  const siteOrigin = new URL(canonical).origin
  assert.equal(canonical, `${siteOrigin}/`)
  assert.doesNotMatch(home, /yourdomain\.com/, 'homepage metadata should use the configured domain')

  const assets = [...home.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g)].map((match) => match[1])
  assert.ok(assets.length > 0, 'built HTML should reference assets')
  for (const asset of assets) await get(asset)
  const images = (await readdir(path.join(root, 'public'))).filter((file) => /\.(?:jpg|jpeg|webp)$/i.test(file))
  assert.ok(images.length > 0, 'public screenshot assets should exist')
  for (const image of images) await get(`/${image}`)
  const imageBytes = (await Promise.all(images.map(async (image) => (await stat(path.join(root, 'public', image))).size)))
    .reduce((total, size) => total + size, 0)
  assert.ok(imageBytes <= 600_000, `optimized screenshots total ${imageBytes} bytes; expected at most 600000`)

  const robots = await get('/robots.txt')
  const sitemap = await get('/sitemap.xml')
  assert.ok(robots.includes(`${siteOrigin}/sitemap.xml`), 'robots.txt should point to the configured sitemap')
  const privacy = await get('/privacy-policy/index.html')
  assert.match(privacy, /<title>Privacy Policy \| VIXROG<\/title>/)
  assert.ok(sitemap.includes(`<loc>${siteOrigin}/privacy-policy</loc>`), 'privacy policy should be included in the sitemap')
  const projects = await get('/projects/index.html')
  assert.match(projects, /<title>Our Projects \| VIXROG<\/title>/)
  assert.match(projects, new RegExp(`rel="canonical" href="${siteOrigin}/projects"`))
  assert.ok(sitemap.includes(`<loc>${siteOrigin}/projects</loc>`), 'projects page should be included in the sitemap')

  const deployment = JSON.parse(await readFile(path.join(root, 'vercel.json'), 'utf8'))
  assert.equal(deployment.cleanUrls, true, 'Vercel should serve clean URLs')
  assert.ok(!deployment.rewrites, 'no catch-all rewrite: unknown URLs must return the real 404 page')
  assert.ok(await stat(path.join(dist, '404.html')).catch(() => null), 'build should output 404.html')
  // Each service is prerendered to dist/services/<slug>/index.html (served at /services/<slug>)
  const slugs = []
  for (const entry of await readdir(path.join(dist, 'services'), { withFileTypes: true })) {
    if (entry.isDirectory() && (await stat(path.join(dist, 'services', entry.name, 'index.html')).catch(() => null))) slugs.push(entry.name)
  }
  assert.ok(slugs.length > 0, 'build should prerender service routes')
  for (const slug of slugs) {
    const html = await get(`/services/${slug}/index.html`)
    assert.match(html, new RegExp(`<title>[^<]+\\| VIXROG</title>`), `${slug} should have a service-specific title`)
    assert.match(html, new RegExp(`rel="canonical" href="[^"]*/services/${slug}"`), `${slug} should have a canonical URL`)
    assert.match(html, /property="og:title"/)
    assert.match(html, /name="twitter:image"/)
    assert.doesNotMatch(html, /<title>VIXROG \| Digital Growth/)
    assert.ok(sitemap.includes(`<loc>${siteOrigin}/services/${slug}</loc>`), `${slug} should be included in the sitemap`)
  }

  console.log(`Smoke checks passed for home, ${slugs.length} service pages, metadata, assets, robots, and sitemap.`)
} finally {
  await server.close()
}
