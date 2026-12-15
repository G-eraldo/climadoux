# Le Climat Idéal — suivi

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
- [ ] Créer le dépôt GitHub, connecter Dokploy (voir README), variables d’environnement.
- [ ] Passer `NUXT_PUBLIC_SITE_LIVE=true`, Search Console + sitemap.

## Prochains contenus (après vérification SERP)
- [ ] Déshumidificateur : rubrique dédiée (forte demande hiver/printemps).
- [ ] « Chauffage d’appoint salle de bain » si la SERP justifie une page séparée.
- [ ] « Humidificateur chambre bébé » (prudence santé, sources pédiatriques).
- [ ] Comparatifs 1-vs-1 seulement si une intention distincte existe.
- [ ] Contrôle mensuel des ASIN et disponibilités (Rowenta Mini Excel en stock faible au 27/11).
- [x] Guide « condensation sur les fenêtres » (15/12/2026) : « condensation fenetre » 1 000/mois KD 1, « humidité dans la maison » 4 400/mois KD 3.
- [ ] Déshumidificateur : 27 100 recherches/mois, KD 4 (OpenSEO, 15/12/2026) → priorité n°1, rubrique + fiches ASIN vérifiées.

## Rubrique déshumidificateur (démarrée le 15/12/2026)
- [x] 3 appareils Meaco (2 dessiccation, 1 compresseur), caractéristiques relevées sur meaco.com le 15/12.
- [ ] **Confirmer les 3 ASIN sur amazon.fr** (titre = modèle exact, offre en stock) : B085D5NZ3T (DD8L Zambezi), B00MEDD1ZW (DD8L), B0D2Q9VNK5 (Arete Two 10L), B0D2Q9LBBG (Arete Two 20L) ; DD8L Junior et Arete Two 12L écartés, indisponibles. amazon.fr est bloqué pour l'agent.
- [ ] Élargir à une 2e marque (De'Longhi, Pro Breeze…) dès qu'une fiche fabricant complète est lisible.
- [x] Catégorie `deshumidificateur` (site.js), hub `/deshumidificateurs` (tableau, choix rapides, FAQ), illustration ProductArt.
- [x] Guide pilier « quel déshumidificateur choisir » (compresseur ou dessiccation, capacité en L/jour, température de la pièce) ; liens depuis condensation-fenetre et taux-humidite.
- [x] check:content, build, check:seo, rendu mobile vérifié, PR.
