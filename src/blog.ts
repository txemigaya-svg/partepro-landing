/**
 * Articles del blog. Només en castellà. Els primers són els de la web antiga (mateixes adreces).
 *
 * PUBLICACIÓ PROGRAMADA: un article amb `data` futura no surt enlloc (llista, sitemap, «altres articles»,
 * ni la seva pàgina) fins que es torna a construir la web el dia de la data o després. Els programats viuen a
 * src/articles/<slug>.astro i els serveix src/pages/blog/[slug].astro. Cada dilluns, el workflow
 * .github/workflows/publicacio-setmanal.yml torna a publicar la web si toca algun article.
 * Els publicats abans d'aquest sistema són a src/pages/blog/<slug>.astro.
 */
export interface Article {
  slug: string
  titol: string
  descripcio: string
  resum: string
  data: string
}

const TOTS: Article[] = [
  // ---- Programats: un cada dilluns (contingut a src/articles/<slug>.astro)
  {
    slug: 'iva-franquiciado-85000-espana-europa',
    titol: '85.000 € sin IVA: Europa sí, España no',
    descripcio: 'Europa deja facturar sin IVA a los pequeños negocios hasta 85.000 €. España no. Comparamos países, el decreto 43/2026 y qué hacer hoy.',
    resum: 'Por qué España no aplica la franquicia de IVA europea y qué hacer.',
    data: '2026-11-28',
  },
  {
    slug: 'verifactu-autonomos',
    titol: 'Verifactu para autónomos: qué es y qué tienes que hacer',
    descripcio: 'Qué es Verifactu, a quién afecta y sus fechas: el Real Decreto-ley 43/2026 lleva la obligación al 6 de octubre de 2028. Y si facturas con Excel.',
    resum: 'Qué es, a quién afecta y la nueva fecha: 6 de octubre de 2028.',
    // Avançat (era 2027-01-18): la notícia de l'ajornament és del 25/11/2026
    data: '2026-12-01',
  },
  {
    slug: 'factura-rectificativa-autonomo',
    titol: 'Factura rectificativa: cuándo y cómo hacerla',
    descripcio: 'Cuándo hacer una factura rectificativa, qué datos lleva, su serie propia, por diferencias o sustitución, un ejemplo en negativo y los impagos.',
    resum: 'Cuándo toca, qué debe llevar, un ejemplo en negativo y los impagos.',
    data: '2027-01-11',
  },
  {
    slug: 'modelo-130-cuarto-trimestre-2026',
    titol: 'El modelo 130 del cuarto trimestre de 2026, paso a paso',
    descripcio: 'Cómo calcular el modelo 130 del 4T de 2026 que presentas en enero: acumulado del año, el 10 % de difícil justificación y un ejemplo con números.',
    resum: 'Cómo se calcula, el 10 % de 2026, un ejemplo y el plazo de enero.',
    data: '2027-01-04',
  },
  {
    slug: 'gastos-deducibles-autonomos-oficios',
    titol: 'Gastos deducibles para autónomos de oficios',
    descripcio: 'Qué gastos deduce un autónomo de oficios en IRPF e IVA: furgoneta, material, cuota, seguros, dietas, casa y el 10 % de difícil justificación de 2026.',
    resum: 'Material, furgoneta, cuota, seguros, dietas y qué no se puede deducir.',
    data: '2026-12-28',
  },
  {
    slug: 'cliente-no-paga-autonomo',
    titol: 'Qué hacer si un cliente no te paga siendo autónomo',
    descripcio: 'Recordatorio, segundo aviso, burofax y monitorio sin abogado. Intereses de la ley de morosidad y cómo recuperar el IVA de una factura impagada.',
    resum: 'Del recordatorio al monitorio, y cómo recuperar el IVA de lo impagado.',
    data: '2026-12-21',
  },
  {
    slug: 'iva-10-reformas-vivienda',
    titol: 'IVA del 10 % en reformas de vivienda: cuándo se aplica',
    descripcio: 'Las tres condiciones del artículo 91 de la Ley del IVA: cliente particular, vivienda con más de dos años y material hasta el 40 %. Y qué va al 21 %.',
    resum: 'Cliente particular, vivienda de más de 2 años y material hasta el 40 %.',
    data: '2026-12-14',
  },
  {
    slug: 'como-hacer-presupuesto-reforma',
    titol: 'Cómo hacer un presupuesto de reforma que te acepten',
    descripcio: 'Partidas por unidades, mano de obra y material separados, imprevistos, anticipo, IVA al 10 % o 21 % y aceptación por escrito. Con un ejemplo de baño.',
    resum: 'Partidas claras, material aparte, anticipo y aceptación por escrito.',
    data: '2026-12-07',
  },
  {
    slug: 'precio-hora-autonomo-oficios',
    titol: 'Cómo calcular tu precio por hora como autónomo',
    descripcio: 'Método paso a paso para calcular tu precio por hora: costes fijos, horas facturables reales, sueldo, margen e IRPF, con desplazamientos y urgencias.',
    resum: 'Costes, horas reales y sueldo: el método para no trabajar a pérdidas.',
    data: '2026-11-30',
  },
  // ---- Publicats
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

/**
 * Data d'avui (UTC) en format AAAA-MM-DD: el que val a l'hora de construir la web.
 * Per veure en local com quedarà un dia concret: DATA_PUBLICACIO=2027-01-18 npm run dev
 */
export const avui = () =>
  (typeof process !== 'undefined' && process.env.DATA_PUBLICACIO) || new Date().toISOString().slice(0, 10)

/** Articles ja publicats, del més nou al més antic */
export const ARTICLES: Article[] = TOTS.filter((a) => a.data <= avui()).sort((a, b) => b.data.localeCompare(a.data))

/** Tots, també els programats (per a la pàgina de cada article) */
export const TOTS_ELS_ARTICLES = TOTS

export const article = (slug: string) => {
  const a = TOTS.find((x) => x.slug === slug)
  if (!a) throw new Error(`Article desconegut: ${slug}`)
  return a
}

export const dataLlarga = (iso: string) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })
