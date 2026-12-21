/**
 * «El test del instalador»: el lead magnet de l'embut de vendes (vendes/pla-embut.md, passos 3 i 4).
 * Set preguntes i una estimació prudent dels diners que se li escapen entre la feina i la factura.
 * El fan servir la pàgina (càlcul al navegador) i /api/test (torna a calcular abans d'enviar el correu).
 *
 * Els percentatges són hipòtesis prudents, no dades d'estudi: amb respostes del mig surten uns 3.000 €/any,
 * dins la forquilla que van dir 9 autònoms de Lleida (de 600 a 4.000 € l'any sense cobrar).
 */

export type Opcio = { text: string; valor: number }
export type Pregunta = { id: string; text: string; opcions: Opcio[] }

/** Setmanes treballades a l'any */
const SETMANES = 46
/** Part del que es factura que és material */
const PART_MATERIAL = 0.25

export const PREGUNTES: Pregunta[] = [
  {
    id: 'avisos',
    text: '¿Cuántos avisos o trabajos haces a la semana?',
    opcions: [
      { text: 'Menos de 5', valor: 4 },
      { text: 'Entre 5 y 10', valor: 8 },
      { text: 'Entre 10 y 20', valor: 15 },
      { text: 'Más de 20', valor: 25 },
    ],
  },
  {
    id: 'preu',
    text: '¿Cuánto cobras de media por trabajo, con desplazamiento y material?',
    opcions: [
      { text: 'Entre 100 y 150 €', valor: 125 },
      { text: 'Entre 150 y 300 €', valor: 225 },
      { text: 'Entre 300 y 600 €', valor: 450 },
      { text: 'Más de 600 €', valor: 800 },
    ],
  },
  {
    id: 'luego',
    text: 'De cada 10 trabajos, ¿cuántos apuntas "luego" y no en el momento?',
    opcions: [
      { text: 'Ninguno o casi ninguno', valor: 0.1 },
      { text: 'Unos 3 o 4', valor: 0.4 },
      { text: 'Más de la mitad', valor: 0.7 },
      { text: 'Casi todos', valor: 0.9 },
    ],
  },
  {
    id: 'factura',
    text: '¿Cuándo mandas la factura?',
    opcions: [
      { text: 'El mismo día del trabajo', valor: 0 },
      { text: 'En la misma semana', valor: 0.002 },
      { text: 'A final de mes', valor: 0.005 },
      { text: 'Cuando encuentro un rato', valor: 0.012 },
    ],
  },
  {
    id: 'material',
    text: '¿Apuntas el material que sacas de la furgoneta?',
    opcions: [
      { text: 'Siempre, pieza a pieza', valor: 0 },
      { text: 'Casi siempre', valor: 0.01 },
      { text: 'A veces', valor: 0.03 },
      { text: 'Casi nunca', valor: 0.06 },
    ],
  },
  {
    id: 'temps',
    text: 'Cuando un trabajo se alarga, ¿cobras el tiempo de más y el desplazamiento?',
    opcions: [
      { text: 'Siempre', valor: 0 },
      { text: 'Casi siempre', valor: 0.002 },
      { text: 'A veces', valor: 0.006 },
      { text: 'Casi nunca', valor: 0.012 },
    ],
  },
  {
    id: 'cobros',
    text: '¿Cada cuánto miras quién no te ha pagado todavía?',
    opcions: [
      { text: 'Cada semana', valor: 0 },
      { text: 'Cada mes', valor: 0.002 },
      { text: 'Cuando me acuerdo', valor: 0.005 },
      { text: 'Nunca lo miro', valor: 0.01 },
    ],
  },
]

export type Forat = { id: string; nom: string; euros: number; que: string }

/** Els cinc forats: el «què» de cada un, sense el «com» (això es reserva per a PartePro) */
const FORATS: Record<string, { nom: string; que: string }> = {
  luego: {
    nom: 'Trabajos sin parte',
    que: '"Ya lo apuntaré luego"... y luego no. Lo que no se apunta en el momento, una parte se queda sin facturar.',
  },
  factura: {
    nom: 'Facturas que salen tarde',
    que: 'Cuanto más tiempo pasa entre el trabajo y la factura, más cuesta cobrarla. Y alguna, ni se cobra.',
  },
  material: {
    nom: 'Material que no se apunta',
    que: 'El tubo, los racores, el diferencial que coges de la furgoneta y no llega a la factura.',
  },
  temps: {
    nom: 'Tiempo y desplazamientos que no se cobran',
    que: '"Era una cosa de 10 minutos"... y fue una hora. Ese rato de más casi nunca aparece en la factura.',
  },
  cobros: {
    nom: 'Facturas que nadie persigue',
    que: 'La mandas, no te pagan... y se te olvida. Si nadie mira quién debe, el cliente tampoco se acuerda.',
  },
}

export type Resultat = { facturacio: number; total: number; avisos: number; forats: Forat[] }

const arrodonir = (v: number, a: number) => Math.round(v / a) * a

/** respostes: l'índex de l'opció triada a cada pregunta, en ordre */
export function calcular(respostes: number[]): Resultat | null {
  if (respostes.length !== PREGUNTES.length) return null
  const v = PREGUNTES.map((p, i) => p.opcions[respostes[i]]?.valor)
  if (v.some((x) => x === undefined)) return null
  const [avisos, preu, luego, factura, material, temps, cobros] = v as number[]
  const facturacio = avisos * preu * SETMANES

  const euros: Record<string, number> = {
    luego: facturacio * luego * 0.015,
    factura: facturacio * factura,
    material: facturacio * PART_MATERIAL * material,
    temps: facturacio * temps,
    cobros: facturacio * cobros,
  }
  const forats = Object.entries(euros)
    .map(([id, e]) => ({ id, nom: FORATS[id].nom, que: FORATS[id].que, euros: arrodonir(e, 10) }))
    .sort((a, b) => b.euros - a.euros)
  const total = arrodonir(Object.values(euros).reduce((a, b) => a + b, 0), 50)
  return { facturacio, total, avisos: Math.round(total / preu), forats }
}

/** 2450 → «2.450 €» (l'es-ES de toLocaleString no posa el punt als números de 4 xifres) */
export const eur = (n: number) => `${String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.')} €`
