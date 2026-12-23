import type { APIRoute } from 'astro'

import { IDIOMES, RUTES } from '../../i18n/rutes'

export const prerender = false

const net = (v: FormDataEntryValue | null, max = 300) => String(v ?? '').trim().slice(0, max)
const html = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`)
/** Per a l'assumpte del correu: sense salts de línia */
const unaLinia = (s: string) => s.replace(/[\r\n\t]+/g, ' ')

/** Només s'accepten enviaments des de la nostra web (o en local, per provar) */
const ORIGENS = new Set(['https://partepro.com', 'https://www.partepro.com'])
function origenValid(request: Request) {
  const font = request.headers.get('origin') ?? request.headers.get('referer') ?? ''
  try {
    const o = new URL(font)
    return ORIGENS.has(o.origin) || o.hostname === 'localhost' || o.hostname.endsWith('.vercel.app')
  } catch {
    return false
  }
}

/**
 * Límit d'enviaments per IP: 3 cada 10 minuts. És a la memòria de cada instància del servidor, així que no és
 * perfecte, però frena qui envia en bucle. (Per a una protecció total, regla de límit al Firewall de Vercel.)
 */
const FINESTRA = 10 * 60 * 1000
const MAXIM = 3
const enviaments = new Map<string, number[]>()
function massaEnviaments(ip: string) {
  const ara = Date.now()
  const recents = (enviaments.get(ip) ?? []).filter((t) => ara - t < FINESTRA)
  recents.push(ara)
  enviaments.set(ip, recents)
  if (enviaments.size > 5000) enviaments.clear()
  return recents.length > MAXIM
}

/**
 * Sol·licitud de demo: arriba per correu (Resend) a DEMO_TO.
 * Sense JavaScript torna a la pàgina de demo; amb JavaScript respon en JSON.
 */
export const POST: APIRoute = async ({ request, redirect }) => {
  const dades = await request.formData()
  const idioma = IDIOMES.find((i) => i === dades.get('idioma')) ?? 'es'
  const volJson = request.headers.get('accept')?.includes('application/json')
  const respon = (ok: boolean, status = ok ? 200 : 400) =>
    volJson ? Response.json({ ok }, { status }) : redirect(`${RUTES.demo[idioma]}?${ok ? 'enviat' : 'error'}=1`, 303)

  // Des d'una altra web: fora
  if (!origenValid(request)) return respon(false, 403)

  // El parany: si un robot l'omple, fem veure que ha anat bé
  if (net(dades.get('web'))) return respon(true)

  // Massa ràpid per ser una persona (el camp «t» el posa el navegador en obrir la pàgina): fem veure que ha anat bé
  const obert = Number(dades.get('t'))
  if (obert && Date.now() - obert < 2500) return respon(true)

  const ip = (request.headers.get('x-real-ip') ?? request.headers.get('x-forwarded-for')?.split(',')[0] ?? '').trim()
  if (ip && massaEnviaments(ip)) return respon(false, 429)

  const camps = {
    nom: net(dades.get('nom'), 120),
    ofici: net(dades.get('ofici'), 120),
    telefon: net(dades.get('telefon'), 40),
    poblacio: net(dades.get('poblacio'), 120),
    correu: net(dades.get('correu'), 160),
    missatge: net(dades.get('missatge'), 2000),
  }
  if (!camps.nom || !camps.ofici || !camps.telefon || !dades.get('privacitat')) return respon(false)
  // Correu opcional, però si hi és ha de semblar un correu (va al «respon a»)
  if (camps.correu && !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(camps.correu)) camps.correu = ''

  const clau = process.env.RESEND_API_KEY
  const per = process.env.DEMO_TO
  const de = process.env.DEMO_FROM
  if (!clau || !per || !de) {
    console.error('Formulari de demo: falten RESEND_API_KEY, DEMO_TO o DEMO_FROM')
    return respon(false, 500)
  }

  const files = Object.entries(camps)
    .filter(([, v]) => v)
    .map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#56667c">${k}</td><td style="padding:4px 0">${html(v).replace(/\n/g, '<br>')}</td></tr>`)
    .join('')
  const r = await fetch(`${(process.env.RESEND_BASE_URL || 'https://api.resend.com').replace(/\/+$/, '')}/emails`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${clau}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: de,
      to: per.split(',').map((x) => x.trim()),
      reply_to: camps.correu || undefined,
      subject: unaLinia(`Demo PartePro: ${camps.nom} (${camps.ofici})`),
      html: `<p>Nova sol·licitud de demo des de partepro.com (${idioma}).</p><table>${files}</table>`,
    }),
  })
  if (!r.ok) {
    console.error('Formulari de demo: Resend ha respost', r.status, await r.text())
    return respon(false, 502)
  }
  return respon(true)
}
