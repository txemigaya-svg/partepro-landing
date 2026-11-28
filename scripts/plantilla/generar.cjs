// Genera les plantilles descarregables en PDF i en PNG (vista prèvia per a la web).
// Ús (des de PARTEPRO/landing): node scripts/plantilla/generar.cjs [nom...]   (sense noms, les fa totes)
// Necessita playwright-core (NODE_PATH o npx -p playwright-core@1.56.1) i Microsoft Edge instal·lat.
// Els Excel els fa generar_excel.py.
const { chromium } = require('playwright-core')
const path = require('path')

const DIR = __dirname
const SORTIDA = path.resolve(DIR, '../../public/descargas')

/** fitxer HTML → nom dels fitxers publicats */
const PLANTILLES = {
  'plantilla.html': 'plantilla-parte-de-trabajo-partepro',
  'presupuesto.html': 'plantilla-presupuesto-partepro',
  'factura.html': 'plantilla-factura-autonomo-partepro',
  'albaran.html': 'modelo-albaran-partepro',
}

;(async () => {
  const demanades = process.argv.slice(2)
  const browser = await chromium.launch({ channel: 'msedge', headless: true })
  const page = await browser.newPage({ viewport: { width: 794, height: 1123 }, deviceScaleFactor: 1.5 })
  for (const [html, nom] of Object.entries(PLANTILLES)) {
    if (demanades.length && !demanades.includes(html)) continue
    await page.goto('file:///' + path.join(DIR, html).split(path.sep).join('/'))
    await page.pdf({ path: path.join(SORTIDA, `${nom}.pdf`), format: 'A4', printBackground: true, preferCSSPageSize: true })
    await page.screenshot({ path: path.join(SORTIDA, `${nom}.png`), fullPage: false })
    const pagines = await page.evaluate(() => Math.ceil(document.body.scrollHeight / 1123))
    console.log(nom, pagines > 1 ? `ATENCIÓ: ${pagines} pàgines` : '1 pàgina')
  }
  await browser.close()
})()
