import type { APIRoute } from 'astro'

import { RUTES } from '../../i18n/rutes'

export const prerender = false

const net = (v: FormDataEntryValue | null, max = 300) => String(v ?? '').trim().slice(0, max)
const html = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`)

/**
 * Sol·licitud de demo: arriba per correu (Resend) a DEMO_TO.
 * Sense JavaScript torna a la pàgina de demo; amb JavaScript respon en JSON.
 */
export const POST: APIRoute = async ({ request, redirect }) => {
  const dades = await request.formData()
  const idioma = dades.get('idioma') === 'ca' ? 'ca' : 'es'
  const volJson = request.headers.get('accept')?.includes('application/json')
  const respon = (ok: boolean, status = ok ? 200 : 400) =>
    volJson ? Response.json({ ok }, { status }) : redirect(`${RUTES.demo[idioma]}?${ok ? 'enviat' : 'error'}=1`, 303)

  // El parany: si un robot l'omple, fem veure que ha anat bé
  if (net(dades.get('web'))) return respon(true)

  const camps = {
    nom: net(dades.get('nom'), 120),
    ofici: net(dades.get('ofici'), 120),
    telefon: net(dades.get('telefon'), 40),
    poblacio: net(dades.get('poblacio'), 120),
    correu: net(dades.get('correu'), 160),
    missatge: net(dades.get('missatge'), 2000),
  }
  if (!camps.nom || !camps.ofici || !camps.telefon || !dades.get('privacitat')) return respon(false)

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
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${clau}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: de,
      to: per.split(',').map((x) => x.trim()),
      reply_to: camps.correu || undefined,
      subject: `Demo PartePro: ${camps.nom} (${camps.ofici})`,
      html: `<p>Nova sol·licitud de demo des de partepro.com (${idioma}).</p><table>${files}</table>`,
    }),
  })
  if (!r.ok) {
    console.error('Formulari de demo: Resend ha respost', r.status, await r.text())
    return respon(false, 502)
  }
  return respon(true)
}
