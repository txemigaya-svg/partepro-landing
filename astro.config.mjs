// @ts-check
import { defineConfig } from 'astro/config'
import vercel from '@astrojs/vercel'

export default defineConfig({
  site: 'https://partepro.com',
  adapter: vercel(),
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'ca', 'gl'],
    routing: { prefixDefaultLocale: false },
  },
})
