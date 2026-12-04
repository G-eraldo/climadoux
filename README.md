# Le Climat Idéal

Site d’affiliation Amazon consacré aux humidificateurs, chauffages d’appoint électriques et purificateurs d’air. Nuxt 4 (SSR) + Tailwind CSS 4, contenus dans le code, déployé sur Dokploy.

## Démarrer

```sh
pnpm install
pnpm dev
```

Contrôles avant chaque mise en ligne :

```sh
pnpm check:content   # catalogue : slugs, ASIN, références croisées
pnpm build
pnpm check:seo       # démarre le serveur compilé et contrôle toutes les pages (title, H1, canonical, liens Amazon)
```

## Où sont les contenus

- `shared/data/site.js` : identité, éditeur, rubriques et couleurs.
- `shared/data/products.js` : fiches produits (ASIN vérifiés le 27/11/2026, source et date sur chaque fiche).
- `shared/data/guides.js` : guides et contenu des pages rubriques (FAQ, tableau comparatif).
- `app/assets/css/main.css` : jetons du thème (bloc `@theme`).

Règles éditoriales (formation SEO) : une intention par page, réponse courte en tête, chiffres sourcés et datés, aucune note ni test inventé, aucun prix affiché, affiliation signalée, liens `rel="sponsored"`.

## Variables d’environnement (Dokploy)

```text
NUXT_PUBLIC_SITE_URL=https://leclimatideal.fr
NUXT_PUBLIC_SITE_LIVE=true        # false = recette (noindex, robots.txt bloquant, sitemap vide)
NUXT_PUBLIC_AMAZON_TAG=xxxxx-21   # identifiant de suivi propre à ce site
```

Sans `NUXT_PUBLIC_AMAZON_TAG`, les boutons Amazon ne s’affichent pas en production.

### Mesure d’audience GA4 (inactive par défaut)

`NUXT_PUBLIC_GA4_ID=G-XXXXXXXXXX` (Vercel) active le bandeau de consentement ; sans cette variable, ni bandeau ni script Google. **Prérequis d’activation**, réglages GA4 non pilotables par le code : dans « Mesure améliorée » du flux, désactiver **« Clics sortants »** (sinon GA4 envoie `link_url`, l’URL Amazon complète avec le tag) et **« Pages vues basées sur l’historique du navigateur »** (le site envoie ses pages vues avec une URL et un référent sans paramètres). Vérification dans DebugView après accord : un clic Amazon ne produit que `affiliate_click`, une navigation un seul `page_view` sans paramètres ; sinon, ne pas laisser la mesure active. Après une navigation interne, le `affiliate_click` suivant doit porter la nouvelle page en `page_location` et la précédente en `page_referrer`.

Ce qui part sur `affiliate_click` (ni URL Amazon ni tag partenaire) :

- `merchant` : domaine du marchand (amazon) ;
- `link_location` : emplacement du lien sur la page ;
- `page_path` : chemin d’une route connue rendue sans erreur, barre oblique finale retirée, sinon `/404` ;
- `page_location` : origine du site + ce chemin, sans paramètres ni ancre ;
- `page_referrer` : après une navigation interne, la page précédente déjà nettoyée (même règle que `page_path`) ; au premier chargement, origine seule pour un référent externe. Pour un référent initial de même origine (`document.referrer`), paramètres et ancre sont retirés, le slash final est normalisé et un chemin qui n’a pas la forme d’une route passe en `/404`, mais **rien ne vérifie que la route existe** : un chemin bien formé mais inconnu est transmis tel quel ;
- `product_slug` : sur une fiche produit seulement ;
- `transport_type: beacon`.

L’accord est relu dans le navigateur à chaque envoi : expiré, effacé ou refusé, rien ne part.

Recette automatique : `pnpm check:tracking` (Playwright, 15 contrôles, exécuté en CI) doit être vert. Il couvre notamment :

- 1–2 : rien sans identifiant, rien avant accord ni après refus ;
- 3 et 5 : un clic = un événement, lien inchangé ;
- 4, 7, 13 et 15 : retrait depuis la page Confidentialité, depuis un autre onglet, par `localStorage.clear()` ou par suppression de la clé (gtag.js et cookies `_ga` déchargés) ;
- 6 : URL et référent sans paramètres ni ancre ;
- 8 : clic après navigation interne, avec `page_location` et `page_referrer` de la page courante ;
- 9 : refus avec écriture refusée et accord préexistant, sans retour de l’accord ;
- 10–12 : accord sans date, à date invalide ou future, ou de plus de 6 mois refusé, y compris dans un onglet ouvert ;
- 14 : page courante au chemin mal formé ou en erreur (slug inconnu) : `page_location`, titre et référent de la navigation interne suivante en `/404` ; barre oblique finale normalisée (`/rubrique/` reste `/rubrique`). Le référent initial de même origine n’est pas couvert (voir `page_referrer`).

Cas non standard, non couvert : si le navigateur refuse à la fois l’écriture du refus et la suppression de l’ancien accord, cet accord reste et GA4 revient au rechargement.

## Déploiement Dokploy

1. Créer un dépôt GitHub et pousser `main`.
2. Dans Dokploy : nouvelle application, source GitHub, build type **Dockerfile**, port **3000**.
3. Renseigner les variables ci-dessus (d’abord `SITE_LIVE=false` sur le domaine provisoire).
4. Ajouter le domaine `leclimatideal.fr` (+ `www` en redirection), HTTPS Let’s Encrypt.
5. Passer `NUXT_PUBLIC_SITE_LIVE=true`, redéployer, puis déclarer le site et `/sitemap.xml` dans Google Search Console et Bing Webmaster Tools.

Saison haute : novembre à février (chauffage, air sec). Publier et indexer immédiatement.
