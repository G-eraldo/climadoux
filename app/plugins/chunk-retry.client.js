// Un fichier JS qui échoue au chargement (incident Search Console du 03/12) : une seule tentative de
// rechargement par URL, mémorisée jusqu’à l’affichage réussi de la page. Sans mémorisation possible,
// pas de rechargement : l’écran d’erreur (noindex) reste, sans boucle.
const KEY = 'chunk-retry'
const read = () => JSON.parse(sessionStorage.getItem(KEY) || '[]')

export default defineNuxtPlugin(nuxtApp => {
  nuxtApp.hook('app:chunkError', () => {
    const path = location.pathname
    try {
      const tried = read()
      if (tried.includes(path)) return
      sessionStorage.setItem(KEY, JSON.stringify([...tried, path]))
      if (!read().includes(path)) return
    } catch { return }
    location.reload()
  })
  // Page affichée sans erreur : l’URL retrouve droit à une tentative.
  nuxtApp.hook('page:finish', () => {
    if (useError().value) return
    try { sessionStorage.setItem(KEY, JSON.stringify(read().filter(p => p !== location.pathname))) } catch { /* rien à nettoyer */ }
  })
})
