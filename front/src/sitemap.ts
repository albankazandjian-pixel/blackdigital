import router from './router'
import { promises as fs } from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

export default async () => {
  const domain = 'https://blackdigital.fr'
  const slugs = [{ locale: 'en' }, { locale: 'fr' }]

  const urls = router
    .getRoutes()
    .filter((route) => !route.meta.sitemap?.ignoreRoute && route.name)
    .flatMap((route) => {
      return slugs.map((slug) => {
        return router.resolve({
          name: route.name,
          params: { ...slug, ...(route.meta.sitemap?.slugs && route?.meta?.sitemap?.slugs[0]) }
        }).href
      })
    })

  const nodes = urls
    .map(
      (url) =>
        `<url>
    <loc>${domain}${url}</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
  </url>`
    )
    .join('\n')

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${nodes}
</urlset>`

  const __filename = fileURLToPath(import.meta.url)

  const __dirname = path.dirname(__filename)

  await fs.writeFile(__dirname + '/../public/sitemap.xml', xml, 'utf8')

  console.log(xml)
}
