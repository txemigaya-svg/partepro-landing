/**
 * Articles del blog. Només en castellà: són els que ja tenia la web antiga
 * (mateixes adreces, perquè Google ja les coneix), reescrits perquè no
 * expliquin res que l'app no faci.
 */
export interface Article {
  slug: string
  titol: string
  descripcio: string
  resum: string
  data: string
}

export const ARTICLES: Article[] = [
  {
    slug: 'como-llevar-contabilidad-autonomo',
    titol: 'Cómo llevar la contabilidad siendo autónomo, mes a mes',
    descripcio:
      'Qué te pide Hacienda, qué modelos presentas (303, 130, 349, 390, 347), cómo organizarte para no llegar tarde y qué puedes hacer tú aunque tengas gestoría.',
    resum: 'Facturas, gastos, banco y los modelos de cada trimestre, sin agobios.',
    data: '2026-11-28',
  },
  {
    slug: 'iva-autonomos-85000-euros-decreto-2026',
    titol: 'Decreto de autónomos 2026: qué cambia en el IVA y el IRPF (y qué no)',
    descripcio:
      'El Real Decreto-ley 43/2026 no exime del IVA por debajo de 85.000 €. Sí sube la difícil justificación al 10 %, baja el 130 al 19 % y crea el IVA anual.',
    resum: 'No hay IVA franquiciado: 10 % de difícil justificación, 130 al 19 % e IVA anual.',
    data: '2026-11-27',
  },
  {
    slug: 'parte-de-trabajo-que-es',
    titol: '¿Qué es un parte de trabajo y por qué lo necesitas?',
    descripcio:
      'Qué es un parte de trabajo, qué debe incluir, por qué protege al autónomo y cómo hacerlo en el móvil con la firma del cliente.',
    resum: 'Qué debe llevar, para qué sirve y cómo hacerlo en el móvil.',
    data: '2026-11-04',
  },
  {
    slug: 'cobrar-clientes-autonomo',
    titol: 'Cómo cobrar antes siendo autónomo: 5 costumbres que funcionan',
    descripcio:
      'Facturar el mismo día, pactar el vencimiento, pedir anticipo, saber qué te deben y ponérselo fácil al cliente. Y qué dice la ley de morosidad.',
    resum: 'Facturar el mismo día, pactar el vencimiento y saber qué te deben.',
    data: '2026-11-04',
  },
  {
    slug: 'firma-digital-autonomos',
    titol: 'Firma con el dedo en el móvil: ¿tiene validez legal?',
    descripcio:
      'Qué dice el Reglamento eIDAS de la firma electrónica simple, cuándo basta para un parte de trabajo y cómo darle más valor como prueba.',
    resum: 'Qué dice el Reglamento eIDAS y cuándo basta para un parte.',
    data: '2026-11-04',
  },
  {
    slug: 'sepa-domiciliacion-autonomos',
    titol: 'Domiciliación SEPA para autónomos: cómo cobrar recibos a tus clientes',
    descripcio:
      'Qué es la domiciliación SEPA, qué lleva el mandato, qué necesitas del banco, qué derechos tiene el cliente y para qué clientes vale la pena.',
    resum: 'El mandato, lo que necesitas del banco y los derechos del cliente.',
    data: '2026-11-04',
  },
]

export const article = (slug: string) => {
  const a = ARTICLES.find((x) => x.slug === slug)
  if (!a) throw new Error(`Article desconegut: ${slug}`)
  return a
}

export const dataLlarga = (iso: string) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })
