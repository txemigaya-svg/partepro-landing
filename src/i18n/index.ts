import { ca } from './ca'
import { es } from './es'
import { gl } from './gl'
import { IDIOMES, type Idioma } from './rutes'

export const TEXTOS = { es, ca, gl }
export const textos = (idioma: Idioma) => TEXTOS[idioma]
export const idiomaDe = (local: string | undefined): Idioma => IDIOMES.find((i) => i === local) ?? 'es'
