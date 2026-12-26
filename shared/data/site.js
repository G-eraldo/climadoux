// Identité et structure du site. Les contenus vivent dans products.js et guides.js.
export const site = {
  name: 'Le Climat Idéal',
  domain: 'leclimatideal.fr',
  description: 'Guides d’achat et fiches claires pour choisir un humidificateur, un déshumidificateur, un chauffage d’appoint ou un purificateur d’air adapté à votre pièce.',
  themeColor: '#faf7f2',
  publisher: {
    name: 'Gérald François',
    company: 'La Fabrique du Code — Gérald François, entrepreneur individuel',
    rcs: 'R.C.S. d’Amiens : 994 074 458',
    siret: '994 074 458 00021',
    address: '11 rue de la Gare, 80360 Guillemont, France',
    email: 'contact@lafabriqueducode.fr',
    phone: '07 67 26 53 66',
    phoneHref: '+33767265366'
  },
  host: {
    name: 'Vercel Inc.',
    address: '440 N Barranca Avenue #4133, Covina, CA 91723, États-Unis',
    email: 'privacy@vercel.com'
  }
}

// Éditeur du site, pour le JSON-LD.
export const publisherLd = {
  '@type': 'Organization',
  name: 'La Fabrique du Code',
  url: 'https://lafabriqueducode.fr/',
  sameAs: ['https://lafabriqueducode.fr/']
}

// key = valeur de `category` dans les produits/guides ; slug = segment d'URL.
export const categories = [
  {
    key: 'chauffage',
    slug: 'chauffages-d-appoint',
    label: 'Chauffages d’appoint',
    singular: 'chauffage d’appoint',
    short: 'Chauffer',
    color: '#c8553d',
    tint: '#fbe9e3',
    pitch: 'Une pièce froide, une salle de bain à réchauffer vite, un bureau d’hiver.'
  },
  {
    key: 'humidificateur',
    slug: 'humidificateurs',
    label: 'Humidificateurs',
    singular: 'humidificateur',
    short: 'Humidifier',
    pillarGuide: 'quel-humidificateur-choisir',
    color: '#2f6fb3',
    tint: '#e4eef9',
    pitch: 'Air sec du chauffage, nez irrité, bois qui craque : viser 40 à 50 % d’humidité.'
  },
  {
    key: 'purificateur',
    slug: 'purificateurs-d-air',
    label: 'Purificateurs d’air',
    singular: 'purificateur d’air',
    short: 'Purifier',
    pillarGuide: 'quel-purificateur-d-air-choisir',
    color: '#3f7f5f',
    tint: '#e3f1e9',
    pitch: 'Pollens, poussière, poils d’animaux, fumées : filtrer l’air de la pièce.'
  },
  {
    key: 'deshumidificateur',
    slug: 'deshumidificateurs',
    label: 'Déshumidificateurs',
    singular: 'déshumidificateur',
    short: 'Assécher',
    pillarGuide: 'quel-deshumidificateur-choisir',
    color: '#5b6b8c',
    tint: '#e8ebf2',
    pitch: 'Vitres qui ruissellent, odeur de renfermé, linge qui sèche mal : faire baisser l’humidité.'
  }
]

export const categoryBySlug = slug => categories.find(c => c.slug === slug)
export const categoryByKey = key => categories.find(c => c.key === key)

export const legalLinks = [
  { to: '/a-propos', label: 'À propos' },
  { to: '/methode', label: 'Notre méthode' },
  { to: '/affiliation', label: 'Affiliation' },
  { to: '/contact', label: 'Contact' },
  { to: '/mentions-legales', label: 'Mentions légales' },
  { to: '/confidentialite', label: 'Confidentialité' }
]

// Date affichée (attribut updated-at) des pages institutionnelles, reprise comme lastmod du sitemap.
// check-content.mjs vérifie que chaque page affiche bien cette date : pas de copie qui diverge.
export const pageUpdatedAt = { '/a-propos': '2026-12-26', '/methode': '2026-12-15', '/affiliation': '2026-11-29' }
