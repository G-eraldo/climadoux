// Contrôle du plugin app/plugins/chunk-retry.client.js (fichier JS qui échoue au chargement) :
//  - une seule nouvelle tentative par destination et par session, jamais de boucle ;
//  - la tentative vise la destination de la navigation (to.fullPath), réduite au chemin ;
//  - sans mémorisation vérifiée (stockage plein, écriture muette, valeur corrompue), aucune tentative ;
//  - en cas d'échec persistant, l'écran d'erreur reste en noindex ; vraie 404 inchangée.
// Les pannes sont simulées en bloquant le fichier JS propre à la page (route Playwright) ; aucun réseau externe.
// Usage : PLAYWRIGHT_PREFIX=<dossier où playwright est installé> pnpm check:chunk-retry (après pnpm build)
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { createServer } from 'node:net'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'
import { createRequire } from 'node:module'

const { chromium } = createRequire(process.env.PLAYWRIGHT_PREFIX ? `${process.env.PLAYWRIGHT_PREFIX}/` : import.meta.url)('playwright')

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const serverFile = resolve(root, '.output/server/index.mjs')
const freePort = () => new Promise((ok, ko) => { const s = createServer(); s.once('error', ko); s.listen(0, '127.0.0.1', () => { const p = s.address().port; s.close(() => ok(p)) }) })

async function startServer() {
  const port = await freePort()
  const child = spawn(process.execPath, [serverFile], { cwd: root, env: { ...process.env, PORT: String(port), HOST: '127.0.0.1', NUXT_PUBLIC_SITE_LIVE: 'true', NUXT_PUBLIC_GA4_ID: '' }, stdio: 'ignore' })
  for (let i = 0; i < 60; i++) {
    try { if ((await fetch(`http://127.0.0.1:${port}/`)).ok) return { base: `http://127.0.0.1:${port}`, child } } catch { /* démarrage */ }
    await new Promise(r => setTimeout(r, 250))
  }
  child.kill(); throw new Error('serveur Nuxt indisponible')
}

const KEY = 'climat:chunk-retry'
const R = process.env.CHECK_CATEGORY || '/chauffages-d-appoint'
const F = process.env.CHECK_PRODUCT || '/chauffages-d-appoint/taurus-nepal-1500'
const ERROR_H1 = /souci/i // app/error.vue : « Un souci est survenu. »

const browser = await chromium.launch(process.env.PLAYWRIGHT_CHANNEL ? { channel: process.env.PLAYWRIGHT_CHANNEL } : {})
const { base, child } = await startServer()
const isJs = u => /\/_nuxt\/[^/]+\.js$/.test(new URL(u).pathname)
const file = u => new URL(u).pathname.split('/').pop()

// Contexte isolé (sessionStorage vierge) ; isolé aussi de tout réseau externe.
async function open({ init } = {}) {
  const context = await browser.newContext()
  await context.route(/^https?:\/\/(?!127\.0\.0\.1)/, r => r.fulfill({ status: 204, body: '' }))
  if (init) await context.addInitScript(init, KEY) // KEY passé en argument (clé du marqueur)
  const page = await context.newPage()
  const docs = [] // chaque chargement de document = navigation complète (accès ou rechargement)
  page.on('request', r => { if (r.resourceType() === 'document' && r.frame() === page.mainFrame()) docs.push(new URL(r.url())) })
  return { context, page, docs }
}

// Panne d'un ensemble de fichiers JS : transitoire (seulement pendant le premier chargement de document) ou persistante.
async function fail(s, files, mode) {
  await s.page.route(u => isJs(u.href) && files.includes(file(u.href)), r => (mode === 'persistante' || s.docs.length < 2) ? r.abort('failed') : r.continue())
}

const state = page => page.evaluate(k => ({
  path: location.pathname,
  robots: [...document.querySelectorAll('meta[name=robots]')].map(m => m.content).join(),
  h1: (document.querySelector('h1')?.textContent || '').trim(),
  memo: (() => { try { return sessionStorage.getItem(k) } catch { return 'illisible' } })()
}), KEY)

const settle = async page => { await page.waitForTimeout(2500); await page.waitForLoadState('networkidle').catch(() => {}) }
const paths = docs => docs.map(u => u.pathname)

// Fichier JS propre à une page : celui dont l'échec en accès direct affiche l'écran d'erreur.
async function ownChunk(path) {
  const entry = (await (await fetch(base + path)).text()).match(/\/_nuxt\/([A-Za-z0-9_-]+\.js)/)?.[1]
  const s = await open(); const seen = []
  s.page.on('request', r => { if (isJs(r.url())) seen.push(file(r.url())) })
  await s.page.goto(base + path, { waitUntil: 'networkidle' }); await s.context.close()
  for (const c of [...new Set(seen)].filter(c => c !== entry)) {
    const t = await open({ init: () => { Storage.prototype.setItem = function () { throw new DOMException('test', 'QuotaExceededError') } } }) // sans tentative
    await t.page.route(u => isJs(u.href) && file(u.href) === c, r => r.abort('failed'))
    await t.page.goto(base + path, { waitUntil: 'networkidle' }); await settle(t.page)
    const h1 = (await state(t.page)).h1; await t.context.close()
    if (ERROR_H1.test(h1)) return c
  }
  throw new Error(`aucun fichier JS propre à ${path} trouvé`)
}

let failures = 0
const known = []
async function check(label, fn, { knownDefect } = {}) {
  try {
    await fn()
    console.log(`OK — ${label}`)
    if (knownDefect) console.log(`   (défaut connu corrigé : retirer knownDefect de ce cas)`)
  } catch (e) {
    if (knownDefect) { known.push(label); console.log(`DÉFAUT CONNU — ${label} : ${e.message}\n   ${knownDefect}`) } else { failures++; console.error(`ÉCHEC — ${label} : ${e.message}`) }
  }
}

try {
  const cat = await ownChunk(R)
  // Fichiers chargés au clic rubrique → fiche (code propre à la fiche).
  const navFiles = []
  { const s = await open(); await s.page.goto(base + R, { waitUntil: 'networkidle' }); s.page.on('request', r => { if (isJs(r.url())) navFiles.push(file(r.url())) }); await s.page.locator(`main a[href="${F}"]`).first().click(); await s.page.waitForURL('**' + F); await s.page.waitForLoadState('networkidle'); await s.context.close() }
  assert.ok(navFiles.length > 0, 'le clic rubrique → fiche charge au moins un fichier JS')
  console.log(`Fichier propre à ${R} : ${cat} ; fichiers chargés au clic vers la fiche : ${navFiles.join(', ')}`)

  await check('1. Accès direct, échec transitoire : une reprise, contenu indexable', async () => {
    const s = await open(); await fail(s, [cat], 'transitoire')
    await s.page.goto(base + R, { waitUntil: 'networkidle' }); await settle(s.page)
    const st = await state(s.page)
    assert.deepEqual(paths(s.docs), [R, R]); assert.match(st.robots, /^index/); assert.doesNotMatch(st.h1, ERROR_H1)
    assert.deepEqual(JSON.parse(st.memo), [R], 'marqueur posé sur la destination')
    await s.context.close()
  })

  await check('2. Accès direct, échec persistant : une seule reprise, puis écran d’erreur noindex', async () => {
    const s = await open(); await fail(s, [cat], 'persistante')
    await s.page.goto(base + R, { waitUntil: 'networkidle' }); await settle(s.page)
    const st = await state(s.page)
    assert.deepEqual(paths(s.docs), [R, R]); assert.equal(st.robots, 'noindex,follow'); assert.match(st.h1, ERROR_H1)
    await s.context.close()
  })

  await check('3. Échec persistant puis 3 nouvelles erreurs espacées de 11 s (au-delà de la garde de 10 s de Nuxt) : aucune reprise de plus', async () => {
    const s = await open(); await fail(s, [cat], 'persistante')
    await s.page.goto(base + R, { waitUntil: 'networkidle' }); await settle(s.page)
    for (let i = 0; i < 3; i++) {
      await s.page.waitForTimeout(11000)
      await s.page.evaluate(() => { const e = new Event('vite:preloadError', { cancelable: true }); e.payload = new Error('import différé'); window.dispatchEvent(e) })
    }
    await settle(s.page)
    assert.deepEqual(paths(s.docs), [R, R], 'un seul rechargement au total')
    await s.context.close()
  })

  await check('4. Marqueur permanent : après une reprise réussie, une nouvelle panne sur la même destination ne relance rien', async () => {
    const s = await open(); await fail(s, [cat], 'transitoire')
    await s.page.goto(base + R, { waitUntil: 'networkidle' }); await settle(s.page)
    await s.page.unrouteAll(); await fail(s, [cat], 'persistante')
    await s.page.goto(base + R, { waitUntil: 'networkidle' }); await settle(s.page)
    assert.deepEqual(paths(s.docs), [R, R, R], 'aucun rechargement supplémentaire')
    assert.equal((await state(s.page)).robots, 'noindex,follow')
    await s.context.close()
  })

  await check('5. Navigation rubrique → fiche, échec transitoire : la reprise vise la fiche (to.fullPath), pas la rubrique', async () => {
    const s = await open(); await s.page.goto(base + R, { waitUntil: 'networkidle' })
    await fail(s, navFiles, 'transitoire')
    await s.page.locator(`main a[href="${F}"]`).first().click(); await settle(s.page)
    const st = await state(s.page)
    assert.deepEqual(paths(s.docs), [R, F]); assert.equal(st.path, F); assert.match(st.robots, /^index/)
    assert.deepEqual(JSON.parse(st.memo), [F])
    await s.context.close()
  })

  await check('6. Navigation rubrique → fiche, échec persistant : une reprise vers la fiche, puis noindex', async () => {
    const s = await open(); await s.page.goto(base + R, { waitUntil: 'networkidle' })
    await fail(s, navFiles, 'persistante')
    await s.page.locator(`main a[href="${F}"]`).first().click(); await settle(s.page)
    const st = await state(s.page)
    assert.deepEqual(paths(s.docs), [R, F]); assert.equal(st.robots, 'noindex,follow')
    await s.context.close()
  })

  await check('7. Clic accueil → rubrique, échec transitoire : c’est la rubrique qui revient, pas l’accueil', async () => {
    const s = await open(); await fail(s, [cat], 'transitoire')
    await s.page.goto(base + '/', { waitUntil: 'networkidle' })
    await s.page.locator(`main a[href="${R}"]`).first().click(); await settle(s.page)
    const st = await state(s.page)
    assert.deepEqual(paths(s.docs), ['/', R]); assert.equal(st.path, R); assert.match(st.robots, /^index/)
    await s.context.close()
  }, { knownDefect: 'Sur 7948098, l’échec du préchargement du code de la rubrique sur l’accueil relance l’accueil. Corrigé par 70fef59 (branche nexus/fix-erreur-noindex), non fusionné.' })

  await check('8. Paramètres et ancre : la reprise ne recharge que le chemin', async () => {
    const s = await open(); await fail(s, [cat], 'persistante')
    await s.page.goto(base + R + '?utm_source=x&email=a%40b.fr#ancre', { waitUntil: 'networkidle' }); await settle(s.page)
    assert.equal(s.docs.length, 2); assert.equal(s.docs[1].pathname, R); assert.equal(s.docs[1].search, '', 'aucun paramètre réutilisé')
    assert.deepEqual(JSON.parse((await state(s.page)).memo), [R])
    await s.context.close()
  })

  await check('9. Valeur étrangère dans le marqueur (https://evil.com/x) : ignorée, la reprise reste sur le site', async () => {
    const s = await open({ init: k => { if (!sessionStorage.getItem('seed')) { sessionStorage.setItem('seed', '1'); sessionStorage.setItem(k, JSON.stringify(['https://evil.com/x', '//evil.com/y'])) } } })
    await fail(s, [cat], 'persistante')
    await s.page.goto(base + R, { waitUntil: 'networkidle' }); await settle(s.page)
    const st = await state(s.page)
    assert.equal(await s.page.evaluate(() => sessionStorage.getItem('seed')), '1', 'valeur étrangère bien injectée')
    assert.deepEqual(paths(s.docs), [R, R]); assert.ok(s.docs.every(u => u.origin === base), 'aucune navigation hors du site')
    assert.deepEqual(JSON.parse(st.memo), [R], 'valeurs étrangères retirées du marqueur')
    await s.context.close()
  })

  await check('10. Stockage plein (setItem lève) : aucune reprise, écran d’erreur noindex', async () => {
    const s = await open({ init: () => { Storage.prototype.setItem = function () { throw new DOMException('plein', 'QuotaExceededError') } } })
    await fail(s, [cat], 'persistante')
    await s.page.goto(base + R, { waitUntil: 'networkidle' }); await settle(s.page)
    assert.deepEqual(paths(s.docs), [R]); assert.equal((await state(s.page)).robots, 'noindex,follow')
    await s.context.close()
  })

  await check('11. Écriture muette (setItem sans effet, relecture sans marqueur) : aucune reprise', async () => {
    const s = await open({ init: () => { Storage.prototype.setItem = function () {} } })
    await fail(s, [cat], 'persistante')
    await s.page.goto(base + R, { waitUntil: 'networkidle' }); await settle(s.page)
    assert.deepEqual(paths(s.docs), [R]); assert.equal((await state(s.page)).robots, 'noindex,follow')
    await s.context.close()
  })

  await check('12. Marqueur corrompu (JSON invalide) : aucune reprise', async () => {
    const s = await open({ init: k => { if (!sessionStorage.getItem('t')) { sessionStorage.setItem('t', '1'); sessionStorage.setItem(k, '{pas du json') } } })
    await fail(s, [cat], 'persistante')
    await s.page.goto(base + R, { waitUntil: 'networkidle' }); await settle(s.page)
    const st = await state(s.page)
    assert.equal(st.memo, '{pas du json', 'valeur corrompue bien injectée et laissée telle quelle')
    assert.deepEqual(paths(s.docs), [R]); assert.equal(st.robots, 'noindex,follow')
    await s.context.close()
  })

  await check('13. Vraie 404 : HTTP 404, noindex, aucune reprise', async () => {
    const s = await open()
    const res = await s.page.goto(base + '/page-inexistante', { waitUntil: 'networkidle' }); await settle(s.page)
    assert.equal(res.status(), 404); assert.equal((await state(s.page)).robots, 'noindex,follow'); assert.equal(s.docs.length, 1)
    await s.context.close()
  })
} finally {
  await browser.close()
  child.kill()
}

if (known.length) console.log(`${known.length} défaut(s) connu(s), signalé(s) sans faire échouer le contrôle.`)
if (failures) { console.error(`${failures} contrôle(s) en échec.`); process.exit(1) }
console.log('Reprise après échec de chargement JS : contrôles OK.')
