import { ca } from './ca'
import { es } from './es'
import type { Idioma } from './rutes'

export const TEXTOS = { es, ca }
export const textos = (idioma: Idioma) => TEXTOS[idioma]
export const idiomaDe = (local: string | undefined): Idioma => (local === 'ca' ? 'ca' : 'es')
