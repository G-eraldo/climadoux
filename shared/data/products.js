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
    slug: 'rowenta-intense-comfort-aqua', updatedAt: '2026-12-04', category: 'chauffage', brand: 'Rowenta', model: 'Intense Comfort Aqua SO9350F0', name: 'Rowenta Intense Comfort Aqua', asin: 'B0FGXXCJHM',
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
    slug: 'rowenta-mini-excel-eco-safe', category: 'chauffage', brand: 'Rowenta', model: 'Mini Excel Eco Safe SO9266F0', name: 'Rowenta Mini Excel Eco Safe', asin: 'B09B7NYDJ7',
    type: 'Soufflant céramique compact',
    bestFor: 'Pour un petit bureau ou une chambre d’amis : très compact, avec thermostat électronique et hors-gel.',
    keySpecs: [['Puissance', '1 000 / 2 000 W'], ['Thermostat', 'Électronique'], ['Bruit annoncé', '50 dB(A) en silencieux'], ['Poids', '1,7 kg']],
    table: { type: 'Soufflant céramique', power: '2 000 W', surface: null, thermostat: 'Électronique' },
    specs: [['Technologie', 'Soufflant céramique'], ['Puissance', '1 000 W / 2 000 W'], ['Surface annoncée', 'Non indiquée'], ['Thermostat', 'Électronique'], ['Niveau sonore annoncé', '50 dB(A) en position silencieuse'], ['Poids', '1,7 kg'], ['Sécurité', 'Double sécurité surchauffe avec arrêt automatique'], ['Autres', 'Fonction hors-gel, filtre lavable, poignée']],
    strengths: ['Format très compact et léger', 'Thermostat électronique plus précis qu’une molette mécanique', 'Double sécurité contre la surchauffe'],
    limits: ['Plus bruyant que la plupart des soufflants récents, même en silencieux', 'Surface conseillée non communiquée', 'L’« économie jusqu’à 50 % » est une allégation du fabricant, sans protocole publié'],
    verdict: [{ p: 'Un dépanneur compact et bien sécurisé. Son niveau sonore le réserve plutôt aux pièces où l’on ne dort pas.' }]
  },
  {
    slug: 'rowenta-vectissimo', category: 'chauffage', brand: 'Rowenta', model: 'Vectissimo CO3035F1', name: 'Rowenta Vectissimo Turbo', asin: 'B008P6YDN6',
    type: 'Convecteur avec turbo',
    bestFor: 'Pour une pièce jusqu’à 25 m² à chauffer sur une longue durée, avec une ventilation turbo pour la montée en température.',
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
    slug: 'delonghi-radia-s-easytronic', category: 'chauffage', brand: 'De’Longhi', model: 'RadiaS Easytronic TRRS1225', name: 'De’Longhi RadiaS Easytronic', asin: 'B0DKC85RYT',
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
    slug: 'taurus-nepal-1500', category: 'chauffage', brand: 'Taurus', model: 'Nepal 1500 (TT1503)', name: 'Taurus Nepal 1500', asin: 'B0FV93VKPY',
    type: 'Radiateur à inertie',
    bestFor: 'Pour une petite pièce chauffée régulièrement : programmation hebdomadaire, détection de fenêtre ouverte, fixation murale possible.',
    keySpecs: [['Puissance', '1 500 W'], ['Surface annoncée', '14 à 16 m²'], ['Programmation', 'Hebdomadaire'], ['Poids', '4,85 kg']],
    table: { type: 'Inertie', power: '1 500 W', surface: '14–16 m²', thermostat: 'Électronique, programmable' },
    specs: [['Technologie', 'Inertie, corps acier et éléments aluminium'], ['Puissance', '1 500 W, modulation Triac'], ['Surface annoncée', '14 à 16 m²'], ['Thermostat', 'Électronique 5 à 30 °C, écran LCD'], ['Programmation', 'Minuterie 24 h et programmation hebdomadaire (3 programmes)'], ['Modes', 'Confort, Éco, Hors-gel 7 °C, Nuit'], ['Sécurité', 'Surchauffe, anti-basculement, verrouillage enfant, détection de fenêtre ouverte'], ['Protection', 'IP24'], ['Poids', '4,85 kg'], ['Installation', 'Murale ou sur pieds (support et roulettes fournis)']],
    strengths: ['Programmation complète, rare à ce format', 'Sécurités nombreuses dont le verrouillage enfant', 'Utilisable au mur comme sur roulettes'],
    limits: ['Inertie modérée : ni cœur céramique ni fonte', 'Réservé aux petites pièces', 'Les « 30 % d’économie » sont une allégation du fabricant'],
    verdict: [{ p: 'Le plus « intelligent » de la sélection sans appli : il se programme comme un radiateur fixe. Bon candidat pour une petite chambre ou un bureau chauffé tous les jours.' }]
  },
  {
    slug: 'klarstein-heatpal', category: 'chauffage', brand: 'Klarstein', model: 'HeatPal ACO11-90400', name: 'Klarstein HeatPal (marbre)', asin: 'B07JG98GLC',
    type: 'Panneau infrarouge',
    bestFor: 'Pour une chaleur rayonnante silencieuse dans une pièce de vie, avec une plaque en marbre qui stocke la chaleur.',
    keySpecs: [['Puissance', '1 300 W'], ['Surface annoncée', '30 m²'], ['Technologie', 'Rayonnant + marbre'], ['Poids', '11,3 kg']],
    table: { type: 'Infrarouge', power: '1 300 W', surface: '30 m²', thermostat: 'Oui' },
    specs: [['Technologie', 'Panneau rayonnant infrarouge, accumulation dans une plaque de marbre'], ['Puissance', '1 300 W'], ['Surface annoncée', '30 m²'], ['Thermostat', 'Oui'], ['Sécurité', 'Coupure anti-basculement, protection surchauffe, antigel sous 3 °C'], ['Poids', '11,3 kg'], ['Câble', '1,8 m']],
    strengths: ['Silencieux, chaleur rayonnante ressentie rapidement à proximité', 'Coupure anti-basculement', 'Restitue un peu de chaleur après l’arrêt'],
    limits: ['La surface de 30 m² paraît optimiste pour 1 300 W dans une pièce mal isolée', 'Lourd pour un appareil mobile', 'Les « plus de 90 % de chaleur utilisée » sont une allégation du vendeur'],
    verdict: [{ p: 'Une alternative élégante au bain d’huile, plus légère en consommation. Mieux vaut le placer près de la zone occupée : le rayonnement chauffe d’abord ce qu’il « voit ».' }]
  },

  // ——— Humidificateurs ———
  {
    slug: 'levoit-classic-160', category: 'humidificateur', brand: 'Levoit', model: 'Classic 160 (LUH-A251-WEU)', name: 'Levoit Classic 160', asin: 'B0G2LPXFKF',
    type: 'Ultrasons, brume froide',
    bestFor: 'Pour une chambre jusqu’à 20 m² : simple, silencieux, sans appli ni réglage compliqué.',
    keySpecs: [['Réservoir', '2,5 L'], ['Surface annoncée', '20 m²'], ['Bruit annoncé', '23 dB'], ['Autonomie', 'Jusqu’à 25 h']],
    table: { tech: 'Ultrasons', tank: '2,5 L', surface: '20 m²', noise: '23 dB', hygro: 'Non indiqué' },
    specs: [['Technologie', 'Ultrasons, brume froide orientable à 360°'], ['Réservoir', '2,5 L, remplissage par le haut'], ['Surface annoncée', '20 m²'], ['Autonomie', 'Jusqu’à 25 h'], ['Niveau sonore annoncé', '23 dB'], ['Puissance', '17 W'], ['Hygrostat', 'Non mentionné sur la fiche'], ['Sécurité', 'Arrêt automatique réservoir vide']],
    strengths: ['Très simple à utiliser', 'Remplissage par le haut, plus pratique à nettoyer', 'Faible consommation électrique'],
    limits: ['Pas de capteur d’humidité mentionné : risque de trop humidifier sans hygromètre', 'Ultrasons : poussière blanche possible avec une eau calcaire', 'Débit non communiqué'],
    verdict: [{ p: 'Un bon premier humidificateur de chambre. Associez-le à un hygromètre pour rester sous 50–60 % : voir [le bon taux d’humidité](/guides/taux-humidite-ideal-maison).' }]
  },
  {
    slug: 'levoit-dual-200s', updatedAt: '2026-12-17', category: 'humidificateur', brand: 'Levoit', model: 'Dual 200S (LUH-D302S-WEU)', name: 'Levoit Dual 200S', asin: 'B0DQP1G2B2',
    type: 'Ultrasons, brume froide',
    bestFor: 'Pour une chambre ou un bureau : capteur d’humidité, mode automatique et pilotage depuis le téléphone.',
    keySpecs: [['Réservoir', '3 L'], ['Surface annoncée', '10 à 27 m²'], ['Bruit annoncé', '19 dB'], ['Mode auto', 'Oui (capteur)']],
    table: { tech: 'Ultrasons', tank: '3 L', surface: '10–27 m²', noise: '19 dB', hygro: 'Oui' },
    specs: [['Technologie', 'Ultrasons, brume froide'], ['Réservoir', '3 L'], ['Surface annoncée', '10 à 27 m²'], ['Autonomie', '12 à 25 h'], ['Niveau sonore annoncé', '19 dB'], ['Puissance', '24 W'], ['Hygrostat', 'Capteur intégré, mode automatique'], ['Écran', 'Lumières éteignables la nuit (fiche Amazon)'], ['Connectivité', 'Appli VeSync, Alexa'], ['Consommables', 'Éponges-filtres (2 fournies)']],
    strengths: ['Mode automatique qui régule selon l’humidité mesurée', 'Très discret selon la fiche', 'Pilotage à distance'],
    limits: ['Éponges-filtres à remplacer', 'Ultrasons : préférer une eau peu calcaire', 'Débit non communiqué'],
    seoTitle: 'Levoit Dual 200S : pour une chambre, pas un salon', checkedAt: '2026-12-03',
    // FAQ propre à la fiche, en tête de la FAQ générique : répond aux recherches « nuit », « bébé », « chaud ou froid » (Search Console, 12/2026).
    faq: [
      { q: 'Le Levoit Dual 200S est-il assez silencieux pour la nuit ?', a: 'Levoit annonce 19 dB, un niveau très bas pour un humidificateur (mesure du fabricant, que nous n’avons pas vérifiée). Selon la fiche Amazon, les lumières de l’écran peuvent s’éteindre pour ne pas gêner le sommeil. Son capteur coupe la brume une fois le taux choisi atteint, et son réservoir de 3 L annonce 12 à 25 heures d’autonomie : de quoi tenir une nuit sans le remplir.' },
      { q: 'Peut-on utiliser le Levoit Dual 200S dans une chambre de bébé ?', a: 'Il produit une brume froide : l’eau n’est pas chauffée, alors que l’agence américaine de l’environnement (EPA) demande de garder les humidificateurs à vapeur hors de portée des enfants, la vapeur pouvant brûler. En contrepartie, un appareil à ultrasons disperse dans l’air ce que contient l’eau : l’EPA conseille de l’eau distillée, de vider le réservoir chaque jour et de nettoyer l’appareil tous les trois jours. Placez-le hors de portée, visez moins de 50 % d’humidité et, pour un nourrisson, demandez l’avis de votre pédiatre.' },
      { q: 'Le Levoit Dual 200S fait-il de la brume chaude ou froide ?', a: 'Froide uniquement : c’est un modèle à ultrasons. Pour de la vapeur chaude (eau bouillie, donc plus hygiénique, mais consommation électrique nettement plus élevée), voyez le Boneco S250 de notre sélection.' }
    ],
    verdict: [
      { p: 'Notre avis : c’est un humidificateur de chambre, et c’est là qu’il faut le mettre. Son capteur coupe la brume dès que le taux choisi est atteint, donc la chambre ne finit pas la nuit à 70 % d’humidité avec de la buée sur les vitres. C’est le meilleur compromis de la sélection pour cet usage.' },
      { p: 'Pour un séjour, on ne le conseille pas. Levoit annonce jusqu’à 27 m² avec 3 litres, mais ne publie aucun débit en ml/h : impossible de vérifier qu’il suit dans une grande pièce. Le [Philips HU2510](/humidificateurs/philips-humidificateur-2000-hu2510), lui, publie le sien (190 ml/h).' },
      { p: 'Ce qui peut décevoir : comme tout appareil à ultrasons, il pulvérise ce que contient l’eau. Avec une eau du robinet calcaire, une fine poussière blanche finit sur les meubles autour. Prévoyez de l’eau déminéralisée ou filtrée, et le remplacement des éponges-filtres. Le rythme de nettoyage est dans notre guide [entretenir un humidificateur](/guides/entretenir-humidificateur).' }
    ]
  },
  {
    slug: 'philips-humidificateur-2000-hu2510', category: 'humidificateur', brand: 'Philips', model: 'HU2510/10 (Série 2000)', name: 'Philips HU2510', asin: 'B09ZBJ4HWL',
    type: 'Évaporation',
    bestFor: 'Pour éviter la poussière blanche des ultrasons : évaporation naturelle, 190 ml/h, pièces jusqu’à 31 m².',
    keySpecs: [['Débit', '190 ml/h'], ['Surface annoncée', '31 m²'], ['Réservoir', '2 L'], ['Bruit annoncé', '32 dB(A)']],
    table: { tech: 'Évaporation', tank: '2 L', surface: '31 m²', noise: '32 dB(A)', hygro: 'Non indiqué' },
    specs: [['Technologie', 'Évaporation (NanoCloud)'], ['Débit', '190 ml/h'], ['Réservoir', '2 L'], ['Surface annoncée', '31 m²'], ['Autonomie', '10,5 h'], ['Niveau sonore annoncé', '32 dB(A), mesure du fabricant'], ['Puissance', '11 W'], ['Sécurité', 'Arrêt automatique réservoir vide'], ['Consommables', 'Mèche d’humidification à racheter']],
    strengths: ['Pas de poussière blanche, même avec l’eau du robinet', 'Débit publié, ce qui permet de dimensionner', 'Très faible consommation'],
    limits: ['Mèche à remplacer régulièrement', 'Réservoir de 2 L : remplissage fréquent', 'Pas de capteur d’humidité mentionné'],
    verdict: [{ p: 'L’évaporation est la technologie la plus « tranquille » au quotidien : pas de brume visible, pas de dépôt blanc. Un bon choix si votre eau est calcaire.' }]
  },
  {
    slug: 'stadler-form-oskar', category: 'humidificateur', brand: 'Stadler Form', model: 'Oskar O-020', name: 'Stadler Form Oskar', asin: 'B002WGLQS0',
    type: 'Évaporation',
    bestFor: 'Pour un séjour jusqu’à 50 m² : évaporation avec hygrostat intégré et mode nuit.',
    keySpecs: [['Surface annoncée', '50 m²'], ['Réservoir', '3,5 L'], ['Hygrostat', 'Intégré'], ['Puissance', '18 W']],
    table: { tech: 'Évaporation', tank: '3,5 L', surface: '50 m²', noise: null, hygro: 'Oui' },
    specs: [['Technologie', 'Évaporation'], ['Réservoir', '3,5 L, remplissage possible en marche'], ['Surface annoncée', '50 m²'], ['Hygrostat', 'Intégré'], ['Puissance', '18 W'], ['Confort', 'Mode nuit, LED à intensité réglable'], ['Entretien', 'Rappel de changement de filtre ; 2 filtres et Hygiene Tabs fournis'], ['Sécurité', 'Arrêt automatique réservoir vide']],
    strengths: ['Hygrostat intégré : il vise un taux plutôt que de tourner en continu', 'Grande surface annoncée pour un évaporatif', 'Pas de poussière blanche'],
    limits: ['Débit et niveau sonore non communiqués', 'Filtres à racheter', 'Design ancien, modèle commercialisé depuis longtemps'],
    verdict: [{ p: 'Un évaporatif éprouvé pour les grandes pièces. Faute de débit publié, il est difficile de le comparer précisément aux autres.' }]
  },
  {
    slug: 'levoit-oasismist-lv450s', category: 'humidificateur', brand: 'Levoit', model: 'LV450S OasisMist (LUH-O451S-WEU)', name: 'Levoit OasisMist LV450S', asin: 'B0FZK91FS5',
    type: 'Ultrasons, brume froide ou chaude',
    bestFor: 'Pour un séjour jusqu’à 40 m² : grand réservoir de 4,5 L, débit élevé et choix brume froide ou chaude.',
    keySpecs: [['Débit', '550 ml/h'], ['Surface annoncée', '40 m²'], ['Réservoir', '4,5 L'], ['Bruit annoncé', '26 dB']],
    table: { tech: 'Ultrasons (froid/chaud)', tank: '4,5 L', surface: '40 m²', noise: '26 dB', hygro: 'Non précisé' },
    specs: [['Technologie', 'Ultrasons, brume froide ou chaude'], ['Débit', '550 ml/h'], ['Réservoir', '4,5 L'], ['Surface annoncée', '40 m²'], ['Autonomie', 'Jusqu’à 45 h (brume froide, débit minimal)'], ['Niveau sonore annoncé', '26 dB'], ['Puissance', '280 W (vraisemblablement en brume chaude)'], ['Connectivité', 'Appli VeSync'], ['Consommables', 'Cartouche de déminéralisation']],
    strengths: ['Débit le plus élevé de la sélection', 'Grand réservoir, peu de remplissages', 'Brume chaude possible'],
    limits: ['Consommation bien plus élevée en brume chaude', 'Cartouche à prévoir', 'Présence d’un capteur d’humidité non confirmée sur la fiche'],
    verdict: [{ p: 'Pour les grandes pièces très sèches. Les huiles essentielles vont uniquement dans le tampon prévu, jamais dans le réservoir.' }]
  },
  {
    slug: 'boneco-s250', category: 'humidificateur', brand: 'Boneco', model: 'S250 (réf. 44901)', name: 'Boneco S250', asin: 'B077SVZCQT',
    type: 'Vapeur chaude',
    bestFor: 'Pour une humidification hygiénique : l’eau est portée à ébullition, sans filtre ni poussière blanche.',
    keySpecs: [['Débit', '300 g/h'], ['Surface', '≈ 40 m²'], ['Réservoir', '3 L'], ['Puissance', '145 / 285 W']],
    table: { tech: 'Vapeur', tank: '3 L', surface: '≈ 40 m²', noise: '< 42 dB', hygro: 'Oui' },
    specs: [['Technologie', 'Vaporisateur (eau portée à ébullition)'], ['Débit', '300 g/h (manuel Boneco)'], ['Réservoir', '3 L'], ['Surface', '≈ 40 m² (430 ft² sur la fiche)'], ['Niveau sonore', 'Moins de 42 dB (manuel Boneco)'], ['Puissance', '145 W / 285 W (manuel Boneco)'], ['Hygrostat', 'Contrôle d’humidité réglable, arrêt automatique'], ['Filtre', 'Aucun'], ['Entretien', 'Détartrage régulier']],
    strengths: ['Vapeur sans bactéries ni poussière blanche', 'Aucun consommable filtrant', 'Régulation de l’humidité'],
    limits: ['Consommation électrique nettement plus élevée qu’un ultrasons', 'Plus bruyant (ébullition)', 'Vapeur chaude : à éloigner des enfants'],
    verdict: [{ p: 'Le choix « hygiène » : l’ébullition règle la question de l’eau stagnante. En contrepartie, il consomme bien plus et il faut le détartrer.' }],
    sourceUrl: 'https://manualslib.es/manual/704471/Boneco-S250.html?page=4', sourceLabel: 'manuel Boneco S250 et fiche Amazon.fr'
  },

  // ——— Purificateurs d'air ———
  {
    slug: 'levoit-core-300s', category: 'purificateur', brand: 'Levoit', model: 'Core 300S', name: 'Levoit Core 300S', asin: 'B0FDL66FYH',
    type: 'HEPA connecté',
    bestFor: 'Pour une chambre : capteur PM2.5, mode automatique et pilotage depuis le téléphone.',
    keySpecs: [['CADR', '240 m³/h'], ['Capteur', 'PM2.5 laser'], ['Bruit mini', '22 à 25 dB'], ['Conso. mini', '7 W']],
    table: { cadr: '240 m³/h', surface: '≈ 19 m² *', filter: 'HEPA', noise: '22–25 dB' },
    specs: [['Filtration', 'HEPA (classe non précisée sur la fiche)'], ['CADR particules', '240 m³/h'], ['Surface annoncée', '50 m² (renouvellement lent, voir guide)'], ['Capteur', 'PM2.5 laser, mode automatique'], ['Niveau sonore', '22 dB (titre) / 25 dB (tableau)'], ['Consommation', '7 W au minimum'], ['Connectivité', 'Appli VeSync, Alexa, Google Assistant'], ['Filtre de rechange', 'Core 300-RF']],
    strengths: ['Mode automatique piloté par un vrai capteur de particules', 'Très discret au ralenti', 'Écosystème d’appli complet'],
    limits: ['La surface de 50 m² suppose un brassage lent : comptez plutôt une chambre', 'Classe HEPA non précisée', 'Deux valeurs de bruit différentes sur la fiche'],
    verdict: [{ p: 'Un excellent format de chambre. Pour dimensionner sans se fier aux surfaces commerciales, voir [la règle du CADR](/guides/quel-purificateur-d-air-choisir).' }]
  },
  {
    slug: 'philips-purificateur-900-ac0950', category: 'purificateur', brand: 'Philips', model: 'Série 900 AC0950/10', name: 'Philips Purificateur 900', asin: 'B0DJPC37LR',
    type: 'HEPA + charbon actif',
    bestFor: 'Pour une chambre ou un bureau : très silencieux au ralenti, filtre HEPA avec couche de charbon actif.',
    keySpecs: [['CADR', '250 m³/h'], ['Bruit mini', '20,5 dB'], ['Filtre', 'HEPA + charbon'], ['Conso. max', '23 W']],
    table: { cadr: '250 m³/h', surface: '≈ 20 m² *', filter: 'HEPA + charbon', noise: '20,5 dB' },
    specs: [['Filtration', 'HEPA NanoProtect 3 couches + charbon actif'], ['CADR particules', '250 m³/h'], ['Surface annoncée', '65 m²'], ['Niveau sonore mini', '20,5 dB'], ['Consommation maximale', '23 W (21 W dans le tableau)'], ['Connectivité', 'Appli Air+'], ['Filtre de rechange', 'FY0910, environ 12 mois'], ['Certification', 'ECARF']],
    strengths: ['Le plus silencieux de la sélection au ralenti', 'Charbon actif pour les odeurs', 'Indicateur de remplacement du filtre'],
    limits: ['Type de capteur non précisé', 'Surface annoncée très optimiste au regard du CADR', 'Filtre à racheter chaque année environ'],
    verdict: [{ p: 'Un purificateur de chambre discret et bien filtré. Le CADR, pas la surface annoncée, indique sa vraie capacité.' }]
  },
  {
    slug: 'coway-airmega-100', category: 'purificateur', brand: 'Coway', model: 'Airmega 100', name: 'Coway Airmega 100', asin: 'B0CRDT4F7F',
    type: 'HEPA sans appli',
    bestFor: 'Pour qui ne veut ni appli ni compte : mode auto, anneau lumineux de qualité d’air, très silencieux.',
    keySpecs: [['CADR', '244 m³/h'], ['Bruit mini', '19,8 dB'], ['Filtre', 'HEPA + charbon'], ['Appli', 'Aucune']],
    table: { cadr: '244 m³/h', surface: '≈ 19 m² *', filter: 'HEPA + charbon', noise: '19,8 dB' },
    specs: [['Filtration', 'Préfiltre + HEPA + filtre désodorisant au charbon actif'], ['CADR particules', '244 m³/h'], ['Surface annoncée', '51 m² (en 30 min) ; 63 m² dans le tableau'], ['Capteur', 'Qualité de l’air (type non précisé), mode auto'], ['Niveau sonore mini', '19,8 dB'], ['Consommation', '25 W'], ['Connectivité', 'Aucune (fonctionne sans Wi-Fi ni compte)'], ['Filtre', 'Environ 12 mois'], ['Certifications', 'ECARF, Quiet Mark']],
    strengths: ['Aucune appli ni compte à créer', 'Très discret au ralenti', 'Indicateur lumineux lisible'],
    limits: ['Pas de pilotage à distance', 'Deux surfaces contradictoires sur la fiche', 'Type de capteur non précisé'],
    verdict: [{ p: 'La simplicité avant tout : on le branche, il tourne en automatique. Idéal pour une chambre ou une personne peu à l’aise avec les applis.' }]
  },
  {
    slug: 'xiaomi-smart-air-purifier-4-lite', category: 'purificateur', brand: 'Xiaomi', model: 'Smart Air Purifier 4 Lite', name: 'Xiaomi Smart Air Purifier 4 Lite', asin: 'B09QX6JN98',
    type: 'HEPA H13 + charbon',
    bestFor: 'Pour une pièce de vie moyenne : CADR de 360 m³/h, filtre H13 3-en-1 et capteurs PM2.5, température, humidité.',
    keySpecs: [['CADR', '360 m³/h'], ['Filtre', 'HEPA H13 3-en-1'], ['Bruit', '33,4 à 61 dB'], ['Conso. max', '33 W']],
    table: { cadr: '360 m³/h', surface: '≈ 29 m² *', filter: 'H13 + charbon', noise: '33,4 dB' },
    specs: [['Filtration', '3-en-1 : préfiltre + HEPA H13 + charbon actif'], ['CADR particules', '360 m³/h'], ['CADR formaldéhyde', '120 m³/h'], ['Surface annoncée', '43 m²'], ['Capteurs', 'PM2.5 laser, température, humidité'], ['Niveau sonore', '33,4 dB (mini) à 61 dB (maxi)'], ['Consommation', '33 W'], ['Connectivité', 'Appli Xiaomi Home, Alexa, Google'], ['Filtre', '6 à 12 mois'], ['Certification', 'TÜV Rheinland Allergy Care']],
    strengths: ['Bon CADR pour une pièce de vie', 'Filtre H13 clairement indiqué', 'Capteurs complets'],
    limits: ['Plus bruyant au ralenti que les modèles de chambre', 'Filtre à remplacer assez souvent', 'Dépend de l’appli Xiaomi pour les réglages avancés'],
    verdict: [{ p: 'Un bon rapport CADR / encombrement pour un séjour moyen. Pour une chambre, sa veille à 33 dB peut gêner les dormeurs sensibles.' }]
  },
  {
    slug: 'winix-zero', category: 'purificateur', brand: 'Winix', model: 'Zero (AZBU330-HWE)', name: 'Winix Zero', asin: 'B07JDQNWLG',
    type: 'HEPA H13 + charbon',
    bestFor: 'Pour un grand séjour : CADR de 390 m³/h, filtration H13 avec préfiltre lavable, sans appli.',
    keySpecs: [['CADR', '390 m³/h'], ['Filtre', 'HEPA H13 + charbon'], ['Bruit mini', '27,4 dB'], ['Conso. max', '70 W']],
    table: { cadr: '390 m³/h', surface: '≈ 31 m² *', filter: 'H13 + charbon', noise: '27,4 dB' },
    specs: [['Filtration', 'Préfiltre lavable + charbon actif + HEPA H13'], ['CADR particules', '390 m³/h'], ['Surface annoncée', '99 m²'], ['Capteur', 'Qualité de l’air, mode auto'], ['Vitesses', '5 dont veille'], ['Niveau sonore mini', '27,4 dB'], ['Consommation maximale', '70 W'], ['Connectivité', 'Aucune (commande tactile)'], ['Option', 'Module PlasmaWave']],
    strengths: ['Gros débit pour les grandes pièces', 'Préfiltre lavable qui prolonge le filtre principal', 'Pas d’appli nécessaire'],
    limits: ['Encombrant et assez lourd', 'Consommation maximale élevée', 'La surface de 99 m² suppose un brassage très lent'],
    verdict: [{ p: 'Pour un séjour ouvert. Le module PlasmaWave est annoncé sans ozone nocif par Winix ; si vous préférez une filtration purement mécanique, vérifiez dans la notice comment le désactiver.' }]
  },
  {
    slug: 'xiaomi-smart-air-purifier-4-pro', category: 'purificateur', brand: 'Xiaomi', model: 'Smart Air Purifier 4 Pro (BHR5056EU)', name: 'Xiaomi Smart Air Purifier 4 Pro', asin: 'B09KB7T1VL',
    type: 'HEPA + charbon, haut débit',
    bestFor: 'Pour les grands volumes ou les épisodes de pollen : le CADR le plus élevé de la sélection, 500 m³/h.',
    keySpecs: [['CADR', '500 m³/h'], ['Capteurs', 'PM2.5 + PM10'], ['Bruit maxi', '64 dB'], ['Conso.', '50 W']],
    table: { cadr: '500 m³/h', surface: '≈ 40 m² *', filter: 'HEPA + charbon', noise: '—' },
    specs: [['Filtration', 'Préfiltre + filtre haute efficacité + charbon actif, ioniseur'], ['CADR particules', '500 m³/h'], ['Surface annoncée', '60 m² (104 m² dans les points clés)'], ['Capteurs', 'PM2.5 laser et PM10'], ['Niveau sonore maxi', '64 dB'], ['Consommation', '50 W'], ['Connectivité', 'Appli Xiaomi Home'], ['Certification', 'TÜV Allergy Care']],
    strengths: ['Débit le plus élevé de la sélection', 'Capteur PM10 en plus du PM2.5', 'Bonne réactivité en mode auto'],
    limits: ['Bruyant à pleine puissance', 'Classe H13 non précisée sur la fiche française', 'Niveau sonore minimal non publié officiellement'],
    verdict: [{ p: 'Le choix « grande pièce » : à pleine vitesse pendant un épisode de pollen, puis en auto. Placez-le loin des chambres si vous le faites tourner fort.' }]
  },
  // ——— Déshumidificateurs ———
  // * Technologie non écrite par le fabricant ou le vendeur, déduite de la classe de capacité et de poids.
  {
    slug: 'meaco-dd8l-zambezi', category: 'deshumidificateur', brand: 'Meaco', model: 'DD8L Zambezi', name: 'Meaco DD8L Zambezi', asin: 'B085D5NZ3T',
    sourceUrl: 'https://www.meaco.com/products/meaco-dd8l-zambezi-dehumidifier', sourceLabel: 'page produit Meaco (spécifications)', checkedAt: '2026-12-15',
    type: 'Dessiccation',
    bestFor: 'Pour une pièce froide ou peu chauffée (cellier, chambre d’amis, véranda) : fonctionne dès 1 °C et sèche bien le linge.',
    keySpecs: [['Extraction', '8,3 L/jour à 20 °C, 60 % HR'], ['Fonctionne', 'de 1 à 37 °C'], ['Puissance', '351 W'], ['Bruit annoncé', 'dès 41 dB']],
    table: { tech: 'Dessiccation', capacity: '8,3 L/j (20 °C, 60 % HR)', surface: '42 m²', noise: 'dès 41 dB', tank: '3 L' },
    specs: [['Technologie', 'Dessiccation (adsorption), sans compresseur'], ['Extraction annoncée', '3,9 / 8 / 8,3 L par jour selon la vitesse, à 20 °C et 60 % HR'], ['Plage de fonctionnement', '1 à 37 °C'], ['Pièce conseillée', 'Jusqu’à 42 m²'], ['Réservoir', '3 L, évacuation continue possible (tuyau non fourni)'], ['Hygrostat', 'Réglable de 40 à 70 % HR'], ['Puissance', '351 W'], ['Niveau sonore annoncé', 'À partir de 41 dB'], ['Poids', '7,8 kg'], ['Autres', 'Ioniseur, mode linge, filtre antibactérien, volet orientable automatique, minuterie'], ['Garantie', '2 ans']],
    strengths: ['Reste efficace dans une pièce froide, là où un compresseur décroche', 'Rejette un air légèrement réchauffé, utile pour sécher le linge', 'Extraction publiée dans des conditions réalistes (20 °C, 60 % HR)'],
    limits: ['Consomme plus qu’un compresseur récent (351 W)', 'Plus bruyant que le modèle à compresseur de la sélection', 'Pas d’application ni de roulettes'],
    verdict: [
      { p: 'Le choix pour une pièce qui reste fraîche en hiver. Un déshumidificateur à dessiccation ne refroidit pas un circuit frigorifique : il piège l’eau dans une roue absorbante qu’il régénère en la chauffant. Il garde donc son rendement quand la pièce descend sous 15 °C, et l’air qui sort est un peu plus chaud.' },
      { p: 'La contrepartie est la consommation : 351 W annoncés, plus qu’un modèle à compresseur de capacité comparable. Dans une pièce chauffée à 20 °C toute la journée, le compresseur reste le choix le plus sobre. Le détail est dans [quel déshumidificateur choisir](/guides/quel-deshumidificateur-choisir).' }
    ]
  },
  {
    slug: 'delonghi-tasciugo-ariadry-light-dns65', category: 'deshumidificateur', brand: 'De’Longhi', model: 'Tasciugo AriaDry Light DNS65', name: 'De’Longhi Tasciugo AriaDry Light DNS65', asin: 'B07HGC612Y',
    sourceUrl: 'https://www.delonghi.com/fr-fr/p/tasciugo-ariadry-light-dns65-tasciugo-ariadry-light-dehumidifier/DNS65.html', sourceLabel: 'page produit De’Longhi France (données techniques)', checkedAt: '2026-12-15',
    type: 'Dessiccation (zéolite)',
    bestFor: 'Pour une pièce fraîche où le silence compte : dessiccation à la zéolite, 34 dB annoncés au minimum.',
    keySpecs: [['Extraction', '6 L/24 h à 32 °C, 80 % HR'], ['Puissance', '520 W'], ['Bruit annoncé', 'dès 34 dB'], ['Mode linge', 'Oui']],
    table: { tech: 'Dessiccation', capacity: '6 L/j (32 °C, 80 % HR)', surface: '—', noise: 'dès 34 dB', tank: '—' },
    specs: [['Technologie', 'Dessiccation à la zéolite (titre de la fiche Amazon), sans compresseur'], ['Extraction annoncée', '6 L par 24 h à 32 °C et 80 % HR'], ['Puissance', '520 W'], ['Niveau sonore annoncé', 'À partir de 34 dB'], ['Hygromètre', 'Électronique, hygrostat réglable'], ['Évacuation', 'Réservoir à accès frontal avec fenêtre de niveau, évacuation continue possible'], ['Autres', 'Ioniseur, filtre antibactérien, mode linge, protection antigel électronique, poignée escamotable'], ['Réservoir, plage de température, surface', 'Non publiés sur la page française']],
    strengths: ['Le niveau sonore minimal annoncé le plus bas des modèles à dessiccation', 'Marque très présente, appareil largement diffusé', 'Mode linge et protection antigel'],
    limits: ['Puissance élevée (520 W)', 'Extraction mesurée à 32 °C et 80 % HR : nettement moins en conditions de logement', 'Réservoir et plage de température non publiés sur la page française'],
    verdict: [
      { p: 'Une alternative au [Meaco DD8L Zambezi](/deshumidificateurs/meaco-dd8l-zambezi) pour une pièce fraîche, plus discrète au ralenti (34 dB contre 41 dB annoncés). Sur le papier, le Meaco va plus loin : 8,3 L par jour mesurés à 20 °C, quand De’Longhi annonce 6 L à 32 °C, avec 520 W contre 351 W.' },
      { p: 'À choisir si le bruit prime, ou pour la disponibilité et le service d’une marque très présente en France.' }
    ]
  },
  {
    slug: 'bosch-dry-2000', category: 'deshumidificateur', brand: 'Bosch', model: 'Dry 2000', name: 'Bosch Dry 2000', asin: 'B0DLL1T51D',
    sourceUrl: 'https://www.bosch-homecomfort.com/ro/ro/ocs/rezidential/dry-2000-21187472-p/', sourceLabel: 'page produit Bosch Home Comfort (Europe)', checkedAt: '2026-12-15',
    type: 'Compresseur *',
    bestFor: 'Pour une chambre ou une pièce jusqu’à 24 m² : le plus discret de la sélection, avec un mode nuit et un mode linge.',
    keySpecs: [['Extraction', 'jusqu’à 12 L/jour'], ['Pièce', 'jusqu’à 24 m²'], ['Bruit annoncé', '35 dB(A)'], ['Réservoir', '2,5 L']],
    table: { tech: 'Compresseur *', capacity: '12 L/j', surface: '24 m²', noise: '35 dB(A)', tank: '2,5 L' },
    specs: [['Extraction annoncée', 'Jusqu’à 12 L par jour (conditions de mesure non publiées)'], ['Pièce conseillée', 'Jusqu’à 24 m² (environ 55 m³)'], ['Modes', 'Auto, Nuit, Linge'], ['Réservoir', '2,5 L, arrêt automatique quand il est plein ; évacuation continue par tuyau possible'], ['Niveau sonore annoncé', '35 dB(A)'], ['Dimensions (H × l × P)', '476 × 314 × 230 mm'], ['Poids', '10,7 kg, roulettes et poignée'], ['Technologie', 'Non écrite par Bosch ; capacité et poids correspondent à un modèle à compresseur'], ['Puissance', 'Non publiée sur la page Bosch']],
    strengths: ['Le niveau sonore annoncé le plus bas de la sélection', 'Trois modes automatiques, dont un mode nuit', 'Marque présente en Europe avec une fiche officielle'],
    limits: ['Puissance et conditions de mesure non publiées', 'Réservoir de 2,5 L', 'Pour une pièce, pas pour tout un logement'],
    verdict: [
      { p: 'Le choix pour une chambre ou un séjour de taille moyenne : Bosch annonce 35 dB(A) et un mode nuit. Les 12 L par jour sont un maximum, sans conditions de mesure publiées : dans une pièce à 20 °C, l’appareil retirera moins.' },
      { p: 'Pour une pièce plus grande, le [Dry 4000](/deshumidificateurs/bosch-dry-4000) a le même format et monte à 33 m². Pour une pièce froide, voyez le [Meaco DD8L Zambezi](/deshumidificateurs/meaco-dd8l-zambezi).' }
    ]
  },
  {
    slug: 'bosch-dry-4000', category: 'deshumidificateur', brand: 'Bosch', model: 'Dry 4000', name: 'Bosch Dry 4000', asin: 'B0DLL2P9ZQ',
    sourceUrl: 'https://www.bosch-homecomfort.com/ro/ro/ocs/rezidential/dry-4000-21187473-p/', sourceLabel: 'page produit Bosch Home Comfort (Europe)', checkedAt: '2026-12-15',
    type: 'Compresseur *',
    bestFor: 'Pour un séjour ou une pièce jusqu’à 33 m², dans le même format compact que le Dry 2000.',
    keySpecs: [['Extraction', 'jusqu’à 16 L/jour'], ['Pièce', 'jusqu’à 33 m²'], ['Bruit annoncé', '38 dB(A)'], ['Réservoir', '2,5 L']],
    table: { tech: 'Compresseur *', capacity: '16 L/j', surface: '33 m²', noise: '38 dB(A)', tank: '2,5 L' },
    specs: [['Extraction annoncée', 'Jusqu’à 16 L par jour (conditions de mesure non publiées)'], ['Pièce conseillée', 'Jusqu’à 33 m² (environ 75 m³)'], ['Modes', 'Auto, Nuit, Linge'], ['Réservoir', '2,5 L, arrêt automatique quand il est plein ; évacuation continue par tuyau possible'], ['Niveau sonore annoncé', '38 dB(A)'], ['Dimensions (H × l × P)', '476 × 314 × 230 mm'], ['Poids', '11,1 kg, roulettes et poignée'], ['Technologie', 'Non écrite par Bosch ; capacité et poids correspondent à un modèle à compresseur'], ['Puissance', 'Non publiée sur la page Bosch']],
    strengths: ['Un tiers d’extraction en plus que le Dry 2000, dans le même gabarit', 'Trois modes automatiques', 'Fiche officielle détaillée'],
    limits: ['Puissance et conditions de mesure non publiées', 'Réservoir de 2,5 L, petit pour 16 L par jour : prévoir l’évacuation continue', 'Un peu plus bruyant que le Dry 2000'],
    verdict: [
      { p: 'Le grand frère du [Dry 2000](/deshumidificateurs/bosch-dry-2000) : même boîtier, 16 L par jour et 33 m² annoncés. Avec un réservoir de 2,5 L, il faudra le vider souvent au début dans une pièce très humide : branchez le tuyau d’évacuation si vous avez un siphon à proximité.' }
    ]
  },
  {
    slug: 'meaco-arete-two-20l', category: 'deshumidificateur', brand: 'Meaco', model: 'MeacoDry Arete Two 20L', name: 'Meaco Arete Two 20L', asin: 'B0D2Q9LBBG',
    sourceUrl: 'https://www.meaco.com/fr/products/meacodry-arete-two-20l-dual-dehumidifier-hepa-air-purifier', sourceLabel: 'page produit Meaco (spécifications)', checkedAt: '2026-12-19',
    type: 'Compresseur',
    bestFor: 'Pour un logement chauffé et humide, ou beaucoup de linge à sécher : 8,5 L par jour annoncés à 20 °C pour 207 W.',
    keySpecs: [['Extraction', '8,5 L/jour à 20 °C, 60 % HR'], ['Puissance', '207 W à 20 °C'], ['Bruit annoncé', 'dès 38 dB'], ['Réservoir', '4,8 L']],
    table: { tech: 'Compresseur', capacity: '8,5 L/j (20 °C, 60 % HR)', surface: null, noise: 'dès 38 dB', tank: '4,8 L' },
    specs: [['Technologie', 'Compresseur, moteur DC, réfrigérant R290 (65 g)'], ['Extraction à 60 % HR', '3,35 L à 10 °C ; 8,5 L à 20 °C ; 13,9 L à 30 °C, par jour'], ['Extraction à 80 % HR', '5,9 L à 10 °C ; 13,85 L à 20 °C ; 20,45 L à 30 °C, par jour'], ['Puissance', '176 W à 10 °C, 207 W à 20 °C, 255 W à 30 °C (60 % HR)'], ['Plage de fonctionnement', '5 à 35 °C'], ['Logement conseillé', 'Jusqu’à 4 chambres selon Meaco, sans surface en m²'], ['Réservoir', '4,8 L, évacuation continue possible (tuyau non fourni)'], ['Hygrostat', 'Réglable de 40 à 70 % HR'], ['Niveau sonore annoncé', 'À partir de 38 dB'], ['Débit d’air', '150 à 255 m³/h, 3 vitesses'], ['Filtration', 'Filtre à poussière lavable et filtre HEPA H13 inclus'], ['Dimensions (H × L × P)', '620 × 365 × 270 mm'], ['Poids', '15,4 kg, roulettes'], ['Autres', 'Appli Wi-Fi, mode linge, mode nuit, minuterie 1 à 24 h, sécurité enfant'], ['Garantie', '5 ans sur le site Meaco : à vérifier auprès du vendeur Amazon']],
    strengths: ['Extraction et puissance publiées à 10, 20 et 30 °C : le modèle le plus transparent de la sélection', 'Environ 1,7 L retiré par kWh à 20 °C et 60 % HR, d’après ces chiffres', 'Réservoir de 4,8 L, le plus grand de la sélection'],
    limits: ['Lourd (15,4 kg) et haut de 62 cm', 'Extraction divisée par 2,5 à 10 °C : pas pour une pièce froide', 'Surface conseillée en m² non publiée'],
    verdict: [
      { p: 'Le plus facile à juger sur pièces, parce que Meaco publie ses résultats à plusieurs températures. Le « 20 L » du nom correspond à 30 °C et 80 % d’humidité. Dans un logement à 20 °C et 60 %, comptez 8,5 L par jour : c’est le chiffre à retenir.' },
      { p: 'À ces conditions, il consomme 207 W, contre 351 W pour le [Meaco DD8L Zambezi](/deshumidificateurs/meaco-dd8l-zambezi) qui retire presque autant d’eau. Le Zambezi reprend l’avantage dans une pièce froide : à 10 °C, l’Arete Two tombe à 3,35 L par jour. Pour une simple chambre, le [Bosch Dry 2000](/deshumidificateurs/bosch-dry-2000) est plus léger et plus compact.' }
    ]
  }
]

export const products = raw.map(p => ({ sourceUrl: amazon(p.asin).sourceUrl, sourceLabel: amazon(p.asin).sourceLabel, ...p, checkedAt: p.checkedAt ?? checkedAt }))

export const productBySlug = slug => products.find(p => p.slug === slug)
export const productsByCategory = key => products.filter(p => p.category === key)
