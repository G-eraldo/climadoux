// Catalogue Le Climat Idéal. ASIN contrôlés un par un sur amazon.fr le 27 novembre 2026 (titre = modèle exact, offre en stock).
// Caractéristiques : fiche Amazon.fr (points clés et titre) sauf mention contraire ; les valeurs incohérentes
// des tableaux Amazon ne sont pas reprises. Donnée absente = non publiée. Aucun prix, aucune note.
// Fiches documentaires : aucun de ces appareils n'a été testé par l'éditeur.
const checkedAt = '2026-11-27'
const amazon = asin => ({ sourceUrl: `https://www.amazon.fr/dp/${asin}`, sourceLabel: 'fiche produit Amazon.fr' })

const raw = [
  // ——— Chauffages d'appoint ———
  {
    // updatedAt : dernière modification éditoriale (salle de bain retirée de « En bref » et du verdict, indice IP ajouté le 04/12) ; checkedAt reste la vérification des données.
    slug: 'rowenta-intense-comfort-aqua', updatedAt: '2026-12-19', category: 'chauffage', brand: 'Rowenta', model: 'Intense Comfort Aqua SO9350F0', name: 'Rowenta Intense Comfort Aqua', asin: 'B0FGXXCJHM',
    seoTitle: 'Rowenta Intense Comfort Aqua : pour chauffer vite le matin',
    type: 'Soufflant céramique',
    bestFor: 'Pour chauffer vite une pièce d’appoint le matin, avec un mode éco à 1 000 W.',
    keySpecs: [['Puissance', '1 000 / 2 000 W'], ['Surface annoncée', '35 m²'], ['Bruit annoncé', '29 dB(A)'], ['Poids', '2 kg']],
    table: { type: 'Soufflant céramique', power: '2 000 W', surface: '35 m²', thermostat: 'Oui' },
    specs: [['Technologie', 'Soufflant céramique'], ['Puissance', '1 000 W (Éco) / 2 000 W (Turbo)'], ['Surface annoncée', '35 m²'], ['Thermostat', 'Oui'], ['Niveau sonore annoncé', '29 dB(A), selon Rowenta'], ['Poids', '2 kg'], ['Sécurité', 'Protection contre la surchauffe'], ['Indice de protection', 'IP21 (gouttes d’eau), annoncé par Rowenta pour la salle de bains ; la notice de sécurité du SO9350F0 exige IPX4 dans les volumes 1 et 2'], ['Réparabilité', 'Engagement Rowenta 15 ans, garantie 2 ans']],
    strengths: ['Chaleur immédiate, idéale pour un usage court', 'Deux puissances dont un palier à 1 000 W', 'Léger et facile à déplacer'],
    limits: ['Un soufflant chauffe l’air, pas les murs : la chaleur retombe vite à l’arrêt', 'Le chiffre de 29 dB(A) correspond vraisemblablement au réglage le plus bas', 'Aucune mention d’un dispositif antichute sur la fiche'],
    verdict: [{ p: 'Un soufflant compact pensé pour les besoins ponctuels, comme réchauffer un bureau pendant deux heures. Pour chauffer une pièce toute la soirée, un bain d’huile ou un radiateur à inertie restitue une chaleur plus stable.' }]
  },
  {
    slug: 'rowenta-mini-excel-eco-safe', updatedAt: '2026-12-21', category: 'chauffage', brand: 'Rowenta', model: 'Mini Excel Eco Safe SO9266F0', name: 'Rowenta Mini Excel Eco Safe', asin: 'B09B7NYDJ7',
    seoTitle: 'Rowenta Mini Excel Eco Safe : pour un bureau, pas pour dormir',
    type: 'Soufflant céramique compact',
    bestFor: 'Pour un petit bureau ou une chambre d’amis, avec thermostat électronique et mode hors-gel.',
    keySpecs: [['Puissance', '1 000 / 2 000 W'], ['Thermostat', 'Électronique'], ['Bruit annoncé', '50 dB(A) en silencieux'], ['Poids', '1,7 kg']],
    table: { type: 'Soufflant céramique', power: '2 000 W', surface: null, thermostat: 'Électronique' },
    specs: [['Technologie', 'Soufflant céramique'], ['Puissance', '1 000 W / 2 000 W'], ['Surface annoncée', 'Non indiquée'], ['Thermostat', 'Électronique'], ['Niveau sonore annoncé', '50 dB(A) en position silencieuse'], ['Poids', '1,7 kg'], ['Sécurité', 'Double sécurité surchauffe avec arrêt automatique'], ['Autres', 'Fonction hors-gel, filtre lavable, poignée']],
    strengths: ['Format très compact et léger', 'Thermostat électronique plus précis qu’une molette mécanique', 'Double sécurité contre la surchauffe'],
    limits: ['Plus bruyant que la plupart des soufflants récents, même en silencieux', 'Surface conseillée non communiquée', 'L’« économie jusqu’à 50 % » est une allégation du fabricant, sans protocole publié'],
    verdict: [
      { p: 'Prenez-le pour réchauffer un petit bureau, pas pour dormir à côté : la fiche annonce **50 dB(A) même en position silencieuse**. L’[Intense Comfort Aqua](/chauffages-d-appoint/rowenta-intense-comfort-aqua), autre soufflant céramique Rowenta, est annoncé à partir de 29 dB(A).' },
      { p: 'Avec 1,7 kg et une poignée, il passe facilement d’une pièce à l’autre. À 2 000 W pendant une heure, il consomme 2 kWh, soit environ 0,40 €. La marque ne donne pas de surface conseillée : réservez-le à une petite pièce et coupez-le en partant.' }
    ]
  },
  {
    slug: 'rowenta-vectissimo', updatedAt: '2026-12-19', category: 'chauffage', brand: 'Rowenta', model: 'Vectissimo CO3035F1', name: 'Rowenta Vectissimo Turbo', asin: 'B008P6YDN6',
    seoTitle: 'Rowenta Vectissimo Turbo : convecteur 2 400 W jusqu’à 25 m²',
    type: 'Convecteur avec turbo',
    bestFor: 'Pour chauffer jusqu’à 25 m² avec un mode turbo qui accélère la montée en température.',
    keySpecs: [['Puissance', '1 200 / 2 400 W'], ['Surface annoncée', '25 m²'], ['Thermostat', 'Mécanique'], ['Poids', '4,3 kg']],
    table: { type: 'Convecteur', power: '2 400 W', surface: '25 m²', thermostat: 'Mécanique' },
    specs: [['Technologie', 'Convecteur mobile avec turbo ventilé'], ['Puissance', '1 200 W / 2 400 W'], ['Surface annoncée', '25 m²'], ['Thermostat', 'Mécanique, position antigel'], ['Programmation', 'Non'], ['Poids', '4,3 kg'], ['Garantie', '1 an selon la fiche']],
    strengths: ['Puissance élevée pour monter vite en température', 'Fonctionne silencieusement sans le turbo', 'Simple : pas d’électronique à configurer'],
    limits: ['Thermostat mécanique : régulation moins fine', 'Sécurité surchauffe et antichute non mentionnées sur la fiche', '2 400 W : vérifier que le circuit électrique le supporte avec les autres appareils'],
    verdict: [
      { p: 'Un convecteur classique et robuste. Il convient à une pièce d’appoint chauffée plusieurs heures, sans recherche de régulation fine.' },
      { p: 'Son atout est la **fonction turbo** : le ventilateur accélère la montée en température d’une pièce froide, puis on peut revenir à la convection silencieuse. Avec 2 400 W au maximum, c’est l’appareil le plus puissant de la sélection après le bain d’huile De’Longhi : il absorbe à lui seul une bonne part d’un circuit de prises de 16 A. Branchez-le seul sur une prise murale, câble déroulé.' },
      { p: 'Le thermostat mécanique se règle à la molette, sans affichage de température : comptez quelques essais pour trouver la position qui donne environ 19 °C dans votre pièce. La position antigel le rend utile dans une pièce peu occupée (atelier, cellier) pour éviter le gel.' }
    ]
  },
  {
    slug: 'delonghi-radia-s-easytronic', updatedAt: '2026-12-19', category: 'chauffage', brand: 'De’Longhi', model: 'RadiaS Easytronic TRRS1225', name: 'De’Longhi RadiaS Easytronic', asin: 'B0DKC85RYT',
    seoTitle: 'De’Longhi RadiaS Easytronic : bain d’huile pour la soirée',
    type: 'Bain d’huile',
    bestFor: 'Pour un séjour ou une grande chambre : chaleur douce et durable, thermostat électronique, 12 éléments.',
    keySpecs: [['Puissance', '2 500 W'], ['Volume annoncé', '75 m³ (≈ 30 m²)'], ['Thermostat', 'Électronique'], ['Poids', '15,7 kg']],
    table: { type: 'Bain d’huile', power: '2 500 W', surface: '≈ 30 m²', thermostat: 'Électronique' },
    specs: [['Technologie', 'Radiateur à bain d’huile, 12 éléments'], ['Puissance', '2 500 W'], ['Volume annoncé', '75 m³ (≈ 30 m² sous 2,5 m de plafond)'], ['Thermostat', 'Électronique Easytronic, 12 températures, 3 zones'], ['Sécurité', 'Thermostat de sécurité, fonction antigel'], ['Poids', '15,7 kg'], ['Mobilité', 'Roulettes pliantes intégrées']],
    strengths: ['Chaleur douce qui continue après l’arrêt grâce à l’huile', 'Silencieux : aucun ventilateur', 'Régulation électronique précise'],
    limits: ['Lourd (15,7 kg) et lent à chauffer', 'Paliers de puissance non indiqués sur la fiche', 'Puissance élevée à surveiller sur la facture si utilisé longtemps'],
    verdict: [
      { p: 'Le choix « confort » de la sélection pour une grande pièce occupée toute la soirée. Il met du temps à chauffer mais la chaleur est stable et silencieuse.' },
      { p: 'Le principe du **bain d’huile** : les résistances chauffent une huile scellée dans les 12 éléments, qui restitue la chaleur par rayonnement et convection, et continue de chauffer quelques dizaines de minutes après la coupure. C’est l’inverse d’un soufflant : lent à démarrer, mais sans souffle d’air ni bruit de ventilateur, ce qui convient à une chambre.' },
      { p: 'Le thermostat électronique Easytronic propose 12 températures réparties en trois zones de confort, plus précis qu’une molette. Avec 15,7 kg, il se déplace sur ses roulettes mais reste un appareil qu’on installe pour la saison plutôt qu’on promène de pièce en pièce. Allumez-le une demi-heure avant d’occuper la pièce.' }
    ]
  },
  {
    slug: 'taurus-nepal-1500', updatedAt: '2026-12-21', category: 'chauffage', brand: 'Taurus', model: 'Nepal 1500 (TT1503)', name: 'Taurus Nepal 1500', asin: 'B0FV93VKPY',
    seoTitle: 'Taurus Nepal 1500 : radiateur à inertie programmable',
    type: 'Radiateur à inertie',
    bestFor: 'Pour un bureau occupé à heures fixes, avec programmation hebdomadaire et support mural.',
    keySpecs: [['Puissance', '1 500 W'], ['Surface annoncée', '14 à 16 m²'], ['Programmation', 'Hebdomadaire'], ['Poids', '4,85 kg']],
    table: { type: 'Inertie', power: '1 500 W', surface: '14–16 m²', thermostat: 'Électronique, programmable' },
    specs: [['Technologie', 'Inertie, corps acier et éléments aluminium'], ['Puissance', '1 500 W, modulation Triac'], ['Surface annoncée', '14 à 16 m²'], ['Thermostat', 'Électronique 5 à 30 °C, écran LCD'], ['Programmation', 'Minuterie 24 h et programmation hebdomadaire (3 programmes)'], ['Modes', 'Confort, Éco, Hors-gel 7 °C, Nuit'], ['Sécurité', 'Surchauffe, anti-basculement, verrouillage enfant, détection de fenêtre ouverte'], ['Protection', 'IP24'], ['Poids', '4,85 kg'], ['Installation', 'Murale ou sur pieds (support et roulettes fournis)']],
    strengths: ['Programmation complète, rare à ce format', 'Sécurités nombreuses dont le verrouillage enfant', 'Utilisable au mur comme sur roulettes'],
    limits: ['Inertie modérée : ni cœur céramique ni fonte', 'Réservé aux petites pièces', 'Les « 30 % d’économie » sont une allégation du fabricant'],
    verdict: [
      { p: 'C’est le modèle à choisir si vous occupez la même petite pièce **à heures fixes**. Il se programme à la semaine, sans appli, et coupe le chauffage s’il détecte une fenêtre ouverte. Il se fixe au mur ou roule sur ses pieds.' },
      { p: 'Taurus annonce 14 à 16 m² pour 1 500 W. Trois heures à pleine puissance consomment 4,5 kWh, soit environ 0,90 €, et moins dès que le thermostat coupe la résistance. Pour une grande pièce occupée toute la soirée, regardez plutôt le [De’Longhi RadiaS](/chauffages-d-appoint/delonghi-radia-s-easytronic).' }
    ]
  },
  {
    slug: 'klarstein-heatpal', updatedAt: '2026-12-26', category: 'chauffage', brand: 'Klarstein', model: 'HeatPal ACO11-90400', name: 'Klarstein HeatPal (marbre)', asin: 'B07JG98GLC',
    seoTitle: 'Klarstein HeatPal : chauffage infrarouge en marbre, 1 300 W',
    type: 'Panneau infrarouge',
    bestFor: 'Pour chauffer sans ventilateur devant un canapé. Le marbre restitue la chaleur après l’arrêt.',
    keySpecs: [['Puissance', '1 300 W'], ['Surface annoncée', '13 à 30 m² selon la source'], ['Technologie', 'Rayonnant + marbre'], ['Poids', '11,3 kg']],
    table: { type: 'Infrarouge', power: '1 300 W', surface: '30 m² (25 m² au plus sur le site britannique de la marque)', thermostat: 'Oui' },
    specs: [['Technologie', 'Panneau rayonnant infrarouge, accumulation dans une plaque de marbre'], ['Puissance', '1 300 W'], ['Surface annoncée', '30 m² sur la fiche marchande ; 13 à 25 m² sur le site britannique de Klarstein'], ['Thermostat', 'Oui'], ['Sécurité', 'Coupure anti-basculement, protection surchauffe, antigel sous 3 °C'], ['Poids', '11,3 kg'], ['Câble', '1,8 m']],
    strengths: ['Silencieux, chaleur rayonnante ressentie rapidement à proximité', 'Coupure anti-basculement', 'Restitue un peu de chaleur après l’arrêt'],
    limits: ['Surface de 30 m² sur la fiche marchande, 13 à 25 m² sur le site britannique de Klarstein', 'Lourd pour un appareil mobile', 'Les « plus de 90 % de chaleur utilisée » sont une allégation du vendeur'],
    verdict: [
      { p: 'Placez-le face au canapé ou au bureau : le rayonnement chauffe d’abord les personnes et les surfaces qu’il « voit ». Il n’a pas de ventilateur, et la plaque de marbre rend un peu de chaleur après l’arrêt.' },
      { p: 'La fiche marchande annonce 30 m², mais [Klarstein indique 13 à 25 m²](https://www.klarstein.co.uk/Heaters/HeatPal-Marble-Infrared-Heater.html) pour le HeatPal sur son site britannique, dans une pièce bien isolée. À 1 300 W pendant 90 minutes, comptez 1,95 kWh, soit environ 0,39 €. Pour chauffer tout un séjour, un [bain d’huile](/chauffages-d-appoint/delonghi-radia-s-easytronic) convient mieux.' }
    ]
  },

  // ——— Humidificateurs ———
  {
    slug: 'levoit-classic-160', updatedAt: '2026-12-20', category: 'humidificateur', brand: 'Levoit', model: 'Classic 160 (LUH-A251-WEU)', name: 'Levoit Classic 160', asin: 'B0G2LPXFKF',
    seoTitle: 'Levoit Classic 160 ou Dual 200S pour la nuit ?',
    sourceUrl: 'https://levoit.fr/products/levoit-humidificateur-d-air-classic-160', sourceLabel: 'Levoit France, Classic 160', checkedAt: '2026-12-19',
    type: 'Ultrasons, brume froide',
    bestFor: 'Pour une chambre jusqu’à 20 m² si vous préférez régler la brume à la molette, sans application.',
    keySpecs: [['Réservoir', '2,5 L'], ['Surface annoncée', '20 m²'], ['Réglage', 'Manuel'], ['Autonomie', 'Jusqu’à 25 h à faible débit']],
    table: { tech: 'Ultrasons', tank: '2,5 L', surface: '20 m²', noise: '23 dB annoncés, moins de 28 dB selon la fiche', hygro: 'Non indiqué' },
    specs: [['Technologie', 'Ultrasons, brume froide orientable à 360°'], ['Réservoir', '2,5 L, remplissage par le haut'], ['Surface annoncée', '20 m²'], ['Autonomie', 'Jusqu’à 25 h à la vitesse la plus basse'], ['Niveau sonore', '23 dB dans la présentation, moins de 28 dB dans les caractéristiques'], ['Puissance', '17 W'], ['Commande', 'Molette de réglage du débit'], ['Sécurité', 'Arrêt automatique réservoir vide']],
    strengths: ['Remplissage par le haut et buse orientable sans déplacer le réservoir', 'Aucun écran à régler au coucher', 'Arrêt automatique quand le réservoir est vide'],
    limits: ['La molette règle le débit, sans consigne d’humidité', 'L’autonomie diminue si vous augmentez le débit', 'Une eau calcaire peut laisser un dépôt blanc'],
    verdict: [
      { p: 'Si vous humidifiez la chambre avant de vous coucher, la molette suffit. Retirez le couvercle, remplissez les 2,5 L par le haut et orientez la buse. Les [25 heures annoncées par Levoit](https://levoit.fr/products/levoit-humidificateur-d-air-classic-160) correspondent au débit le plus faible.' },
      { p: 'Le Classic s’arrête quand le réservoir est vide. Pour qu’il ralentisse ou s’arrête selon l’humidité de la chambre, choisissez plutôt le [Dual 200S](/humidificateurs/levoit-dual-200s). Avec le Classic, contrôlez [le taux d’humidité](/guides/taux-humidite-ideal-maison) au réveil avant d’augmenter le débit la nuit suivante.' }
    ]
  },
  {
    slug: 'levoit-dual-200s', updatedAt: '2026-12-20', category: 'humidificateur', brand: 'Levoit', model: 'Dual 200S (LUH-D302S-WEU)', name: 'Levoit Dual 200S', asin: 'B0DQP1G2B2',
    type: 'Ultrasons, brume froide',
    bestFor: 'Pour une chambre ou un bureau : capteur d’humidité, mode automatique et pilotage depuis le téléphone.',
    keySpecs: [['Réservoir', '3 L'], ['Surface annoncée', '10 à 27 m²'], ['Bruit selon Levoit', '19 ou 28 dB selon la rubrique'], ['Mode auto', 'Oui (capteur)']],
    table: { tech: 'Ultrasons', tank: '3 L', surface: '10–27 m²', noise: '19 ou 28 dB selon la rubrique', hygro: 'Oui' },
    specs: [['Technologie', 'Ultrasons, brume froide'], ['Réservoir', '3 L'], ['Surface annoncée', '10 à 27 m²'], ['Autonomie', '12 à 25 h'], ['Niveau sonore annoncé', '19 dB dans la présentation, 28 dB dans les caractéristiques'], ['Puissance', '24 W'], ['Hygrostat', 'Capteur intégré, mode automatique'], ['Écran', 'Éclairage désactivable'], ['Connectivité', 'Appli VeSync, Alexa'], ['Consommables', 'Éponges-filtres (2 fournies)']],
    strengths: ['Mode automatique qui régule selon l’humidité mesurée', 'Éclairage désactivable la nuit', 'Pilotage à distance'],
    limits: ['Éponges-filtres à remplacer', 'Ultrasons : préférer une eau peu calcaire', 'Débit non communiqué'],
    seoTitle: 'Levoit Dual 200S : pour une chambre, pas un salon', sourceUrl: 'https://levoit.fr/products/levoit-humidificateur-d-air-dual-200s', sourceLabel: 'Levoit France, Dual 200S', checkedAt: '2026-12-19',
    // FAQ propre à la fiche, en tête de la FAQ générique : répond aux recherches « nuit », « bébé », « chaud ou froid » (Search Console, 12/2026).
    faq: [
      { q: 'Le Levoit Dual 200S est-il assez silencieux pour la nuit ?', a: 'Levoit annonce 19 dB dans la présentation et 28 dB dans les caractéristiques. La marque ne précise pas ce qui explique cet écart. L’écran peut s’éteindre, mais rien ne garantit un fonctionnement à 19 dB toute la nuit.' },
      { q: 'Peut-on utiliser le Levoit Dual 200S dans une chambre de bébé ?', a: 'Il produit une brume froide : l’eau n’est pas chauffée, alors que l’agence américaine de l’environnement (EPA) demande de garder les humidificateurs à vapeur hors de portée des enfants, la vapeur pouvant brûler. En contrepartie, un appareil à ultrasons disperse dans l’air ce que contient l’eau : l’EPA conseille de l’eau distillée, de vider le réservoir chaque jour et de nettoyer l’appareil tous les trois jours. Placez-le hors de portée, visez moins de 50 % d’humidité et, pour un nourrisson, demandez l’avis de votre pédiatre.' },
      { q: 'Le Levoit Dual 200S fait-il de la brume chaude ou froide ?', a: 'Froide uniquement : c’est un modèle à ultrasons. Pour de la vapeur chaude (eau bouillie, donc plus hygiénique, mais consommation électrique nettement plus élevée), voyez le Boneco S250 de notre sélection.' }
    ],
    verdict: [
      { p: 'Dans une chambre, le mode automatique ajuste la brume selon le taux choisi. Vérifiez le résultat avec un hygromètre loin de la buse, surtout si les vitres restent froides. Pour le bruit, [Levoit](https://levoit.fr/products/levoit-humidificateur-d-air-dual-200s) indique 19 dB dans sa présentation et 28 dB dans ses caractéristiques, sans préciser les conditions de chaque mesure.' },
      { p: 'Si vous réglez la brume à la main avant de vous coucher, la molette du [Classic 160](/humidificateurs/levoit-classic-160) peut suffire. Pour un séjour, Levoit indique jusqu’à 27 m² pour le Dual, sans préciser le débit sur la fiche consultée. Le [Philips HU2510](/humidificateurs/philips-humidificateur-2000-hu2510) annonce jusqu’à 190 ml/h.' },
      { p: 'Avec une eau calcaire, les ultrasons peuvent laisser une poussière blanche sur les meubles. Prévoyez de l’eau peu minéralisée et le remplacement des éponges-filtres. Le rythme de nettoyage est dans notre guide [entretenir un humidificateur](/guides/entretenir-humidificateur).' }
    ]
  },
  {
    slug: 'philips-humidificateur-2000-hu2510', updatedAt: '2026-12-20', category: 'humidificateur', brand: 'Philips', model: 'HU2510/10 (Série 2000)', name: 'Philips HU2510', asin: 'B09ZBJ4HWL',
    seoTitle: 'Philips HU2510/10 et eau calcaire, que vaut NanoCloud ?',
    sourceUrl: 'https://www.philips.fr/c-p/HU2510_10/air-humidifier-2000-series', sourceLabel: 'Philips France, HU2510/10', checkedAt: '2026-12-19',
    type: 'Évaporation',
    bestFor: 'Si votre eau est calcaire, la mèche NanoCloud limite les dépôts blancs sur les meubles.',
    keySpecs: [['Débit', '190 ml/h'], ['Surface annoncée', '31 m²'], ['Réservoir', '2 L'], ['Bruit annoncé', '32 dB(A)']],
    table: { tech: 'Évaporation', tank: '2 L', surface: '31 m²', noise: '32 dB(A)', hygro: 'Non indiqué' },
    specs: [['Technologie', 'Évaporation (NanoCloud)'], ['Débit', '190 ml/h'], ['Réservoir', '2 L'], ['Surface annoncée', '31 m²'], ['Autonomie', '10,5 h'], ['Niveau sonore annoncé', '32 dB(A), mesure du fabricant'], ['Puissance', '11 W'], ['Sécurité', 'Arrêt automatique réservoir vide'], ['Consommables', 'Mèche d’humidification FY1190/30']],
    strengths: ['L’eau s’évapore sans projection de gouttelettes chargées en minéraux', 'Débit maximal publié de 190 ml/h', 'Arrêt quand le réservoir est vide'],
    limits: ['Il faut entretenir la mèche et prévoir le coût du filtre FY1190/30', 'Réservoir de 2 L', 'Aucun réglage de taux cible indiqué'],
    verdict: [
      { p: 'Si vous retrouvez de la poudre blanche sur la table de chevet avec un appareil à ultrasons, le HU2510/10 résout ce problème en faisant passer l’air à travers une mèche humide. Le calcaire reste dans l’appareil. Vérifiez le prix du [filtre FY1190/30 indiqué par Philips](https://www.philips.fr/c-p/HU2510_10/air-humidifier-2000-series/aide) avant l’achat.' },
      { p: '[Philips annonce jusqu’à 190 ml/h pour 31 m²](https://www.philips.fr/c-p/HU2510_10/air-humidifier-2000-series). À ce débit, les 2 L donnent environ 10 h 30 d’autonomie théorique. Le débit réel varie avec l’humidité de la pièce.' },
      { p: 'Si vous voulez surtout fixer un taux pour la nuit, le [Levoit Dual 200S](/humidificateurs/levoit-dual-200s) possède un capteur. Avec ses ultrasons, prévoyez de l’eau peu minéralisée pour limiter les dépôts.' }
    ]
  },
  {
    slug: 'stadler-form-oskar', updatedAt: '2026-12-21', category: 'humidificateur', brand: 'Stadler Form', model: 'Oskar O-020', name: 'Stadler Form Oskar', asin: 'B002WGLQS0',
    seoTitle: 'Stadler Form Oskar : évaporation pour un grand séjour',
    sourceUrl: 'https://cdn.migros.ch/documents/e0967e70a4271f5037b9e510cf9da8ca344d7bea/fiche-de-donnees-du-produit.pdf', sourceLabel: 'brochure Stadler Form Oskar (PDF hébergé par Migros) et fiche Amazon.fr consultée le 27 novembre', checkedAt: '2026-12-21',
    type: 'Évaporation',
    bestFor: 'Pour un séjour jusqu’à 50 m² : évaporation avec hygrostat intégré et mode nuit.',
    keySpecs: [['Surface annoncée', '50 m²'], ['Réservoir', '3,5 L'], ['Hygrostat', 'Intégré'], ['Débit annoncé', '370 g/h max.']],
    table: { tech: 'Évaporation', tank: '3,5 L', surface: '50 m²', noise: '26–39 dB(A)', hygro: 'Oui' },
    specs: [['Technologie', 'Évaporation'], ['Réservoir', '3,5 L, remplissage possible en marche'], ['Surface annoncée', '50 m²'], ['Débit annoncé', '370 g/h au maximum'], ['Niveau sonore annoncé', '26 à 39 dB(A)'], ['Hygrostat', 'Intégré'], ['Puissance', '6 à 18 W'], ['Poids', '3,1 kg'], ['Confort', 'Mode nuit, LED à intensité réglable'], ['Entretien', 'Rappel de changement de filtre ; 2 filtres et Hygiene Tabs fournis'], ['Sécurité', 'Arrêt automatique réservoir vide']],
    strengths: ['Hygrostat intégré : il vise un taux plutôt que de tourner en continu', 'Grande surface annoncée pour un évaporatif', 'Pas de poussière blanche'],
    limits: ['Filtres à racheter', 'Jusqu’à 39 dB(A) à la vitesse rapide', 'Design ancien, modèle commercialisé depuis longtemps'],
    verdict: [
      { p: 'Pour un séjour, l’Oskar évapore [jusqu’à 370 g d’eau par heure selon Stadler Form](https://cdn.migros.ch/documents/e0967e70a4271f5037b9e510cf9da8ca344d7bea/fiche-de-donnees-du-produit.pdf), contre 190 ml/h pour le [Philips HU2510](/humidificateurs/philips-humidificateur-2000-hu2510). Son hygrostat l’arrête au taux choisi. L’évaporation ne projette pas de poussière blanche.' },
      { p: 'Au débit maximal, les 3,5 L durent environ 9 h 30, et vous pouvez remplir le réservoir pendant la marche. À 18 W, huit heures coûtent environ 0,03 €. Le bruit annoncé va de 26 à 39 dB(A) : dans une chambre, gardez la vitesse lente. Prévoyez le remplacement régulier des filtres.' }
    ]
  },
  {
    slug: 'levoit-oasismist-lv450s', updatedAt: '2026-12-21', category: 'humidificateur', brand: 'Levoit', model: 'LV450S OasisMist (LUH-O451S-WEU)', name: 'Levoit OasisMist LV450S', asin: 'B0FZK91FS5',
    seoTitle: 'Levoit OasisMist LV450S : brume chaude ou froide pour 40 m²',
    sourceUrl: 'https://levoit.fr/products/levoit-humidificateur-d-air-oasismist-450s', sourceLabel: 'Levoit France, OasisMist 450S, et fiche Amazon.fr consultée le 27 novembre', checkedAt: '2026-12-21',
    type: 'Ultrasons, brume froide ou chaude',
    bestFor: 'Pour un séjour jusqu’à 40 m², avec réservoir de 4,5 L et débit annoncé de 550 ml/h.',
    keySpecs: [['Débit', '550 ml/h'], ['Surface annoncée', '40 m²'], ['Réservoir', '4,5 L'], ['Bruit annoncé', '26 dB']],
    table: { tech: 'Ultrasons (froid/chaud)', tank: '4,5 L', surface: '40 m²', noise: '26 dB', hygro: 'Non précisé' },
    specs: [['Technologie', 'Ultrasons, brume froide ou chaude'], ['Débit', '550 ml/h'], ['Réservoir', '4,5 L'], ['Surface annoncée', '40 m²'], ['Autonomie', 'Jusqu’à 45 h (brume froide, débit minimal)'], ['Niveau sonore annoncé', '26 dB'], ['Puissance', '280 W (vraisemblablement en brume chaude)'], ['Connectivité', 'Appli VeSync'], ['Consommables', 'Cartouche de déminéralisation']],
    strengths: ['Débit le plus élevé de la sélection', 'Grand réservoir, peu de remplissages', 'Brume chaude possible'],
    limits: ['Consommation bien plus élevée en brume chaude', 'Cartouche à prévoir', 'Présence d’un capteur d’humidité non confirmée sur la fiche'],
    verdict: [
      { p: 'C’est le débit le plus élevé de notre sélection : [550 ml/h selon Levoit](https://levoit.fr/products/levoit-humidificateur-d-air-oasismist-450s). À ce rythme, les 4,5 L durent environ 8 heures. Les 45 heures annoncées correspondent à la brume faible.' },
      { p: 'La brume chaude coûte plus cher : à 280 W, huit heures consomment 2,24 kWh, soit environ 0,45 €. Comme il s’agit d’ultrasons, une eau calcaire peut laisser un dépôt blanc. Levoit réserve les huiles essentielles au tampon prévu, jamais au réservoir. Pour une seule chambre, le [Dual 200S](/humidificateurs/levoit-dual-200s) suffit.' }
    ]
  },
  {
    slug: 'boneco-s250', updatedAt: '2026-12-26', unavailable: true, // retire le bouton Amazon ; à enlever au retour en stock
    category: 'humidificateur', brand: 'Boneco', model: 'S250 (réf. 44901)', name: 'Boneco S250', asin: 'B077SVZCQT',
    seoTitle: 'Boneco S250 : humidificateur à vapeur, sans filtre',
    type: 'Vapeur chaude',
    bestFor: 'Pour une humidification hygiénique : l’eau est portée à ébullition, sans filtre ni poussière blanche.',
    keySpecs: [['Débit', '300 g/h'], ['Surface', '≈ 40 m²'], ['Réservoir', '3 L'], ['Puissance', '145 / 285 W']],
    table: { tech: 'Vapeur', tank: '3 L', surface: '≈ 40 m²', noise: '< 42 dB', hygro: 'Oui' },
    specs: [['Technologie', 'Vaporisateur (eau portée à ébullition)'], ['Débit', '300 g/h (manuel Boneco)'], ['Réservoir', '3 L'], ['Surface', '≈ 40 m² (430 ft² sur la fiche)'], ['Niveau sonore', 'Moins de 42 dB (manuel Boneco)'], ['Puissance', '145 W / 285 W (manuel Boneco)'], ['Hygrostat', 'Contrôle d’humidité réglable, arrêt automatique'], ['Filtre', 'Aucun'], ['Entretien', 'Détartrage régulier']],
    strengths: ['Vapeur sans bactéries ni poussière blanche', 'Aucun consommable filtrant', 'Régulation de l’humidité'],
    limits: ['Consommation électrique nettement plus élevée qu’un ultrasons', 'Plus bruyant (ébullition)', 'Vapeur chaude : à éloigner des enfants'],
    verdict: [
      { p: '**Indisponible sur Amazon au 26 décembre 2026.** Pour un séjour, le [Stadler Form Oskar](/humidificateurs/stadler-form-oskar) humidifie aussi sans poussière blanche. Il fonctionne par évaporation, sans faire bouillir l’eau, et ses filtres sont à remplacer.' },
      { p: 'Choisissez-le si l’hygiène passe avant la consommation : l’eau est portée à ébullition, sans filtre à racheter ni poussière blanche. Le calcaire reste dans l’appareil, qu’il faut donc détartrer régulièrement.' },
      { p: 'À 300 g/h, les 3 L durent environ 10 heures. À 285 W, huit heures consomment 2,28 kWh, soit environ 0,46 €, contre 0,03 € pour l’[Oskar](/humidificateurs/stadler-form-oskar) à évaporation. La vapeur est chaude : gardez l’appareil hors de portée des enfants. Le manuel annonce moins de 42 dB, ce qui peut gêner un dormeur sensible.' }
    ],
    sourceUrl: 'https://manualslib.es/manual/704471/Boneco-S250.html?page=4', sourceLabel: 'manuel Boneco S250 et fiche Amazon.fr'
  },

  // ——— Purificateurs d'air ———
  {
    slug: 'levoit-core-300s', updatedAt: '2026-12-21', category: 'purificateur', brand: 'Levoit', model: 'Core 300S', name: 'Levoit Core 300S', asin: 'B0FDL66FYH',
    seoTitle: 'Levoit Core 300S : 19 m² conseillés, pas 50',
    sourceUrl: 'https://levoit.fr/products/levoit-purificateur-d-air-core-300s', sourceLabel: 'Levoit France, Core 300S, et fiche Amazon.fr consultée le 27 novembre', checkedAt: '2026-12-21',
    type: 'HEPA connecté',
    bestFor: 'Pour une chambre : capteur PM2.5, mode automatique et pilotage depuis le téléphone.',
    keySpecs: [['CADR', '240 m³/h'], ['Capteur', 'PM2.5 laser'], ['Bruit mini', '22 à 25 dB'], ['Conso. mini', '7 W']],
    table: { cadr: '240 m³/h', surface: '≈ 19 m² *', filter: 'HEPA', noise: '22–25 dB' },
    specs: [['Filtration', 'HEPA (classe non précisée sur la fiche)'], ['CADR particules', '240 m³/h'], ['Surface annoncée', '50 m² (renouvellement lent, voir guide)'], ['Capteur', 'PM2.5 laser, mode automatique'], ['Niveau sonore', '22 dB (titre) / 25 dB (tableau)'], ['Consommation', '7 W au minimum, 23 W selon Levoit France'], ['Connectivité', 'Appli VeSync, Alexa, Google Assistant'], ['Filtre de rechange', 'Core 300-RF, tous les 6 à 8 mois selon Levoit']],
    strengths: ['Mode automatique piloté par un vrai capteur de particules', 'Très discret au ralenti', 'Écosystème d’appli complet'],
    limits: ['La surface de 50 m² suppose un brassage lent : comptez plutôt une chambre', 'Classe HEPA non précisée', 'Deux valeurs de bruit différentes sur la fiche'],
    verdict: [
      { p: 'Prévoyez-le pour une chambre. La fiche marchande annonce 50 m², mais [Levoit parle de 20 m² purifiés en 12 minutes](https://levoit.fr/products/levoit-purificateur-d-air-core-300s) avec 240 m³/h. C’est proche des **19 m²** que donne [la règle du CADR](/guides/quel-purificateur-d-air-choisir), avec cinq renouvellements d’air par heure.' },
      { p: 'Son capteur de particules règle la vitesse et l’appli VeSync permet de le piloter à distance. À 23 W en continu, un mois coûte environ 3,31 €. Levoit conseille de [changer le filtre tous les 6 à 8 mois](https://levoit.fr/products/levoit-filtre-purificateur-d-air-core-300-et-core-300s). Sans appli, le [Coway Airmega 100](/purificateurs-d-air/coway-airmega-100) est une alternative.' }
    ]
  },
  {
    slug: 'philips-purificateur-900-ac0950', updatedAt: '2026-12-21', category: 'purificateur', brand: 'Philips', model: 'Série 900 AC0950/10', name: 'Philips Purificateur 900', asin: 'B0DJPC37LR',
    seoTitle: 'Philips Purificateur 900 : 20 m² conseillés, pas 65',
    sourceUrl: 'https://www.philips.co.uk/c-p/AC0950_10/pureprotect-mini-900-series', sourceLabel: 'Philips, AC0950/10 (page britannique), et fiche Amazon.fr consultée le 27 novembre', checkedAt: '2026-12-21',
    type: 'HEPA + charbon actif',
    bestFor: 'Pour une chambre ou un bureau : très silencieux au ralenti, filtre HEPA avec couche de charbon actif.',
    keySpecs: [['CADR', '250 m³/h'], ['Bruit mini', '20,5 dB'], ['Filtre', 'HEPA + charbon'], ['Conso. max', '23 W']],
    table: { cadr: '250 m³/h', surface: '≈ 20 m² *', filter: 'HEPA + charbon', noise: '20,5 dB' },
    specs: [['Filtration', 'HEPA NanoProtect 3 couches + charbon actif'], ['CADR particules', '250 m³/h'], ['Surface annoncée', '65 m²'], ['Capteur', 'PM2.5'], ['Niveau sonore mini', '20,5 dB à 1,5 m (pression acoustique)'], ['Consommation maximale', '23 W (21 W dans le tableau)'], ['Connectivité', 'Appli Air+'], ['Filtre de rechange', 'FY0910, environ 12 mois'], ['Certification', 'ECARF']],
    strengths: ['Très discret en mode nuit : 20,5 dB annoncés à 1,5 m', 'Charbon actif pour les odeurs', 'Indicateur de remplacement du filtre'],
    limits: ['Surface annoncée très optimiste au regard du CADR', 'Filtre à racheter chaque année environ'],
    verdict: [
      { p: 'Philips annonce 65 m², mais la marque précise aussi qu’il traite [20 m² en moins de 12 minutes](https://www.philips.co.uk/c-p/AC0950_10/pureprotect-mini-900-series) avec 250 m³/h. Pour cinq renouvellements d’air par heure, retenez **20 m²** : une chambre ou un bureau, pas un grand séjour.' },
      { p: 'En mode nuit, Philips annonce 20,5 dB, mesurés à 1,5 m, et l’écran s’assombrit. À 23 W en continu, un mois coûte environ 3,31 €. Le filtre FY0910 dure jusqu’à un an. Si vous ne voulez pas d’appli, regardez le [Coway Airmega 100](/purificateurs-d-air/coway-airmega-100).' }
    ]
  },
  {
    slug: 'coway-airmega-100', updatedAt: '2026-12-21', category: 'purificateur', brand: 'Coway', model: 'Airmega 100', name: 'Coway Airmega 100', asin: 'B0CRDT4F7F',
    seoTitle: 'Coway Airmega 100 : purificateur de chambre sans appli',
    type: 'HEPA sans appli',
    bestFor: 'Pour qui ne veut ni appli ni compte : mode auto, anneau lumineux de qualité d’air, très silencieux.',
    keySpecs: [['CADR', '244 m³/h'], ['Bruit mini', '19,8 dB'], ['Filtre', 'HEPA + charbon'], ['Appli', 'Aucune']],
    table: { cadr: '244 m³/h', surface: '≈ 19 m² *', filter: 'HEPA + charbon', noise: '19,8 dB' },
    specs: [['Filtration', 'Préfiltre + HEPA + filtre désodorisant au charbon actif'], ['CADR particules', '244 m³/h'], ['Surface annoncée', '51 m² (en 30 min) ; 63 m² dans le tableau'], ['Capteur', 'Qualité de l’air (PM2.5 selon la fiche américaine de Coway), mode auto'], ['Niveau sonore mini', '19,8 dB'], ['Consommation', '25 W'], ['Connectivité', 'Aucune (fonctionne sans Wi-Fi ni compte)'], ['Filtre', 'Environ 12 mois'], ['Certifications', 'ECARF, Quiet Mark']],
    strengths: ['Aucune appli ni compte à créer', 'Très discret au ralenti', 'Indicateur lumineux lisible'],
    limits: ['Pas de pilotage à distance', 'Surfaces contradictoires : 51 ou 63 m² sur la fiche marchande', 'Débit plus faible sur la fiche américaine de Coway'],
    verdict: [
      { p: 'Choisissez-le si vous voulez un mode automatique **sans Wi-Fi ni compte**. Un anneau lumineux indique la qualité de l’air. Ses 19,8 dB au ralenti sont la valeur la plus basse annoncée parmi nos purificateurs, mais les marques ne mesurent pas toutes le bruit de la même façon.' },
      { p: 'La fiche marchande annonce 244 m³/h, soit environ 19 m² avec cinq renouvellements d’air par heure. La [fiche américaine de Coway](https://www.sylvane.com/cdn/shop/files/spec-sheet-coway-airmega-100-hepa-air-purifier.pdf) est plus prudente : 16 m² pour 4,8 renouvellements. Retenez donc une chambre de **16 à 19 m²**. À 25 W en continu, un mois coûte environ 3,60 €, et le filtre se change chaque année. Pour un pilotage à distance, voyez le [Levoit Core 300S](/purificateurs-d-air/levoit-core-300s).' }
    ]
  },
  {
    slug: 'xiaomi-smart-air-purifier-4-lite', updatedAt: '2026-12-21', category: 'purificateur', brand: 'Xiaomi', model: 'Smart Air Purifier 4 Lite', name: 'Xiaomi Smart Air Purifier 4 Lite', asin: 'B09QX6JN98',
    seoTitle: 'Xiaomi Air Purifier 4 Lite : assez silencieux pour dormir ?',
    sourceUrl: 'https://www.mi.com/fr/product/xiaomi-smart-air-purifier-4-lite/specs/', sourceLabel: 'Xiaomi France, Smart Air Purifier 4 Lite, et fiche Amazon.fr consultée le 27 novembre', checkedAt: '2026-12-21',
    type: 'HEPA H13 + charbon',
    bestFor: 'Pour un séjour, avec un débit d’air purifié de 360 m³/h et un capteur de particules fines.',
    keySpecs: [['CADR', '360 m³/h'], ['Filtre', 'HEPA H13 3-en-1'], ['Bruit', '33,4 à 61 dB'], ['Conso. max', '33 W']],
    table: { cadr: '360 m³/h', surface: '≈ 29 m² *', filter: 'H13 + charbon', noise: '33,4 dB' },
    specs: [['Filtration', '3-en-1 : préfiltre + HEPA H13 + charbon actif'], ['CADR particules', '360 m³/h'], ['CADR formaldéhyde', '120 m³/h'], ['Surface annoncée', '25 à 43 m²'], ['Poids', '4,8 kg'], ['Capteurs', 'PM2.5 laser, température, humidité'], ['Niveau sonore', '33,4 dB (mini) à 61 dB (maxi)'], ['Consommation', '33 W'], ['Connectivité', 'Appli Xiaomi Home, Alexa, Google'], ['Filtre', '6 à 12 mois'], ['Certification', 'TÜV Rheinland Allergy Care']],
    strengths: ['Bon CADR pour une pièce de vie', 'Filtre H13 clairement indiqué', 'Capteurs complets'],
    limits: ['Plus bruyant au ralenti que les modèles de chambre', 'Filtre à remplacer assez souvent', 'Dépend de l’appli Xiaomi pour les réglages avancés'],
    verdict: [
      { p: 'Pour dormir, il y a plus discret : [Xiaomi annonce 33,4 dB(A) en mode nuit](https://www.mi.com/fr/product/xiaomi-smart-air-purifier-4-lite/), contre 20,5 dB pour le [Philips 900](/purificateurs-d-air/philips-purificateur-900-ac0950). Il est plus à sa place dans un séjour, où son débit de 360 m³/h fait la différence.' },
      { p: '[Xiaomi indique 25 à 43 m²](https://www.mi.com/fr/product/xiaomi-smart-air-purifier-4-lite/specs/). Pour cinq renouvellements d’air par heure, comptez plutôt **29 m²**. À 33 W en continu, un mois coûte environ 4,75 €, sans compter le filtre, à changer tous les 6 à 12 mois. Au-delà de 30 m², regardez le [4 Pro](/purificateurs-d-air/xiaomi-smart-air-purifier-4-pro).' }
    ]
  },
  {
    slug: 'winix-zero', updatedAt: '2026-12-21', category: 'purificateur', brand: 'Winix', model: 'Zero (AZBU330-HWE)', name: 'Winix Zero', asin: 'B07JDQNWLG',
    seoTitle: 'Winix Zero : purificateur sans appli pour 31 m²',
    sourceUrl: 'https://cdn.shopify.com/s/files/1/0037/4456/3266/files/Winix_Zero_Data_Sheet.pdf', sourceLabel: 'fiche technique Winix Zero (PDF, 2021) et fiche Amazon.fr consultée le 27 novembre', checkedAt: '2026-12-21',
    type: 'HEPA H13 + charbon',
    bestFor: 'Pour un grand séjour : CADR de 390 m³/h, filtration H13 avec préfiltre lavable, sans appli.',
    keySpecs: [['CADR', '390 m³/h'], ['Filtre', 'HEPA H13 + charbon'], ['Bruit mini', '27,4 dB'], ['Conso. max', '55 W']],
    table: { cadr: '390 m³/h', surface: '≈ 31 m² *', filter: 'H13 + charbon', noise: '27,4 dB' },
    specs: [['Filtration', 'Préfiltre lavable + charbon actif + HEPA H13'], ['CADR particules', '390 m³/h'], ['Surface annoncée', '99 m²'], ['Débit par vitesse', '60 / 120 / 156 / 310 / 390 m³/h'], ['Capteur', 'PM2.5, mode auto'], ['Vitesses', '5 dont veille'], ['Bruit par vitesse', '27,4 / 31,6 / 35,6 / 48,8 / 50,6 dB'], ['Consommation', '3 à 55 W selon Winix ; 70 W sur la fiche marchande'], ['Poids', '7 kg'], ['Connectivité', 'Aucune (commande tactile)'], ['Option', 'Module PlasmaWave']],
    strengths: ['Gros débit pour les grandes pièces', 'Préfiltre lavable qui prolonge le filtre principal', 'Pas d’appli nécessaire'],
    limits: ['Débit réduit à 60 m³/h en mode nuit', 'Encombrant : 60 cm de haut et 7 kg', 'La surface de 99 m² suppose un brassage très lent'],
    verdict: [
      { p: 'Les 390 m³/h ne valent qu’à la vitesse maximale, à 50,6 dB. En mode nuit, le bruit descend à 27,4 dB, mais [le débit tombe à 60 m³/h selon Winix](https://cdn.shopify.com/s/files/1/0037/4456/3266/files/Winix_Zero_Data_Sheet.pdf). Pour cinq renouvellements d’air par heure, cela ne couvre plus que 5 m², contre **31 m²** à fond.' },
      { p: 'Dans un séjour, laissez donc le mode automatique accélérer en journée. À 55 W en continu, un mois coûte environ 7,92 €. Winix ajoute un module PlasmaWave : si vous préférez une filtration purement mécanique, vérifiez dans la notice comment le désactiver.' }
    ]
  },
  {
    slug: 'xiaomi-smart-air-purifier-4-pro', updatedAt: '2026-12-21', category: 'purificateur', brand: 'Xiaomi', model: 'Smart Air Purifier 4 Pro (BHR5056EU)', name: 'Xiaomi Smart Air Purifier 4 Pro', asin: 'B09KB7T1VL',
    seoTitle: 'Xiaomi Air Purifier 4 Pro : 500 m³/h pour un séjour de 40 m²',
    sourceUrl: 'https://www.mi.com/fr/product/xiaomi-smart-air-purifier-4-pro/specs/', sourceLabel: 'Xiaomi France, Smart Air Purifier 4 Pro, et fiche Amazon.fr consultée le 27 novembre', checkedAt: '2026-12-21',
    type: 'HEPA + charbon, haut débit',
    bestFor: 'Pour un grand séjour, avec un débit d’air purifié de 500 m³/h et un filtre à charbon.',
    keySpecs: [['CADR', '500 m³/h'], ['Capteurs', 'PM2.5 + PM10'], ['Bruit en mode nuit', '33,7 dB(A)'], ['Conso.', '50 W']],
    table: { cadr: '500 m³/h', surface: '≈ 40 m² *', filter: 'HEPA + charbon', noise: '33,7 dB(A)' },
    specs: [['Filtration', 'Préfiltre + filtre haute efficacité + charbon actif, ioniseur'], ['CADR particules', '500 m³/h'], ['Surface annoncée', '35 à 60 m² selon Xiaomi (104 m² dans les points clés de la fiche marchande)'], ['Capteurs', 'PM2.5 laser et PM10'], ['Niveau sonore', '33,7 dB(A) en mode nuit, 65 dB(A) au maximum, selon Xiaomi'], ['Poids', '6,8 kg'], ['Consommation', '50 W'], ['Connectivité', 'Appli Xiaomi Home'], ['Certification', 'TÜV Allergy Care']],
    strengths: ['Débit le plus élevé de la sélection', 'Capteur PM10 en plus du PM2.5', 'Bonne réactivité en mode auto'],
    limits: ['Bruyant à pleine puissance', 'Classe H13 non précisée sur la fiche française', '33,7 dB(A) en mode nuit : plus bruyant que les modèles de chambre'],
    verdict: [
      { p: 'C’est le purificateur de la sélection à prendre pour un grand séjour. [Xiaomi annonce 500 m³/h et 35 à 60 m²](https://www.mi.com/fr/product/xiaomi-smart-air-purifier-4-pro/specs/). Pour cinq renouvellements d’air par heure, retenez **40 m²**.' },
      { p: 'À fond, il peut atteindre 65 dB(A) : utilisez cette vitesse quand la pièce est vide, puis repassez en automatique. En mode nuit, [Xiaomi annonce 33,7 dB(A)](https://www.mi.com/fr/product/xiaomi-smart-air-purifier-4-pro/), contre 20,5 dB pour le [Philips 900](/purificateurs-d-air/philips-purificateur-900-ac0950) : ce n’est pas le plus adapté à une chambre. À 50 W en continu, un mois coûte environ 7,20 €. Pour une pièce de 30 m² ou moins, le [4 Lite](/purificateurs-d-air/xiaomi-smart-air-purifier-4-lite) suffit.' }
    ]
  },
  // ——— Déshumidificateurs ———
  // * Technologie non écrite par le fabricant ou le vendeur, déduite de la classe de capacité et de poids.
  {
    slug: 'meaco-dd8l-zambezi', updatedAt: '2026-12-20', category: 'deshumidificateur', brand: 'Meaco', model: 'DD8L Zambezi', name: 'Meaco DD8L Zambezi', asin: 'B085D5NZ3T',
    sourceUrl: 'https://eu.meaco.com/fr/collections/deshumidificateurs-pour-le-sechage-du-linge/products/meaco-dd8l-zambezi-luftentfeuchter?variant=37806404731046', sourceLabel: 'Meaco Europe, DD8L Zambezi par vitesse', checkedAt: '2026-12-19',
    seoTitle: 'Meaco DD8L Zambezi : déshumidifier une pièce froide dès 1 °C',
    type: 'Dessiccation',
    bestFor: 'Pour une pièce froide ou peu chauffée (cellier, chambre d’amis, véranda) : fonctionne dès 1 °C et sèche bien le linge.',
    keySpecs: [['Extraction à 20 °C, 60 % HR', '8,3 L/j en vitesse 3'], ['Fonctionne', 'de 1 à 37 °C'], ['Puissance en vitesse 3', '661 W à 20 °C, 60 % HR'], ['Bruit annoncé', 'dès 41 dB']],
    table: { tech: 'Dessiccation', capacity: '8,3 L/j (vitesse 3, 20 °C, 60 % HR)', surface: '42 m²', noise: 'dès 41 dB', tank: '3 L' },
    specs: [['Technologie', 'Dessiccation (adsorption), sans compresseur'], ['Extraction annoncée', '3,9 / 8 / 8,3 L par jour selon la vitesse, à 20 °C et 60 % HR'], ['Plage de fonctionnement', '1 à 37 °C'], ['Pièce conseillée', 'Jusqu’à 42 m²'], ['Réservoir', '3 L, évacuation continue possible (tuyau non fourni)'], ['Hygrostat', 'Réglable de 40 à 70 % HR'], ['Puissance à 20 °C et 60 % HR', '351 / 656 / 661 W aux vitesses 1 / 2 / 3'], ['Niveau sonore annoncé', 'À partir de 41 dB'], ['Poids', '7,8 kg'], ['Autres', 'Ioniseur, mode linge, filtre antibactérien, volet orientable automatique, minuterie'], ['Garantie', '2 ans']],
    strengths: ['Reste efficace dans une pièce froide, là où un compresseur décroche', 'Rejette un air légèrement réchauffé, utile pour sécher le linge', 'Extraction publiée dans des conditions réalistes (20 °C, 60 % HR)'],
    limits: ['En vitesse 3, plus de 5 kWh pour huit heures à 20 °C et 60 % HR', 'Souffle audible, dès 41 dB selon Meaco', 'Pas d’application ni de roulettes'],
    verdict: [
      { p: 'Le choix pour une pièce qui reste fraîche en hiver. Un déshumidificateur à dessiccation ne refroidit pas un circuit frigorifique : il piège l’eau dans une roue absorbante qu’il régénère en la chauffant. Il garde donc son rendement quand la pièce descend sous 15 °C, et l’air qui sort est un peu plus chaud.' },
      { p: 'À 20 °C et 60 % d’humidité, [Meaco détaille l’extraction et la puissance selon la vitesse](https://eu.meaco.com/fr/collections/deshumidificateurs-pour-le-sechage-du-linge/products/meaco-dd8l-zambezi-luftentfeuchter?variant=37806404731046). En vitesse 1, comptez 3,9 L/j pour 351 W. La vitesse 2 monte à 8 L/j pour 656 W et la vitesse 3 à 8,3 L/j pour 661 W. Pour sécher du linge dans un séjour chauffé, [comparez la consommation avec un compresseur](/guides/quel-deshumidificateur-choisir).' }
    ]
  },
  {
    slug: 'delonghi-tasciugo-ariadry-light-dns65', category: 'deshumidificateur', brand: 'De’Longhi', model: 'Tasciugo AriaDry Light DNS65', name: 'De’Longhi Tasciugo AriaDry Light DNS65', asin: 'B07HGC612Y',
    sourceUrl: 'https://www.delonghi.com/fr-fr/p/tasciugo-ariadry-light-dns65-tasciugo-ariadry-light-dehumidifier/DNS65.html?pid=0148112605', sourceLabel: 'De’Longhi France, DNS65, données techniques', checkedAt: '2026-12-19',
    seoTitle: 'De’Longhi DNS65 : sécher le linge dans une pièce fraîche',
    type: 'Dessiccation à la zéolite',
    bestFor: 'Pour sécher du linge en pièce fraîche, avec mode buanderie et puissance de 520 W.',
    keySpecs: [['Extraction', '6 L/24 h à 30 °C, 80 % HR'], ['Puissance', '520 W'], ['Bruit annoncé', '34 dB(A)'], ['Mode linge', 'Oui']],
    table: { tech: 'Dessiccation', capacity: '6 L/j (30 °C, 80 % HR)', surface: '—', noise: '34 dB(A)', tank: '—' },
    specs: [['Technologie', 'Dessiccation à la zéolite (titre de la fiche Amazon), sans compresseur'], ['Extraction annoncée', '6 L par 24 h à 30 °C et 80 % HR'], ['Puissance', '520 W'], ['Niveau sonore annoncé', '34 dB(A), plage non précisée'], ['Hygromètre', 'Électronique, hygrostat réglable'], ['Évacuation', 'Réservoir à accès frontal avec fenêtre de niveau, évacuation continue possible'], ['Autres', 'Ioniseur, filtre antibactérien, mode linge, protection antigel électronique, poignée escamotable'], ['Réservoir, plage de température, surface', 'Non publiés sur la page française']],
    strengths: ['Mode buanderie pour le linge', 'Évacuation continue possible', 'Hygromètre électronique'],
    limits: ['Puissance de 520 W', 'Extraction publiée pour une pièce chaude et très humide', 'Plage de température absente de la fiche française'],
    verdict: [
      { p: '[De’Longhi annonce 6 L par jour à 30 °C et 80 % d’humidité](https://www.delonghi.com/fr-fr/p/tasciugo-ariadry-light-dns65-tasciugo-ariadry-light-dehumidifier/DNS65.html?pid=0148112605). Pour un cellier à 10 °C, on manque de mesures. Le [Meaco DD8L Zambezi](/deshumidificateurs/meaco-dd8l-zambezi) donne des résultats à cette température.' },
      { p: 'La fiche française indique 34 dB(A) sans détailler les vitesses. Si vous dormez dans la pièce, vérifiez aussi [ce qui change en mode Nuit](/guides/deshumidificateur-silencieux).' }
    ]
  },
  {
    slug: 'bosch-dry-2000', category: 'deshumidificateur', brand: 'Bosch', model: 'Dry 2000', name: 'Bosch Dry 2000', asin: 'B0DLL1T51D',
    seoTitle: 'Bosch Dry 2000 dans une chambre, quel bruit la nuit ?',
    sourceUrl: 'https://www.bosch-homecomfort.com/web-etk/documents/doc?id=174294633#page=144', sourceLabel: 'Notice Bosch 6721889882, p. 136 et 144', checkedAt: '2026-12-19',
    type: 'Compresseur',
    bestFor: 'Pour une chambre jusqu’à 24 m², avec mode Nuit et pression acoustique annoncée de 35 à 38 dB(A).',
    keySpecs: [['À 27 °C et 60 % HR', '7 L/j'], ['À 30 °C et 80 % HR', '12 L/j'], ['Pression acoustique', '35–38 dB(A)'], ['Bac', '2,5 L']],
    table: { tech: 'Compresseur', capacity: '7 L/j (27 °C, 60 % HR)', surface: '24 m²', noise: '35–38 dB(A)', tank: '2,5 L' },
    specs: [['Référence Bosch', '7733703557'], ['Extraction à 27 °C et 60 % HR', '7 L/j'], ['Extraction à 30 °C et 80 % HR', '12 L/j'], ['Pièce conseillée', 'Jusqu’à 24 m²'], ['Modes', 'Auto, Nuit, Linge'], ['Réservoir', '2,5 L, arrêt si plein, évacuation continue possible'], ['Pression acoustique min./max.', '35–38 dB(A)'], ['Puissance absorbée nominale', '178 W'], ['Plage de fonctionnement', '5 à 35 °C'], ['Technologie', 'Compresseur, fluide R290'], ['Dimensions (H × l × P)', '476 × 314 × 230 mm'], ['Poids', '10,7 kg, roulettes et poignée']],
    strengths: ['En mode Nuit, la ventilation ralentit et les voyants de commande s’éteignent', 'Consigne réglable de 40 à 70 %', 'Évacuation continue possible'],
    limits: ['Une fois la consigne atteinte, l’appareil se réveille toutes les 20 minutes pour contrôler l’humidité', 'Bac de 2,5 L', 'Extraction à 20 °C non précisée'],
    verdict: [
      { p: 'Si un changement de bruit vous réveille, faites sécher la chambre avant le coucher. La [notice Bosch, p. 136](https://www.bosch-homecomfort.com/web-etk/documents/doc?id=174294633#page=136) précise que le mode Nuit réduit la ventilation. Une fois la consigne atteinte, un cercle lumineux clignote et le contrôle reprend toutes les 20 minutes. Les 35 à 38 dB(A) indiquent les niveaux minimal et maximal, sans décrire ces reprises.' },
      { p: 'Pour une [pièce jusqu’à 24 m² selon Bosch](https://www.bosch-homecomfort.com/ro/ro/ocs/rezidential/dry-2000-21187472-p/), retenez aussi les conditions de mesure. Le Dry 2000 retire 7 L par jour à 27 °C et 60 % d’humidité, et 12 L à 30 °C et 80 %. Dans une chambre plus fraîche, ces chiffres ne permettent pas de prédire le remplissage du bac.' },
      { p: 'Pour un séjour plus grand, comparez le [Dry 4000](/deshumidificateurs/bosch-dry-4000). Pour dormir à côté de l’appareil, voyez [comment choisir un déshumidificateur silencieux](/guides/deshumidificateur-silencieux).' }
    ]
  },
  {
    slug: 'bosch-dry-4000', category: 'deshumidificateur', brand: 'Bosch', model: 'Dry 4000', name: 'Bosch Dry 4000', asin: 'B0DLL2P9ZQ',
    seoTitle: 'Bosch Dry 4000 ou Dry 2000 pour un séjour ?',
    sourceUrl: 'https://www.bosch-homecomfort.com/web-etk/documents/doc?id=174294633#page=144', sourceLabel: 'Notice Bosch 6721889882, p. 136 et 144', checkedAt: '2026-12-19',
    type: 'Compresseur',
    bestFor: 'Pour un séjour jusqu’à 33 m², avec 2,5 L/j de plus que le Dry 2000 à 27 °C et 60 % d’humidité.',
    keySpecs: [['À 27 °C et 60 % HR', '9,5 L/j'], ['À 30 °C et 80 % HR', '16 L/j'], ['Pression acoustique', '38–40 dB(A)'], ['Bac', '2,5 L']],
    table: { tech: 'Compresseur', capacity: '9,5 L/j (27 °C, 60 % HR)', surface: '33 m²', noise: '38–40 dB(A)', tank: '2,5 L' },
    specs: [['Référence Bosch', '7733703558'], ['Extraction à 27 °C et 60 % HR', '9,5 L/j'], ['Extraction à 30 °C et 80 % HR', '16 L/j'], ['Pièce conseillée', 'Jusqu’à 33 m²'], ['Modes', 'Auto, Nuit, Linge'], ['Réservoir', '2,5 L, arrêt si plein, évacuation continue possible'], ['Pression acoustique min./max.', '38–40 dB(A)'], ['Puissance absorbée nominale', '285 W'], ['Plage de fonctionnement', '5 à 35 °C'], ['Technologie', 'Compresseur, fluide R290'], ['Dimensions (H × l × P)', '476 × 314 × 230 mm'], ['Poids', '11,1 kg, roulettes et poignée']],
    strengths: ['Extraction supérieure au Dry 2000 dans le même gabarit', 'Évacuation continue possible', 'Modes Nuit et Linge'],
    limits: ['Même bac de 2,5 L que le Dry 2000, à vider plus souvent si l’extraction augmente', 'Pression acoustique de 38 à 40 dB(A)', 'Puissance nominale de 285 W contre 178 W pour le Dry 2000'],
    verdict: [
      { p: 'Dans un [séjour jusqu’à 33 m² selon Bosch](https://www.bosch-homecomfort.com/ro/ro/ocs/rezidential/dry-4000-21187473-p/), le Dry 4000 est intéressant si le linge sèche dans la pièce. À 27 °C et 60 % d’humidité, il extrait 9,5 L/j contre 7 L/j pour le [Dry 2000](/deshumidificateurs/bosch-dry-2000). À 30 °C et 80 %, les deux passent à 16 et 12 L/j ([notice, tableau 8](https://www.bosch-homecomfort.com/web-etk/documents/doc?id=174294633#page=144)).' },
      { p: 'Le gain de 2,5 L en 24 heures dans le premier cas correspond à **un bac entier de plus**. Si vous êtes absent la journée, regardez où installer le tuyau d’évacuation. Sinon, l’appareil s’arrête quand le bac est plein. Dans une petite pièce où le bruit compte, le Dry 2000 descend à 35 dB(A) contre 38 pour le 4000.' }
    ]
  },
  {
    slug: 'meaco-arete-two-20l', updatedAt: '2026-12-20', category: 'deshumidificateur', brand: 'Meaco', model: 'MeacoDry Arete Two 20L', name: 'Meaco Arete Two 20L', asin: 'B0D2Q9LBBG',
    seoTitle: 'Meaco Arete Two 20L, combien d’eau à 20 °C ?',
    sourceUrl: 'https://eu.meaco.com/fr/products/meacodry-arete-two-20l-luftentfeuchter-luftreiniger', sourceLabel: 'Meaco Europe, Arete Two 20L', checkedAt: '2026-12-19',
    type: 'Compresseur',
    bestFor: 'Pour le linge en pièce chauffée, Meaco annonce 8,5 L par jour à 20 °C et 60 % d’humidité pour 207 W.',
    keySpecs: [['Extraction', '8,5 L/jour à 20 °C, 60 % HR'], ['Puissance', '207 W à 20 °C'], ['Bruit annoncé', 'dès 38 dB'], ['Réservoir', '4,8 L']],
    table: { tech: 'Compresseur', capacity: '8,5 L/j (20 °C, 60 % HR)', surface: null, noise: 'dès 38 dB', tank: '4,8 L' },
    specs: [['Technologie', 'Compresseur, moteur DC, réfrigérant R290 (65 g)'], ['Extraction à 60 % HR', '3,35 L à 10 °C ; 8,5 L à 20 °C ; 13,9 L à 30 °C, par jour'], ['Extraction à 80 % HR', '5,9 L à 10 °C ; 13,85 L à 20 °C ; 20,45 L à 30 °C, par jour'], ['Puissance', '176 W à 10 °C, 207 W à 20 °C, 255 W à 30 °C (60 % HR)'], ['Plage de fonctionnement', '5 à 35 °C'], ['Logement conseillé', 'Jusqu’à 4 chambres selon Meaco, sans surface en m²'], ['Réservoir', '4,8 L, évacuation continue possible (tuyau non fourni)'], ['Hygrostat', 'Réglable de 40 à 70 % HR'], ['Niveau sonore annoncé', 'À partir de 38 dB'], ['Débit d’air', '150 à 255 m³/h, 3 vitesses'], ['Filtration', 'Filtre à poussière lavable et filtre HEPA H13 inclus'], ['Dimensions (H × L × P)', '620 × 365 × 270 mm'], ['Poids', '15,4 kg, roulettes'], ['Autres', 'Appli Wi-Fi, mode linge, mode nuit, minuterie 1 à 24 h, sécurité enfant'], ['Garantie', '5 ans sur le site Meaco : à vérifier auprès du vendeur Amazon']],
    strengths: ['Réservoir de 4,8 L et évacuation continue possible', 'Extraction documentée à trois températures', 'Mode dédié au linge'],
    limits: ['À 10 °C et 60 % d’humidité, l’extraction tombe à 3,35 L par jour', '15,4 kg à déplacer', 'Surface en m² non précisée'],
    verdict: [
      { p: 'Les « 20 L » supposent un air chaud et humide. [Meaco](https://eu.meaco.com/fr/products/meacodry-arete-two-20l-luftentfeuchter-luftreiniger) mesure 20,45 L par jour à 30 °C et 80 % d’humidité relative, contre 8,5 L à 20 °C et 60 %. À ce second rythme, il faudrait vider le bac de 4,8 L en cours de journée. L’extraction ralentit à mesure que le linge et la pièce sèchent.' },
      { p: '**Dans une buanderie chauffée**, l’Arete retire 8,5 L/j pour 207 W, contre 8,3 L/j pour 661 W en vitesse 3 sur le [DD8L Zambezi](/deshumidificateurs/meaco-dd8l-zambezi), à 20 °C et 60 % d’humidité. Les deux extraient presque autant d’eau, avec une nette différence de consommation.' },
      { p: '**Dans un cellier à 10 °C**, toujours à 60 %, le [Zambezi en vitesse 3](https://eu.meaco.com/fr/collections/deshumidificateurs-pour-le-sechage-du-linge/products/meaco-dd8l-zambezi-luftentfeuchter?variant=37806404731046) retire 7,5 L/j pour 663 W, contre 3,35 L/j pour 176 W sur l’Arete. Si le linge doit sécher vite, le Zambezi extrait davantage d’eau par heure. Pour une petite chambre chauffée, regardez aussi le [Bosch Dry 2000](/deshumidificateurs/bosch-dry-2000).' }
    ]
  }
]

export const products = raw.map(p => ({ sourceUrl: amazon(p.asin).sourceUrl, sourceLabel: amazon(p.asin).sourceLabel, ...p, checkedAt: p.checkedAt ?? checkedAt }))

export const productBySlug = slug => products.find(p => p.slug === slug)
export const productsByCategory = key => products.filter(p => p.category === key)
