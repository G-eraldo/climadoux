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

## Rubrique déshumidificateur
- [x] Guide « quel déshumidificateur choisir » publié seul (15/12/2026), sans fiches produits, rattaché à la famille humidité ; liens depuis condensation et taux d'humidité.
- [ ] Rubrique complète (hub, fiches, illustration) prête sur la branche `wip/rubrique-deshumidificateur-complete`, en attente de modèles **disponibles** sur amazon.fr. Les 5 Meaco essayés étaient indisponibles le 15/12 (seul le DD8L Zambezi B085D5NZ3T l'était). Prochaine étape : l'éditeur relève sur amazon.fr 4 à 6 modèles disponibles (2 marques au moins), l'agent sourçe leurs spécifications et réactive la rubrique.
