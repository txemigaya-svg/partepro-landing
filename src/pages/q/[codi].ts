import type { APIRoute } from 'astro'

export const prerender = false

/**
 * Adreces curtes dels QR impresos (postals): partepro.com/q/<codi>.
 * Cada escaneig es compta a Supabase (taula escaneigs_qr, sense dades personals ni galetes)
 * i el visitant va a la pàgina amb les UTM de la campanya. Si el comptador falla, la redirecció funciona igual.
 * Per a una tanda nova: un codi nou aquí i un QR nou que hi apunti.
 */
const DESTINS: Record<string, string> = {
  // Postals tanda 1 (desembre 2026)
  // La A (partes) porta al test del instal·lador des del 22/12/2026; abans anava a la portada
  a: '/test-instalador/?utm_source=postal&utm_medium=correo&utm_campaign=t1-partes',
  // La B (fitxatge, empreses) porta a la pàgina pròpia /fichaje/ des del 23/12/2026; abans anava a la portada
  b: '/fichaje/?utm_source=postal&utm_medium=correo&utm_campaign=t1-fichaje',
}

/** Robots i previsualitzacions d'enllaços (WhatsApp, xarxes…) no són escanejos */
const ROBOT = /bot|crawl|spider|slurp|preview|facebookexternalhit|whatsapp|telegram|discord|curl|wget|python|headless/i

async function comptar(codi: string) {
  const url = process.env.SUPABASE_URL
  const clau = process.env.SUPABASE_PUBLISHABLE_KEY
  if (!url || !clau) return
  try {
    await fetch(`${url.replace(/\/+$/, '')}/rest/v1/rpc/registrar_escaneig_qr`, {
      method: 'POST',
      headers: { apikey: clau, Authorization: `Bearer ${clau}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ p_codi: codi }),
      signal: AbortSignal.timeout(1500),
    })
  } catch {
    // El comptador no ha de fer esperar ni trencar la visita
  }
}

export const GET: APIRoute = async ({ params, request }) => {
  const codi = String(params.codi ?? '').toLowerCase()
  const desti = DESTINS[codi]
  if (desti && !ROBOT.test(request.headers.get('user-agent') ?? '')) await comptar(codi)
  return new Response(null, {
    status: 302,
    headers: { Location: new URL(desti ?? '/', request.url).toString(), 'Cache-Control': 'no-store' },
  })
}
