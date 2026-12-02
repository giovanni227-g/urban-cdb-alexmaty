import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Dominio canonico e pubblico. SITE_URL consente una sovrascrittura per ambienti specifici.
const SITE_URL = (process.env.SITE_URL || 'https://alexmaty.it').replace(/\/$/, '')

// Riempie canonical / og:url / og:image / JSON-LD con l'URL assoluto e genera robots.txt + sitemap.xml.
function seo() {
  return {
    name: 'seo-site-url',
    transformIndexHtml(html) {
      return SITE_URL
        ? html.replaceAll('__SITE_URL__', SITE_URL)
        : html.replace(/^.*__SITE_URL__.*\n/gm, '')
    },
    generateBundle() {
      const robots = ['User-agent: *', 'Allow: /', ...(SITE_URL ? [`Sitemap: ${SITE_URL}/sitemap.xml`] : [])].join('\n') + '\n'
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots })
      if (!SITE_URL) return
      // `lastmod` va dichiarato solo quando rappresenta un aggiornamento sostanziale
      // della pagina. Si può impostare in deploy come YYYY-MM-DD; altrimenti si omette.
      const lastmod = process.env.SITEMAP_LASTMOD
      const lastmodXml = /^\d{4}-\d{2}-\d{2}$/.test(lastmod || '') ? `<lastmod>${lastmod}</lastmod>` : ''
      const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${SITE_URL}/</loc>${lastmodXml}</url>\n</urlset>\n`
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), seo()],
})
