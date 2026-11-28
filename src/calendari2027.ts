/**
 * Calendari fiscal de l'autònom 2027 (estimació directa, IVA general). Font única per a la pàgina
 * /calendario-fiscal-autonomos-2027/ i per al fitxer /calendario-autonomo-2027.ics.
 *
 * Regla: si l'últim dia cau en dissabte, diumenge o festiu nacional, passa al següent dia hàbil.
 * Dies de la setmana comprovats (28-11-2026). Contrastat amb calendaris publicats per gestories
 * (l'AEAT encara no ha publicat el seu calendari del 2027): cal tornar-ho a comprovar quan surti.
 *  - 30-01-2027 és dissabte → 303/130/349/390 del 4T 2026 fins a l'1-02-2027. El 190 i el 180 (31-01, diumenge) també.
 *  - 28-02-2027 és diumenge → 347 fins a l'1-03-2027.
 *  - 30-01-2028 és diumenge → 4T 2027 fins al 31-01-2028.
 */
export interface Termini {
  /** Últim dia per presentar (AAAA-MM-DD) */
  data: string
  titol: string
  models: string
  qui: string
  /** Aclariments (domiciliació, data pendent…) */
  nota?: string
  /** Data encara no confirmada oficialment */
  provisional?: boolean
}

export const TERMINIS: Termini[] = [
  {
    data: '2027-01-20',
    titol: 'Retenciones del 4T 2026',
    models: '111 y 115',
    qui: 'Si tienes trabajadores, pagas a profesionales con retención o alquilas un local',
  },
  {
    data: '2027-02-01',
    titol: 'IVA, IRPF y resúmenes anuales del 4T 2026',
    models: '303, 130, 349, 390, 190 y 180',
    qui: 'Todos los autónomos con IVA; el 130 si estás en estimación directa; el 349 si operas con la UE; 190 y 180 si presentaste 111 o 115',
    nota: 'El plazo normal acaba el 30 de enero, que es sábado. El 130 ya con el 10 % de gastos de difícil justificación. Si domicilias el pago, el plazo acaba antes.',
  },
  {
    data: '2027-03-01',
    titol: 'Operaciones con terceros de 2026',
    models: '347',
    qui: 'Si con un mismo cliente o proveedor superaste 3.005,06 € en el año',
    nota: 'El plazo normal acaba el 28 de febrero, que es domingo.',
  },
  {
    data: '2027-03-31',
    titol: 'Marzo: opción del IVA anual y del 130 calculado por Hacienda',
    models: 'Censo (036/037)',
    qui: 'Si facturas menos de 85.000 € y quieres pasarte al IVA anual o que Hacienda te calcule el 130 en 2027',
    nota: 'El Real Decreto-ley 43/2026 abre esta opción en marzo de 2027; falta la orden que fije el plazo exacto.',
    provisional: true,
  },
  {
    data: '2027-04-20',
    titol: 'Primer trimestre de 2027',
    models: '303, 130, 349, 111 y 115',
    qui: 'Autónomos con IVA y en estimación directa (y el resto si te toca)',
    nota: 'Primer 130 al 19 % si tu cifra de negocios de 2025 fue inferior a 250.000 €. Si domicilias el pago, el plazo acaba antes.',
  },
  {
    data: '2027-06-30',
    titol: 'Fin de la renta 2026',
    models: '100',
    qui: 'Todos los autónomos',
    nota: 'La campaña suele empezar a principios de abril. Fechas oficiales pendientes de publicar.',
    provisional: true,
  },
  {
    data: '2027-07-20',
    titol: 'Segundo trimestre de 2027',
    models: '303, 130, 349, 111 y 115',
    qui: 'Autónomos con IVA y en estimación directa (y el resto si te toca)',
  },
  {
    data: '2027-10-20',
    titol: 'Tercer trimestre de 2027',
    models: '303, 130, 349, 111 y 115',
    qui: 'Autónomos con IVA y en estimación directa (y el resto si te toca)',
  },
  {
    data: '2028-01-20',
    titol: 'Retenciones del 4T 2027',
    models: '111 y 115',
    qui: 'Si tienes trabajadores, pagas a profesionales con retención o alquilas un local',
  },
  {
    data: '2028-01-31',
    titol: 'IVA, IRPF y resúmenes anuales del 4T 2027',
    models: '303, 130, 349, 390, 190 y 180',
    qui: 'Todos los autónomos con IVA; el 130 si estás en estimación directa',
    nota: 'El plazo normal acaba el 30 de enero, que es domingo.',
  },
]

const DIES = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado']
export const dataLlarga = (iso: string) => {
  const d = new Date(`${iso}T12:00:00Z`)
  const txt = d.toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
  return `${DIES[d.getUTCDay()]}, ${txt}`
}
