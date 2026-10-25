/**
 * Dades del titular de la web (LSSI, art. 10) i preus. Un sol lloc per canviar-les.
 */
export const TITULAR = {
  nom: 'Josep Maria Gaya Casabon',
  nif: '43714271B',
  adreca: 'Av. Ciutat Jardí, 87',
  poblacio: '25199 Lleida',
  email: 'hola@partepro.com',
}

/** Preus sense IVA (tancats el 25/10/2026). */
export const PREUS = {
  partepro: { mensual: 12, anual: 9.9, anualTotal: 118.8, fundador: 7.9 },
  essencial: { mensual: 12, anual: 9.9, anualTotal: 118.8, fundador: 7.9 },
  complet: { mensual: 24, anual: 19.9, anualTotal: 238.8, fundador: 14.9 },
  migracio: { normal: 90, reduida: 45 },
  placesFundador: 50,
  diesProva: 30,
}

export const eur = (v: number) =>
  `${v.toLocaleString('es-ES', { minimumFractionDigits: Number.isInteger(v) ? 0 : 2, maximumFractionDigits: 2 })} €`
