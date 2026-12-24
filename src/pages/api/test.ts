import type { APIRoute } from 'astro'

import { calcular, eur } from '../../test-instalador'

export const prerender = false

/**
 * «El test del instalador» (vendes/pla-embut.md): rep el correu i les respostes, torna a calcular el resultat i
 *  1. l'envia per correu a qui ha fet el test (correu transaccional: és el que ha demanat);
 *  2. avisa en Txemi (DEMO_TO) amb el correu, les respostes i els dos consentiments, amb data i hora.
 * Fins que la seqüència de correus del pas 6 visqui a la base de dades de PartePro, aquest avís és el registre del
 * contacte i la prova del consentiment comercial: no l'esborris.
 */

const html = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`)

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

/** Límit per IP: 3 enviaments cada 10 minuts (a la memòria de cada instància; frena els bucles) */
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

async function enviar(cos: Record<string, unknown>) {
  const base = (process.env.RESEND_BASE_URL || 'https://api.resend.com').replace(/\/+$/, '')
  const r = await fetch(`${base}/emails`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(cos),
  })
  if (!r.ok) console.error('Test del instalador: Resend ha respost', r.status, await r.text())
  return r.ok
}

/** Dona d'alta el contacte a la seqüència de l'app (app.partepro.com/api/embut/contacte). No fa fallar el test. */
async function apuntarASequencia(dades: Record<string, unknown>) {
  const secret = process.env.EMBUT_SECRET
  if (!secret) return 'NO: falta EMBUT_SECRET a la web'
  try {
    const r = await fetch(`${(process.env.PARTEPRO_APP_URL || 'https://app.partepro.com').replace(/\/+$/, '')}/api/embut/contacte`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${secret}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...dades, comercial: true }),
      signal: AbortSignal.timeout(8000),
    })
    if (!r.ok) return `NO: l'app ha respost ${r.status}`
    const j = (await r.json()) as { nou?: boolean }
    return j.nou ? 'sí, apuntat' : 'ja hi era (resultat actualitzat)'
  } catch (e) {
    console.error('Test del instalador: no s\'ha pogut apuntar a la seqüència', e)
    return 'NO: error de connexió amb l\'app'
  }
}

export const POST: APIRoute = async ({ request }) => {
  const respon = (ok: boolean, status = ok ? 200 : 400) => Response.json({ ok }, { status })
  if (!origenValid(request)) return respon(false, 403)

  const dades = await request.formData()
  // Parany i massa ràpid (menys de 2 s des de l'última pregunta): fem veure que ha anat bé
  if (String(dades.get('web') ?? '').trim()) return respon(true)
  const obert = Number(dades.get('t'))
  if (obert && Date.now() - obert < 2000) return respon(true)

  // D'on ve (utm_campaign de la URL del test): t1-partes = postal A
  const campanyaRaw = String(dades.get('campanya') ?? '').trim().toLowerCase()
  const campanya = /^[a-z0-9_-]{1,40}$/.test(campanyaRaw) ? campanyaRaw : ''

  const ip = (request.headers.get('x-real-ip') ?? request.headers.get('x-forwarded-for')?.split(',')[0] ?? '').trim()
  if (ip && massaEnviaments(ip)) return respon(false, 429)

  const correu = String(dades.get('correu') ?? '').trim().slice(0, 160)
  if (!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(correu) || !dades.get('privacitat')) return respon(false)
  const comercial = Boolean(dades.get('comercial'))

  const respostes = String(dades.get('respostes') ?? '')
    .split(',')
    .map((x) => Number.parseInt(x, 10))
  const r = calcular(respostes)
  if (!r) return respon(false)

  const de = process.env.DEMO_FROM
  const per = process.env.DEMO_TO
  if (!process.env.RESEND_API_KEY || !de || !per) {
    console.error('Test del instalador: falten RESEND_API_KEY, DEMO_FROM o DEMO_TO')
    return respon(false, 500)
  }

  const forats = r.forats
    .map((f, i) => `<p style="margin:0 0 12px"><strong>${i + 1}. ${html(f.nom)}: ${eur(f.euros)} al año</strong><br>${html(f.que)}</p>`)
    .join('')

  const alClient = await enviar({
    from: de,
    to: [correu],
    reply_to: 'info@partepro.com',
    subject: `Tu resultado: ${eur(r.total)} al año se te quedan en la libreta`,
    html: `<div style="font-family:Arial,sans-serif;font-size:16px;line-height:1.55;color:#1e3a6e;max-width:560px">
<p>Hola,</p>
<p>Este es tu resultado del test del instalador: cada año se te quedan en la libreta unos <strong>${eur(r.total)}</strong>.</p>
<p>Por estos agujeros, del más grande al más pequeño:</p>
<div>${forats}</div>
<p>Casi todos se abren en el mismo momento... entre que terminas el trabajo y te sientas a hacer la factura.</p>
<p>Es una estimación prudente hecha con tus respuestas, no una auditoría. Pero sirve para ver por dónde se te escapa el dinero.</p>
<p>Txemi<br>PartePro<br><span style="font-size:15px">873 615 027 · <a href="tel:+34873615027" style="color:#1e3a6e">llamada</a> o <a href="https://wa.me/34873615027?text=${encodeURIComponent('Hola Txemi, he hecho el test del instalador...')}" style="color:#1e8a4c;font-weight:700">WhatsApp</a></span></p>
</div>`,
  })

  // Seqüència de 13 correus (vendes/pla-embut.md, pas 6): només si ha acceptat les comunicacions comercials
  let sequencia = 'no (sense consentiment)'
  if (comercial) sequencia = await apuntarASequencia({ correu, cifra: r.total, forat1: r.forats[0].nom, forat2: r.forats[1].nom, respostes: respostes.join(','), ip, campanya })

  const llistaRespostes = respostes.map((x) => x + 1).join(', ')
  await enviar({
    from: de,
    to: per.split(',').map((x) => x.trim()),
    reply_to: correu,
    subject: `Test del instalador: ${correu} (${eur(r.total)})${comercial ? ' · acepta correos' : ''}`,
    html: `<p>Nou contacte del test del instalador (partepro.com/test-instalador).</p>
<table>
<tr><td>Correu</td><td>${html(correu)}</td></tr>
<tr><td>Resultat</td><td>${eur(r.total)} l'any (facturació estimada ${eur(r.facturacio)})</td></tr>
<tr><td>Dos forats més grans</td><td>${html(r.forats[0].nom)} · ${html(r.forats[1].nom)}</td></tr>
<tr><td>Respostes (opció 1-4 de cada pregunta)</td><td>${llistaRespostes}</td></tr>
<tr><td>Privacitat acceptada</td><td>sí</td></tr>
<tr><td>Accepta correus comercials</td><td>${comercial ? '<strong>SÍ</strong>' : 'no'}</td></tr>
<tr><td>Campanya</td><td>${campanya ? html(campanya) + (campanya.startsWith('t1-') ? ' (postal)' : '') : 'directe'}</td></tr>
<tr><td>Data</td><td>${new Date().toISOString()}</td></tr>
<tr><td>Seqüència de correus</td><td>${sequencia}</td></tr>
<tr><td>Correu del resultat enviat</td><td>${alClient ? 'sí' : 'NO (error de Resend)'}</td></tr>
</table>`,
  })

  return respon(alClient, alClient ? 200 : 502)
}
