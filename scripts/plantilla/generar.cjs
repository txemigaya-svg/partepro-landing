// Genera la plantilla de parte de trabajo en PDF i en PNG (vista prèvia per a la web) a partir de plantilla.html.
// Ús (des de PARTEPRO/landing): node scripts/plantilla/generar.cjs
// Necessita playwright-core (npx -y -p playwright-core@1.56.1 ... o NODE_PATH) i Microsoft Edge instal·lat.
// L'Excel el fa generar_excel.py.
const { chromium } = require('playwright-core')
const path = require('path')

const DIR = __dirname
const SORTIDA = path.resolve(DIR, '../../public/descargas')
const NOM = 'plantilla-parte-de-trabajo-partepro'

;(async () => {
  const browser = await chromium.launch({ channel: 'msedge', headless: true })
  const page = await browser.newPage({ viewport: { width: 794, height: 1123 }, deviceScaleFactor: 1.5 })
  await page.goto('file:///' + path.join(DIR, 'plantilla.html').split(path.sep).join('/'))
  await page.pdf({ path: path.join(SORTIDA, `${NOM}.pdf`), format: 'A4', printBackground: true, preferCSSPageSize: true })
  await page.screenshot({ path: path.join(SORTIDA, `${NOM}.png`), fullPage: false })
  await browser.close()
  console.log('Fet:', SORTIDA)
})()
