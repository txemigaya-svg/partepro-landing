/**
 * Càlculs de les calculadores públiques del 130 i del 303 (simplificats, per orientar; no substitueixen el model).
 * Regles segons el Real Decreto-ley 43/2026 (BOE 25-11-2026), com explica l'article del blog:
 *  - Difícil justificació (només estimació directa simplificada): 2026 → 10 % amb màxim 3.000 €;
 *    altres anys → 5 % amb màxim 2.000 €. Sobre el rendiment net previ, si és positiu.
 *  - Pagament fraccionat del 130: 20 %; des del 2027, 19 % si la xifra de negocis del penúltim any < 250.000 €.
 */

export const arrodonir = (v: number) => Math.round((v + Number.EPSILON) * 100) / 100

/** Llegeix un import escrit a l'espanyola («1.234,56», «1234.5», «1234») */
export function llegirImport(text: string): number {
  const net = String(text ?? '').trim().replace(/\s|€/g, '')
  if (!net) return 0
  // Amb coma, la coma és el decimal. Sense coma, «2.000» o «12.500.000» són milers; «1234.5» és decimal.
  const normal = net.includes(',')
    ? net.replace(/\./g, '').replace(',', '.')
    : /^-?\d{1,3}(\.\d{3})+$/.test(net)
      ? net.replace(/\./g, '')
      : net
  const v = Number(normal)
  return Number.isFinite(v) ? v : 0
}

export interface Entrada130 {
  any: number
  ingressos: number
  despeses: number
  /** Estimació directa simplificada (té gastos de difícil justificació) */
  simplificada: boolean
  /** Només des del 2027: xifra de negocis del penúltim any inferior a 250.000 € (o sense activitat) */
  menysDe250k: boolean
  /** Pagaments fraccionats d'aquest any ja ingressats als trimestres anteriors */
  pagamentsAnteriors: number
  /** Retencions i ingressos a compte acumulats de l'any */
  retencions: number
}

export function regleDificil(any: number) {
  return any === 2026 ? { percent: 10, maxim: 3000 } : { percent: 5, maxim: 2000 }
}

export function tipus130(any: number, menysDe250k: boolean) {
  return any >= 2027 && menysDe250k ? 19 : 20
}

export function calcula130(e: Entrada130) {
  const previ = e.ingressos - e.despeses
  const regla = regleDificil(e.any)
  const dificil = e.simplificada && previ > 0 ? arrodonir(Math.min((previ * regla.percent) / 100, regla.maxim)) : 0
  const rendiment = arrodonir(previ - dificil)
  const tipus = tipus130(e.any, e.menysDe250k)
  const quota = rendiment > 0 ? arrodonir((rendiment * tipus) / 100) : 0
  const resultat = arrodonir(quota - e.pagamentsAnteriors - e.retencions)
  return { previ: arrodonir(previ), dificil, regla, rendiment, tipus, quota, resultat, aIngressar: Math.max(0, resultat) }
}

export interface Entrada303 {
  vendes: { 21: number; 10: number; 4: number }
  compres: { 21: number; 10: number; 4: number }
  /** Quotes a compensar de trimestres anteriors */
  compensar: number
}

const TIPUS_IVA = [21, 10, 4] as const

export function calcula303(e: Entrada303) {
  const linies = TIPUS_IVA.map((t) => ({
    tipus: t,
    baseVendes: e.vendes[t],
    quotaVendes: arrodonir((e.vendes[t] * t) / 100),
    baseCompres: e.compres[t],
    quotaCompres: arrodonir((e.compres[t] * t) / 100),
  }))
  const meritat = arrodonir(linies.reduce((s, l) => s + l.quotaVendes, 0))
  const deduible = arrodonir(linies.reduce((s, l) => s + l.quotaCompres, 0))
  const diferencia = arrodonir(meritat - deduible)
  const resultat = arrodonir(diferencia - e.compensar)
  return { linies, meritat, deduible, diferencia, resultat }
}
