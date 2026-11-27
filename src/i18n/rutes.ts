export const IDIOMES = ['es', 'ca'] as const
export type Idioma = (typeof IDIOMES)[number]

/** Cada pàgina té la seva adreça en cada idioma (també serveix per al selector d'idioma i el hreflang). */
export const RUTES = {
  inici: { es: '/', ca: '/ca/' },
  comptabilitat: { es: '/contabilidad/', ca: '/ca/comptabilitat/' },
  preus: { es: '/precios/', ca: '/ca/preus/' },
  demo: { es: '/demo/', ca: '/ca/demo/' },
  avisLegal: { es: '/aviso-legal/', ca: '/ca/avis-legal/' },
  privacitat: { es: '/privacidad/', ca: '/ca/privacitat/' },
  cookies: { es: '/cookies/', ca: '/ca/cookies/' },
  condicions: { es: '/terminos/', ca: '/ca/condicions/' },
} as const

export type Pagina = keyof typeof RUTES

export const ruta = (pagina: Pagina, idioma: Idioma) => RUTES[pagina][idioma]
