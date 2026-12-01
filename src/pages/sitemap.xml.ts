// Mapa del lloc per a Google: totes les pàgines en els dos idiomes (amb hreflang) i els articles del blog.
import type { APIRoute } from 'astro'
import { ARTICLES } from '../blog'
import { OFICIS } from '../oficis'
import { COMPARATIVES } from '../comparatives'
import { PLANTILLES } from '../plantilles'
import { IDIOMES, RUTES } from '../i18n/rutes'

export const prerender = true

const SITE = 'https://partepro.com'
const LEGALS = new Set(['avisLegal', 'privacitat', 'cookies', 'condicions'])

export const GET: APIRoute = () => {
  const urls: string[] = []
  for (const [pagina, rutes] of Object.entries(RUTES)) {
    const alternatives = IDIOMES.map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${SITE}${rutes[l]}"/>`).join('')
    for (const l of IDIOMES) {
      const prioritat = pagina === 'inici' ? '1.0' : LEGALS.has(pagina) ? '0.2' : '0.8'
      urls.push(`<url><loc>${SITE}${rutes[l]}</loc>${alternatives}<priority>${prioritat}</priority></url>`)
    }
  }
  // Pàgines de SEO només en castellà
  for (const cami of ['/app-partes-de-trabajo/', '/tutoriales/', '/plantilla-parte-de-trabajo/', '/calculadora-modelo-130/', '/calculadora-modelo-303/', '/calendario-fiscal-autonomos-2027/', '/generador-facturas/', '/generador-presupuestos/', ...OFICIS.map((o) => `/${o.slug}/`), ...COMPARATIVES.map((c) => `/${c.slug}/`), ...PLANTILLES.map((p) => `/${p.slug}/`)]) {
    urls.push(`<url><loc>${SITE}${cami}</loc><priority>0.9</priority></url>`)
  }
  urls.push(`<url><loc>${SITE}/blog/</loc><priority>0.6</priority></url>`)
  for (const a of ARTICLES) urls.push(`<url><loc>${SITE}/blog/${a.slug}/</loc><lastmod>${a.data}</lastmod><priority>0.6</priority></url>`)

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } })
}
