/**
 * Pàgines de plantilles descarregables (SEO, castellà): pressupost, factura d'autònom i albarà.
 * El parte de treball té la seva pàgina pròpia (/plantilla-parte-de-trabajo/).
 * Els fitxers es generen amb scripts/plantilla/ (generar.cjs i generar_excel_documents.py).
 * Les seccions porten HTML escrit aquí (de confiança). Ull: no trencar la línia just abans d'un <a> o <strong>.
 */
export interface Plantilla {
  slug: string
  fitxer: string
  nom: string
  titol: string
  descripcio: string
  h1: string
  entradeta: string
  alt: string
  /** Generador en línia equivalent, si n'hi ha */
  generador?: string
  inclou: string[]
  seccions: { titol: string; html: string }[]
  salt: { titol: string; text: string }
  faqs: { q: string; a: string }[]
}

export const PLANTILLES: Plantilla[] = [
  {
    slug: 'plantilla-presupuesto',
    generador: '/generador-presupuestos/',
    fitxer: 'plantilla-presupuesto-partepro',
    nom: 'Plantilla de presupuesto',
    titol: 'Plantilla de presupuesto gratis en PDF y Excel | PartePro',
    descripcio:
      'Descarga gratis una plantilla de presupuesto para autónomos, reformas e instaladores: partidas con unidades, IVA, condiciones de pago y firma de aceptación. En PDF y Excel.',
    h1: 'Plantilla de presupuesto gratis para autónomos y reformas',
    entradeta:
      'Un presupuesto claro y profesional, con las partidas, el IVA, las condiciones de pago y la firma de aceptación del cliente. Imprímelo en PDF o rellénalo en Excel, que suma solo.',
    alt: 'Plantilla de presupuesto en A4 con datos del cliente y de la obra, partidas con unidad y precio, condiciones, totales con IVA y firma de aceptación',
    inclou: [
      '<strong>Tus datos</strong>, el número de presupuesto, la fecha y hasta cuándo es válido.',
      '<strong>El cliente y la obra</strong>, con el plazo previsto.',
      '<strong>Las partidas</strong> con cantidad, unidad (m², h, ud), precio e importe.',
      '<strong>Base imponible, IVA y total</strong>, calculados solos en el Excel.',
      '<strong>Las condiciones:</strong> forma de pago, anticipo y garantía.',
      '<strong>La firma de aceptación</strong> del cliente.',
    ],
    seccions: [
      {
        titol: 'Cómo hacer un presupuesto que te acepten',
        html: `<ol>
<li><strong>Visita y mide antes de dar precio.</strong> Un presupuesto a ojo es la mejor forma de perder dinero.</li>
<li><strong>Describe el trabajo en palabras del cliente:</strong> qué se va a hacer y qué no.</li>
<li><strong>Separa las partidas:</strong> mano de obra, material y desplazamiento. El cliente confía más en lo que entiende.</li>
<li><strong>Usa unidades:</strong> metros cuadrados de alicatado, puntos de luz, horas. Así los cambios se calculan solos.</li>
<li><strong>Pon validez y forma de pago,</strong> y en obras grandes, un anticipo.</li>
<li><strong>Envíalo rápido.</strong> El que llega primero con un presupuesto claro se queda muchas obras.</li>
<li><strong>Pide la firma de aceptación</strong> antes de empezar: es tu mejor garantía.</li>
</ol>`,
      },
      {
        titol: '¿Qué IVA pongo en el presupuesto?',
        html: `<p>Normalmente el 21 %. En obras de renovación y reparación de vivienda para un particular puede ser el 10 % si se cumplen unas condiciones, entre ellas que el material que pones no pase del 40 % de la base. Lo explicamos en <a href="/reformas/#iva-reducido">el IVA del 10 % en reformas</a>. Pon siempre la base, el IVA y el total por separado.</p>`,
      },
    ],
    salt: {
      titol: '¿Y si el presupuesto se convirtiera en factura solo?',
      text: 'Con PartePro haces el presupuesto en el móvil, se lo envías al cliente por WhatsApp y, cuando acepta, lo conviertes en factura con un clic. Sin volver a teclear nada.',
    },
    faqs: [
      { q: '¿Es gratis?', a: 'Sí. Se descarga directamente, sin dejar el correo, y puedes usarla tanto como quieras.' },
      { q: '¿Cuánto tiempo es válido un presupuesto?', a: 'El que tú pongas. Lo habitual son 15 o 30 días, sobre todo si el precio del material cambia a menudo.' },
      { q: '¿Puedo cobrar por hacer un presupuesto?', a: 'Sí, si se lo dices al cliente antes de hacerlo. Muchos lo descuentan después si el cliente acepta la obra.' },
      { q: '¿El presupuesto firmado obliga?', a: 'Un presupuesto aceptado y firmado es un acuerdo entre tú y el cliente: fija el precio y lo que se va a hacer. Lo que no está incluido se presupuesta aparte.' },
      { q: '¿Funciona sin Excel?', a: 'Sí. El archivo funciona igual en Google Sheets, LibreOffice y Numbers, con las fórmulas incluidas.' },
    ],
  },
  {
    slug: 'plantilla-factura-autonomo',
    generador: '/generador-facturas/',
    fitxer: 'plantilla-factura-autonomo-partepro',
    nom: 'Plantilla de factura',
    titol: 'Plantilla de factura para autónomos gratis | PartePro',
    descripcio:
      'Descarga gratis una plantilla de factura para autónomos en Excel y PDF, con todos los datos obligatorios, el IVA y la retención de IRPF calculados. Lista para usar.',
    h1: 'Plantilla de factura para autónomos, gratis en Excel y PDF',
    entradeta:
      'Con todos los datos que exige el reglamento de facturación. En el Excel, el importe de cada línea, la base, el IVA, la retención y el total se calculan solos.',
    alt: 'Plantilla de factura en A4 con emisor, número y fechas, cliente con NIF, detalle de conceptos, base imponible, IVA, retención de IRPF y total',
    inclou: [
      '<strong>Número y serie</strong>, fecha de expedición y fecha del trabajo.',
      '<strong>Tus datos y los del cliente:</strong> nombre o razón social, NIF y dirección.',
      '<strong>El detalle</strong> de lo facturado, con cantidad, precio e importe.',
      '<strong>Base imponible, IVA y retención de IRPF</strong>, con el tipo que elijas.',
      '<strong>La forma de pago</strong>, el IBAN y el vencimiento.',
    ],
    seccions: [
      {
        titol: 'Qué datos tiene que llevar una factura',
        html: `<p>El Reglamento de facturación (Real Decreto 1619/2012) pide, como mínimo:</p>
<ul>
<li><strong>Número y, si usas, serie,</strong> correlativos: sin saltos ni repetidos.</li>
<li><strong>Fecha de expedición,</strong> y la del trabajo si es distinta.</li>
<li><strong>Nombre y apellidos o razón social, NIF y domicilio</strong> tuyos y del cliente.</li>
<li><strong>Descripción</strong> de lo que facturas.</li>
<li><strong>Base imponible, tipo de IVA y cuota</strong> por separado.</li>
<li><strong>Si no lleva IVA,</strong> el motivo: el artículo de la ley que lo exime.</li>
</ul>`,
      },
      {
        titol: '¿Tengo que poner retención de IRPF?',
        html: `<p>La retención la ponen los <strong>profesionales</strong> (por ejemplo, un arquitecto técnico o un diseñador) cuando facturan a una empresa o a otro autónomo: el 15 %, o el 7 % los primeros años. Los <strong>oficios</strong>, como electricistas, fontaneros o reformistas, en estimación directa normalmente no llevan retención. Si facturas a un particular, nunca hay retención. En el Excel, deja la retención a 0 % si no te toca.</p>`,
      },
      {
        titol: 'Las facturas en Excel y Verifactu',
        html: `<p>Verifactu afecta a los programas de facturación. Según la Agencia Tributaria, usar Word o Excel solo para escribir e imprimir la factura no entra en Verifactu; sí entra si la misma hoja te lleva los libros o la contabilidad. En cuanto a la fecha, el Real Decreto-ley 43/2026 la ha llevado al 6 de octubre de 2028, pendiente de que el Congreso lo convalide. Te lo explicamos en el blog.</p>`,
      },
    ],
    salt: {
      titol: '¿Y si la factura saliera sola del trabajo hecho?',
      text: 'Con PartePro, el parte firmado por el cliente se convierte en factura con un clic, con la numeración correlativa automática, sus vencimientos y el control de lo que te deben.',
    },
    faqs: [
      { q: '¿Es gratis?', a: 'Sí. Se descarga directamente, sin dejar el correo, y puedes usarla tanto como quieras.' },
      { q: '¿Hay que firmar la factura?', a: 'No. La factura no necesita firma para ser válida.' },
      { q: '¿Y si me equivoco en una factura ya enviada?', a: 'No la borres ni la cambies: haz una factura rectificativa, con su propia serie, que corrija la anterior.' },
      { q: '¿Cuánto tiempo tengo que guardar las facturas?', a: 'Al menos cuatro años desde que acaba el plazo de la declaración, y seis si eres empresario, por el Código de Comercio.' },
      { q: '¿Funciona sin Excel?', a: 'Sí. El archivo funciona igual en Google Sheets, LibreOffice y Numbers, con las fórmulas incluidas.' },
    ],
  },
  {
    slug: 'modelo-albaran',
    fitxer: 'modelo-albaran-partepro',
    nom: 'Modelo de albarán',
    titol: 'Modelo de albarán gratis en PDF y Excel | PartePro',
    descripcio:
      'Descarga gratis un modelo de albarán de entrega en PDF y Excel: referencia, cantidad, precio si lo quieres valorado, y el «recibí conforme» firmado por el cliente.',
    h1: 'Modelo de albarán gratis, valorado o sin valorar',
    entradeta:
      'Para dejar constancia de cada entrega de material: qué se ha entregado, cuánto y a quién, con el «recibí conforme» firmado. Con precios si lo quieres valorado, o sin ellos.',
    alt: 'Modelo de albarán en A4 con cliente, lugar de entrega, tabla de material con referencia, cantidad y precio, observaciones y firma de recibí conforme',
    inclou: [
      '<strong>Número de albarán</strong>, fecha y pedido u obra.',
      '<strong>El cliente y el lugar de entrega</strong>, con el transporte.',
      '<strong>El material:</strong> referencia, descripción, cantidad, y precio e importe si lo quieres valorado.',
      '<strong>El total sin IVA</strong> y el número de bultos.',
      '<strong>El «recibí conforme»</strong> firmado por quien recibe, y la firma de quien entrega.',
    ],
    seccions: [
      {
        titol: 'Qué es un albarán y para qué sirve',
        html: `<p>El albarán es el documento que acredita que has entregado una mercancía: qué, cuánto, dónde y a quién. No es una factura ni sustituye a la factura, pero es tu prueba si un día el cliente dice que no recibió algo.</p>
<p>Puede ser <strong>valorado</strong>, con precios, o <strong>sin valorar</strong>, solo con cantidades. Y si entregas varias veces al mismo cliente, al final del mes puedes hacer una sola factura que agrupe todos los albaranes.</p>`,
      },
      {
        titol: 'Albarán, parte de trabajo y factura: cuál es cuál',
        html: `<div class="taula"><table>
<thead><tr><th scope="col"></th><th scope="col">Qué recoge</th><th scope="col">Lo firma</th><th scope="col">Lleva IVA</th></tr></thead>
<tbody>
<tr><th scope="row">Albarán</th><td>Material entregado</td><td>Quien lo recibe</td><td>No hace falta</td></tr>
<tr><th scope="row">Parte de trabajo</th><td>Trabajo hecho: horas, material y desplazamiento</td><td>El cliente</td><td>Puede llevarlo, como información</td></tr>
<tr><th scope="row">Factura</th><td>Lo que se cobra</td><td>Nadie</td><td>Sí, con base y cuota</td></tr>
</tbody></table></div>
<p>Si además de entregar material haces el trabajo, lo que necesitas es un <a href="/plantilla-parte-de-trabajo/">parte de trabajo</a>.</p>`,
      },
    ],
    salt: {
      titol: '¿Y si el cliente firmara en tu móvil?',
      text: 'Con PartePro apuntas el material y el trabajo en el móvil, el cliente firma con el dedo y le llega el PDF por WhatsApp. Y con un clic, el parte firmado se convierte en factura.',
    },
    faqs: [
      { q: '¿Es gratis?', a: 'Sí. Se descarga directamente, sin dejar el correo, y puedes usarlo tanto como quieras.' },
      { q: '¿Es obligatorio hacer albaranes?', a: 'No es un documento obligatorio por ley, pero es la prueba de que la mercancía se entregó y la base para facturar sin olvidar nada.' },
      { q: '¿Cuántas copias se hacen?', a: 'Normalmente dos: una para quien recibe y otra, firmada, para ti. Algunas empresas hacen una tercera para el transportista.' },
      { q: '¿Funciona sin Excel?', a: 'Sí. El archivo funciona igual en Google Sheets, LibreOffice y Numbers, con las fórmulas incluidas.' },
    ],
  },
]

export const plantilla = (slug: string) => {
  const p = PLANTILLES.find((x) => x.slug === slug)
  if (!p) throw new Error(`Plantilla desconeguda: ${slug}`)
  return p
}
