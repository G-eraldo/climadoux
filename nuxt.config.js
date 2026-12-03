import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2026-11-27',
  css: ['~/assets/css/main.css'],
  vite: { plugins: [tailwindcss()] },
  runtimeConfig: {
    public: {
      siteUrl: 'https://leclimatideal.fr',
      siteLive: false,
      amazonTag: '',
      // Identifiant de flux GA4 (G-XXXXXXXXXX). Vide : aucun bandeau, aucun chargement Google.
      ga4Id: ''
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
  // Échec de chargement d'un fichier JS : rechargement géré par app/plugins/chunk-retry.client.js (une tentative par URL).
  experimental: { emitRouteChunkError: 'manual' },
  nitro: { compressPublicAssets: true }
})
