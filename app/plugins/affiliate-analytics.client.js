// Mesure des clics vers les marchands (liens rel="sponsored"), uniquement après
// consentement. Un clic = un événement GA4 `affiliate_click`. Les URL marchandes
// ne sont ni lues en entier ni modifiées : seul le domaine du marchand est envoyé.
import { readStoredConsent, useAnalyticsConsent } from '~/composables/useAnalyticsConsent.js'

const MERCHANTS = { 'amazon.fr': 'amazon' }

function merchantOf(href) {
  try {
    const host = new URL(href).hostname.replace(/^www\./, '')
    return MERCHANTS[host] || host
  } catch { return 'inconnu' }
}

function locationOf(link) {
  if (link.closest('table')) return 'tableau'
  if (link.closest('aside')) return 'encadre_lateral'
  if (link.closest('[aria-labelledby="en-bref"]')) return 'en_bref'
  if (link.closest('p')) return 'source'
  return 'bouton_fiche'
}

function loadGa4(id) {
  if (window.__climatGaLoaded) return
  window.__climatGaLoaded = true
  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() { window.dataLayer.push(arguments) }
  window.gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' })
  window.gtag('js', new Date())
  window.gtag('config', id, { allow_google_signals: false, allow_ad_personalization_signals: false })
  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`
  document.head.appendChild(script)
}

export default defineNuxtPlugin(() => {
  const { enabled, choice, bannerOpen } = useAnalyticsConsent()
  if (!enabled) return
  const id = useRuntimeConfig().public.ga4Id
  choice.value = readStoredConsent()
  bannerOpen.value = choice.value === null
  if (choice.value === true) loadGa4(id)
  watch(choice, value => { if (value === true) loadGa4(id) })

  // Un seul écouteur délégué pour tout le site (garde contre un double enregistrement).
  if (window.__climatAffiliateListener) return
  window.__climatAffiliateListener = true
  const track = event => {
    if (event.type === 'auxclick' && event.button !== 1) return // clic molette = ouverture dans un onglet
    const link = event.target instanceof Element ? event.target.closest('a[rel~="sponsored"]') : null
    if (!link || choice.value !== true || typeof window.gtag !== 'function') return
    const product = location.pathname.startsWith('/guides/') ? undefined : location.pathname.match(/^\/[a-z-]+\/([a-z0-9-]+)$/)?.[1]
    window.gtag('event', 'affiliate_click', {
      merchant: merchantOf(link.href),
      link_location: locationOf(link),
      page_path: location.pathname,
      ...(product ? { product_slug: product } : {}),
      transport_type: 'beacon'
    })
  }
  document.addEventListener('click', track, { capture: true })
  document.addEventListener('auxclick', track, { capture: true })
})
