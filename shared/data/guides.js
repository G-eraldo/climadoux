// Guides et contenus des pages rubriques. Faits généraux sourcés ; aucun test revendiqué.
const SRC = {
  aeration: { label: 'Ministère de la Transition écologique — Qualité de l’air intérieur (aérer au moins 10 minutes par jour)', url: 'https://www.ecologie.gouv.fr/politiques-publiques/qualite-lair-interieur' },
  epaMold: { label: 'US EPA — A Brief Guide to Mold, Moisture and Your Home (humidité idéale 30 à 50 %, sous 60 %)', url: 'https://www.epa.gov/mold/brief-guide-mold-moisture-and-your-home' },
  epaHumid: { label: 'US EPA — Use and Care of Home Humidifiers (eau, poussière blanche, nettoyage)', url: 'https://www.epa.gov/indoor-air-quality-iaq/use-and-care-home-humidifiers' },
  epaCleaners: { label: 'US EPA — Guide to Air Cleaners in the Home (CADR, HEPA, charbon actif)', url: 'https://www.epa.gov/indoor-air-quality-iaq/guide-air-cleaners-home' },
  aham: { label: 'AHAM Verifide — programme de certification du CADR', url: 'https://ahamverifide.org/' }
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
    title: 'Combien consomme un chauffage d’appoint ?',
    description: 'La formule simple pour estimer la consommation d’un chauffage d’appoint électrique, et les leviers qui la font vraiment baisser.',
    publishedAt: '2026-11-27', updatedAt: '2026-12-04',
    answer: 'Consommation (kWh) = puissance (kW) × heures de chauffe effective. Un appareil de 2 000 W qui chauffe une heure à pleine puissance consomme 2 kWh. Multipliez par le prix du kWh indiqué sur votre facture pour obtenir le coût.',
    products: ['taurus-nepal-1500', 'rowenta-mini-excel-eco-safe'],
    body: [
      { h2: 'Comment calculer la consommation ?' },
      { p: '**kWh = puissance en kW × nombre d’heures où la résistance chauffe.** 2 000 W = 2 kW. Avec un thermostat, l’appareil ne chauffe pas en continu : une fois la température atteinte, il alterne marche et arrêt. Le temps de chauffe réel est donc souvent inférieur au temps où l’appareil est allumé.' },
      { table: { head: ['Appareil', 'Durée à pleine puissance', 'Consommation maximale'], rows: [
        ['Soufflant 2 000 W', '30 min', '1 kWh'],
        ['Bain d’huile 2 500 W', '3 h', '7,5 kWh'],
        ['Inertie 1 500 W', '4 h', '6 kWh'],
        ['Infrarouge 1 300 W', '2 h', '2,6 kWh']
      ] } },
      { p: 'Ces chiffres sont des plafonds : avec un thermostat bien réglé, la consommation réelle est plus basse. Pour le coût, utilisez le prix du kWh de votre propre contrat, indiqué sur la facture : il varie selon l’offre et les heures (pleines/creuses).' },
      { h2: 'Comment faire baisser la facture ?' },
      { ul: [
        '**Le thermostat et la programmation** : chauffer seulement quand la pièce est occupée.',
        '**La bonne température** : chaque degré en moins compte ; 19 °C est le repère courant pour une pièce de vie.',
        '**Fermer la porte** de la pièce chauffée.',
        '**Choisir le bon type** : un soufflant laissé allumé toute la soirée chauffe moins confortablement qu’un appareil à inertie pour la même énergie.'
      ] },
      { callout: 'Aucun chauffage électrique ne produit plus de chaleur que l’électricité qu’il consomme. Les « économies » annoncées par les fabricants viennent de la régulation (thermostat, détection d’absence, programmation), pas d’un meilleur rendement.', title: 'Méfiance avec les « jusqu’à 50 % d’économie »' },
      { p: 'Pour appliquer ces repères à une chambre : [chauffer une chambre sans surconsommer](/guides/chauffage-d-appoint-chambre).' }
    ]
  },

  // ——— Humidificateurs ———
  {
    slug: 'quel-humidificateur-choisir', category: 'humidificateur', featured: true,
    kicker: 'Guide d’achat', short: 'Quel humidificateur ?',
    title: 'Quel humidificateur d’air choisir ?',
    description: 'Ultrasons, évaporation ou vapeur : les vraies différences, le débit à viser selon la pièce et les points d’entretien à anticiper.',
    publishedAt: '2026-11-27', updatedAt: '2026-12-04',
    answer: 'Pour une chambre, un humidificateur à ultrasons avec capteur d’humidité est simple et silencieux, à condition d’utiliser une eau peu calcaire. Si votre eau est dure, préférez l’évaporation (pas de poussière blanche). La vapeur chaude est la plus hygiénique mais consomme nettement plus.',
    products: ['levoit-dual-200s', 'philips-humidificateur-2000-hu2510', 'boneco-s250'],
    sources: [SRC.epaHumid, SRC.epaMold],
    body: [
      { h2: 'Avez-vous vraiment besoin d’humidifier ?' },
      { p: 'Commencez par mesurer : un hygromètre coûte peu et évite d’humidifier à l’aveugle. L’agence américaine de l’environnement (EPA) recommande de rester **sous 60 % d’humidité relative, idéalement entre 30 et 50 %**. En hiver, le chauffage fait souvent descendre l’air intérieur sous ces valeurs. Détails dans [le bon taux d’humidité](/guides/taux-humidite-ideal-maison).' },
      { h2: 'Ultrasons, évaporation ou vapeur : quelle différence ?' },
      { table: { head: ['Technologie', 'Principe', 'Points forts', 'Points faibles'], rows: [
        ['Ultrasons', 'Une membrane vibrante pulvérise l’eau en brume froide', 'Silencieux, faible consommation, peu cher', 'Avec une eau calcaire, dépôt de « poussière blanche » ; nettoyage régulier'],
        ['Évaporation', 'Un ventilateur souffle sur une mèche imbibée', 'Pas de poussière blanche, s’autorégule naturellement', 'Mèche/filtre à remplacer, léger souffle'],
        ['Vapeur chaude', 'L’eau est portée à ébullition', 'Vapeur sans micro-organismes ni minéraux', 'Consommation élevée, vapeur chaude, détartrage']
      ] } },
      { p: 'L’EPA rappelle que les humidificateurs à ultrasons dispersent les minéraux de l’eau du robinet dans l’air, d’où le dépôt blanc sur les meubles. Une eau à faible teneur en minéraux limite ce phénomène et l’entartrage.' },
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
    title: 'Quel taux d’humidité dans une maison ?',
    description: 'Le taux d’humidité à viser en intérieur, comment le mesurer et que faire quand l’air est trop sec ou trop humide.',
    publishedAt: '2026-11-27', updatedAt: '2026-12-15',
    answer: 'Visez entre 30 et 50 % d’humidité relative, et restez sous 60 % : au-delà, moisissures et acariens se développent plus facilement (recommandation de l’EPA). Mesurez avec un hygromètre avant d’acheter un humidificateur ou un déshumidificateur.',
    products: ['levoit-dual-200s', 'stadler-form-oskar'],
    sources: [SRC.epaMold, SRC.aeration],
    body: [
      { h2: 'Quel taux d’humidité viser ?' },
      { table: { head: ['Humidité relative', 'Ce qui se passe', 'Que faire'], rows: [
        ['Moins de 30 %', 'Air sec : gorge et peau irritées, électricité statique, bois qui travaille', 'Humidifier, sans dépasser 50 %'],
        ['30 à 50 %', 'Zone recommandée par l’EPA', 'Rien, sinon aérer chaque jour'],
        ['50 à 60 %', 'Acceptable, à surveiller', 'Aérer, vérifier la ventilation'],
        ['Plus de 60 %', 'Condensation, moisissures, acariens favorisés', 'Ventiler, chercher la cause, [déshumidifier](/guides/quel-deshumidificateur-choisir) si besoin']
      ] } },
      { h2: 'Comment mesurer l’humidité ?' },
      { p: 'Un hygromètre se place à hauteur d’homme, loin d’une fenêtre, d’un radiateur ou de la salle de bain. Relevez-le à différents moments : l’humidité varie avec la cuisine, les douches, le séchage du linge et le chauffage.' },
      { p: 'Si la mesure confirme un air trop sec, le choix de l’appareil est détaillé dans [quel humidificateur choisir](/guides/quel-humidificateur-choisir).' },
      { h2: 'Pourquoi l’air est-il si sec en hiver ?' },
      { p: 'L’air froid extérieur contient peu d’eau. Une fois réchauffé à l’intérieur, son humidité relative chute. C’est pourquoi l’air paraît souvent plus sec quand le chauffage tourne fort.' },
      { h2: 'Faut-il aérer même en hiver ?' },
      { p: 'Les pouvoirs publics recommandent d’ouvrir les fenêtres en grand **au moins 10 minutes par jour**, été comme hiver. Aérer n’assèche pas la maison durablement en hiver, mais renouvelle l’air et évacue l’humidité produite à l’intérieur.' }
    ]
  },
  {
    slug: 'entretenir-humidificateur', category: 'humidificateur',
    kicker: 'Entretien', short: 'Entretien',
    title: 'Entretenir un humidificateur : le bon rythme',
    description: 'Vider, rincer, détartrer : les gestes simples pour qu’un humidificateur reste hygiénique, et l’eau à utiliser.',
    publishedAt: '2026-11-27', updatedAt: '2026-12-04',
    answer: 'Chaque jour : videz, séchez et remplissez le réservoir. Tous les trois jours : nettoyez-le selon la notice. Utilisez une eau peu minéralisée pour limiter tartre et poussière blanche.',
    products: ['philips-humidificateur-2000-hu2510', 'boneco-s250'],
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
    slug: 'condensation-fenetre', category: 'humidificateur',
    kicker: 'Comprendre', short: 'Condensation aux fenêtres',
    title: 'Condensation sur les fenêtres : pourquoi, et que faire ?',
    metaTitle: 'Condensation fenêtre : causes et solutions',
    description: 'Buée sur les vitres le matin, humidité dans la maison : d’où vient la condensation, quand s’inquiéter et les gestes qui la font baisser.',
    publishedAt: '2026-12-15', updatedAt: '2026-12-15',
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
      { callout: 'N’utilisez pas d’humidificateur dans une pièce où les vitres ruissellent : l’air y est déjà trop humide. Si vous en utilisez un ailleurs dans la maison, choisissez un modèle avec hygrostat, qui s’arrête seul au taux réglé.', title: 'Le contresens fréquent' },
      { h2: 'Et un déshumidificateur ?' },
      { p: 'Il retire l’eau de l’air d’une pièce et peut aider quand l’humidité reste trop élevée malgré l’aération (l’EPA cite les déshumidificateurs parmi les moyens de la réduire), par exemple dans un sous-sol ou une pièce où sèche le linge. Il ne remplace pas la ventilation et ne règle pas une infiltration : si l’humidité vient du bâti, c’est cette cause qu’il faut traiter. Pour choisir entre compresseur et dessiccation, voir [quel déshumidificateur choisir](/guides/quel-deshumidificateur-choisir).' },
      { p: 'Les informations de cette page viennent des sources citées ci-dessous. Aucun appareil n’a été testé : [notre méthode](/methode) explique comment nous travaillons.' }
    ]
  },

  // ——— Déshumidificateurs ———
  {
    slug: 'quel-deshumidificateur-choisir', category: 'deshumidificateur', featured: true,
    kicker: 'Guide d’achat', short: 'Quel déshumidificateur ?',
    title: 'Quel déshumidificateur choisir : compresseur ou dessiccation ?',
    metaTitle: 'Quel déshumidificateur choisir ? Compresseur ou dessiccation',
    description: 'Compresseur ou dessiccation, capacité réelle en litres par jour, température de la pièce, consommation : les critères qui comptent pour choisir un déshumidificateur.',
    publishedAt: '2026-12-15', updatedAt: '2026-12-15',
    answer: 'Choisissez d’abord selon la température de la pièce. Chauffée, un compresseur est le plus sobre. Froide (cellier, garage, véranda), un modèle à dessiccation garde son efficacité. Comparez ensuite l’extraction publiée à température et humidité égales, pas la capacité affichée dans le nom.',
    products: ['meaco-arete-two-10l', 'meaco-arete-two-20l', 'meaco-dd8l-zambezi', 'meaco-dd8l'],
    sources: [SRC.epaMold, { label: 'Meaco — spécifications des modèles DD8L, DD8L Zambezi, Arete Two 10L et 20L', url: 'https://www.meaco.com/products/meaco-dd8l-dehumidifier' }],
    body: [
      { p: 'En tant que Partenaire Amazon, Le Climat Idéal réalise un bénéfice sur les achats remplissant les conditions requises. Cela ne change pas le prix payé.' },
      { h2: 'Avez-vous vraiment besoin d’un déshumidificateur ?' },
      { p: 'Mesurez d’abord avec un hygromètre. L’EPA recommande de rester sous 60 % d’humidité relative, idéalement entre 30 et 50 %, et de traiter en priorité la source de l’humidité ([EPA](https://www.epa.gov/mold/brief-guide-mold-moisture-and-your-home)). Si les vitres ruissellent, commencez par les gestes de [condensation sur les fenêtres](/guides/condensation-fenetre) : aérer, évacuer la vapeur, vérifier la ventilation. Le déshumidificateur sert quand l’humidité reste haute malgré tout, ou dans une pièce sans ventilation efficace.' },
      { h2: 'Compresseur ou dessiccation : la température décide' },
      { table: { head: ['', 'Compresseur', 'Dessiccation'], rows: [
        ['Principe', 'L’air passe sur un serpentin froid, l’eau condense', 'Une roue absorbante piège l’eau, puis est séchée par une résistance'],
        ['Pièce idéale', 'Chauffée (logement, chambre, sous-sol tempéré)', 'Froide ou peu chauffée (cellier, garage, véranda)'],
        ['Consommation', 'Plus faible', 'Environ le double'],
        ['Air rejeté', 'Proche de la température de la pièce', 'Un peu plus chaud'],
        ['Poids', 'Plus lourd', 'Plus léger']
      ] } },
      { p: 'Dans notre sélection, l’[Arete Two 10L](/deshumidificateurs/meaco-arete-two-10l) à compresseur annonce 152 W et fonctionne de 5 à 35 °C. Le [DD8L Zambezi](/deshumidificateurs/meaco-dd8l-zambezi) à dessiccation annonce 351 W, mais fonctionne dès 1 °C.' },
      { h2: 'Lire la capacité en litres par jour' },
      { p: 'Le chiffre du nom (« 12 L », « 20 L ») est une capacité commerciale, souvent mesurée dans un air chaud et très humide. Dans un logement, l’appareil en retire moins. Les seuls chiffres comparables sont ceux mesurés **dans les mêmes conditions** de température et d’humidité.' },
      { table: { head: ['Modèle', 'Technologie', 'Extraction publiée', 'Conditions de mesure'], rows: [
        ['[Meaco Arete Two 10L](/deshumidificateurs/meaco-arete-two-10l)', 'Compresseur', '6 L/jour', '27 °C, 60 % HR'],
        ['[Meaco Arete Two 20L](/deshumidificateurs/meaco-arete-two-20l)', 'Compresseur', '12 L/jour', '27 °C, 60 % HR'],
        ['[Meaco DD8L Zambezi](/deshumidificateurs/meaco-dd8l-zambezi)', 'Dessiccation', '8,3 L/jour', '20 °C, 60 % HR'],
        ['[Meaco DD8L](/deshumidificateurs/meaco-dd8l)', 'Dessiccation', '7,5 L/jour', '20 °C, 60 % HR']
      ] } },
      { p: 'À noter : les compresseurs sont mesurés à 27 °C, plus chaud que les modèles à dessiccation. À 20 °C, son extraction serait plus basse, alors que celle de la dessiccation varie peu avec la température.' },
      { h2: 'Les autres critères' },
      { ul: [
        '**Hygrostat** : indispensable pour que l’appareil s’arrête au taux voulu. Les quatre modèles se règlent à partir de 40 %.',
        '**Évacuation continue** : un tuyau vers un siphon évite de vider le réservoir plusieurs fois par jour dans une pièce très humide.',
        '**Mode linge** : utile si vous faites sécher le linge à l’intérieur, une des grandes sources d’humidité d’un logement.',
        '**Bruit** : pour une chambre, regardez le niveau annoncé au ralenti et préférez un mode nuit.'
      ] },
      { callout: 'Un déshumidificateur ne règle ni une infiltration, ni une remontée capillaire, ni une VMC en panne. Si l’humidité revient dès qu’il s’arrête, faites rechercher la cause.', title: 'Traiter la cause' },
      { p: 'Les valeurs de cette page viennent des spécifications publiées par Meaco, relevées le 15 décembre 2026. Aucun appareil n’a été testé : [notre méthode](/methode) explique comment les fiches sont construites.' }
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
    h1: 'Chauffage d’appoint : lequel choisir pour votre pièce',
    metaTitle: 'Chauffage d’appoint : lequel choisir pour votre pièce',
    description: 'Soufflant, bain d’huile, convecteur, inertie, infrarouge : six chauffages d’appoint comparés sur leurs caractéristiques officielles, avec leurs limites.',
    lead: 'Six appareils, cinq technologies. Le bon choix dépend surtout de la durée pendant laquelle vous allez chauffer.',
    updatedAt: '2026-12-04',
    picks: [
      { label: 'Séjour, toute la soirée', slug: 'delonghi-radia-s-easytronic', why: 'Bain d’huile 2 500 W, thermostat électronique : chaleur douce, stable et silencieuse.' },
      { label: 'Petite pièce, tous les jours', slug: 'taurus-nepal-1500', why: 'Inertie 1 500 W programmable à la semaine, détection de fenêtre ouverte.' }
    ],
    selectionNote: 'Caractéristiques relevées sur les fiches officielles le 27 novembre 2026. Fiches documentaires : appareils non testés par l’éditeur.',
    compare: [{ key: 'type', label: 'Type' }, { key: 'power', label: 'Puissance max' }, { key: 'surface', label: 'Surface annoncée' }, { key: 'thermostat', label: 'Thermostat' }],
    body: [
      { p: 'Pour chauffer vite et peu de temps (bureau le matin), prenez un soufflant céramique. Pour chauffer une pièce plusieurs heures, prenez un bain d’huile ou un radiateur à inertie : plus lents, mais plus stables et silencieux. Dans tous les cas, exigez un thermostat et une coupure de sécurité.' },
      { p: 'Trois questions suffisent dans la plupart des cas : **combien de temps** l’appareil va tourner, **quelle taille** fait la pièce (et est-elle bien isolée), et **qui** l’occupe (enfants, animaux, sommeil).' },
      { ul: ['Moins d’une heure : soufflant céramique.', 'Plusieurs heures : bain d’huile ou inertie.', 'Un poste fixe (bureau, canapé) : infrarouge orienté vers vous.', 'Toujours : thermostat, sécurité surchauffe, coupure antibasculement.'] },
      { p: 'Le détail des technologies, des sécurités et de la consommation suit ci-dessous.' },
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
    h1: 'Déshumidificateurs',
    metaTitle: 'Déshumidificateur : compresseur ou dessiccation, comparatif',
    description: 'Compresseur ou dessiccation : quatre déshumidificateurs comparés sur extraction réelle, plage de température, consommation et bruit, d’après les fiches du fabricant.',
    lead: 'Le bon déshumidificateur dépend d’abord de la température de la pièce. Chauffée : un compresseur, plus sobre. Froide : la dessiccation, qui garde son rendement.',
    updatedAt: '2026-12-15',
    picks: [
      { label: 'Logement chauffé', slug: 'meaco-arete-two-10l', why: 'Compresseur à 152 W, le plus discret de la sélection, filtre HEPA et application.' },
      { label: 'Grande maison', slug: 'meaco-arete-two-20l', why: 'Compresseur, 12 L par jour à 27 °C et 60 % HR, réservoir de 4,8 L.' },
      { label: 'Pièce froide', slug: 'meaco-dd8l-zambezi', why: 'Dessiccation, fonctionne dès 1 °C, 8,3 L par jour à 20 °C et 60 % HR.' },
      { label: 'Pièce froide, léger', slug: 'meaco-dd8l', why: 'Dessiccation, 6,4 kg, fixable au mur, de 1 à 40 °C.' }
    ],
    selectionNote: 'Caractéristiques relevées le 15 décembre 2026 sur les pages produit Meaco. * Extraction mesurée à 27 °C et 60 % HR pour les compresseurs, à 20 °C et 60 % HR pour la dessiccation : à température égale, l’écart serait plus grand. Appareils non testés par l’éditeur. Sélection d’une seule marque pour l’instant : Meaco est le seul fabricant dont nous avons pu lire des spécifications complètes et comparables.',
    compare: [{ key: 'tech', label: 'Technologie' }, { key: 'capacity', label: 'Extraction publiée' }, { key: 'temp', label: 'Plage de fonctionnement' }, { key: 'power', label: 'Puissance' }, { key: 'noise', label: 'Bruit annoncé' }],
    body: [
      { p: 'Avant d’acheter, **mesurez** l’humidité avec un hygromètre et cherchez la cause : un déshumidificateur traite le symptôme, pas une infiltration ni une ventilation en panne. Les gestes de base sont dans [condensation sur les fenêtres](/guides/condensation-fenetre).' },
      { ul: ['Pièce chauffée à 18 °C ou plus : compresseur, deux fois plus sobre.', 'Cellier, garage, véranda, chambre peu chauffée : dessiccation.', 'Comparez l’extraction à conditions égales (température et humidité indiquées), pas la capacité commerciale du nom.', 'Pièce très humide : prévoyez une évacuation continue pour ne pas vider le réservoir sans arrêt.'] },
      { p: 'Le choix entre les deux technologies est détaillé dans le [guide complet](/guides/quel-deshumidificateur-choisir).' }
    ],
    faq: [
      { q: 'Compresseur ou dessiccation ?', a: 'Compresseur pour une pièce chauffée : il consomme moins. Dessiccation pour une pièce froide : son rendement ne s’effondre pas sous 15 °C, mais il consomme environ deux fois plus.' },
      { q: 'Que veut dire « 12 L par jour » ?', a: 'C’est souvent une capacité mesurée dans des conditions chaudes et très humides (30 °C, 80 % HR). Dans un logement à 20 °C, l’appareil retire nettement moins : cherchez le chiffre publié à 20 °C et 60 % HR quand il existe.' },
      { q: 'Quel taux d’humidité viser ?', a: 'Sous 60 %, idéalement entre 30 et 50 % selon l’agence américaine de l’environnement (EPA). Réglez l’hygrostat dans cette zone pour que l’appareil s’arrête seul.' },
      { q: 'Un déshumidificateur remplace-t-il l’aération ?', a: 'Non. Aérer chaque jour renouvelle l’air et évacue l’humidité produite dans le logement. Le déshumidificateur aide quand l’humidité reste trop haute malgré cela.' }
    ]
  },
  humidificateur: {
    h1: 'Humidificateurs d’air',
    metaTitle: 'Humidificateur d’air : comparatif et guide d’achat',
    description: 'Ultrasons, évaporation ou vapeur : six humidificateurs comparés sur débit, réservoir, surface et bruit, avec leurs contraintes d’entretien.',
    lead: 'Air sec du chauffage, gorge irritée au réveil ? Visez 30 à 50 % d’humidité, et choisissez la technologie selon votre eau et votre tolérance à l’entretien.',
    updatedAt: '2026-11-28',
    picks: [
      { label: 'Chambre', slug: 'levoit-dual-200s', why: 'Ultrasons avec capteur d’humidité : s’arrête seul au bon taux, 19 dB annoncés.' },
      { label: 'Eau calcaire', slug: 'philips-humidificateur-2000-hu2510', why: 'Évaporation, pas de poussière blanche, débit publié de 190 ml/h.' },
      { label: 'Hygiène avant tout', slug: 'boneco-s250', why: 'Vapeur chaude : l’eau est bouillie, aucun filtre. Consomme davantage.' }
    ],
    selectionNote: 'Caractéristiques relevées le 27 novembre 2026, surtout sur les fiches Amazon.fr (les sites fabricants n’étaient pas lisibles). Appareils non testés par l’éditeur.',
    compare: [{ key: 'tech', label: 'Technologie' }, { key: 'tank', label: 'Réservoir' }, { key: 'surface', label: 'Surface annoncée' }, { key: 'noise', label: 'Bruit annoncé' }, { key: 'hygro', label: 'Hygrostat' }],
    body: [
      { p: 'Avant tout, **mesurez** l’humidité avec un hygromètre : si elle est déjà au-dessus de 50 %, un humidificateur n’est pas la solution.' },
      { ul: ['Eau du robinet calcaire : évaporation ou vapeur, pour éviter la poussière blanche.', 'Chambre : un modèle silencieux avec capteur d’humidité et arrêt automatique.', 'Grande pièce : regardez le débit (ml/h) et un réservoir de 4 L ou plus.', 'Entretien : un réservoir à large ouverture, à vider chaque jour.'] },
      { p: 'Les trois technologies sont comparées en détail dans le [guide complet](/guides/quel-humidificateur-choisir), et les gestes d’hygiène dans [entretenir un humidificateur](/guides/entretenir-humidificateur).' }
    ],
    faq: [
      { q: 'Quel taux d’humidité viser ?', a: 'Entre 30 et 50 %, et toujours sous 60 % selon l’agence américaine de l’environnement (EPA). Au-delà, moisissures et acariens sont favorisés.' },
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
    updatedAt: '2026-11-28',
    picks: [
      { label: 'Chambre', slug: 'philips-purificateur-900-ac0950', why: 'CADR 250 m³/h, 20,5 dB au ralenti, HEPA + charbon actif.' },
      { label: 'Séjour moyen', slug: 'xiaomi-smart-air-purifier-4-lite', why: 'CADR 360 m³/h, filtre H13 3-en-1, capteurs PM2.5.' },
      { label: 'Grande pièce, pollens', slug: 'xiaomi-smart-air-purifier-4-pro', why: 'CADR 500 m³/h, le plus élevé de la sélection, capteurs PM2.5 et PM10.' }
    ],
    selectionNote: 'CADR et caractéristiques relevés le 27 novembre 2026. * Surface conseillée calculée par nos soins pour 5 renouvellements d’air par heure sous 2,5 m de plafond.',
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
      { q: `Pour quelle surface le ${p.name} est-il prévu ?`, a: `${t.surface} selon le fabricant, avec un réservoir de ${t.tank}.` },
      { q: `Le ${p.name} s’arrête-t-il au bon taux d’humidité ?`, a: t.hygro === 'Oui' ? 'Oui : il dispose d’un hygrostat ou d’un capteur d’humidité qui régule son fonctionnement.' : 'La fiche ne confirme pas d’hygrostat. Utilisez un hygromètre pour rester entre 30 et 50 % d’humidité.' },
      { q: `Quelle technologie utilise le ${p.name} ?`, a: `${t.tech}. Les modèles à ultrasons peuvent laisser une poussière blanche avec une eau calcaire ; l’évaporation et la vapeur l’évitent.` },
      tested
    ]
  }
  if (p.category === 'deshumidificateur') {
    const desic = t.tech.startsWith('Dessiccation')
    return [
      { q: `Le ${p.name} fonctionne-t-il dans une pièce froide ?`, a: `Le fabricant annonce une plage de ${t.temp}. ${desic ? 'C’est un modèle à dessiccation : son rendement tient mieux qu’un compresseur quand la pièce est fraîche.' : 'C’est un modèle à compresseur : son extraction baisse quand la pièce se refroidit. Pour un local non chauffé, préférez la dessiccation.'}` },
      { q: `Combien d’eau retire le ${p.name} par jour ?`, a: `${p.keySpecs[0][1]} selon le fabricant. Ce chiffre dépend de la température et de l’humidité de la pièce : comparez toujours des valeurs mesurées dans les mêmes conditions.` },
      { q: `Combien consomme le ${p.name} ?`, a: `${t.power} annoncés, soit ${(Number(String(t.power).replace(/\D/g, '')) / 1000).toLocaleString('fr-FR')} kWh par heure de fonctionnement. L’hygrostat l’arrête une fois le taux réglé atteint, ce qui réduit la consommation réelle.` },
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
