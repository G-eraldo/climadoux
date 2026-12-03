// Un fichier JS qui échoue au chargement (incident Search Console du 03/12) : une seule nouvelle tentative
// par destination et par session, seulement pendant une navigation ou le premier chargement. Un préchargement
// raté ou un import différé sur une page déjà affichée ne déclenche rien. Le marqueur n’est jamais levé
// pendant la session ; sans mémorisation possible, rien n’est tenté : l’écran d’erreur (noindex) reste.
const KEY = 'climat:chunk-retry'
// Chemin seul (ni paramètres ni ancre), même origine : la valeur relue n’est jamais une URL arbitraire.
const clean = p => { try { const u = new URL(p, location.origin); return u.origin === location.origin ? u.pathname : null } catch { return null } }
const read = () => { const v = JSON.parse(sessionStorage.getItem(KEY) || '[]'); return Array.isArray(v) ? v.map(clean).filter(Boolean) : [] }

export default defineNuxtPlugin(nuxtApp => {
  // Destination de la navigation en cours (to.fullPath) : c’est elle qu’on retente, pas la page de départ.
  let target = null
  let shown = false
  useRouter().beforeEach(to => { target = to.fullPath })
  nuxtApp.hook('page:finish', () => { target = null; shown = true })
  nuxtApp.hook('app:chunkError', () => {
    // Page déjà affichée et aucune navigation en cours : préchargement ou import différé, on ne recharge pas.
    if (shown && !target) return
    const dest = clean(target ?? location.pathname)
    if (!dest) return
    try {
      const tried = read()
      if (tried.includes(dest)) return
      sessionStorage.setItem(KEY, JSON.stringify([...tried, dest]))
      if (!read().includes(dest)) return
    } catch { return }
    location.assign(dest)
  })
})
