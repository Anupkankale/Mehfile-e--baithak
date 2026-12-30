const paths = ['', 'about/', 'artists/', 'events/', 'gallery/', 'partner/', 'contact/']

export default defineEventHandler((event) => {
  const { siteUrl } = useRuntimeConfig(event).public
  setHeader(event, 'content-type', 'application/xml')
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map(p => `  <url><loc>${siteUrl}${p}</loc></url>`).join('\n')}
</urlset>
`
})
