// Fitxer de calendari (iCalendar) amb els terminis fiscals del 2027. Es pot subscriure des de Google Calendar,
// l'iPhone o l'Outlook: si canviem una data aquí, els subscrits la reben sola. Dades a src/calendari2027.ts.
import type { APIRoute } from 'astro'
import { TERMINIS } from '../calendari2027'

export const prerender = true

const URL_PAGINA = 'https://partepro.com/calendario-fiscal-autonomos-2027/'

/** Escapa el text segons RFC 5545 i talla les línies a 75 octets */
const escapa = (s: string) => s.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n')
function plega(linia: string) {
  const bytes = new TextEncoder().encode(linia)
  if (bytes.length <= 75) return linia
  const parts: string[] = []
  let actual = ''
  for (const ch of linia) {
    if (new TextEncoder().encode(actual + ch).length > (parts.length ? 74 : 75)) {
      parts.push(actual)
      actual = ch
    } else actual += ch
  }
  parts.push(actual)
  return parts.join('\r\n ')
}
const dia = (iso: string) => iso.replace(/-/g, '')
const diaSeguent = (iso: string) => {
  const d = new Date(`${iso}T12:00:00Z`)
  d.setUTCDate(d.getUTCDate() + 1)
  return d.toISOString().slice(0, 10).replace(/-/g, '')
}

export const GET: APIRoute = () => {
  const ara = '20261128T000000Z'
  const linies = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//PartePro//Calendario del autonomo 2027//ES',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'X-WR-CALNAME:Calendario fiscal del autónomo 2027 · PartePro',
    'X-WR-TIMEZONE:Europe/Madrid',
    'X-PUBLISHED-TTL:P1W',
    'REFRESH-INTERVAL;VALUE=DURATION:P1W',
  ]
  for (const t of TERMINIS) {
    const descripcio = [
      `Modelos: ${t.models}.`,
      `Quién: ${t.qui}.`,
      t.nota ?? '',
      t.provisional ? 'Fecha provisional: compruébala en la sede de la Agencia Tributaria.' : '',
      `Más información: ${URL_PAGINA}`,
    ]
      .filter(Boolean)
      .join('\n')
    linies.push(
      'BEGIN:VEVENT',
      `UID:${t.data}-${t.models.replace(/\W+/g, '')}@partepro.com`,
      `DTSTAMP:${ara}`,
      `DTSTART;VALUE=DATE:${dia(t.data)}`,
      `DTEND;VALUE=DATE:${diaSeguent(t.data)}`,
      `SUMMARY:${escapa(`Último día: ${t.models} · ${t.titol}`)}`,
      `DESCRIPTION:${escapa(descripcio)}`,
      `URL:${URL_PAGINA}`,
      'TRANSP:TRANSPARENT',
      'BEGIN:VALARM',
      'ACTION:DISPLAY',
      `DESCRIPTION:${escapa(`Quedan 5 días: ${t.models}`)}`,
      'TRIGGER:-P5D',
      'END:VALARM',
      'END:VEVENT',
    )
  }
  linies.push('END:VCALENDAR')
  const ics = linies.map(plega).join('\r\n') + '\r\n'
  return new Response(ics, {
    headers: {
      'Content-Type': 'text/calendar; charset=utf-8',
      'Content-Disposition': 'inline; filename="calendario-autonomo-2027.ics"',
    },
  })
}
