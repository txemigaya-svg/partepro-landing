/**
 * Comparatives (SEO, només en castellà): /alternativa-stel-order/ i /alternativa-fixner/.
 * Publicitat comparativa (art. 10 Llei de Competència Deslleial): només dades objectives i comprovables de la web
 * pública de cada empresa, amb data, sense desacreditar. Si una dada no s'ha pogut comprovar, no hi va.
 * Cal tornar a comprovar els preus de la competència abans de cada canvi (DATA_CONSULTA).
 */
import { COMPLEMENTS, PREUS, eur } from './config'

const P = PREUS.partepro
const PREU_NOSTRE = `${eur(P.mensual)}/mes, o ${eur(P.anual)}/mes en pago anual`
const SENSE_PERM = `Sin permanencia; ${PREUS.diesProva} días gratis sin tarjeta`

export const DATA_CONSULTA = '28 de noviembre de 2026'

export interface Comparativa {
  slug: string
  rival: string
  webRival: string
  titol: string
  descripcio: string
  h1: string
  entradeta: string
  queEs: string
  /** Files de la taula: què diu la web del rival i què fa PartePro */
  files: { a: string; rival: string; nosaltres: string }[]
  quanRival: string[]
  quanNosaltres: string[]
  faqs: { q: string; a: string }[]
}

export const COMPARATIVES: Comparativa[] = [
  {
    slug: 'alternativa-stel-order',
    rival: 'STEL Order',
    webRival: 'https://www.stelorder.com/',
    titol: 'Alternativa a STEL Order para autónomos de oficios | PartePro',
    descripcio:
      'PartePro o STEL Order: qué hace cada uno, cuánto cuesta y para quién es mejor. Si eres autónomo de oficios y quieres el parte firmado y la factura, sin un ERP.',
    h1: 'Alternativa a STEL Order para autónomos de oficios',
    entradeta:
      'STEL Order es un programa de gestión completo para pymes. Si eres autónomo o un equipo pequeño y lo que necesitas es el parte firmado en el móvil y la factura hecha, PartePro hace exactamente eso, más sencillo y por menos.',
    queEs:
      'STEL Order es un software de gestión en la nube para pymes y autónomos de muchos sectores: facturación, ERP, almacén, servicio técnico y app móvil para los técnicos. Es una herramienta veterana y completa, con muchos clientes en España.',
    files: [
      { a: 'Pensado para', rival: 'Pymes y autónomos de cualquier sector', nosaltres: 'Autónomos y equipos pequeños de oficios' },
      { a: 'Partes de trabajo con firma del cliente', rival: 'Sí', nosaltres: 'Sí, con nombre, DNI y hora; el parte firmado queda cerrado' },
      { a: 'Factura desde el parte', rival: 'Sí', nosaltres: 'Sí, en un clic' },
      { a: 'Envío por WhatsApp o correo', rival: 'Sí', nosaltres: 'Sí' },
      { a: 'App para el técnico', rival: 'App móvil; su web indica que funciona también sin internet', nosaltres: 'En el navegador del móvil, sin instalar nada; cada técnico ve solo sus trabajos' },
      { a: 'Almacén y stock', rival: 'Sí, también multialmacén', nosaltres: 'No' },
      { a: 'Servicio técnico y mantenimientos', rival: 'Sí, módulo de SAT', nosaltres: 'Equipos de cada cliente, avisos de mantenimiento y certificado anual RITE; sin contratos de mantenimiento' },
      { a: 'Contabilidad', rival: 'Módulo de contabilidad y traspaso contable', nosaltres: 'Plan Completo: gastos leídos con IA, banco y modelos 303, 130 y 349' },
      { a: 'Precio de entrada, sin IVA', rival: 'Su web anuncia «desde 18 €/mes» en facturación', nosaltres: PREU_NOSTRE },
      { a: 'Permanencia', rival: 'Consulta las condiciones de cada plan en su web', nosaltres: SENSE_PERM },
    ],
    quanRival: [
      'Tienes almacén o furgonetas con stock que controlar.',
      'Gestionas un servicio técnico con contratos de mantenimiento.',
      'Necesitas trabajar a menudo sin cobertura y prefieres una app instalada.',
      'Quieres un solo programa para todo: compras, ventas, almacén y proyectos.',
    ],
    quanNosaltres: [
      'Eres autónomo o sois dos o tres, y lo que más tiempo te quita es pasar partes a facturas.',
      'Quieres algo que se aprende en diez minutos, no un ERP.',
      'Quieres la contabilidad del autónomo (gastos, banco, 303, 130 y 349) en la misma herramienta.',
      'Prefieres hablar directamente con quien hace la app.',
    ],
    faqs: [
      {
        q: '¿Puedo pasar mis clientes de STEL Order a PartePro?',
        a: 'Sí. Si los exportas a Excel, en la demo te ayudamos a cargarlos para que empieces con tus clientes dentro.',
      },
      {
        q: '¿PartePro es más barato que STEL Order?',
        a: `El plan Partes cuesta ${PREU_NOSTRE}, sin IVA y sin permanencia. STEL Order anuncia en su web precios desde 18 €/mes; compara siempre el plan que necesitarías de verdad, con su forma de pago y sus usuarios.`,
      },
      {
        q: '¿Qué no hace PartePro que sí hace STEL Order?',
        a: 'Almacén y stock, servicio técnico con contratos de mantenimiento y gestión de proyectos. Si lo necesitas, STEL Order te conviene más.',
      },
    ],
  },
  {
    slug: 'alternativa-fixner',
    rival: 'Fixner',
    webRival: 'https://fixner.com/',
    titol: 'Alternativa a Fixner para autónomos e instaladores | PartePro',
    descripcio:
      'PartePro o Fixner: qué hace cada uno y para quién es mejor. Si eres autónomo de oficios y quieres partes firmados y facturas sin implantar un software de empresa.',
    h1: 'Alternativa a Fixner para autónomos e instaladores',
    entradeta:
      'Fixner es un software completo para empresas instaladoras, servicio técnico y mantenimiento. Si trabajas solo o con un equipo pequeño y lo que necesitas es el parte firmado y la factura, PartePro es más sencillo y se empieza a usar el mismo día.',
    queEs:
      'Fixner es un software de gestión en la nube para empresas de instalaciones, servicio técnico y mantenimiento: CRM, proyectos, partes de trabajo, facturación, stock, mantenimientos y app móvil para los técnicos. Ofrece además una implantación asistida para empresas.',
    files: [
      { a: 'Pensado para', rival: 'Empresas instaladoras, SAT y mantenimiento', nosaltres: 'Autónomos y equipos pequeños de oficios' },
      { a: 'Partes de trabajo con firma del cliente', rival: 'Sí', nosaltres: 'Sí, con nombre, DNI y hora; el parte firmado queda cerrado' },
      { a: 'Factura desde el parte', rival: 'Sí', nosaltres: 'Sí, en un clic' },
      { a: 'App para el técnico', rival: 'App para iOS y Android con modo sin conexión, según su web', nosaltres: 'En el navegador del móvil, sin instalar nada; cada técnico ve solo sus trabajos' },
      { a: 'Stock e inventario', rival: 'Sí, varios almacenes y furgonetas', nosaltres: 'No' },
      { a: 'Mantenimientos y contratos', rival: 'Sí', nosaltres: 'Mantenimientos de los equipos de cada cliente, con avisos y certificado RITE; sin contratos' },
      { a: 'Contabilidad', rival: 'Exportación a programas contables (A3, Sage, ContaSol…)', nosaltres: 'Plan Completo: gastos leídos con IA, banco y modelos 303, 130 y 349' },
      { a: 'Usuarios', rival: 'Plan base con 2 usuarios incluidos', nosaltres: `El titular; cada técnico, ${eur(COMPLEMENTS.tecnic.mensual)}/mes` },
      { a: 'Precio, sin IVA', rival: 'Según su configurador de precios', nosaltres: PREU_NOSTRE },
      { a: 'Permanencia', rival: 'Sin permanencia, según su web', nosaltres: SENSE_PERM },
    ],
    quanRival: [
      'Sois una empresa instaladora con varios técnicos y alguien en la oficina que reparte el trabajo.',
      'Llevas contratos de mantenimiento, no solo los equipos y sus revisiones.',
      'Controlas stock en almacén y en las furgonetas.',
      'Quieres que te acompañen en la implantación y en el cambio de procesos.',
    ],
    quanNosaltres: [
      'Eres autónomo o un equipo muy pequeño y tú mismo haces el trabajo y las facturas.',
      'Quieres empezar hoy, sin implantación ni formación.',
      'Quieres la contabilidad del autónomo (gastos, banco, 303, 130 y 349) en la misma herramienta.',
      'Prefieres hablar directamente con quien hace la app.',
    ],
    faqs: [
      {
        q: '¿Puedo pasar mis clientes de Fixner a PartePro?',
        a: 'Sí. Si los exportas a Excel, en la demo te ayudamos a cargarlos para que empieces con tus clientes dentro.',
      },
      {
        q: '¿Qué no hace PartePro que sí hace Fixner?',
        a: 'Stock, contratos de mantenimiento, CRM y proyectos para equipos con oficina. Si los necesitas, Fixner te conviene más.',
      },
      {
        q: '¿Cuánto cuesta PartePro?',
        a: `El plan Partes cuesta ${PREU_NOSTRE}, sin IVA. ${SENSE_PERM}.`,
      },
    ],
  },
]

export const comparativa = (slug: string) => {
  const c = COMPARATIVES.find((x) => x.slug === slug)
  if (!c) throw new Error(`Comparativa desconeguda: ${slug}`)
  return c
}
