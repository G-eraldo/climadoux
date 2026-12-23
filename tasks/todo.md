# Le Climat Idéal — suivi

## Mise en œuvre locale des trois volets d’hiver, 19 et 20/12
- [x] Vérifier les sources, les dix URL prioritaires et trois témoins dans OpenSEO. Corriger le parcours condensation sur la base des lots 1 et 2.
- [x] Reprendre les cinq fiches prioritaires et les huit descriptions tronquées.
- [x] Ajouter le guide sur le bruit, renforcer les parcours humidité et chauffage. Contrôles de contenu, compilation, SEO, clics simulés, reprise JS et affichage à 390 et 1 440 px réussis.
- [ ] Après publication, contrôler le traitement du sitemap à 44 URL et réinspecter les pages selon le [suivi d’hiver](../../SEO/leclimatideal/2026-12-19/SUIVI-HIVER.md). Stock Amazon de l’Arete Two à reconfirmer.

## Audit SEO et affiliation du 19/12/2026
- [x] Vérifier les 43 URL du sitemap, le maillage et les parcours Amazon sur mobile et ordinateur.
- [x] Rapprocher les 507 requêtes Bing des pages existantes et distinguer visites, clics et ventes.
- [x] Prioriser les améliorations et les nouveaux contenus par saison dans le [plan d’action](../../SEO/leclimatideal/2026-12-19/ACTION-PLAN.md).
- [x] Actualiser le relevé Search Console au 18/12 et vérifier les URL prioritaires du [rapport](../../SEO/leclimatideal/2026-12-19/FULL-AUDIT-REPORT.md).

## Fait (27/11/2026)
- [x] Socle Nuxt 4 SSR + Tailwind 4, design clair et chaleureux (≠ DomoKlub), menu translucide, mode réduit du mouvement.
- [x] 3 rubriques (chauffage d’appoint, humidificateur, purificateur) avec tableau comparatif, FAQ, JSON-LD.
- [x] 18 fiches produits, ASIN vérifiés un par un sur amazon.fr, source + date sur chaque fiche, forces/limites.
- [x] 7 guides (3 piliers + consommation, taux d’humidité, entretien, aération), sources officielles vérifiées.
- [x] Pages de confiance : à propos, méthode, affiliation (mention Partenaire Amazon), contact, mentions légales, confidentialité.
- [x] robots.txt / sitemap / llms.txt conditionnés à `SITE_LIVE` ; `check:content` et `check:seo` (36 pages OK).

## Pour mettre en ligne (à faire par l’éditeur)
- [x] Domaine `leclimatideal.fr` acheté (28/11/2026).
- [ ] Créer un identifiant de suivi Amazon dédié (Partenaires → Gérer les identifiants de suivi), ex. `leclimatideal-21`, et ajouter le site dans la liste des sites du compte.
- [x] Créer le dépôt GitHub, connecter Dokploy (voir README), variables d’environnement. Site en ligne, vérifié le 23/12/2026.
- [x] Passer `NUXT_PUBLIC_SITE_LIVE=true`, Search Console + sitemap (44 URL, accueil indexé, vérifié le 23/12/2026).

## Prochains contenus (après vérification SERP)
- [x] Déshumidificateur : rubrique dédiée (forte demande hiver/printemps).
- [x] « Chauffage d’appoint salle de bain » : guide en ligne (vérifié le 23/12/2026).
- [ ] « Humidificateur chambre bébé » (prudence santé, sources pédiatriques).
- [ ] Comparatifs 1-vs-1 seulement si une intention distincte existe.
- [ ] Contrôle mensuel des ASIN et disponibilités (Rowenta Mini Excel en stock faible au 27/11).
- [x] Guide « condensation sur les fenêtres » (15/12/2026) : « condensation fenetre » 1 000/mois KD 1, « humidité dans la maison » 4 400/mois KD 3.
- [x] Déshumidificateur : 27 100 recherches/mois, KD 4 (OpenSEO, 15/12/2026) → priorité n°1, rubrique + fiches ASIN vérifiées.

## Rubrique déshumidificateur
- [x] Guide « quel déshumidificateur choisir » (15/12/2026).
- [x] Rubrique `/deshumidificateurs` en ligne (15/12/2026) : Bosch Dry 2000, Bosch Dry 4000, Meaco DD8L Zambezi, De'Longhi DNS65. ASIN confirmés disponibles par l'éditeur.
- Règle retenue : n'ajouter que des modèles disponibles **et** dont le fabricant publie une fiche détaillée (Comfee CDDKE-20DEN7 et Pro Breeze 20 L écartés faute de fiche).
- [x] Indexation de `/deshumidificateurs` et du guide : les deux pages sont indexées (vérifié le 23/12/2026).

## Plan de reprise (19/12/2026, mots-clés Bing + Google)
- [x] Lot 1, remise au propre (19/12) : 4 rubriques sur une ligne à l’accueil, 6 guides dont purificateur et salle de bain (remplace la PR 14), au moins 3 liens reçus par fiche.
- [x] Lot 2, hiver (rédigé le 19/12/2026) : étoffer `/guides/consommation-chauffage-d-appoint` (« chauffage d’appoint économique », Google 6 600, Bing +181 %) et `/deshumidificateurs` (Google 27 100, Bing +106 %).
- [ ] Lot 3, avant fin mars : rubrique climatiseurs mobiles (Google 673 000), guides « sans évacuation », « split mobile » et consommation. ASIN et fiches fabricants vérifiés un par un.
- [ ] Lot 4, avril : ventilateurs et rafraîchisseurs d’air.
