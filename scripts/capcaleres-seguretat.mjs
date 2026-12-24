// Capçaleres de seguretat per a tota la web. L'adaptador d'Astro per a Vercel no aplica les de vercel.json, així que
// després de `astro build` aquest script les afegeix a .vercel/output/config.json (Build Output API v3), davant de
// totes les altres rutes, amb `continue: true` perquè la petició segueixi el seu camí.
// Si s'afegeix un servei extern (un vídeo de YouTube, un xat, un altre analytics…), cal afegir-lo a la CSP.
import { readFileSync, writeFileSync } from 'node:fs'

const CSP = [
  "default-src 'self'",
  // Astro posa alguns scripts en línia; Google Analytics i Google Ads (gtag) es carreguen amb el consentiment de galetes
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.google-analytics.com https://googleads.g.doubleclick.net https://www.googleadservices.com https://www.google.com",
  "connect-src 'self' https://*.google-analytics.com https://analytics.google.com https://*.analytics.google.com https://www.googletagmanager.com https://*.doubleclick.net https://www.google.com https://www.google.es https://www.googleadservices.com https://pagead2.googlesyndication.com",
  // data: per al logo que es puja al generador de factures (no surt del navegador)
  "img-src 'self' data: blob: https://*.google-analytics.com https://www.googletagmanager.com https://*.doubleclick.net https://www.google.com https://www.google.es https://www.googleadservices.com",
  'frame-src https://td.doubleclick.net https://www.googletagmanager.com',
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self' data:",
  "media-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  'upgrade-insecure-requests',
].join('; ')

export const CAPCALERES = {
  'Content-Security-Policy': CSP,
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()',
}

const fitxer = new URL('../.vercel/output/config.json', import.meta.url)
const config = JSON.parse(readFileSync(fitxer, 'utf8'))
config.routes = (config.routes ?? []).filter((r) => !(r.src === '/(.*)' && r.headers?.['Content-Security-Policy']))
config.routes.unshift({ src: '/(.*)', headers: CAPCALERES, continue: true })
writeFileSync(fitxer, JSON.stringify(config, null, 2))
console.log('Capçaleres de seguretat afegides a .vercel/output/config.json')
