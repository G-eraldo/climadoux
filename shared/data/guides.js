// Guides et contenus des pages rubriques. Faits généraux sourcés ; aucun test revendiqué.
const SRC = {
  bosch: { label: 'Bosch — notice Dry 1000, 2000 et 4000, p. 136 et 144 (mode Nuit et données techniques)', url: 'https://www.bosch-homecomfort.com/web-etk/documents/doc?id=174294633#page=144' },
  arete: { label: 'Meaco — Arete Two 20L, extraction et puissance par température', url: 'https://eu.meaco.com/fr/products/meacodry-arete-two-20l-luftentfeuchter-luftreiniger' },
  zambezi: { label: 'Meaco — DD8L Zambezi, extraction et puissance selon la vitesse', url: 'https://eu.meaco.com/fr/collections/deshumidificateurs-pour-le-sechage-du-linge/products/meaco-dd8l-zambezi-luftentfeuchter?variant=37806404731046' },
  dns65: { label: 'De’Longhi — DNS65, données techniques', url: 'https://www.delonghi.com/fr-fr/p/tasciugo-ariadry-light-dns65-tasciugo-ariadry-light-dehumidifier/DNS65.html?pid=0148112605' },
  aeration: { label: 'Ministère de la Transition écologique — Qualité de l’air intérieur (aérer au moins 10 minutes par jour)', url: 'https://www.ecologie.gouv.fr/politiques-publiques/qualite-lair-interieur' },
  epaMold: { label: 'US EPA — A Brief Guide to Mold, Moisture and Your Home (humidité idéale 30 à 50 %, sous 60 %)', url: 'https://www.epa.gov/mold/brief-guide-mold-moisture-and-your-home' },
  ademe: { label: 'ADEME — Bons gestes de chauffage (confort entre 40 et 60 % d’humidité)', url: 'https://agirpourlatransition.ademe.fr/particuliers/amenager-maison/chauffer/bons-gestes-chauffage-plus-economique' },
  epaHumid: { label: 'US EPA — Use and Care of Home Humidifiers (eau, poussière blanche, nettoyage)', url: 'https://www.epa.gov/indoor-air-quality-iaq/use-and-care-home-humidifiers' },
  epaCleaners: { label: 'US EPA — Guide to Air Cleaners in the Home (CADR, HEPA, charbon actif)', url: 'https://www.epa.gov/indoor-air-quality-iaq/guide-air-cleaners-home' },
  aham: { label: 'AHAM Verifide — programme de certification du CADR', url: 'https://ahamverifide.org/' },
  ceremaAtmo: { label: 'Cerema / ATMO Grand Est — Qualité de l’air intérieur de bâtiments biosourcés, rapport PROJ-EN-346 ind. 2, p. 12 (16 juin 2020, seuil > 70 %)', url: 'https://www.grand-est.developpement-durable.gouv.fr/IMG/pdf/20200616_gite_alsacien.pdf' }
}

export const guides = [
  {
    "slug": "chauffage-d-appoint-chambre",
    "category": "chauffage",
    "kicker": "Guide",
    "short": "Chauffage d'appoint pour la chambre : quel modèle, et surtout quel bruit",
    "title": "Chauffage d'appoint pour la chambre : quel modèle, et surtout quel bruit",
    "metaTitle": "Chauffage d'appoint chambre : le bon choix",
    "description": "Chauffage d'appoint pour une chambre : le bruit au coucher, la régulation et les sécurités, avec la puissance vraiment utile. Six appareils documentés.",
    "answer": "Pour une chambre, l'ordre des critères n'est pas celui d'un séjour : le bruit passe avant la puissance, puis la régulation (un thermostat électronique tient la température au lieu de chauffer par à-coups), puis les sécurités. Un soufflant de 2 000 W chauffe vite une pièce de 12 m², mais s'entend ; un bain d'huile ou un panneau rayonnant est silencieux et lent.",
    "publishedAt": "2026-11-28",
    "updatedAt": "2026-12-04",
    "products": [
      "taurus-nepal-1500",
      "delonghi-radia-s-easytronic",
      "klarstein-heatpal",
      "rowenta-intense-comfort-aqua",
      "rowenta-vectissimo",
      "rowenta-mini-excel-eco-safe"
    ],
    "body": [
      {
        "p": "En tant que Partenaire Amazon, Le Climat Idéal réalise un bénéfice sur les achats remplissant les conditions requises. Cela ne change pas le prix payé."
      },
      {
        "h2": "1. Les quatre familles, côté chambre"
      },
      {
        "table": {
          "head": [
            "Famille",
            "Bruit",
            "Montée en température",
            "Pour une chambre"
          ],
          "rows": [
            [
              "Soufflant céramique",
              "Ventilateur audible",
              "Immédiate",
              "Réveil rapide, pas pour dormir"
            ],
            [
              "Convecteur (avec ou sans turbo)",
              "Silencieux hors turbo",
              "Moyenne",
              "Chambre occupée en soirée"
            ],
            [
              "Bain d'huile",
              "Silencieux",
              "Lente",
              "Chambre ou séjour, chaleur stable"
            ],
            [
              "Rayonnant / inertie",
              "Silencieux",
              "Lente, chaleur ressentie à proximité",
              "Chambre petite, ou zone occupée"
            ]
          ]
        }
      },
      {
        "p": "Le soufflant est le seul à faire du bruit par construction : il déplace de l'air. Les trois autres chauffent sans ventilateur, ce qui règle la question du sommeil — sauf que la chaleur met plus longtemps à venir."
      },
      {
        "h2": "2. Ce que valent les six appareils de la sélection"
      },
      {
        "table": {
          "head": [
            "Modèle",
            "Technologie",
            "Puissance",
            "Bruit annoncé",
            "Régulation",
            "Surface annoncée",
            "Poids"
          ],
          "rows": [
            [
              "[Taurus Nepal 1500](/chauffages-d-appoint/taurus-nepal-1500)",
              "Inertie acier/aluminium",
              "1 500 W",
              "Non communiqué (pas de ventilateur)",
              "Électronique, programmation hebdo",
              "14 à 16 m²",
              "4,85 kg"
            ],
            [
              "[De'Longhi RadiaS Easytronic](/chauffages-d-appoint/delonghi-radia-s-easytronic)",
              "Bain d'huile, 12 éléments",
              "2 500 W",
              "Non communiqué (pas de ventilateur)",
              "Électronique, 12 températures",
              "75 m³ ≈ 30 m²",
              "15,7 kg"
            ],
            [
              "[Klarstein HeatPal](/chauffages-d-appoint/klarstein-heatpal)",
              "Rayonnant infrarouge, marbre",
              "1 300 W",
              "Non communiqué (pas de ventilateur)",
              "Thermostat",
              "30 m² annoncés",
              "11,3 kg"
            ],
            [
              "[Rowenta Intense Comfort Aqua](/chauffages-d-appoint/rowenta-intense-comfort-aqua)",
              "Soufflant céramique",
              "1 000 / 2 000 W",
              "29 dB(A) annoncés",
              "Thermostat",
              "35 m² annoncés",
              "2 kg"
            ],
            [
              "[Rowenta Vectissimo Turbo](/chauffages-d-appoint/rowenta-vectissimo)",
              "Convecteur + turbo",
              "1 200 / 2 400 W",
              "Non communiqué",
              "Mécanique",
              "25 m²",
              "4,3 kg"
            ],
            [
              "[Rowenta Mini Excel Eco Safe](/chauffages-d-appoint/rowenta-mini-excel-eco-safe)",
              "Soufflant compact",
              "1 000 / 2 000 W",
              "50 dB(A) en silencieux",
              "Électronique",
              "Non indiquée",
              "1,7 kg"
            ]
          ]
        }
      },
      {
        "p": "Trois remarques sur ces chiffres, tous issus des fiches produit vérifiées le 27/11/2026 :"
      },
      {
        "ul": [
          "**29 dB(A) ne veut pas dire inaudible.** Un niveau sonore se mesure à une distance et sur un régime précis ; sur un soufflant, le chiffre correspond souvent au réglage le plus bas. À pleine puissance, le bruit monte.",
          "**50 dB(A) est un vrai niveau de conversation**, pas un niveau de chambre. C'est cohérent avec l'usage prévu par la fiche : un petit bureau, une chambre d'amis.",
          "**Les surfaces annoncées sont optimistes** dès que l'isolation est moyenne. Une chambre de 12 m² mal isolée se chauffe mieux avec 1 500 W bien régulés qu'avec 2 500 W en marche forcée."
        ]
      },
      {
        "h2": "3. Le gagnant par usage"
      },
      {
        "table": {
          "head": [
            "Votre situation",
            "Appareil",
            "Pourquoi"
          ],
          "rows": [
            [
              "Petite chambre chauffée tous les soirs",
              "Taurus Nepal 1500",
              "Programmation hebdomadaire, détection de fenêtre ouverte, verrouillage enfant, IP24, posable au mur"
            ],
            [
              "Chambre ou séjour jusqu'à 30 m², silence total",
              "De'Longhi RadiaS Easytronic",
              "Aucun ventilateur, chaleur stable après l'arrêt ; lourd et lent, à installer une fois"
            ],
            [
              "Réveil rapide, chambre froide",
              "Rowenta Intense Comfort Aqua",
              "29 dB(A) annoncés au réglage bas, 2 kg, deux puissances"
            ],
            [
              "Pièce de vie, chaleur ressentie sans attendre",
              "Klarstein HeatPal",
              "Rayonnement direct, silencieux ; chauffe ce qu'il « voit », à placer face à la zone occupée"
            ],
            [
              "Chambre d'amis, usage court",
              "Rowenta Mini Excel Eco Safe",
              "Compact et sécurisé, mais 50 dB(A) : à réserver aux moments où l'on ne dort pas"
            ]
          ]
        }
      },
      {
        "p": "Salle de bain : la place et la notice décident, pas l'indice seul. [Le guide dédié](/guides/chauffage-d-appoint-salle-de-bain)."
      },
      {
        "p": "Deux appareils ne sont pas retenus pour une chambre : le **Mini Excel** à cause du bruit annoncé, et le **Vectissimo** parce que son thermostat mécanique régule moins finement et que 2 400 W sont difficiles à justifier dans une petite pièce. Ils restent pertinents ailleurs, et leurs fiches le disent."
      },
      {
        "h2": "4. Puissance : le repère, et le piège du circuit"
      },
      {
        "p": "Le repère de dimensionnement courant est de l'ordre de **100 W par m²** pour une hauteur de plafond standard, à ajuster fortement selon l'isolation, le nombre de murs extérieurs et le vitrage. Ce n'est pas une norme : c'est un point de départ pour éviter d'acheter 2 000 W pour 9 m²."
      },
      {
        "p": "Le piège est électrique. Un appareil de :"
      },
      {
        "ul": [
          "**1 000 W** appelle environ 4,3 A ;",
          "**1 500 W** environ 6,5 A ;",
          "**2 000 W** environ 8,7 A ;",
          "**2 500 W** environ 10,9 A."
        ]
      },
      {
        "p": "Sur une prise 16 A, un radiateur de 2 500 W occupe presque toute la ligne. Si la même ligne alimente la chambre et le couloir, le disjoncteur fait son travail — au mauvais moment. Vérifiez ce qui partage le circuit avant de choisir la puissance maximale."
      },
      {
        "p": "Côté consommation, le calcul est direct : 2 000 W pendant 2 h = 4 kWh. Le coût dépend de votre tarif ; le détail de la formule est dans [combien consomme un chauffage d'appoint](/guides/consommation-chauffage-d-appoint)."
      },
      {
        "h2": "5. Questions fréquentes"
      },
      {
        "p": "**Soufflant ou bain d'huile pour dormir ?** Bain d'huile, panneau rayonnant ou inertie : aucun ventilateur, donc aucun bruit de soufflerie. Le soufflant reste utile pour chauffer la pièce avant de se coucher, puis s'éteint."
      },
      {
        "p": "**Quelle puissance pour une chambre de 12 m² ?** Le repère donne environ 1 200 W. Un appareil de 1 500 W régulé fait mieux qu'un 2 000 W qui chauffe par à-coups, surtout si la chambre est bien isolée."
      },
      {
        "p": "**Peut-on le laisser branché toute la nuit ?** Un appareil mobile n'est pas prévu pour fonctionner sans surveillance : suivez la notice du fabricant, ne couvrez jamais l'appareil, et dégagez ce qui se trouve autour. Un appareil fixe et programmable est plus adapté à un usage nocturne régulier."
      },
      {
        "p": "**Et pour une chambre de bébé ?** Trois principes raisonnables : un appareil stable ou fixé hors de portée, une régulation qui évite les à-coups, et les distances de la notice respectées. Aucune source normative n'a été vérifiée sur ce cas précis : à confirmer auprès du fabricant avant l'achat, et à arbitrer avec un professionnel de santé pour un nourrisson."
      },
      {
        "p": "**Pourquoi mon soufflant annoncé à 29 dB(A) fait plus de bruit ?** Parce que la mesure correspond généralement au régime le plus bas, à une distance donnée. Le mode turbo est nécessairement plus bruyant."
      },
      {
        "p": "**Un appareil à 30 m² annoncés suffit-il pour 20 m² ?** En théorie oui, en pratique cela dépend de l'isolation et de la température visée. La surface annoncée est un maximum commercial, pas une garantie de confort."
      },
      {
        "h2": "Sources"
      },
      {
        "ul": [
          "Fiches produit Le Climat Idéal des six appareils cités, valeurs reprises des pages marchand Amazon.fr, vérifiées le 27/11/2026.",
          "Calculs de courant : I = P / U, avec U = 230 V (valeurs arrondies).",
          "Repère de puissance au m² : ordre de grandeur d'usage, sans valeur normative publiée — à ajuster selon le logement."
        ]
      },
      {
        "p": "*Le Climat Idéal n'a pas testé ces appareils ; le détail de la méthode de sélection et des sources est sur [la page Méthode](/methode). Aucune mesure de bruit, de consommation ou de température n'a été réalisée pour ce guide ; les chiffres cités sont ceux des fabricants, datés à la source.*"
      },
      {
        "p": "Pour le choix par famille d'appareil plutôt que par pièce : [quel chauffage d'appoint électrique choisir](/chauffages-d-appoint)."
      }
    ]
  },
  {
    "slug": "chauffage-d-appoint-salle-de-bain",
    "category": "chauffage",
    "kicker": "Guide",
    "short": "Chauffage d'appoint en salle de bain",
    "title": "Chauffage d'appoint en salle de bain : la place et la notice décident",
    "metaTitle": "Chauffage d'appoint : salle de bain",
    "description": "Salle de bain : la place et la notice décident, pas l'IP seul. Volumes, IP minimal par zone, et ce que disent les notices Taurus et Rowenta.",
    "answer": "Dans une salle de bain, aucun indice IP ne vaut à lui seul autorisation : la réglementation impose du matériel adapté à l'emplacement, et la notice du fabricant fixe les conditions réelles d'usage. Deux appareils documentés annoncent un usage en salle de bain — le Taurus Nepal 1500 (IP24) et le Rowenta Intense Comfort Aqua (IP21) — avec des réserves explicites dans leurs notices.",
    "publishedAt": "2026-12-04",
    "updatedAt": "2026-12-04",
    "products": [
      "taurus-nepal-1500",
      "rowenta-intense-comfort-aqua"
    ],
    "body": [
      {
        "p": "En tant que Partenaire Amazon, Le Climat Idéal réalise un bénéfice sur les achats remplissant les conditions requises. Cela ne change pas le prix payé. Les liens de ce guide renvoient vers les fiches produit, qui portent les liens partenaires."
      },
      {
        "h2": "1. Ce que la réglementation impose"
      },
      {
        "p": "L'arrêté du 3 août 2016 portant réglementation des installations électriques des bâtiments d'habitation, en vigueur, s'applique aux logements neufs. Deux de ses dispositions concernent directement une salle de bain :"
      },
      {
        "ul": [
          "il exige **une liaison équipotentielle supplémentaire** dans chaque local contenant une baignoire ou une douche (article 2, règle 1) ;",
          "il impose que, dans ces locaux, l'installation soit réalisée **en tenant compte du risque spécifique lié à la présence d'eau et d'électricité**, notamment par du matériel adapté à l'emplacement par rapport à la baignoire ou à la douche (article 2, règle 3)."
        ]
      },
      {
        "p": "L'arrêté ne fixe pas lui-même les distances : il renvoie aux prescriptions de la norme NF C 15-100, qui découpe la pièce en volumes. Je ne reproduis pas ces cotes ici : elles dépendent de la configuration et se lisent dans la norme ou dans la notice de l'appareil."
      },
      {
        "h2": "2. Les zones et les IP que fixe la notice Rowenta"
      },
      {
        "p": "La notice de sécurité du Rowenta décrit le découpage en volumes et l'indice qu'elle exige dans chacun. Ce découpage vient de la norme ; je le cite tel que la notice le présente, pour ce modèle, sans en faire une règle générale valable pour un autre appareil :"
      },
      {
        "table": {
          "head": [
            "Volume",
            "IP minimal exigé"
          ],
          "rows": [
            [
              "Volume 0 (à l'intérieur de la baignoire ou de la douche)",
              "IPX7"
            ],
            [
              "Volume 1",
              "IPX4"
            ],
            [
              "Volume 2",
              "IPX4"
            ],
            [
              "Volume 3",
              "IPX1"
            ]
          ]
        }
      },
      {
        "p": "Deux conséquences :"
      },
      {
        "ul": [
          "**IPX4** correspond au second chiffre 4 : protection contre les projections d'eau. Un appareil **IP24** satisfait l'indice exigé par cette notice pour les volumes 1 et 2.",
          "**IPX1** correspond aux chutes verticales de gouttes. Un appareil **IP21** satisfait cet indice, mais pas l'IPX4 que cette notice exige pour les volumes 1 et 2."
        ]
      },
      {
        "p": "Un indice, même élevé, ne remplace jamais la règle de placement : la notice peut interdire l'appareil près de la baignoire même s'il est bien protégé. C'est le cas ci-dessous."
      },
      {
        "h2": "3. Ce que disent les deux notices"
      },
      {
        "h3": "Taurus Nepal 1500 — IP24"
      },
      {
        "p": "La page officielle Taurus annonce le [Taurus Nepal 1500](/chauffages-d-appoint/taurus-nepal-1500) « safe for bathrooms and humid areas thanks to its IP24 rating ». La notice du constructeur, elle, est plus précise et plus restrictive :"
      },
      {
        "ul": [
          "elle **prévoit le cas d'une fixation murale** dans la salle de bain, sous conditions, notamment que « la prise, le cordon d'alimentation, les interrupteurs ou autres commandes ne soient pas à la portée d'une personne se trouvant dans la baignoire, la douche ou le lavabo » ;",
          "elle **interdit** de placer l'appareil « à proximité d'une baignoire, d'une douche ou d'une piscine » ;",
          "elle demande de **débrancher l'appareil** quand il n'est pas utilisé, « même pour une courte durée », dans une salle de bain."
        ]
      },
      {
        "p": "Autrement dit : l'IP24 satisferait l'indice d'eau des volumes 1 et 2, mais la notice interdit de le placer près de la baignoire ou de la douche. La protection et l'autorisation sont deux choses différentes."
      },
      {
        "h3": "Rowenta Intense Comfort Aqua — IP21"
      },
      {
        "p": "La page officielle Rowenta présente le [Rowenta Intense Comfort Aqua](/chauffages-d-appoint/rowenta-intense-comfort-aqua) comme un « chauffage électrique pour salle de bain » et précise : « utilisation possible dans la salle de bains : ne craint pas les gouttes d'eau grâce à son capot en plastique certifié IP21 »."
      },
      {
        "p": "IP21, donc IPX1 : l'appareil est protégé contre les chutes verticales de gouttes, pas contre les projections. Il satisfait l'IPX1 que sa propre notice exige pour le volume 3, pas l'IPX4 qu'elle exige dans les volumes 1 et 2 : la notice l'exclut donc de ces deux volumes. Satisfaire l'indice d'un volume ne vaut pas autorisation d'usage : c'est la notice qui fixe les conditions."
      },
      {
        "h2": "4. Les quatre autres appareils"
      },
      {
        "p": "Les fiches des quatre autres modèles ([Mini Excel Eco Safe](/chauffages-d-appoint/rowenta-mini-excel-eco-safe), [Vectissimo Turbo](/chauffages-d-appoint/rowenta-vectissimo), [RadiaS Easytronic](/chauffages-d-appoint/delonghi-radia-s-easytronic), [HeatPal](/chauffages-d-appoint/klarstein-heatpal)) n'annoncent **aucun indice IP et aucun usage en salle de bain**. Ce n'est pas la preuve qu'ils sont dangereux : c'est l'absence d'information, et elle suffit à les écarter d'une pièce humide. Ils restent pertinents en chambre, bureau ou séjour."
      },
      {
        "h2": "5. Choisir selon la situation"
      },
      {
        "table": {
          "head": [
            "Votre situation",
            "Réponse",
            "Pourquoi"
          ],
          "rows": [
            [
              "Salle de bain utilisée tous les jours",
              "Un appareil **fixe** installé (radiateur mural, sèche-serviette)",
              "Les deux notices prévoient un usage ponctuel et le débranchement après usage : aucun mobile n'est conçu pour chauffer une salle de bain en continu"
            ],
            [
              "Appoint ponctuel, appareil hors des volumes, commandes hors de portée",
              "Taurus Nepal 1500",
              "IP24 ; la notice prévoit le cas d'une fixation murale en salle de bain, sous conditions, et interdit la proximité de la baignoire ou de la douche"
            ],
            [
              "Vous envisagez le Rowenta Intense Comfort Aqua",
              "Exclu des volumes 1 et 2 par sa notice",
              "IP21 satisfait l'IPX1 (gouttes verticales), pas l'IPX4 que la notice de sécurité Rowenta exige dans les volumes 1 et 2. Restriction de la notice, pas une consigne de placement de notre part ni une autorisation ailleurs"
            ],
            [
              "Pièce d'eau très froide, projections fréquentes",
              "Aucun des six",
              "Aucun appareil mobile documenté pour ce cas : c'est un travail d'installation, pas d'appoint"
            ]
          ]
        }
      },
      {
        "h2": "6. Questions fréquentes"
      },
      {
        "p": "**Peut-on mettre un chauffage d'appoint dans une salle de bain ?** Oui, hors des volumes d'eau et avec une prise hors d'atteinte depuis la baignoire ou la douche, à condition que la notice l'autorise. Sans mention dans la notice, l'appareil n'a pas sa place dans la pièce."
      },
      {
        "p": "**L'IP24 suffit-il ?** Pour le critère de l'eau dans les volumes 1 et 2, oui. Pour l'autorisation, non : la notice Taurus interdit elle-même l'appareil près de la baignoire ou de la douche. L'IP est une condition, pas un feu vert."
      },
      {
        "p": "**Pourquoi un chauffage vendu « pour salle de bain » est-il exclu des volumes 1 et 2 ?** Parce que son IP21 ne protège que des chutes verticales de gouttes (IPX1). La notice de sécurité de la marque exige IPX4 dans les volumes 1 et 2. Le nom commercial ne change pas l'indice."
      },
      {
        "p": "**Peut-on le laisser branché en permanence ?** La notice Taurus demande de débrancher l'appareil après usage dans une salle de bain, même pour une courte durée. Pour un chauffage quotidien, un appareil fixe est la réponse."
      },
      {
        "p": "**Et si je ne connais pas mes volumes ?** Ils dépendent de la position de la baignoire, de la douche et des cloisons. La notice de l'appareil et un électricien tranchent ; un guide ne peut pas le faire à distance."
      },
      {
        "p": "*Le Climat Idéal n'a pas testé ces appareils. Aucune mesure d'étanchéité, de bruit ou de température n'a été réalisée pour ce guide. Les cotes des volumes ne sont pas reproduites : elles relèvent de la norme et de la notice. Les valeurs des fiches produit ont été vérifiées le 27/11/2026.*"
      },
      {
        "p": "Pour le choix par famille d'appareil plutôt que par pièce : [chauffage d'appoint : lequel choisir pour votre pièce](/chauffages-d-appoint)."
      }
    ],
    "sources": [
      {
        "label": "Arrêté du 3 août 2016 (installations électriques des bâtiments d'habitation), article 2, règles 1 et 3 — Légifrance, texte en vigueur au 4 décembre 2026",
        "url": "https://www.legifrance.gouv.fr/loda/id/JORFTEXT000032975211"
      },
      {
        "label": "Notice de sécurité Rowenta (Intense Comfort Aqua) : volumes et IP minimal par volume — lue le 4 décembre 2026",
        "url": "https://dam.groupeseb.com/m/75c8544851dc383d/original/1820015628-Safety.pdf"
      },
      {
        "label": "Rowenta — Intense Comfort Aqua SO9350F0, réf. 1830009459 : IP21 et usage en salle de bains — lue le 4 décembre 2026",
        "url": "https://www.rowenta.fr/p/intense-comfort-aqua-radiateur-dappoint-pour-salle-de-bains-2-000-w/1830009459"
      },
      {
        "label": "Notice Taurus TT1002 à TT2003 (dont TT1503) : consignes de salle de bain — lue le 4 décembre 2026",
        "url": "https://taurus-home.com/cdn/shop/files/MANUAL_Taurus_TT1002_TT1502_TT2002_TT1003_TT1503_TT2003.pdf"
      },
      {
        "label": "Taurus — Nepal 1500 : « safe for bathrooms », IP24 — lue le 4 décembre 2026",
        "url": "https://taurus-home.com/en-de/products/nepal-1500"
      }
    ]
  },
  // ——— Chauffage ———
  {
    slug: 'consommation-chauffage-d-appoint', category: 'chauffage', featured: true,
    kicker: 'Budget', short: 'Consommation',
    title: 'Chauffage d’appoint économique : lequel consomme le moins ?',
    metaTitle: 'Chauffage d’appoint économique : lequel consomme le moins ?',
    description: 'Consommation en kWh et coût par heure de chaque type de chauffage d’appoint électrique, calcul sur un mois et réglages qui font baisser la facture.',
    publishedAt: '2026-11-27', updatedAt: '2026-12-20',
    answer: 'À puissance égale, tous les chauffages d’appoint électriques à résistance consomment autant : 1 000 W pendant une heure, c’est 1 kWh, soit environ 0,20 € au tarif réglementé. Le plus économique est donc celui qui chauffe le moins longtemps : un soufflant pour un quart d’heure, un bain d’huile ou un appareil à inertie avec thermostat pour une soirée.',
    products: ['taurus-nepal-1500', 'delonghi-radia-s-easytronic', 'rowenta-mini-excel-eco-safe', 'klarstein-heatpal'],
    sources: [
      { label: 'EDF — prix du kWh au Tarif Bleu, grille du 1er août 2026 (consultée le 19 décembre 2026)', url: 'https://particulier.edf.fr/fr/accueil/guide-energie/electricite/prix-kwh-electricite.html' },
      { label: 'ADEME — Les bons gestes pour un chauffage plus économique (12 décembre 2025)', url: 'https://agirpourlatransition.ademe.fr/particuliers/amenager-maison/chauffer/bons-gestes-chauffage-plus-economique' }
    ],
    body: [
      { h2: 'Combien coûte une heure de chauffage d’appoint ?' },
      { p: 'Le calcul tient en une ligne : **puissance en kW × heures de chauffe × prix du kWh**. Le tableau prend les puissances maximales des appareils de notre sélection et le Tarif Bleu d’EDF en option Base, à 0,2001 € TTC le kWh pour 3 et 6 kVA ([grille du 1er août 2026](https://particulier.edf.fr/fr/accueil/guide-energie/electricite/prix-kwh-electricite.html)).' },
      { table: { head: ['Appareil', 'Puissance max', 'Une heure à pleine puissance', 'Un mois, 2 h par jour'], rows: [
        ['Panneau rayonnant ([Klarstein HeatPal](/chauffages-d-appoint/klarstein-heatpal))', '1 300 W', '1,3 kWh, soit 0,26 €', '78 kWh, soit 15,61 €'],
        ['Inertie ([Taurus Nepal 1500](/chauffages-d-appoint/taurus-nepal-1500))', '1 500 W', '1,5 kWh, soit 0,30 €', '90 kWh, soit 18,01 €'],
        ['Soufflant céramique ([Rowenta Mini Excel](/chauffages-d-appoint/rowenta-mini-excel-eco-safe))', '2 000 W', '2 kWh, soit 0,40 €', '120 kWh, soit 24,01 €'],
        ['Soufflant céramique ([Rowenta Intense Comfort Aqua](/chauffages-d-appoint/rowenta-intense-comfort-aqua))', '2 000 W', '2 kWh, soit 0,40 €', '120 kWh, soit 24,01 €'],
        ['Convecteur ([Rowenta Vectissimo](/chauffages-d-appoint/rowenta-vectissimo))', '2 400 W', '2,4 kWh, soit 0,48 €', '144 kWh, soit 28,81 €'],
        ['Bain d’huile ([De’Longhi RadiaS](/chauffages-d-appoint/delonghi-radia-s-easytronic))', '2 500 W', '2,5 kWh, soit 0,50 €', '150 kWh, soit 30,02 €']
      ] } },
      { p: 'Les deux heures comptent le temps où la résistance chauffe vraiment, pas le temps où l’appareil est branché. Une fois la pièce à température, le thermostat coupe et relance la chauffe : un bain d’huile allumé quatre heures peut n’en chauffer que deux. Avec l’option Heures Creuses, le même kWh passe à 0,2142 € en heures pleines et à 0,1589 € en heures creuses. Si vous avez une offre de marché, prenez le prix inscrit sur votre facture.' },
      { h2: 'Combien pour ma durée de chauffe ?' },
      { p: 'Divisez vos minutes de chauffe par 60, puis multipliez par la puissance en kW et votre tarif. Au même prix de 0,2001 €/kWh, voici trois exemples à puissance constante.' },
      { ul: [
        '**15 minutes le matin.** Le Rowenta Mini Excel à 2 000 W utilise 0,5 kWh, soit 0,10 €. Sur le Rowenta Intense Comfort Aqua réglé à 1 000 W, comptez 0,25 kWh, soit 0,05 €.',
        '**90 minutes au bureau.** Le Klarstein HeatPal à 1 300 W utilise 1,95 kWh, soit 0,39 €. Le Rowenta Vectissimo à 2 400 W atteint 3,6 kWh, soit 0,72 €.',
        '**Trois heures le soir.** Le Taurus Nepal à 1 500 W utilise 4,5 kWh, soit 0,90 €. Le De’Longhi RadiaS à 2 500 W atteint 7,5 kWh, soit 1,50 €. Si la résistance ne chauffe que la moitié du temps, divisez ces montants par deux.'
      ] },
      { h2: 'Existe-t-il un radiateur électrique « basse consommation » ?' },
      { p: 'Pas au sens où on l’entend pour une ampoule. Un radiateur à résistance transforme déjà toute l’électricité en chaleur : il n’y a pas de perte à supprimer. Un appareil de 500 W consomme deux fois moins qu’un appareil de 1 000 W, mais il chauffe aussi deux fois moins. Dans une pièce froide, il tournera sans s’arrêter et n’atteindra peut-être jamais la température voulue.' },
      { p: 'La seule exception est la pompe à chaleur, donc le climatiseur réversible. Elle prend une partie de la chaleur dans l’air extérieur et en fournit plus que l’électricité qu’elle consomme. C’est une installation, pas un appareil d’appoint que l’on déplace.' },
      { callout: 'Les « économies » annoncées sur un emballage viennent de la régulation : thermostat, programmation, détection de fenêtre ouverte. Elles dépendent de votre usage, pas d’un meilleur rendement de la résistance.', title: 'Méfiance avec les « jusqu’à 50 % d’économie »' },
      { h2: 'Quel type choisir pour consommer moins ?' },
      { p: 'Puisque le rendement est le même partout, c’est la durée d’usage qui décide.' },
      { table: { head: ['Votre usage', 'Type adapté', 'Pourquoi'], rows: [
        ['Moins de 30 minutes, petite pièce', 'Soufflant céramique', 'L’air chauffe tout de suite, vous coupez en partant'],
        ['Un poste fixe : bureau, canapé', 'Panneau rayonnant', 'Il chauffe la personne en face, sans attendre que toute la pièce monte'],
        ['Une soirée entière', 'Bain d’huile', 'La chaleur continue après la coupure du thermostat'],
        ['Tous les jours aux mêmes heures', 'Inertie programmable', 'La programmation évite de chauffer une pièce vide']
      ] } },
      { h2: 'Radiateur à inertie ou bain d’huile pour un bureau ?' },
      { p: 'Si vous travaillez dans la même pièce à heures fixes, le [Taurus Nepal 1500](/chauffages-d-appoint/taurus-nepal-1500) permet de programmer la semaine. [Taurus](https://taurus-home.com/en-de/products/nepal-1500) indique un support mural et des roulettes. Pour un bureau partagé, vérifiez qui peut modifier les horaires.' },
      { p: 'Si vous changez de pièce, le [De’Longhi RadiaS Easytronic](/chauffages-d-appoint/delonghi-radia-s-easytronic) roule au sol et conserve de la chaleur après la coupure. Il reste encombrant à porter dans un escalier. [De’Longhi](https://www.delonghi.com/fr-fr/p/radias-radiateur-bain-dhuile-radias-easytronic-trrse1225/TRRSE1225.html) décrit le réglage de la température du TRRSE1225. Si un planning hebdomadaire est indispensable, vérifiez la référence exacte proposée par le vendeur.' },
      { p: 'Le bain d’huile a lui aussi de l’inertie. À température de confort égale, les deux puissances maximales ne suffisent pas à prévoir la facture. Pour comparer vos journées, relevez le temps de chauffe effectif sur les mêmes horaires.' },
      { h2: 'Un chauffage d’appoint fait-il vraiment baisser la facture ?' },
      { p: 'Pas toujours. L’ADEME classe les radiateurs d’appoint parmi les équipements [à éviter, car très énergivores](https://agirpourlatransition.ademe.fr/particuliers/amenager-maison/chauffer/bons-gestes-chauffage-plus-economique). Si vous devez en utiliser un, elle conseille un modèle électrique rayonnant ou à bain d’huile plutôt qu’un appareil au pétrole ou au gaz, pour des raisons de monoxyde de carbone, d’incendie et de qualité de l’air.' },
      { ul: [
        '**Il peut être utile** si vous chauffez une seule pièce quelques heures et que vous baissez le chauffage du reste du logement en même temps.',
        '**Il alourdit la facture** si vous l’ajoutez à un chauffage central qui continue de tourner au même réglage.',
        '**Il cache un autre problème** si vous en avez besoin tous les jours dans la même pièce : radiateur mal réglé, courant d’air, isolation insuffisante.'
      ] },
      { h2: 'Les réglages qui font baisser la consommation' },
      { ul: [
        '**Réglez la bonne température.** L’ADEME recommande 19 °C dans une pièce de vie occupée, 16 à 17 °C quand elle est vide, 17 °C la nuit dans une chambre.',
        '**Fermez la porte** de la pièce chauffée et bloquez l’air froid en bas des portes qui donnent sur l’extérieur ou le cellier.',
        '**Fermez volets et rideaux** le soir, sans couvrir l’appareil.',
        '**Programmez l’arrêt**, surtout pour un soufflant sans programmation : c’est l’oubli qui coûte cher.',
        '**Surveillez l’humidité.** Une pièce humide paraît plus froide. Si vos vitres ruissellent, commencez par [traiter la condensation](/guides/condensation-fenetre).'
      ] },
      { h2: 'Questions fréquentes' },
      { h3: 'Combien consomme un radiateur de 2 000 W par jour ?' },
      { p: 'S’il chauffe quatre heures à pleine puissance, 8 kWh, soit environ 1,60 € au Tarif Bleu. Avec un thermostat et une porte fermée, la résistance s’arrête régulièrement et le total baisse.' },
      { h3: 'Un bain d’huile consomme-t-il moins qu’un soufflant ?' },
      { p: 'Non, à puissance et durée de chauffe égales. Il est plus agréable sur une longue durée, parce que l’huile continue de restituer sa chaleur pendant les pauses du thermostat. Pour dix minutes, c’est l’inverse : il n’aura pas eu le temps de chauffer.' },
      { h3: 'Faut-il le laisser allumé toute la journée ?' },
      { p: 'Non, sauf besoin de hors-gel. Chauffer une pièce vide consomme sans confort. Laissez l’appareil couper, puis relancez-le un peu avant votre retour s’il est programmable.' },
      { p: 'Pour la pièce où l’on dort, voyez [chauffer une chambre sans surconsommer](/guides/chauffage-d-appoint-chambre). Pour comparer les six modèles, la sélection complète est sur la page [chauffage d’appoint](/chauffages-d-appoint).' }
    ]
  },

  // ——— Humidificateurs ———
  {
    slug: 'quel-humidificateur-choisir', category: 'humidificateur', featured: true,
    kicker: 'Guide d’achat', short: 'Quel humidificateur ?',
    title: 'Quel humidificateur d’air choisir ?',
    description: 'Ultrasons, évaporation ou vapeur : les vraies différences, le débit à viser selon la pièce et les points d’entretien à anticiper.',
    publishedAt: '2026-11-27', updatedAt: '2026-12-26',
    answer: 'Pour une chambre, un humidificateur à ultrasons avec capteur d’humidité est simple et silencieux, à condition d’utiliser une eau peu calcaire. Si votre eau est dure, préférez l’évaporation (pas de poussière blanche). La vapeur chaude est la plus hygiénique mais consomme nettement plus.',
    products: ['levoit-dual-200s', 'philips-humidificateur-2000-hu2510', 'stadler-form-oskar'],
    sources: [SRC.epaHumid, SRC.epaMold],
    body: [
      { h2: 'Avez-vous vraiment besoin d’humidifier ?' },
      { p: 'Commencez par mesurer : un hygromètre coûte peu et évite d’humidifier à l’aveugle. L’agence américaine de l’environnement (EPA) recommande de rester sous 60 % d’humidité relative. **Visez 40 à 50 %.** En hiver, le chauffage fait souvent descendre l’air intérieur sous ces valeurs. D’où vient ce repère : [le bon taux d’humidité](/guides/taux-humidite-ideal-maison).' },
      { h2: 'Ultrasons, évaporation ou vapeur : quelle différence ?' },
      { table: { head: ['Technologie', 'Principe', 'Points forts', 'Points faibles'], rows: [
        ['Ultrasons', 'Une membrane vibrante pulvérise l’eau en brume froide', 'Silencieux, faible consommation, peu cher', 'Avec une eau calcaire, dépôt de « poussière blanche » ; nettoyage régulier'],
        ['Évaporation', 'Un ventilateur souffle sur une mèche imbibée', 'Pas de poussière blanche, s’autorégule naturellement', 'Mèche/filtre à remplacer, léger souffle'],
        ['Vapeur chaude', 'L’eau est portée à ébullition', 'Vapeur sans micro-organismes ni minéraux', 'Consommation élevée, vapeur chaude, détartrage']
      ] } },
      { p: 'L’EPA rappelle que les humidificateurs à ultrasons dispersent les minéraux de l’eau du robinet dans l’air, d’où le dépôt blanc sur les meubles. Une eau à faible teneur en minéraux limite ce phénomène et l’entartrage.' },
      { h2: 'Quel humidificateur choisir pour la chambre ?' },
      { p: 'Pour une courte séance avant le coucher, le [Levoit Classic 160](/humidificateurs/levoit-classic-160) se règle à la molette. Ses 25 h d’autonomie supposent le débit le plus bas. Si vous voulez que la brume suive le taux d’humidité pendant la nuit, le [Dual 200S](/humidificateurs/levoit-dual-200s) utilise son capteur pour la réguler.' },
      { h3: 'Et si l’eau du robinet est calcaire ?' },
      { p: 'Si les meubles se couvrent de poussière blanche, le [Philips HU2510/10 à évaporation](/humidificateurs/philips-humidificateur-2000-hu2510) diffuse l’humidité à travers une mèche. Comptez le remplacement de ce filtre dans le budget et surveillez l’humidité avec un hygromètre.' },
      { h2: 'Quel débit et quel réservoir choisir ?' },
      { ul: [
        '**Le débit** (en ml/h) indique la quantité d’eau diffusée. C’est la donnée la plus utile pour comparer, quand le fabricant la publie.',
        '**Le réservoir** fixe l’autonomie : 2 à 3 L pour une nuit en chambre, 4 L et plus pour un séjour.',
        '**L’hygrostat** (capteur + arrêt automatique) évite de dépasser le bon taux. C’est le critère que nous jugeons le plus important.'
      ] },
      { h2: 'Quel entretien prévoir ?' },
      { p: 'L’eau stagnante favorise le développement de micro-organismes. L’EPA conseille de vider, sécher et remplir le réservoir chaque jour, et de nettoyer l’appareil tous les trois jours. Un réservoir à large ouverture se nettoie beaucoup plus facilement. Voir [entretenir un humidificateur](/guides/entretenir-humidificateur).' },
      { callout: 'Ne mettez jamais d’huiles essentielles dans le réservoir sauf si la notice le prévoit explicitement (certains modèles ont un tampon dédié). Pour un nourrisson ou une personne asthmatique, demandez conseil à un professionnel de santé.', title: 'Prudence' },
      { p: 'Les valeurs de cette page viennent des fiches constructeur, datées sur chaque fiche produit. Aucun appareil n’a été testé : la façon dont une fiche est construite, et ce qu’elle ne prouve pas, est décrite dans [notre méthode](/methode).' }
    ]
  },
  {
    slug: 'taux-humidite-ideal-maison', category: 'humidificateur', featured: true,
    kicker: 'Comprendre', short: 'Taux d’humidité idéal',
    title: 'Quel taux d’humidité dans une maison et une chambre ?',
    metaTitle: 'Taux d’humidité idéal : maison et chambre',
    description: 'Taux d’humidité idéal en maison et chambre (40 à 50 %), seuil de 70 %, humidificateur ou déshumidificateur : repères sourcés, comparatif documenté, non testé.',
    publishedAt: '2026-11-27', updatedAt: '2026-12-26',
    answer: 'Dans une maison comme dans une chambre, visez entre 40 et 50 % d’humidité relative, et restez sous 60 % selon l’EPA : au-delà de 70 %, l’excès d’humidité peut favoriser les moisissures. Mesurez d’abord avec un hygromètre, aérez au moins 10 minutes par jour et écartez toute infiltration avant d’équiper.',
    products: ['levoit-dual-200s', 'stadler-form-oskar', 'bosch-dry-2000', 'meaco-arete-two-20l', 'meaco-dd8l-zambezi'],
    sources: [SRC.epaMold, SRC.ademe, SRC.aeration, SRC.ceremaAtmo, SRC.bosch, SRC.arete, SRC.zambezi, SRC.dns65],
    body: [
      { h2: 'Quel taux d’humidité viser ?' },
      { table: { head: ['Humidité relative', 'Ce qui se passe', 'Que faire'], rows: [
        ['Moins de 30 %', 'Air sec : inconfort possible (peau, gorge, électricité statique, boiseries)', 'Vérifier les mesures, envisager un humidificateur sans dépasser 50 %'],
        ['30 à 40 %', 'Convient selon l’EPA, un peu sec selon l’ADEME', 'Rien si vous ne ressentez aucune gêne'],
        ['40 à 50 %', 'Convient selon l’EPA et l’ADEME', 'Rien, sinon aérer chaque jour'],
        ['50 à 60 %', 'Convient selon l’ADEME, à surveiller selon l’EPA', 'Aérer et contrôler la ventilation'],
        ['60 à 70 %', 'Au-dessus du plafond conseillé par l’EPA', 'Chercher la source de vapeur, ventiler, contrôler les parois froides'],
        ['Plus de 70 %', 'Excès d’humidité pouvant favoriser les moisissures (Cerema / ATMO Grand Est)', 'Traiter d’abord la cause et la ventilation ; voir si un [déshumidificateur](/guides/quel-deshumidificateur-choisir) peut dépanner']
      ] } },
      { h2: 'Pourquoi lit-on 30 à 50 % ou 40 à 60 % ?' },
      { p: 'Les deux repères coexistent. L’agence américaine de l’environnement ([EPA](https://www.epa.gov/mold/brief-guide-mold-moisture-and-your-home), page mise à jour le 18 février 2026) recommande de rester sous **60 %** d’humidité relative, idéalement entre **30 et 50 %**, pour limiter le risque de moisissures. L’[ADEME](https://agirpourlatransition.ademe.fr/particuliers/amenager-maison/chauffer/bons-gestes-chauffage-plus-economique) retient **40 à 60 %** comme plage de confort. **Entre 40 et 50 %, vous respectez les deux repères**, y compris dans une chambre.' },
      { h2: 'Que signifie un taux supérieur à 70 % ?' },
      { p: 'Un rapport du [Cerema et d’ATMO Grand Est](https://www.grand-est.developpement-durable.gouv.fr/IMG/pdf/20200616_gite_alsacien.pdf) (16 juin 2020, p. 12, hébergé par la DREAL Grand Est) rappelle qu’une humidité relative **supérieure à 70 %** peut favoriser le développement de moisissures. Au-delà de ce seuil, l’objectif n’est pas d’acheter un appareil au hasard, mais de comprendre d’où vient l’eau dans l’air.' },
      { ul: [
        '**Une hausse ponctuelle** (douche, cuisson, linge étendu) doit redescendre après aération ou extraction. Un pic de 15 minutes après une douche ne suffit pas à diagnostiquer un logement humide.',
        '**Un taux durablement au-dessus de 70 %** dans une pièce aérée signale souvent un défaut de ventilation, un pont thermique (mur froid) ou une entrée d’eau (infiltration, fuite, remontée capillaire).',
        '**Dans une chambre**, la respiration nocturne et une porte fermée font monter l’humidité relative : relevez le taux le matin avant d’ouvrir, puis après 10 minutes d’aération.'
      ] },
      { p: 'Sur la question des effets respiratoires ou allergiques, référez-vous aux recommandations des autorités sanitaires et à un professionnel de santé. Ce guide se limite aux repères d’hygrométrie et aux limites techniques des appareils.' },
      { h2: 'Comment mesurer l’humidité ?' },
      { p: 'Placez un hygromètre à hauteur d’homme, loin d’une fenêtre, d’un radiateur, d’une bouche de VMC et de la salle de bain. Dans une chambre, évitez la table de chevet collée à un mur extérieur. Faites plusieurs relevés sur plusieurs jours : l’humidité relative varie avec la température intérieure, les douches, la cuisine, le séchage du linge et le chauffage.' },
      { h2: 'Pourquoi l’air est-il si sec en hiver ?' },
      { p: 'L’air froid extérieur contient peu de vapeur d’eau. Une fois réchauffé à l’intérieur, son humidité relative chute. C’est pourquoi un logement chauffé paraît souvent plus sec en hiver, même sans changement d’aération.' },
      { h2: 'Faut-il aérer même en hiver ?' },
      { p: 'Le [ministère de la Transition écologique](https://www.ecologie.gouv.fr/politiques-publiques/qualite-lair-interieur) (page mise à jour le 24 avril 2025) recommande d’ouvrir les fenêtres en grand **au moins 10 minutes par jour**, été comme hiver, et davantage lors d’activités générant de la vapeur. Aérer renouvelle l’air et évacue l’humidité produite à l’intérieur.' },
      { h2: 'Trop humide : quand un déshumidificateur se justifie' },
      { p: 'Un déshumidificateur devient pertinent lorsque le taux reste au-dessus de 60 % malgré une aération quotidienne et une VMC en état de marche — par exemple pour sécher du linge en hiver, assécher une pièce peu ventilée ou réduire une [condensation persistante sur les vitres](/guides/condensation-fenetre). **Il ne règle ni une infiltration, ni une fuite, ni une VMC en panne** : si un mur reste mouillé ou si l’air stagne, il faut traiter la cause avant de brancher un appareil.' },
      { p: 'Le point piège sur les fiches techniques est l’écart entre la **capacité commerciale** (souvent mesurée à 30 °C et 80 % d’humidité relative) et l’**extraction réelle** à température domestique. À 20 °C et 60 % d’humidité, un appareil vendu comme « 20 L » extrait nettement moins d’eau par jour. Comparez toujours les débits à température et humidité égales, selon les données fabricants datées ci-dessous.' },
      { table: { head: ['Modèle', 'Technologie', 'Extraction annoncée (fabricant)', 'Pièce / plage', 'Bruit annoncé', 'Relevé'], rows: [
        ['[Meaco Arete Two 20L](/deshumidificateurs/meaco-arete-two-20l)', 'Compresseur', '20,45 L/j (30 °C, 80 % HR) ; 8,5 L/j (20 °C, 60 % HR) ; 3,35 L/j (10 °C, 60 % HR)', '5 à 35 °C, surface non publiée', 'dès 38 dB', '19/12/2026'],
        ['[Bosch Dry 2000](/deshumidificateurs/bosch-dry-2000)', 'Compresseur', '12 L/j (30 °C, 80 % HR) ; 7 L/j (27 °C, 60 % HR) ; 20 °C non précisé', 'Jusqu’à 24 m², 5 à 35 °C', '35–38 dB(A)', '19/12/2026'],
        ['[Bosch Dry 4000](/deshumidificateurs/bosch-dry-4000)', 'Compresseur', '16 L/j (30 °C, 80 % HR) ; 9,5 L/j (27 °C, 60 % HR) ; 20 °C non précisé', 'Jusqu’à 33 m², 5 à 35 °C', '38–40 dB(A)', '19/12/2026'],
        ['[Meaco DD8L Zambezi](/deshumidificateurs/meaco-dd8l-zambezi)', 'Dessiccation', '3,9 / 8 / 8,3 L/j (20 °C, 60 % HR, vitesses 1 à 3)', 'Jusqu’à 42 m², 1 à 37 °C', 'dès 41 dB', '19/12/2026'],
        ['[De’Longhi DNS65](/deshumidificateurs/delonghi-tasciugo-ariadry-light-dns65)', 'Dessiccation', '6 L/j (30 °C, 80 % HR)', 'Non publiées', '34 dB(A)', '19/12/2026']
      ] } },
      { p: 'Pour approfondir sans refaire le choix ici : parcourez la sélection [déshumidificateurs](/deshumidificateurs), le comparatif technique [compresseur ou dessiccation](/guides/quel-deshumidificateur-choisir) (utile pour choisir entre pièce chauffée et pièce froide) et le guide [déshumidificateur silencieux pour une chambre](/guides/deshumidificateur-silencieux). Appareils non testés. Ces chiffres proviennent des fiches et notices des fabricants.' },
      { h2: 'Humidificateur ou déshumidificateur ?' },
      { p: 'Les deux appareils ont des rôles opposés. Choisissez uniquement après plusieurs mesures à l’hygromètre, pas au ressenti.' },
      { table: { head: ['Situation mesurée', 'Famille adaptée', 'À retenir'], rows: [
        ['Sous 30 % durablement (souvent en hiver, pièce chauffée)', 'Humidificateur', 'Ajouter de l’eau sans dépasser 50 % ; voir le [guide d’achat](/guides/quel-humidificateur-choisir) et l’[entretien](/guides/entretenir-humidificateur)'],
        ['Entre 30 et 40 %', 'Aucun appareil sans gêne ressentie', 'Refaire des mesures sur plusieurs jours ; en cas de gêne, un humidificateur réglé à 50 % au plus'],
        ['Entre 40 et 50 %', 'Aucun appareil', 'Maintenir l’aération quotidienne (10 minutes minimum)'],
        ['Entre 50 et 60 %', 'Aucun appareil dans la plupart des cas', 'Aérer, vérifier la ventilation et surveiller le taux'],
        ['Au-dessus de 60 % malgré aération (et surtout > 70 %)', 'Déshumidificateur (en appoint)', 'Vérifier d’abord ventilation et infiltrations ; comparer à température réelle']
      ] } },
      { callout: 'Si le taux dépasse régulièrement 60 % (et à plus forte raison 70 %), cherchez d’abord la source de vapeur, vérifiez la VMC et écartez toute infiltration. En cas de [buée persistante aux vitres](/guides/condensation-fenetre), voyez les gestes prioritaires avant d’acheter.', title: 'Excès d’humidité' },
      { callout: 'Pour un air durablement sous 30 %, le [Levoit Dual 200S](/humidificateurs/levoit-dual-200s) (ultrasons, 3 L, 10 à 27 m², relevé du 19/12/2026) cible une chambre avec capteur intégré, et le [Stadler Form Oskar](/humidificateurs/stadler-form-oskar) (évaporation, 3,5 L, jusqu’à 50 m², 370 g/h max., relevé du 21/12/2026) vise un séjour. Ne les utilisez que si les mesures confirment un air sec.', title: 'Air sec' }
    ]
  },
  {
    slug: 'entretenir-humidificateur', category: 'humidificateur',
    kicker: 'Entretien', short: 'Entretien',
    title: 'Entretenir un humidificateur : le bon rythme',
    description: 'Vider, rincer, détartrer : les gestes simples pour qu’un humidificateur reste hygiénique, et l’eau à utiliser.',
    publishedAt: '2026-11-27', updatedAt: '2026-12-26',
    answer: 'Chaque jour : videz, séchez et remplissez le réservoir. Tous les trois jours : nettoyez-le selon la notice. Utilisez une eau peu minéralisée pour limiter tartre et poussière blanche.',
    products: ['philips-humidificateur-2000-hu2510', 'stadler-form-oskar'],
    sources: [SRC.epaHumid],
    body: [
      { h2: 'À quel rythme nettoyer un humidificateur ?' },
      { ul: [
        '**Tous les jours** : vider l’eau restante, sécher, remettre de l’eau propre. L’eau qui stagne favorise les micro-organismes.',
        '**Tous les trois jours** : nettoyer le réservoir et les parties en contact avec l’eau, avec le produit indiqué par le fabricant, puis rincer soigneusement.',
        '**Selon la notice** : remplacer mèche, filtre ou cartouche. Un filtre encrassé humidifie moins et peut devenir un nid à bactéries.',
        '**En fin de saison** : nettoyer, sécher complètement et ranger à vide.'
      ] },
      { p: 'Pour réduire ces gestes dès l’achat, le guide d’achat explique comment choisir [un modèle facile à entretenir](/guides/quel-humidificateur-choisir).' },
      { h2: 'Quelle eau utiliser ?' },
      { p: 'L’EPA recommande une eau à faible teneur en minéraux (par exemple distillée) pour limiter l’entartrage et, sur les modèles à ultrasons, la poussière blanche. Les modèles à évaporation et à vapeur sont moins concernés par la poussière blanche, mais s’entartrent aussi.' },
      { callout: 'Les produits d’entretien et de détartrage doivent être ceux autorisés par la notice : certains matériaux ou membranes ne supportent pas tous les produits.', title: 'Suivez la notice' }
    ]
  },

  {
    slug: 'condensation-fenetre', category: 'deshumidificateur',
    kicker: 'Comprendre', short: 'Condensation aux fenêtres',
    title: 'Condensation sur les fenêtres : pourquoi, et que faire ?',
    metaTitle: 'Condensation fenêtre : causes et solutions',
    description: 'Buée sur les vitres le matin, humidité dans la maison : d’où vient la condensation, quand s’inquiéter et les gestes qui la font baisser.',
    publishedAt: '2026-12-15', updatedAt: '2026-12-20',
    answer: 'La condensation apparaît quand l’air humide de la pièce touche une surface plus froide que son point de rosée, souvent la vitre. Elle signale un air trop humide pour la température du vitrage. Faites baisser l’humidité : aérez chaque jour, évacuez la vapeur à la source (douche, cuisine, linge) et vérifiez la ventilation.',
    products: [],
    sources: [SRC.epaMold, SRC.aeration],
    body: [
      { h2: 'Pourquoi les vitres se couvrent-elles de buée ?' },
      { p: 'L’air contient de la vapeur d’eau. Plus il est chaud, plus il peut en porter. Quand il touche une surface froide, il se refroidit et, sous une certaine température (le **point de rosée**), l’eau en trop se dépose en gouttelettes. En hiver, la vitre est souvent la surface la plus froide de la pièce.' },
      { p: 'Le point de rosée dépend de l’humidité de l’air. Pour une pièce à 20 °C :' },
      { table: { head: ['Humidité relative à 20 °C', 'Point de rosée', 'Ce que ça veut dire'], rows: [
        ['40 %', 'environ 6 °C', 'Condensation rare, sauf vitrage très froid'],
        ['50 %', 'environ 9 °C', 'Buée possible sur un simple vitrage'],
        ['60 %', 'environ 12 °C', 'Buée fréquente, aussi sur les angles et murs froids'],
        ['70 %', 'environ 14 °C', 'Condensation abondante, risque de moisissures']
      ] } },
      { p: 'Valeurs calculées avec la formule de Magnus, arrondies au degré. La surface intérieure d’un simple vitrage peut descendre nettement plus bas que celle d’un double vitrage récent.' },
      { h2: 'Est-ce grave ?' },
      { p: 'Un peu de buée le matin sur une chambre fermée toute la nuit, qui disparaît en aérant, n’est pas un problème en soi. Elle devient un signal d’alerte quand elle **ruisselle tous les jours**, mouille les joints ou les appuis de fenêtre, ou s’accompagne de taches noires. L’agence américaine de l’environnement le dit simplement : la condensation peut être le signe d’une humidité trop élevée, et il faut alors sécher la surface mouillée et réduire la source d’humidité ([EPA](https://www.epa.gov/mold/brief-guide-mold-moisture-and-your-home)). Pour savoir quel taux viser et comment le mesurer, voir notre guide [quel taux d’humidité dans une maison](/guides/taux-humidite-ideal-maison).' },
      { h2: 'D’où vient l’humidité ?' },
      { p: 'Surtout de ce qui se passe dans le logement : respiration pendant la nuit, douches, cuisine sans couvercle ni hotte, linge qui sèche à l’intérieur, plantes nombreuses. Plus rarement d’un problème du bâti : infiltration, remontée capillaire, ventilation (VMC) bouchée ou arrêtée.' },
      { h2: 'Que faire, dans l’ordre ?' },
      { ul: [
        '**Mesurer** avec un hygromètre, pour savoir si l’air est vraiment trop humide ([comment faire](/guides/taux-humidite-ideal-maison)).',
        '**Aérer** fenêtres grandes ouvertes dans toutes les pièces, au moins 10 minutes par jour, été comme hiver, comme le préconisent les pouvoirs publics ([ministère de la Transition écologique](https://www.ecologie.gouv.fr/politiques-publiques/qualite-lair-interieur)). L’EPA conseille aussi d’aérer ou de ventiler pendant la douche et la cuisine ([EPA](https://www.epa.gov/mold/brief-guide-mold-moisture-and-your-home)).',
        '**Évacuer à la source** : hotte en marche, couvercle sur les casseroles, porte de la salle de bain fermée pendant la douche puis pièce aérée.',
        '**Vérifier la ventilation** : bouches de VMC propres, entrées d’air des fenêtres jamais obstruées.',
        '**Sécher le linge dehors** ou dans une pièce ventilée, porte fermée.',
        '**Chauffer régulièrement** : une pièce laissée très froide rend ses murs et ses vitres plus propices à la condensation. Le guide [consommation d’un chauffage d’appoint](/guides/consommation-chauffage-d-appoint) aide à chiffrer un appoint ponctuel.'
      ] },
      { h2: 'Un déshumidificateur est-il utile avant d’allumer le chauffage ?' },
      { p: 'Parfois. Relevez la température et l’humidité avant d’aérer, puis à nouveau une fois la pièce revenue à la même température. Si la buée disparaît et que le taux reste modéré, une vitre froide peut expliquer les gouttes. Inutile d’acheter un appareil pour ce seul constat.' },
      { p: 'Si l’humidité reste régulièrement au-dessus de 60 % malgré l’aération, par exemple quand du linge sèche dans la pièce, un déshumidificateur peut retirer une partie de l’eau. Chauffer fait baisser l’humidité relative en réchauffant l’air. Cela ne retire pas l’eau du logement. Une fuite ou une ventilation en panne demande une intervention à la source.' },
      { callout: 'Dans une pièce fraîche, regardez la capacité d’extraction à basse température. Le [guide de choix](/guides/quel-deshumidificateur-choisir) explique la différence entre les technologies. [Comparer les déshumidificateurs par pièce](/deshumidificateurs).', title: 'Si l’excès d’humidité persiste' },
      { p: 'Les informations de cette page viennent des sources citées ci-dessous. Aucun appareil n’a été testé : [notre méthode](/methode) explique comment nous travaillons.' }
    ]
  },

  // ——— Déshumidificateurs ———
  {
    slug: 'deshumidificateur-silencieux', category: 'deshumidificateur',
    kicker: 'Guide d’achat', short: 'Déshumidificateur silencieux',
    title: 'Quel déshumidificateur silencieux choisir pour une chambre ?',
    description: 'Bruit, voyants, reprises du ventilateur et température de la chambre. Comparez les modes de nuit des Bosch Dry, du De’Longhi DNS65 et du Meaco Arete Two.',
    publishedAt: '2026-12-20', updatedAt: '2026-12-26',
    answer: 'Si les changements de bruit vous réveillent, déshumidifiez la chambre en journée et coupez l’appareil au coucher. Si l’humidité remonte pendant la nuit, le Bosch Dry 2000 permet de régler une consigne à ventilation réduite. Une fois la consigne atteinte, il se réactive toutes les 20 minutes pour contrôler l’air.',
    products: ['bosch-dry-2000', 'bosch-dry-4000', 'delonghi-tasciugo-ariadry-light-dns65'],
    sources: [SRC.bosch, SRC.dns65, SRC.arete, SRC.epaMold],
    body: [
      { h2: 'Faut-il le laisser tourner la nuit ?' },
      { p: 'Faites un premier essai sans appareil la nuit. Relevez l’humidité et la température au coucher, après avoir fait fonctionner l’appareil en journée, puis au réveil avant d’ouvrir la fenêtre. Si l’air reste entre 40 et 50 % d’humidité, [le repère que nous retenons](/guides/taux-humidite-ideal-maison), vous pouvez garder ce rythme.' },
      { p: 'Si vous dépassez régulièrement 60 %, vérifiez les entrées d’air et la ventilation. Une chambre plus froide le matin peut aussi afficher un taux plus élevé avec la même quantité d’eau dans l’air. En cas de buée, commencez par le [diagnostic des fenêtres](/guides/condensation-fenetre).' },
      { h2: 'Quels réglages pour dormir dans la même pièce ?' },
      { p: 'Les données ci-dessous viennent des fabricants. Un tiret indique une valeur absente de la fiche consultée. Les plages Bosch correspondent à la pression acoustique minimale et maximale de chaque appareil. Aucune valeur ne décrit à elle seule une nuit complète.' },
      { table: { head: ['Modèle', 'Bruit annoncé', 'Température d’usage', 'Réglage et limite', 'Source'], rows: [
        ['[Bosch Dry 2000](/deshumidificateurs/bosch-dry-2000)', '35 à 38 dB(A)', '5 à 35 °C', 'Mode Nuit, ventilation lente. Contrôle toutes les 20 min après arrêt à la consigne.', '[Bosch, p. 136 et 144](https://www.bosch-homecomfort.com/web-etk/documents/doc?id=174294633#page=144)'],
        ['[Bosch Dry 4000](/deshumidificateurs/bosch-dry-4000)', '38 à 40 dB(A)', '5 à 35 °C', 'Même cycle de nuit. Extraction plus élevée, avec le même bac de 2,5 L.', '[Bosch, p. 136 et 144](https://www.bosch-homecomfort.com/web-etk/documents/doc?id=174294633#page=144)'],
        ['[De’Longhi DNS65](/deshumidificateurs/delonghi-tasciugo-ariadry-light-dns65)', '34 dB(A), plage non précisée', '—', 'Fonction confort/auto. Niveau par vitesse non détaillé.', '[De’Longhi](https://www.delonghi.com/fr-fr/p/tasciugo-ariadry-light-dns65-tasciugo-ariadry-light-dehumidifier/DNS65.html?pid=0148112605)'],
        ['[Meaco Arete Two 20L](/deshumidificateurs/meaco-arete-two-20l)', 'Dès 38 dB, maximum non précisé', '5 à 35 °C', 'Mode Nuit. Le niveau minimal annoncé ne précise pas le bruit à chaque reprise.', '[Meaco](https://eu.meaco.com/fr/products/meacodry-arete-two-20l-luftentfeuchter-luftreiniger)']
      ] } },
      { h2: 'Quel modèle retenir selon votre sommeil ?' },
      { p: '**Un changement de régime vous réveille.** Avec les deux Bosch, le ventilateur ralentit en mode Nuit et les voyants de commande s’éteignent. Une fois le taux atteint, le cercle lumineux clignote en veille, comme le précise la [notice Bosch, p. 136](https://www.bosch-homecomfort.com/web-etk/documents/doc?id=174294633#page=136). Lors du contrôle suivant, si l’air est encore trop humide, l’appareil continue de tourner. Essayez ce cycle pendant la lecture du soir avant de le laisser fonctionner la nuit.' },
      { p: '**Un souffle régulier vous convient.** Pour une chambre chauffée, le Dry 2000 est le premier à regarder entre les deux Bosch. À 27 °C et 60 % d’humidité, il extrait 7 L/j contre 9,5 L/j pour le Dry 4000. Le second se justifie surtout si vous avez aussi du linge à sécher en journée. Pour une chambre à 18 °C, la notice ne permet pas de chiffrer cet écart.' },
      { p: '**La chambre est peu chauffée.** La plage de fonctionnement indique quand un appareil peut tourner. Pour savoir ce qu’il retire vraiment, consultez aussi [les mesures à 10 et 20 °C](/guides/quel-deshumidificateur-choisir). Le DNS65 à dessiccation mérite alors un examen, mais sa fiche française ne donne pas de mesure d’extraction à 10 °C.' },
      { h2: 'Peut-on comparer 34 et 35 dB(A) ?' },
      { p: 'Il manque un protocole commun aux marques, avec la même distance, la même vitesse et les mêmes conditions. Une différence de 1 dB entre deux fiches ne permet donc pas de désigner le modèle le plus discret près de votre lit. Avant le coucher, écoutez un cycle depuis le lit en vérifiant aussi les vibrations et la lumière des voyants.' },
      { callout: 'Si vous prévoyez de déplacer l’appareil entre chambre, séjour et buanderie, [comparez les cinq déshumidificateurs par pièce](/deshumidificateurs). Vous y trouverez aussi le coût de huit heures de marche.', title: 'Pour un usage dans plusieurs pièces' }
    ]
  },

  {
    slug: 'quel-deshumidificateur-choisir', category: 'deshumidificateur', featured: true,
    kicker: 'Guide d’achat', short: 'Quel déshumidificateur ?',
    title: 'Quel déshumidificateur choisir : compresseur ou dessiccation ?',
    metaTitle: 'Quel déshumidificateur choisir ? Compresseur ou dessiccation',
    description: 'Compresseur ou dessiccation, capacité réelle en litres par jour, température de la pièce, consommation : les critères qui comptent pour choisir un déshumidificateur.',
    publishedAt: '2026-12-15', updatedAt: '2026-12-26',
    answer: 'Choisissez d’abord selon la température de la pièce. Chauffée, un compresseur est le plus sobre. Froide (cellier, garage, véranda), un modèle à dessiccation garde son efficacité. Comparez ensuite l’extraction publiée à température et humidité égales, pas la capacité affichée dans le nom.',
    products: ['meaco-arete-two-20l', 'bosch-dry-2000', 'bosch-dry-4000', 'meaco-dd8l-zambezi', 'delonghi-tasciugo-ariadry-light-dns65'],
    sources: [SRC.epaMold, SRC.arete, SRC.zambezi, SRC.bosch],
    body: [
      { p: 'En tant que Partenaire Amazon, Le Climat Idéal réalise un bénéfice sur les achats remplissant les conditions requises. Cela ne change pas le prix payé.' },
      { h2: 'Avez-vous vraiment besoin d’un déshumidificateur ?' },
      { p: 'Mesurez d’abord avec un hygromètre. L’[EPA](https://www.epa.gov/mold/brief-guide-mold-moisture-and-your-home) recommande de rester sous 60 % d’humidité relative et de traiter en priorité la source de l’humidité. Visez [40 à 50 %](/guides/taux-humidite-ideal-maison). Si les vitres ruissellent, commencez par les gestes de [condensation sur les fenêtres](/guides/condensation-fenetre) : aérer, évacuer la vapeur, vérifier la ventilation. Le déshumidificateur sert quand l’humidité reste haute malgré tout, ou dans une pièce sans ventilation efficace.' },
      { h2: 'Compresseur ou dessiccation : la température décide' },
      { table: { head: ['', 'Compresseur', 'Dessiccation'], rows: [
        ['Principe', 'L’air passe sur un serpentin froid, l’eau condense', 'Une roue absorbante piège l’eau, puis est séchée par une résistance'],
        ['Pièce idéale', 'Chauffée (logement, chambre, sous-sol tempéré)', 'Froide ou peu chauffée (cellier, garage, véranda)'],
        ['Consommation', 'Souvent plus faible en pièce chauffée', 'Variable selon la vitesse et la température'],
        ['Air rejeté', 'Proche de la température de la pièce', 'Un peu plus chaud'],
        ['Poids', 'Plus lourd', 'Plus léger']
      ] } },
      { p: 'À 20 °C et 60 % d’humidité, le [Meaco Arete Two 20L](/deshumidificateurs/meaco-arete-two-20l) retire 8,5 L/j pour 207 W. Le [DD8L Zambezi](/deshumidificateurs/meaco-dd8l-zambezi) retire 3,9 L/j pour 351 W en vitesse 1, 8 L/j pour 656 W en vitesse 2 et 8,3 L/j pour 661 W en vitesse 3, selon le [tableau Meaco](https://eu.meaco.com/fr/collections/deshumidificateurs-pour-le-sechage-du-linge/products/meaco-dd8l-zambezi-luftentfeuchter?variant=37806404731046).' },
      { p: 'Pour comparer à extraction voisine, divisez les litres par les kWh consommés en 24 h. L’Arete atteint 1,71 L/kWh, le Zambezi en vitesse 3 environ 0,52 L/kWh. Ces résultats valent pour les conditions indiquées.' },
      { h2: 'Lire la capacité en litres par jour' },
      { p: 'Le chiffre du nom (« 10 L », « 20 L ») est une capacité commerciale, souvent mesurée dans un air chaud et très humide. Meaco publie le détail pour l’Arete Two 20L, et l’écart est net ([fiche Meaco](https://eu.meaco.com/fr/products/meacodry-arete-two-20l-luftentfeuchter-luftreiniger)) :' },
      { table: { head: ['Arete Two 20L', 'Air à 60 % d’humidité', 'Air à 80 % d’humidité'], rows: [
        ['Pièce à 10 °C', '3,35 L/jour, 176 W', '5,9 L/jour, 180 W'],
        ['Pièce à 20 °C', '8,5 L/jour, 207 W', '13,85 L/jour, 217 W'],
        ['Pièce à 30 °C', '13,9 L/jour, 255 W', '20,45 L/jour, 271 W']
      ] } },
      { p: 'Les « 20 L » du nom ne sont atteints qu’à 30 °C et 80 % d’humidité. Dans un logement à 20 °C et 60 %, l’appareil en retire 8,5 L. À 10 °C, il n’en reste que 3,35 L : c’est pour cela qu’on évite le compresseur dans un garage froid. Avant de comparer deux modèles, vérifiez donc que la température et l’humidité de mesure sont les mêmes.' },
      { h2: 'Chambre ou séjour ?' },
      { p: 'Selon la [notice Bosch](https://www.bosch-homecomfort.com/web-etk/documents/doc?id=174294633#page=144), à 27 °C et 60 % d’humidité, le [Dry 2000](/deshumidificateurs/bosch-dry-2000) retire 7 L par jour et le [Dry 4000](/deshumidificateurs/bosch-dry-4000) en retire 9,5. Ils gardent tous les deux un bac de 2,5 L. Ces mesures à 27 °C ne sont pas directement comparables à celles de Meaco à 20 °C.' },
      { p: 'Pour une chambre, le bruit des reprises peut compter davantage que la capacité. Notre guide pour [choisir un déshumidificateur silencieux](/guides/deshumidificateur-silencieux) détaille les réglages de nuit.' },
      { h2: 'Les autres critères' },
      { ul: [
        '**Hygrostat** : indispensable pour que l’appareil s’arrête au taux voulu. Sur les modèles Meaco cités, il se règle à partir de 40 %.',
        '**Évacuation continue** : un tuyau vers un siphon évite de vider le réservoir plusieurs fois par jour dans une pièce très humide.',
        '**Mode linge** : utile si vous faites sécher le linge à l’intérieur, une des grandes sources d’humidité d’un logement.',
        '**Bruit.** Vérifiez ce que le mode Nuit change pour le ventilateur, les voyants et les reprises.'
      ] },
      { callout: 'Un déshumidificateur ne règle ni une infiltration, ni une remontée capillaire, ni une VMC en panne. Si l’humidité revient dès qu’il s’arrête, faites rechercher la cause.', title: 'Traiter la cause' },
      { p: 'Retrouvez les modèles dans [le comparatif par pièce](/deshumidificateurs). Nous nous appuyons sur les données des fabricants, sans essai en laboratoire. Voir [notre méthode](/methode).' }
    ]
  },

  // ——— Purificateurs ———
  {
    slug: 'quel-purificateur-d-air-choisir', category: 'purificateur', featured: true,
    kicker: 'Guide d’achat', short: 'Quel purificateur ?',
    title: 'Quel purificateur d’air choisir ? La règle du CADR',
    metaTitle: 'Quel purificateur d’air choisir ? La règle du CADR',
    description: 'Oubliez la surface annoncée : le CADR dit ce qu’un purificateur filtre vraiment. Comment dimensionner, quel filtre, quel bruit.',
    publishedAt: '2026-11-27', updatedAt: '2026-12-04',
    answer: 'Choisissez d’après le CADR (débit d’air purifié, en m³/h), pas d’après la surface marketing. Repère : CADR ≥ surface × hauteur sous plafond × 5. Pour une chambre de 15 m² sous 2,5 m, visez environ 190 m³/h. Prenez un filtre HEPA, et du charbon actif si les odeurs vous gênent.',
    products: ['levoit-core-300s', 'philips-purificateur-900-ac0950', 'xiaomi-smart-air-purifier-4-lite', 'winix-zero'],
    sources: [SRC.epaCleaners, SRC.aham, SRC.aeration],
    body: [
      { h2: 'Qu’est-ce que le CADR ?' },
      { p: 'Le **CADR** (Clean Air Delivery Rate) mesure le volume d’air débarrassé des particules par heure. L’EPA le résume ainsi : plus le CADR est élevé, plus l’appareil filtre de particules et plus la pièce qu’il peut servir est grande. Les surfaces annoncées par les fabricants, elles, reposent sur des hypothèses très différentes d’une marque à l’autre.' },
      { h2: 'Quel CADR pour quelle pièce ?' },
      { p: 'Calculez le volume de la pièce (surface × hauteur), puis multipliez par le nombre de renouvellements d’air souhaités par heure. Nous utilisons **5 renouvellements par heure**, un repère proche de la règle utilisée par l’AHAM aux États-Unis.' },
      { table: { head: ['Pièce (sous 2,5 m)', 'Volume', 'CADR conseillé'], rows: [
        ['Chambre de 10 m²', '25 m³', '≈ 125 m³/h'],
        ['Chambre de 15 m²', '37,5 m³', '≈ 190 m³/h'],
        ['Séjour de 25 m²', '62,5 m³', '≈ 310 m³/h'],
        ['Séjour de 40 m²', '100 m³', '≈ 500 m³/h']
      ] } },
      { p: 'Dans les tableaux de comparaison du site, la colonne « surface conseillée » applique ce calcul au CADR publié par le fabricant. Elle est donc souvent plus petite que la surface marketing.' },
      { h2: 'Quel filtre choisir ?' },
      { ul: [
        '**HEPA** : retient la grande majorité des particules fines (pollens, poussières, squames). La classe H13 est la plus courante sur les bons appareils domestiques.',
        '**Charbon actif** : pour les odeurs et certains gaz. L’EPA précise qu’un filtre à particules seul ne traite pas les gaz.',
        '**Ioniseurs, plasma** : fonctions additionnelles ; si vous préférez une filtration strictement mécanique, vérifiez qu’elles se désactivent.'
      ] },
      { h2: 'Combien coûte-t-il à l’usage ?' },
      { p: 'Un purificateur est utile s’il tourne longtemps. Regardez le niveau sonore au ralenti (moins de 25 dB pour une chambre), et le prix et la durée de vie du filtre de rechange : c’est le vrai coût sur plusieurs années.' },
      { callout: 'Un purificateur ne remplace ni l’aération quotidienne ni la ventilation du logement. L’EPA indique que les bénéfices sur la santé mesurés dans les études existent mais restent généralement modestes.', title: 'À garder en tête' },
      { p: 'Avant d’acheter, vérifiez aussi ce que l’aération suffit à faire : [purificateur ou aération](/guides/purificateur-ou-aeration).' }
    ]
  },
  {
    slug: 'purificateur-ou-aeration', category: 'purificateur',
    kicker: 'Comprendre', short: 'Purifier ou aérer ?',
    title: 'Purificateur d’air ou aération : que fait chacun ?',
    description: 'Aérer et purifier ne règlent pas les mêmes problèmes. Ce que chacun fait, et quand un purificateur a du sens.',
    publishedAt: '2026-11-27', updatedAt: '2026-11-27',
    answer: 'Aérer renouvelle l’air et évacue humidité et polluants gazeux produits à l’intérieur : c’est la base, au moins 10 minutes par jour. Un purificateur filtre les particules de l’air de la pièce en continu : utile en période de pollens, avec des animaux, ou quand l’air extérieur est pollué.',
    products: ['coway-airmega-100', 'xiaomi-smart-air-purifier-4-pro'],
    sources: [SRC.aeration, SRC.epaCleaners],
    body: [
      { h2: 'Que fait l’aération ?' },
      { p: 'Ouvrir les fenêtres en grand remplace l’air intérieur par de l’air extérieur. Les pouvoirs publics recommandent de le faire **au moins 10 minutes par jour**, été comme hiver, et pendant les activités qui émettent des polluants (ménage, bricolage, cuisine).' },
      { h2: 'Que fait un purificateur ?' },
      { p: 'Il aspire l’air de la pièce, le fait passer dans des filtres et le rejette. Avec un filtre HEPA, il retient les particules ; avec du charbon actif, une partie des odeurs et des gaz. Il ne renouvelle pas l’air et ne fait pas baisser l’humidité.' },
      { table: { head: ['Situation', 'Aérer', 'Purificateur'], rows: [
        ['Odeurs de cuisine, humidité de douche', 'Oui, en priorité', 'Peu utile'],
        ['Saison des pollens', 'Aux heures les moins chargées', 'Utile, fenêtres fermées'],
        ['Poils et squames d’animaux', 'Oui', 'Utile en complément'],
        ['Fumée extérieure, pic de pollution', 'À limiter', 'Utile, fenêtres fermées']
      ] } },
      { h2: 'Comment combiner les deux ?' },
      { p: 'Aérer chaque jour, puis laisser le purificateur en mode automatique dans la pièce où vous passez le plus de temps, souvent la chambre. Pour le choisir, suivez [la règle du CADR](/guides/quel-purificateur-d-air-choisir).' }
    ]
  }
]

// Pages rubriques (hubs).
export const hubs = {
  chauffage: {
    h1: 'Chauffage d’appoint : lequel choisir selon votre durée d’usage ?',
    metaTitle: 'Chauffage d’appoint : lequel choisir selon la durée',
    description: 'Un quart d’heure le matin ou toute la soirée ? Six chauffages d’appoint électriques comparés selon la durée d’usage, la puissance et les limites.',
    lead: 'Moins d’une heure : un soufflant céramique. Toute la soirée : un bain d’huile. Tous les jours à heures fixes : un radiateur à inertie programmable.',
    updatedAt: '2026-12-21',
    picks: [
      { label: 'Moins d’une heure', slug: 'rowenta-intense-comfort-aqua', why: 'Soufflant céramique, 1 000 ou 2 000 W, 2 kg : chaleur immédiate, qui retombe à l’arrêt.' },
      { label: 'Séjour, toute la soirée', slug: 'delonghi-radia-s-easytronic', why: 'Bain d’huile 2 500 W, thermostat électronique : chaleur douce, stable et silencieuse.' },
      { label: 'Petite pièce, tous les jours', slug: 'taurus-nepal-1500', why: 'Inertie 1 500 W programmable à la semaine, détection de fenêtre ouverte.' }
    ],
    selectionNote: 'Caractéristiques relevées sur les fiches marchandes le 27 novembre 2026. Appareils non testés par l’éditeur.',
    compare: [{ key: 'type', label: 'Type' }, { key: 'power', label: 'Puissance max' }, { key: 'surface', label: 'Surface annoncée' }, { key: 'thermostat', label: 'Thermostat' }],
    body: [
      { p: 'Pour chauffer vite et peu de temps (bureau le matin), prenez un soufflant céramique. Pour chauffer une pièce plusieurs heures, prenez un bain d’huile ou un radiateur à inertie : plus lents, mais plus stables et silencieux. Dans tous les cas, exigez un thermostat et une coupure de sécurité.' },
      { p: 'Trois questions suffisent dans la plupart des cas : **combien de temps** l’appareil va tourner, **quelle taille** fait la pièce (et est-elle bien isolée), et **qui** l’occupe (enfants, animaux, sommeil).' },
      { ul: ['Moins d’une heure : soufflant céramique.', 'Plusieurs heures : bain d’huile ou inertie.', 'Un poste fixe (bureau, canapé) : infrarouge orienté vers vous.', 'Toujours : thermostat, sécurité surchauffe, coupure antibasculement.'] },
      { p: 'Avant de choisir, [calculez le coût pour 15 minutes, 90 minutes ou une soirée](/guides/consommation-chauffage-d-appoint) avec les six modèles du tableau.' },
      { h3: 'Quels sont les types de chauffage d’appoint ?' },
      { table: { head: ['Type', 'Comment il chauffe', 'Idéal pour', 'À savoir'], rows: [
        ['Soufflant céramique', 'Un ventilateur pousse l’air sur une résistance', 'Chauffer vite une petite pièce, peu de temps', 'Bruit de ventilation ; la chaleur retombe dès l’arrêt'],
        ['Convecteur', 'L’air chauffé monte et circule naturellement', 'Une pièce d’appoint, usage régulier', 'Air chaud en hauteur, sol qui reste frais'],
        ['Bain d’huile', 'L’huile chauffe puis restitue lentement la chaleur', 'Séjour, chambre, usage de plusieurs heures', 'Lourd, lent à démarrer, silencieux'],
        ['Inertie', 'Un corps (aluminium, céramique, fonte) stocke la chaleur', 'Pièce chauffée tous les jours, souvent fixé au mur', 'Plus il est lourd, plus l’inertie est forte'],
        ['Infrarouge / rayonnant', 'Chauffe les surfaces et les personnes en face', 'Zone occupée précise (bureau, canapé)', 'Moins efficace pour réchauffer tout le volume']
      ] } },
      { h3: 'Comment choisir selon l’usage ?' },
      { p: 'La question qui tranche : **combien de temps l’appareil va-t-il tourner ?** Pour un quart d’heure dans un bureau, la réactivité d’un soufflant compte plus que tout. En salle de bain, c’est la notice et la place qui décident : voir la question dédiée plus bas. Pour une soirée entière, un appareil qui stocke la chaleur évite les cycles marche/arrêt et le souffle d’air.' },
      { p: 'La puissance se lit ensuite : les fabricants annoncent une surface, mais elle suppose une pièce correctement isolée. Dans une pièce ancienne, sous les toits ou très vitrée, visez plus large que la surface réelle.' },
      { h3: 'Quelles sécurités exiger ?' },
      { ul: [
        '**Protection contre la surchauffe** avec coupure automatique.',
        '**Coupure en cas de basculement** pour tout appareil posé au sol, surtout avec enfants ou animaux.',
        '**Thermostat** : sans lui, l’appareil chauffe à pleine puissance en continu.',
        'Branchement **direct sur une prise murale**, sans multiprise : un appareil de 2 000 W et plus sollicite fortement le circuit.',
        'Garder les distances indiquées dans la notice, ne jamais couvrir l’appareil ni y faire sécher du linge.'
      ] },
      { callout: 'Les chauffages d’appoint à combustion (pétrole, gaz) ne sont pas traités ici. Ils dégagent des gaz dans la pièce et imposent une aération et des précautions propres.', title: 'Électrique uniquement' },
      { h3: 'Peut-on l’utiliser dans une salle de bain ?' },
      { p: 'Seulement hors des volumes d’eau, avec une prise hors d’atteinte et une notice qui l’autorise. L’indice IP ne suffit pas : un appareil peut être IP24 et interdit près de la baignoire par sa notice. [Le guide salle de bain](/guides/chauffage-d-appoint-salle-de-bain) détaille les volumes, les IP exigés et ce que disent les notices.' },
      { h3: 'Lequel consomme le moins ?' },
      { p: 'Tous les chauffages électriques transforment l’électricité en chaleur avec le même rendement : un appareil de 1 000 W qui tourne une heure consomme 1 kWh, quel que soit son type. Ce qui change la facture, c’est **la durée de fonctionnement** et la qualité de la régulation. Le calcul détaillé est dans [combien consomme un chauffage d’appoint](/guides/consommation-chauffage-d-appoint).' }
    ],
    faq: [
      { q: 'Quel est le chauffage d’appoint le plus économique ?', a: 'À puissance égale, tous les chauffages électriques consomment la même énergie par heure de chauffe. Le plus économique est celui qui chauffe le moins longtemps pour votre confort : thermostat précis, programmation, et type adapté à la durée d’usage.' },
      { q: 'Peut-on laisser un chauffage d’appoint allumé la nuit ?', a: 'Seulement si la notice le permet, avec un appareil doté d’un thermostat, d’une sécurité surchauffe et d’une coupure antibasculement, placé à distance des textiles. Un appareil à inertie ou à bain d’huile s’y prête mieux qu’un soufflant.' },
      { q: 'Quelle puissance pour une pièce de 20 m² ?', a: 'Les fabricants annoncent souvent 1 500 à 2 000 W pour 20 m² dans une pièce isolée. Prévoyez davantage pour une pièce ancienne, sous les toits ou très vitrée.' },
      { q: 'Faut-il éviter les multiprises ?', a: 'Oui. Un chauffage de 2 000 W et plus doit être branché directement sur une prise murale, câble entièrement déroulé, comme l’indiquent la plupart des notices.' }
    ]
  },
  deshumidificateur: {
    h1: 'Déshumidificateur : lequel choisir pour votre pièce ?',
    metaTitle: 'Déshumidificateur : lequel choisir pour chaque pièce ?',
    description: 'Chambre, séjour, cellier froid ou linge : cinq déshumidificateurs comparés, avec bruit, réservoir et coût pour huit heures.',
    lead: 'Pièce chauffée : un compresseur, plus sobre. Pièce froide (cellier, garage, véranda) : la dessiccation, qui garde son rendement. Ensuite, choisissez la taille selon la surface.',
    updatedAt: '2026-12-21',
    picks: [
      { label: 'Chambre, petite pièce', slug: 'bosch-dry-2000', why: 'Jusqu’à 24 m², 35 à 38 dB(A), ventilation réduite en mode Nuit.' },
      { label: 'Logement chauffé, linge', slug: 'meaco-arete-two-20l', why: '8,5 L par jour annoncés à 20 °C et 60 % d’humidité pour 207 W, réservoir de 4,8 L.' },
      { label: 'Pièce froide', slug: 'meaco-dd8l-zambezi', why: 'Dessiccation, fonctionne dès 1 °C.' },
      { label: 'Buanderie', slug: 'delonghi-tasciugo-ariadry-light-dns65', why: 'Dessiccation à la zéolite, mode linge, 520 W.' }
    ],
    selectionNote: 'Caractéristiques relevées le 19 décembre 2026 chez Bosch, De’Longhi et Meaco. Comparez les litres par jour à température et humidité identiques. Nous n’avons pas testé ces appareils. Vérifiez la référence et la disponibilité chez le vendeur.',
    compare: [{ key: 'tech', label: 'Technologie' }, { key: 'capacity', label: 'Extraction annoncée' }, { key: 'surface', label: 'Pièce' }, { key: 'noise', label: 'Bruit' }, { key: 'tank', label: 'Réservoir' }],
    body: [
      { p: 'Avant d’acheter, **mesurez** l’humidité avec un hygromètre. L’ADEME situe le confort [entre 40 et 60 %](https://agirpourlatransition.ademe.fr/particuliers/amenager-maison/chauffer/bons-gestes-chauffage-plus-economique) et conseille d’aérer cinq minutes matin et soir, même en hiver, puis de vérifier la ventilation. Le déshumidificateur vient après, si l’air reste trop humide.' },
      { h3: 'Quel déshumidificateur pour quelle pièce ?' },
      { table: { head: ['Pièce', 'Technologie', 'Modèle de la sélection', 'À savoir'], rows: [
        ['Chambre jusqu’à 24 m²', 'Compresseur', '[Bosch Dry 2000](/deshumidificateurs/bosch-dry-2000)', '35 à 38 dB(A), mode Nuit'],
        ['Séjour jusqu’à 33 m²', 'Compresseur', '[Bosch Dry 4000](/deshumidificateurs/bosch-dry-4000)', 'Réservoir de 2,5 L : prévoir le tuyau si la pièce est très humide'],
        ['Logement humide, linge à sécher', 'Compresseur', '[Meaco Arete Two 20L](/deshumidificateurs/meaco-arete-two-20l)', '8,5 L/j à 20 °C et 60 % HR, réservoir de 4,8 L, 15,4 kg'],
        ['Cellier, garage, véranda', 'Dessiccation', '[Meaco DD8L Zambezi](/deshumidificateurs/meaco-dd8l-zambezi)', 'Fonctionne de 1 à 37 °C'],
        ['Pièce fraîche où l’on dort', 'Dessiccation', '[De’Longhi DNS65](/deshumidificateurs/delonghi-tasciugo-ariadry-light-dns65)', '34 dB(A) sans détail par vitesse, 520 W']
      ] } },
      { p: 'Un appareil traite la pièce où il se trouve. Pour toute une maison humide, en ajouter un par pièce revient cher et ne règle pas la cause : faites d’abord contrôler la VMC et chercher une infiltration.' },
      { h3: 'Combien consomme un déshumidificateur électrique ?' },
      { p: 'Le calcul est le même que pour un chauffage : puissance en kW × heures de marche. Voici le résultat pour huit heures en continu, au [Tarif Bleu option Base](https://particulier.edf.fr/fr/accueil/guide-energie/electricite/prix-kwh-electricite.html) de 0,2001 € TTC le kWh (grille du 1er août 2026).' },
      { table: { head: ['Modèle', 'Puissance annoncée', 'Huit heures', 'Trente jours à ce rythme'], rows: [
        ['Meaco Arete Two 20L', '207 W', '1,66 kWh, soit 0,33 €', '49,68 kWh, soit 9,94 €'],
        ['Meaco DD8L Zambezi, vitesse 1', '351 W', '2,81 kWh, soit 0,56 €', '84,24 kWh, soit 16,86 €'],
        ['Meaco DD8L Zambezi, vitesse 2', '656 W', '5,25 kWh, soit 1,05 €', '157,44 kWh, soit 31,50 €'],
        ['Meaco DD8L Zambezi, vitesse 3', '661 W', '5,29 kWh, soit 1,06 €', '158,64 kWh, soit 31,74 €'],
        ['De’Longhi DNS65', '520 W', '4,16 kWh, soit 0,83 €', '124,80 kWh, soit 24,97 €'],
        ['Bosch Dry 2000', '178 W nominaux', '1,42 kWh, soit 0,28 €', '42,72 kWh, soit 8,55 €'],
        ['Bosch Dry 4000', '285 W nominaux', '2,28 kWh, soit 0,46 €', '68,40 kWh, soit 13,69 €']
      ] } },
      { p: 'Calculs à puissance constante, arrondis en fin de calcul. La durée réelle varie avec l’hygrostat. Les deux valeurs [Bosch](https://www.bosch-homecomfort.com/web-etk/documents/doc?id=174294633#page=144) sont nominales. Pour Meaco, les mesures correspondent à 20 °C et 60 % d’humidité. Dans ces conditions, l’[Arete Two](https://eu.meaco.com/fr/products/meacodry-arete-two-20l-luftentfeuchter-luftreiniger) extrait 1,71 L/kWh et le [Zambezi en vitesse 3](https://eu.meaco.com/fr/collections/deshumidificateurs-pour-le-sechage-du-linge/products/meaco-dd8l-zambezi-luftentfeuchter?variant=37806404731046) 0,52 L/kWh.' },
      { h3: 'Faut-il croire les litres par jour annoncés ?' },
      { p: 'Avec prudence. Le chiffre du nom correspond souvent à un air chaud et très humide. Ainsi, le Meaco « 20L » retire 20,45 L à 30 °C et 80 % d’humidité, mais 8,5 L à 20 °C et 60 %. Et même dans les conditions du fabricant, l’écart existe : Test Achats a relevé dans ses essais des résultats [inférieurs de 15 % en moyenne](https://www.test-achats.be/maison-energie/deshumidificateur/comment-choisir) à ceux annoncés, et jusqu’à 45 % dans le pire des cas. Gardez une marge si la pièce est très humide.' },
      { h3: 'Quel déshumidificateur silencieux pour une chambre ?' },
      { p: 'Le Bosch Dry 2000 affiche 35 à 38 dB(A) et le Dry 4000, 38 à 40 dB(A). Le mode Nuit réduit la ventilation, mais les contrôles reprennent toutes les 20 minutes une fois la consigne atteinte. Si ces reprises vous réveillent, faites fonctionner l’appareil en journée. [Comparer les modes de nuit et les niveaux sonores](/guides/deshumidificateur-silencieux).' },
      { h3: 'Et pour sécher le linge ?' },
      { p: 'Les cinq modèles ont un mode linge. Il aide si vous n’avez ni extérieur ni pièce ventilée, mais ce n’est pas une économie : Test Achats a mesuré environ 1 kWh pour sécher 2 kg de linge avec un déshumidificateur, contre 0,56 kWh avec un sèche-linge.' },
      { h3: 'Réservoir ou évacuation continue ?' },
      { p: 'Un réservoir de 2,5 à 4,8 L se remplit vite au début, puis l’appareil s’arrête. Si un siphon ou un évier est plus bas que la sortie d’eau, branchez un tuyau : les cinq modèles le permettent. Chez Meaco, il n’est pas fourni.' },
      { callout: 'Un déshumidificateur ne répare ni une infiltration, ni une remontée d’eau dans les murs, ni une ventilation en panne. S’il doit tourner toute l’année, faites rechercher la cause.', title: 'Ce qu’il ne règle pas' },
      { p: 'Le choix entre les deux technologies est détaillé dans [compresseur ou dessiccation](/guides/quel-deshumidificateur-choisir). Si l’eau se dépose surtout sur les vitres, lisez [condensation sur les fenêtres](/guides/condensation-fenetre).' }
    ],
    faq: [
      { q: 'Un déshumidificateur est-il vraiment efficace ?', a: 'Oui pour faire baisser l’humidité de l’air d’une pièce fermée ou la sécher après un dégât des eaux. Non pour supprimer la cause : une infiltration ou une ventilation en panne ramènera l’humidité dès l’arrêt de l’appareil.' },
      { q: 'Quels sont les inconvénients d’un déshumidificateur ?', a: 'Le bruit, la consommation électrique, le réservoir à vider et le filtre à nettoyer. Il retire aussi moins d’eau qu’annoncé dans une pièce à 20 °C, car les capacités sont souvent mesurées dans un air plus chaud et plus humide.' },
      { q: 'Est-ce qu’un déshumidificateur consomme beaucoup d’électricité ?', a: 'À 20 °C et 60 % d’humidité, huit heures en continu représentent 1,66 kWh pour l’Arete Two 20L. Le DD8L Zambezi utilise 2,81 kWh en vitesse 1 ou 5,29 kWh en vitesse 3. À 0,2001 €/kWh, cela revient respectivement à 0,33 €, 0,56 € et 1,06 €.' },
      { q: 'Compresseur ou dessiccation ?', a: 'Compresseur pour une pièce chauffée : il consomme moins. Dessiccation pour une pièce froide : son rendement ne s’effondre pas sous 15 °C, mais il consomme davantage.' },
      { q: 'Quel taux d’humidité régler ?', a: 'Autour de 50 %. L’ADEME situe le confort entre 40 et 60 %, et l’agence américaine de l’environnement (EPA) conseille de rester sous 60 %. Plus vous visez bas, plus l’appareil tourne et consomme.' },
      { q: 'Déshumidificateur électrique ou absorbeur d’humidité ?', a: 'L’absorbeur à recharge ne consomme pas d’électricité, mais ne convient qu’à un petit volume fermé, comme un placard. Pour une pièce entière, il faut un appareil électrique avec hygrostat.' },
      { q: 'Un déshumidificateur remplace-t-il l’aération ?', a: 'Non. Aérer renouvelle l’air, ce que le déshumidificateur ne fait pas. Coupez-le et ouvrez les fenêtres cinq minutes matin et soir, puis refermez avant de le relancer.' }
    ]
  },
  humidificateur: {
    h1: 'Humidificateur d’air : lequel choisir pour votre pièce ?',
    metaTitle: 'Humidificateur d’air : comparatif de 6 modèles par pièce',
    description: 'Chambre, eau calcaire ou grand séjour : six humidificateurs comparés sur le réservoir, la surface, le bruit et l’entretien. Appareils non testés.',
    lead: 'Air sec du chauffage, gorge irritée au réveil ? Visez 40 à 50 % d’humidité, et choisissez la technologie selon votre eau et votre tolérance à l’entretien.',
    updatedAt: '2026-12-26',
    picks: [
      { label: 'Chambre', slug: 'levoit-dual-200s', why: 'Brume régulée par capteur. Levoit indique 19 dB dans la présentation et 28 dB dans les caractéristiques.' },
      { label: 'Eau calcaire', slug: 'philips-humidificateur-2000-hu2510', why: 'Évaporation, pas de poussière blanche, débit publié de 190 ml/h.' },
      { label: 'Grand séjour', slug: 'stadler-form-oskar', why: 'Évaporation avec hygrostat, jusqu’à 50 m² et 370 g/h annoncés. Filtres à remplacer.' }
    ],
    selectionNote: 'Fiches marchandes consultées le 27 novembre 2026. Données revues auprès des fabricants pour les Levoit Classic 160, Dual 200S et Philips HU2510/10 le 19 décembre, puis pour l’Oskar et l’OasisMist le 21 décembre. Boneco S250 indisponible sur Amazon au 26 décembre. Appareils non testés par l’éditeur.',
    compare: [{ key: 'tech', label: 'Technologie' }, { key: 'tank', label: 'Réservoir' }, { key: 'surface', label: 'Surface annoncée' }, { key: 'noise', label: 'Bruit annoncé' }, { key: 'hygro', label: 'Hygrostat' }],
    body: [
      { p: 'Avant tout, **mesurez** l’humidité avec un hygromètre : si elle est déjà au-dessus de 50 %, un humidificateur n’est pas la solution.' },
      { h3: 'Quel humidificateur pour la chambre ?' },
      { ul: [
        '**Réglage manuel.** Le [Levoit Classic 160](/humidificateurs/levoit-classic-160) se remplit par le haut et se règle à la molette. Contrôlez le taux avec un hygromètre.',
        '**Réglage automatique.** Le [Dual 200S](/humidificateurs/levoit-dual-200s) ajuste la brume au taux choisi. Son écran peut s’éteindre pour la nuit.',
        '**Évaporation.** Avec une eau calcaire, le [Philips HU2510/10](/humidificateurs/philips-humidificateur-2000-hu2510) limite les dépôts blancs. Il faut remplacer la mèche.'
      ] },
      { p: 'Pour un grand séjour, regardez le débit en ml/h et la capacité du réservoir. Dans toutes les pièces, une large ouverture facilite l’entretien quotidien.' },
      { p: 'Les trois technologies sont comparées en détail dans le [guide complet](/guides/quel-humidificateur-choisir), et les gestes d’hygiène dans [entretenir un humidificateur](/guides/entretenir-humidificateur).' }
    ],
    faq: [
      { q: 'Quel taux d’humidité viser ?', a: 'Entre 40 et 50 %. C’est la zone commune aux deux repères : 30 à 50 % pour l’agence américaine de l’environnement (EPA), 40 à 60 % pour l’ADEME. Au-delà de 60 %, moisissures et acariens sont favorisés.' },
      { q: 'Qu’est-ce que la poussière blanche ?', a: 'Les minéraux de l’eau du robinet, dispersés par les humidificateurs à ultrasons, qui se déposent sur les meubles. Une eau peu minéralisée ou un modèle à évaporation l’évite.' },
      { q: 'Peut-on mettre des huiles essentielles ?', a: 'Uniquement dans le compartiment ou le tampon prévu par le fabricant, jamais dans le réservoir sauf mention explicite de la notice.' },
      { q: 'Un humidificateur dans la chambre d’un bébé ?', a: 'Demandez l’avis d’un professionnel de santé. Si vous en utilisez un, évitez la vapeur chaude à portée de main, et respectez strictement le nettoyage quotidien.' }
    ]
  },
  purificateur: {
    h1: 'Purificateurs d’air',
    metaTitle: 'Purificateur d’air : comparatif CADR et guide',
    description: 'Six purificateurs d’air HEPA comparés sur leur CADR réel, leur filtre et leur bruit, avec la surface qu’ils peuvent vraiment traiter.',
    lead: 'Pollens, poussière, animaux : un purificateur se choisit d’après son CADR. Nous recalculons la surface conseillée pour que vous compariez sur une même base.',
    updatedAt: '2026-12-21',
    picks: [
      { label: 'Chambre', slug: 'philips-purificateur-900-ac0950', why: 'CADR 250 m³/h, 20,5 dB au ralenti, HEPA + charbon actif.' },
      { label: 'Séjour moyen', slug: 'xiaomi-smart-air-purifier-4-lite', why: 'CADR 360 m³/h, filtre H13 3-en-1, capteurs PM2.5.' },
      { label: 'Grande pièce, pollens', slug: 'xiaomi-smart-air-purifier-4-pro', why: 'CADR 500 m³/h, le plus élevé de la sélection, capteurs PM2.5 et PM10.' }
    ],
    selectionNote: 'CADR et caractéristiques relevés le 27 novembre 2026, complétés le 21 décembre avec les documents des fabricants. Appareils non testés par l’éditeur. * Surface conseillée calculée par nos soins pour 5 renouvellements d’air par heure sous 2,5 m de plafond.',
    compare: [{ key: 'cadr', label: 'CADR' }, { key: 'surface', label: 'Surface conseillée *' }, { key: 'filter', label: 'Filtre' }, { key: 'noise', label: 'Bruit au ralenti' }],
    body: [
      { p: 'Calculez le **CADR nécessaire** : surface × hauteur sous plafond × 5. Puis choisissez le filtre et le niveau de bruit selon la pièce.' },
      { ul: ['Chambre : CADR adapté et moins de 25 dB au ralenti.', 'Séjour ouvert : CADR de 350 m³/h et plus.', 'Odeurs, cuisine, tabac : filtre HEPA associé à du charbon actif.', 'Coût réel : prix et durée de vie du filtre de rechange.'] },
      { p: 'La méthode et ses limites sont détaillées dans le [guide du CADR](/guides/quel-purificateur-d-air-choisir). Et n’oubliez pas [d’aérer chaque jour](/guides/purificateur-ou-aeration).' }
    ],
    faq: [
      { q: 'Quelle différence entre CADR et surface annoncée ?', a: 'Le CADR est un débit mesuré (m³/h d’air débarrassé des particules). La surface annoncée dépend d’hypothèses propres à chaque marque. Pour comparer, divisez le CADR par 12,5 : vous obtenez la surface traitée à 5 renouvellements par heure sous 2,5 m.' },
      { q: 'Faut-il le laisser tourner en permanence ?', a: 'Un purificateur n’agit que lorsqu’il tourne. Le mode automatique, piloté par un capteur de particules, est le plus pratique : il accélère quand l’air se charge et ralentit ensuite.' },
      { q: 'Tous les combien changer le filtre ?', a: 'Selon le fabricant, souvent tous les 6 à 12 mois. Le prix du filtre de rechange fait partie du coût réel de l’appareil.' },
      { q: 'Un purificateur aide-t-il contre les allergies ?', a: 'Il réduit la quantité de particules en suspension dans la pièce, dont les pollens. L’EPA note des bénéfices mesurés mais généralement modestes. Il complète, sans les remplacer, les conseils de votre médecin.' }
    ]
  }
}

// FAQ des fiches produits : réponses construites à partir des données de la fiche, sans ajout.
export function productFaq(p) {
  const t = p.table
  const tested = { q: `Le ${p.name} a-t-il été testé par Le Climat Idéal ?`, a: 'Non. Cette fiche est documentaire : elle s’appuie sur les caractéristiques publiées par le fabricant ou le marchand, avec leur source et leur date de vérification.' }
  if (p.category === 'chauffage') {
    const w = Number(String(t.power).replace(/\D/g, ''))
    return [
      { q: `Quelle surface chauffe le ${p.name} ?`, a: t.surface ? `${t.surface} selon le fabricant, pour une pièce correctement isolée. Prévoyez plus large dans une pièce ancienne, sous les toits ou très vitrée.` : 'Le fabricant ne publie pas de surface conseillée. Réservez-le à une petite pièce ou à un usage ponctuel.' },
      { q: `Combien consomme le ${p.name} ?`, a: `À pleine puissance (${t.power}), il consomme ${(w / 1000).toLocaleString('fr-FR')} kWh par heure de chauffe. Avec le thermostat, la consommation réelle est plus faible. Multipliez par le prix du kWh de votre contrat pour obtenir le coût.` },
      { q: `Le ${p.name} a-t-il un thermostat ?`, a: `${t.thermostat}.` },
      tested
    ]
  }
  if (p.category === 'humidificateur') {
    return [
      ...(p.faq || []),
      { q: `Pour quelle surface le ${p.name} est-il prévu ?`, a: `${t.surface} selon le fabricant, avec un réservoir de ${t.tank}.` },
      { q: `Le ${p.name} s’arrête-t-il au bon taux d’humidité ?`, a: t.hygro === 'Oui' ? 'Oui : il dispose d’un hygrostat ou d’un capteur d’humidité qui régule son fonctionnement.' : 'La fiche ne confirme pas d’hygrostat. Utilisez un hygromètre pour rester entre 40 et 50 % d’humidité.' },
      { q: `Quelle technologie utilise le ${p.name} ?`, a: `${t.tech}. Les modèles à ultrasons peuvent laisser une poussière blanche avec une eau calcaire ; l’évaporation et la vapeur l’évitent.` },
      tested
    ]
  }
  if (p.category === 'deshumidificateur') {
    return [
      { q: `Combien d’eau retire le ${p.name} par jour ?`, a: `${t.capacity} selon ${p.sourceUrl.includes('amazon') ? 'la fiche marchande' : 'le fabricant'}. Cette mesure varie avec la température, l’humidité et le réglage choisi.` },
      { q: `Pour quelle pièce le ${p.name} est-il prévu ?`, a: t.surface && t.surface !== '—' ? `Jusqu’à ${t.surface} environ selon les informations publiées.` : 'La surface conseillée n’est pas indiquée dans les informations que nous avons relevées.' },
      { q: `Le ${p.name} fonctionne-t-il dans une pièce froide ?`, a: t.tech.startsWith('Dessiccation') ? 'La dessiccation convient aux pièces fraîches. Vérifiez la plage de fonctionnement du modèle avant de l’utiliser en local non chauffé.' : 'C’est un modèle à compresseur : son extraction baisse quand la pièce descend sous 15 °C environ. Pour un local non chauffé, préférez la dessiccation.' },
      tested
    ]
  }
  const cadr = Number(String(t.cadr).replace(/\D/g, ''))
  return [
    { q: `Pour quelle pièce le ${p.name} convient-il ?`, a: `Avec un CADR de ${t.cadr}, il renouvelle 5 fois par heure l’air d’environ ${Math.round(cadr / 12.5)} m² sous 2,5 m de plafond. C’est notre repère de calcul ; la surface annoncée par le fabricant est souvent plus grande.` },
    { q: `Quel filtre utilise le ${p.name} ?`, a: `${t.filter}. Le prix et la durée de vie du filtre de rechange font partie du coût réel.` },
    { q: `Le ${p.name} est-il silencieux ?`, a: t.noise && t.noise !== '—' ? `${t.noise} au ralenti selon le fabricant. Pour une chambre, visez moins de 25 dB.` : 'Le niveau sonore au ralenti n’est pas publié officiellement.' },
    tested
  ]
}

export const guideBySlug = slug => guides.find(g => g.slug === slug)
export const guidesByCategory = key => guides.filter(g => g.category === key)
