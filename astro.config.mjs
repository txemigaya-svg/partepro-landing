// @ts-check
import { defineConfig } from 'astro/config'
import vercel from '@astrojs/vercel'

export default defineConfig({
  site: 'https://partepro.com',
  adapter: vercel(),
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'ca'],
    routing: { prefixDefaultLocale: false },
  },
  // Adreces de la web antiga (abril de 2026) que ja no existeixen: que no donin error
  redirects: {
    '/funcionalidades': '/#passos',
    '/electricistas': '/',
    '/cobros': '/#passos',
    '/empresa': '/precios/',
    '/faq': '/#preguntes',
  },
})
