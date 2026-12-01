/**
 * Dades del titular de la web (LSSI, art. 10) i preus. Un sol lloc per canviar-les.
 */
export const TITULAR = {
  nom: 'Josep Maria Gaya Casabon',
  nif: '43714271B',
  adreca: 'Av. Ciutat Jardí, 87',
  poblacio: '25199 Lleida',
  email: 'info@partepro.com',
}

/** Preus sense IVA (tancats el 25/10/2026; han de coincidir amb src/lib/plans.ts de l'app). */
export const PREUS = {
  partepro: { mensual: 12, anual: 9.9, anualTotal: 118.8, fundador: 7.9 },
  essencial: { mensual: 12, anual: 9.9, anualTotal: 118.8, fundador: 7.9 },
  complet: { mensual: 24, anual: 19.9, anualTotal: 238.8, fundador: 14.9 },
  migracio: { normal: 90, reduida: 45 },
  placesFundador: 50,
  diesProva: 30,
  /** Descompte del pagament anual sobre 12 mensualitats */
  descompteAnual: 17.5,
}

/**
 * Complements que se sumen al pla (sense IVA, decidits el 30/11/2026). Els mateixos que l'app (src/lib/plans.ts):
 * cada tècnic actiu, i el fitxador fins a 5 persones més cada persona a partir de la sisena.
 * L'anual és el preu de l'any sencer; el fundador només s'aplica al mensual.
 */
export const COMPLEMENTS = {
  tecnic: { mensual: 6, anual: 59.4, fundador: 5 },
  fitxador: { mensual: 9, anual: 89.1, fundador: 7.5 },
  fitxadorPersona: { mensual: 1.5, anual: 14.85, fundador: 1.25 },
  fitxadorIncloses: 5,
}

/** Programa de recomanacions (igual que src/lib/recomanacions.ts de l'app, decidit el 01/12/2026). */
export const RECOMANACIONS = { recomanador: 2, nou: 1, maxim: 12 }

export const eur = (v: number) =>
  `${v.toLocaleString('es-ES', { minimumFractionDigits: Number.isInteger(v) ? 0 : 2, maximumFractionDigits: 2 })} €`
