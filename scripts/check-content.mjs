// Cohérence du catalogue : slugs uniques, ASIN au bon format, références croisées valides.
import { products } from '../shared/data/products.js'
import { guides, hubs } from '../shared/data/guides.js'
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { categories, pageUpdatedAt } from '../shared/data/site.js'

const errors = []
const slugs = new Set()
for (const p of products) {
  if (slugs.has(p.slug)) errors.push(`slug en double : ${p.slug}`)
  slugs.add(p.slug)
  if (!/^B0[A-Z0-9]{8}$/.test(p.asin)) errors.push(`${p.slug} : ASIN invalide ${p.asin}`)
  if (!categories.some(c => c.key === p.category)) errors.push(`${p.slug} : catégorie inconnue`)
  for (const k of ['seoTitle', 'bestFor', 'type', 'sourceUrl', 'checkedAt']) if (!p[k]) errors.push(`${p.slug} : ${k} manquant`)
  if (!p.strengths?.length || !p.limits?.length) errors.push(`${p.slug} : points forts/limites manquants`)
}
for (const g of guides) for (const s of g.products || []) if (!slugs.has(s)) errors.push(`guide ${g.slug} : produit inconnu ${s}`)
const unavailable = new Set(products.filter(p => p.unavailable).map(p => p.slug))
for (const { slug, products: list } of [...guides, ...Object.entries(hubs).map(([slug, h]) => ({ slug, products: (h.picks || []).map(p => p.slug) }))]) {
  for (const s of list || []) if (unavailable.has(s)) errors.push(`${slug} : met en avant ${s}, indisponible sur Amazon`)
}
for (const c of categories) {
  if (!hubs[c.key]) errors.push(`hub manquant : ${c.key}`)
  if (c.pillarGuide && !guides.some(g => g.slug === c.pillarGuide)) errors.push(`guide pilier introuvable : ${c.pillarGuide}`)
}
const MONTHS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre']
const pageSource = {}
for (const [path, date] of Object.entries(pageUpdatedAt)) {
  const src = readFileSync(new URL(`../app/pages${path}.vue`, import.meta.url), 'utf8')
  pageSource[path] = src
  const shown = src.match(/updated-at="([^"]+)"/)?.[1]
  if (shown !== date) errors.push(`${path} : date affichée ${shown} ≠ lastmod ${date} (shared/data/site.js)`)
  // Texte visible « Dernière révision : 4 décembre 2026 » : même date que l’attribut, s’il est présent.
  const m = src.match(/Dernière révision : (\d{1,2}) ([a-zéû]+) (\d{4})/)
  if (m) {
    const [y, mo, d] = date.split('-').map(Number)
    if (+m[1] !== d || m[2] !== MONTHS[mo - 1] || +m[3] !== y) errors.push(`${path} : « Dernière révision : ${m[1]} ${m[2]} ${m[3]} » ≠ ${date}`)
  }
}

// Contenu modifié => date modifiée. L’empreinte du contenu (hors date) est enregistrée avec sa date dans
// shared/data/content-dates.json. Si le contenu change sans que la date avance, le contrôle échoue.
// Une fois la date passée au jour de mise en ligne : `node scripts/check-content.mjs --write`.
const fingerprint = s => createHash('sha256').update(s).digest('hex').slice(0, 16)
const tracked = {}
for (const g of guides) tracked[`/guides/${g.slug}`] = { date: g.updatedAt, hash: fingerprint(JSON.stringify({ ...g, updatedAt: undefined })) }
for (const path of Object.keys(pageUpdatedAt)) {
  tracked[path] = { date: pageUpdatedAt[path], hash: fingerprint(pageSource[path].replace(/updated-at="[^"]*"/, '').replace(/Dernière révision : \d{1,2} [a-zéû]+ \d{4}/, '')) }
}
const datesFile = new URL('../shared/data/content-dates.json', import.meta.url)
const saved = existsSync(datesFile) ? JSON.parse(readFileSync(datesFile, 'utf8')) : {}
const stale = []
// Jour courant en UTC, même convention que l’affichage des dates du site (timeZone: 'UTC').
// Contenu modifié : la date doit avancer, sauf seconde retouche le jour même (date inchangée ET égale à aujourd’hui).
// Une date ancienne ou future laissée telle quelle échoue.
const today = process.env.CHECK_TODAY || new Date().toISOString().slice(0, 10)
for (const [path, { date, hash }] of Object.entries(tracked)) {
  const before = saved[path]
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date || '')) { errors.push(`${path} : date de mise à jour invalide (${date})`); continue }
  if (!before) { stale.push(path); continue }
  if (before.hash === hash && before.date === date) continue
  if (before.hash !== hash && (date < before.date || (date === before.date && date !== today))) errors.push(`${path} : contenu modifié mais date inchangée (${date}) : passez-la au jour de mise en ligne`)
  else stale.push(path)
}
if (process.argv.includes('--write')) {
  if (errors.length) { console.error(errors.join('\n')); process.exit(1) }
  writeFileSync(datesFile, JSON.stringify(tracked, null, 2) + '\n')
  console.log(`content-dates.json enregistré (${Object.keys(tracked).length} pages).`)
  process.exit(0)
}
for (const path of stale) errors.push(`${path} : empreinte à enregistrer (date ou contenu changé) : node scripts/check-content.mjs --write`)
if (errors.length) { console.error(errors.join('\n')); process.exit(1) }
console.log(`Contenu : OK (${products.length} produits, ${guides.length} guides)`)
