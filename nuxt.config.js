import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2026-11-27',
  css: ['~/assets/css/main.css'],
  vite: { plugins: [tailwindcss()] },
  runtimeConfig: {
    public: {
      siteUrl: 'https://leclimatideal.fr',
      siteLive: false,
      amazonTag: ''
    }
  },
  app: {
    head: {
      htmlAttrs: { lang: 'fr' },
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
        { name: 'theme-color', content: '#faf7f2' }
      ],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }]
    }
  },
  // Guide absorbé par sa rubrique (décision du 29/11/2026) : redirection permanente.
  routeRules: {
    '/guides/quel-chauffage-d-appoint-choisir': { redirect: { to: '/chauffages-d-appoint', statusCode: 301 } }
  },
  // Un fichier JS qui échoue au chargement (incident Search Console du 03/12) : recharger la page tout de suite.
  // reloadNuxtApp ignore un second rechargement identique pendant 10 s (sessionStorage) : une seule tentative, pas de boucle.
  experimental: { emitRouteChunkError: 'automatic-immediate' },
  nitro: { compressPublicAssets: true }
})
