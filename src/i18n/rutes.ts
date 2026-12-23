export const IDIOMES = ['es', 'ca', 'gl'] as const
export type Idioma = (typeof IDIOMES)[number]

/** Cada pàgina té la seva adreça en cada idioma (també serveix per al selector d'idioma i el hreflang). */
export const RUTES = {
  inici: { es: '/', ca: '/ca/', gl: '/gl/' },
  comptabilitat: { es: '/contabilidad/', ca: '/ca/comptabilitat/', gl: '/gl/contabilidade/' },
  preus: { es: '/precios/', ca: '/ca/preus/', gl: '/gl/prezos/' },
  demo: { es: '/demo/', ca: '/ca/demo/', gl: '/gl/demo/' },
  avisLegal: { es: '/aviso-legal/', ca: '/ca/avis-legal/', gl: '/gl/aviso-legal/' },
  privacitat: { es: '/privacidad/', ca: '/ca/privacitat/', gl: '/gl/privacidade/' },
  cookies: { es: '/cookies/', ca: '/ca/cookies/', gl: '/gl/cookies/' },
  condicions: { es: '/terminos/', ca: '/ca/condicions/', gl: '/gl/condicions/' },
} as const

export type Pagina = keyof typeof RUTES

export const ruta = (pagina: Pagina, idioma: Idioma) => RUTES[pagina][idioma]
