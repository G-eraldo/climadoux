# Leçons durables

- Avant de demander un export Search Console, vérifier l’accès du projet via OpenSEO, y compris depuis le client MCP local si les outils manquent dans la session.

- Tester `pnpm dev` en plus de `pnpm build` + `check:seo` : en dev, Nitro réécrit mal les imports relatifs `../../app/...` depuis `server/` (erreur « Cannot find module '/app/data/site.js' »), alors que la production fonctionne.
- Données partagées entre pages et routes serveur : dossier `shared/` et alias `#shared/...` (Nuxt 4), jamais d'import relatif vers `app/`.
- Page dynamique introuvable : `throw createError({ statusCode: 404, fatal: true })` dans le setup **et** `v-if` sur la racine du template ; `definePageMeta({ validate })` seul n'empêche pas le setup de s'exécuter en SSR.
- Toute modification d'une fiche ou d'un lien `rel="sponsored"` : lancer `check:tracking` et `check:chunk-retry` en local avant de pousser. Playwright n'est pas une dépendance du projet : `npm install --prefix <dossier-temporaire> playwright@1.65.2` puis `PLAYWRIGHT_PREFIX=<dossier-temporaire> pnpm check:tracking`. Le test clique les liens visibles et attend une ventilation exacte par `link_location`.
- Reprise d’un site : livrer du contenu visible dès le premier lot. Un lot purement technique doit être annoncé comme tel avant de le lancer.
- Textes : espace insécable avant « : », « ? », « € » et dans les guillemets, sinon le signe passe seul à la ligne dans les titres et les tableaux.
