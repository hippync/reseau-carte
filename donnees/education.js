(window.RESEAU ??= {}).education = {
 "nom": "Éducation",
 "statut": "en-preparation",
 "resume": "Petite enfance, école, études, soutien.",
 "lignes": [
  {
   "nom": "Petite enfance",
   "couleur": "#C2255C",
   "trace": [
    [
     530,
     150
    ],
    [
     200,
     150
    ],
    [
     120,
     230
    ],
    [
     120,
     400
    ],
    [
     200,
     480
    ],
    [
     430,
     480
    ]
   ],
   "encre": "#A61E4D",
   "borne": [
    602,
    150
   ]
  },
  {
   "nom": "École primaire et secondaire",
   "couleur": "#1C7ED6",
   "trace": [
    [
     530,
     480
    ],
    [
     920,
     480
    ],
    [
     1000,
     400
    ],
    [
     1000,
     195
    ]
   ],
   "encre": "#1864AB",
   "borne": [
    1000,
    118
   ]
  },
  {
   "nom": "Après le secondaire",
   "couleur": "#2B8A3E",
   "trace": [
    [
     1090,
     350
    ],
    [
     1090,
     170
    ],
    [
     1170,
     90
    ],
    [
     1480,
     90
    ],
    [
     1560,
     170
    ],
    [
     1560,
     380
    ]
   ],
   "encre": "#237032",
   "borne": [
    1090,
    412
   ]
  },
  {
   "nom": "Soutien",
   "couleur": "#7048E8",
   "trace": [
    [
     530,
     570
    ],
    [
     530,
     700
    ],
    [
     610,
     780
    ],
    [
     1200,
     780
    ],
    [
     1280,
     700
    ],
    [
     1280,
     460
    ],
    [
     1360,
     380
    ],
    [
     1470,
     380
    ]
   ],
   "encre": "#5F3DC4",
   "borne": [
    468,
    570
   ]
  },
  {
   "nom": "Organisation et argent",
   "couleur": "#D9480F",
   "trace": [
    [
     150,
     650
    ],
    [
     150,
     790
    ],
    [
     230,
     870
    ],
    [
     1370,
     870
    ]
   ],
   "encre": "#B93A08",
   "borne": [
    150,
    578
   ]
  },
  {
   "nom": "Grands enjeux",
   "couleur": "#364A5E",
   "trace": [
    [
     1610,
     690
    ],
    [
     1610,
     590
    ],
    [
     1520,
     500
    ],
    [
     1460,
     500
    ],
    [
     1370,
     590
    ],
    [
     1370,
     803
    ]
   ],
   "encre": "#364A5E",
   "borne": [
    1610,
    762
   ]
  }
 ],
 "stations": [
  {
   "id": "developpement-de-l-enfant",
   "nom": "Développement de l’enfant",
   "ligne": 0,
   "x": 530,
   "y": 150,
   "cote": "h",
   "motsCles": "bébé tout-petit"
  },
  {
   "id": "cpe-et-garderies",
   "nom": "CPE et garderies",
   "ligne": 0,
   "x": 350,
   "y": 150,
   "cote": "b",
   "motsCles": "garderie service de garde milieu familial"
  },
  {
   "id": "trouver-une-place",
   "nom": "Trouver une place",
   "ligne": 0,
   "x": 120,
   "y": 250,
   "cote": "d",
   "motsCles": "garderie CPE place 0-5 liste d’attente inscription",
   "question": "Où faire la demande ?",
   "definition": "Les demandes de place passent par le Portail d’inscription aux services de garde, qui a remplacé La Place 0-5.",
   "points": [
    "On y crée un dossier familial, avec un compte au Service d’authentification gouvernementale.",
    "On inscrit l’enfant sur les listes d’attente des services de garde choisis."
   ],
   "verifie": "2026-12-26",
   "sources": [
    "garde"
   ]
  },
  {
   "id": "contribution-parentale",
   "nom": "Contribution parentale",
   "ligne": 0,
   "x": 120,
   "y": 370,
   "cote": "d",
   "motsCles": "garderie CPE tarif prix frais de garde",
   "question": "Combien coûte une place subventionnée ?",
   "definition": "Un tarif réduit et unique, payé pour chaque jour de garde dans un service subventionné.",
   "points": [
    "9,65 $ par jour en 2026. Le montant est indexé chaque 1er janvier.",
    "Il couvre jusqu’à 10 heures de garde de suite, un repas et des collations."
   ],
   "verifie": "2026-12-26",
   "sources": [
    "garde-tarifs"
   ]
  },
  {
   "id": "maternelle-4-ans",
   "nom": "Maternelle 4 ans",
   "ligne": 0,
   "x": 265,
   "y": 480,
   "cote": "h",
   "motsCles": "prématernelle inscription",
   "question": "Mon enfant y a-t-il droit ?",
   "definition": "Une année d’école avant la maternelle 5 ans, offerte dans certaines écoles.",
   "points": [
    "L’enfant doit avoir 4 ans au 30 septembre de l’année scolaire.",
    "Le programme se déploie peu à peu : les places peuvent être limitées."
   ],
   "verifie": "2026-12-26",
   "sources": [
    "ecole-publique"
   ]
  },
  {
   "id": "maternelle-5-ans",
   "nom": "Maternelle 5 ans",
   "ligne": 0,
   "x": 430,
   "y": 480,
   "cote": "b",
   "motsCles": "inscription rentrée",
   "question": "Quand l’inscrire ?",
   "definition": "L’entrée à l’école pour les enfants qui ont 5 ans au 30 septembre.",
   "points": [
    "L’inscription se fait en général entre janvier et mars, pour l’année scolaire suivante."
   ],
   "verifie": "2026-12-26",
   "sources": [
    "ecole-publique"
   ]
  },
  {
   "id": "primaire",
   "nom": "Primaire",
   "ligne": 1,
   "x": 530,
   "y": 480,
   "cote": "h",
   "motsCles": "école inscription vaccin enfant",
   "question": "Que faut-il pour une première inscription ?",
   "definition": "Une première inscription à l’école publique demande en général un certificat de naissance et une preuve de résidence.",
   "points": [
    "Les documents et la marche à suivre peuvent varier d’une école à l’autre.",
    "Les personnes immigrantes peuvent se faire aider gratuitement par Accompagnement Québec."
   ],
   "verifie": "2026-12-26",
   "sources": [
    "ecole-publique"
   ]
  },
  {
   "id": "choisir-son-ecole",
   "nom": "Choisir son école",
   "ligne": 1,
   "x": 690,
   "y": 480,
   "cote": "b",
   "motsCles": "école de quartier bassin inscription",
   "question": "Quelle école pour mon adresse ?",
   "definition": "Le centre de services scolaire du territoire assigne à chaque adresse une école publique, l’école de bassin.",
   "points": [
    "Il est aussi possible de trouver une autre école publique près de chez soi."
   ],
   "verifie": "2026-12-26",
   "sources": [
    "ecole-publique"
   ]
  },
  {
   "id": "bulletin-et-examens",
   "nom": "Bulletin et examens",
   "ligne": 1,
   "x": 850,
   "y": 480,
   "cote": "h",
   "motsCles": "note notes moyenne épreuve ministérielle examen du ministère échec reprise révision relevé étape",
   "question": "Combien compte un examen du Ministère ?",
   "definition": "Il compte pour 20 % du résultat au primaire et en 2e secondaire, et pour 50 % en 4e et en 5e secondaire. Ce poids vise seulement la compétence évaluée, pas toute la matière.",
   "points": [
    "L’école remet un bulletin à la fin de chacune des trois étapes de l’année.",
    "Une matière se divise en compétences. Chacune a sa note et son poids.",
    "En 4e et en 5e secondaire, il faut 60 % au résultat final pour réussir.",
    "En cas d’échec à un examen du Ministère, on peut le reprendre ou demander une révision."
   ],
   "reperes": {
    "preuves": "Les bulletins et le relevé des apprentissages.",
    "delai": "Les épreuves ont lieu en janvier, en juin et en août. Attention : la session d’août 2027 commence dès la fin de juillet.",
    "contact": "L’école, puis le centre de services scolaire pour une reprise ou une révision de la note de l’école.",
    "cout": "À l’école publique, une demande de révision de note est gratuite."
   },
   "complet": {
    "etapes": [
     "Lire le bulletin par compétence. En français de 5e secondaire, par exemple : lire 40 %, écrire 50 %, communiquer oralement 10 %.",
     "En 4e et en 5e secondaire, le Ministère compare les notes de l’école à celles de l’épreuve. Il peut alors monter ou baisser la note de l’école.",
     "Les deux notes comptent ensuite à parts égales. Si l’épreuve est la meilleure des deux, elle compte seule.",
     "Le résultat final arrive par la poste, dans le relevé des apprentissages. Il est aussi en ligne, dans le Dossier scolaire de l’élève.",
     "En cas d’échec, trois recours : reprendre l’épreuve, faire réviser sa correction, ou faire réviser la note de l’école. Une révision de la correction peut aussi baisser la note."
    ],
    "schemas": [
     {
      "type": "barres",
      "titre": "Le poids de l’épreuve du Ministère",
      "sous": "Dans le résultat de la compétence évaluée",
      "legende": [
       "Épreuve du Ministère",
       "Notes de l’école"
      ],
      "lignes": [
       {
        "nom": "Primaire et 2e secondaire",
        "valeur": 100,
        "part": 20,
        "affiche": "20 %"
       },
       {
        "nom": "4e et 5e secondaire",
        "valeur": 100,
        "part": 50,
        "affiche": "50 %"
       }
      ]
     }
    ],
    "exemple": "En écriture, un élève a 64 % à l’école, après l’ajustement, et 58 % à l’épreuve. Son résultat est de 61 %. Avec 70 % à l’épreuve, il aurait eu 70 %, car l’épreuve aurait compté seule.",
    "confondre": [
     [
      "Bulletin et relevé des apprentissages",
      "Le bulletin vient de l’école. Le relevé montre les unités obtenues au secondaire et ce qui manque pour le diplôme."
     ],
     [
      "Modération et conversion",
      "La modération ajuste la note de l’école, vers le haut ou vers le bas. La conversion relève les notes d’une épreuve trop difficile, jamais l’inverse."
     ]
    ],
    "mots": [
     [
      "Pondération",
      "Le poids d’une partie dans la note finale."
     ],
     [
      "Épreuve ministérielle",
      "Un examen préparé par le ministère de l’Éducation."
     ],
     [
      "Relevé des apprentissages",
      "Le document qui montre les résultats et les unités obtenus au secondaire."
     ]
    ]
   },
   "verifie": "2026-12-27",
   "sources": [
    "bulletin-primaire",
    "bulletin-secondaire",
    "epreuves",
    "resultats-secondaire",
    "releve-apprentissages",
    "gratuite-scolaire",
    "horaire-epreuves"
   ]
  },
  {
   "id": "secondaire",
   "nom": "Secondaire",
   "ligne": 1,
   "x": 1000,
   "y": 350,
   "cote": "g",
   "motsCles": "école adolescent polyvalente 12 ans obligatoire 16 ans gratuit cycle",
   "question": "Jusqu’à quel âge l’école est-elle obligatoire ?",
   "definition": "Jusqu’à la fin de l’année scolaire où l’élève a 16 ans, ou jusqu’à un premier diplôme du ministre. Le secondaire dure cinq ans et suit les six années du primaire.",
   "points": [
    "La formation générale mène au diplôme d’études secondaires (DES).",
    "Selon le métier visé, on peut entrer en formation professionnelle après la 3e ou la 4e secondaire, parfois plus tard.",
    "À l’école publique, les cours sont gratuits. Des frais restent possibles pour une sortie ou un projet particulier."
   ],
   "complet": {
    "etapes": [
     "Vers 12 ans, l’élève passe du primaire à la 1re secondaire.",
     "Il suit des cours dans cinq domaines : langues, mathématique et science, univers social, arts, développement de la personne.",
     "En 4e et en 5e secondaire, les matières réussies donnent des unités. On les additionne pour obtenir le diplôme.",
     "Ensuite viennent le cégep, un métier ou le travail. Sans diplôme, la formation générale des adultes reste ouverte."
    ],
    "exemple": "Une élève fête ses 16 ans en novembre, en 4e secondaire. Elle doit continuer jusqu’au dernier jour de cette année scolaire. Si elle veut apprendre un métier, elle peut vérifier dès maintenant si le programme accepte les élèves qui ont réussi leur 4e secondaire.",
    "confondre": [
     [
      "École obligatoire et école gratuite",
      "L’obligation s’arrête vers 16 ans. La gratuité, elle, dure jusqu’à la fin de l’année scolaire des 18 ans, ou des 21 ans pour une personne handicapée."
     ],
     [
      "Formation générale des jeunes et des adultes",
      "Les deux peuvent mener au diplôme d’études secondaires. La seconde commence à 16 ans, dans un centre d’éducation des adultes."
     ]
    ],
    "mots": [
     [
      "Formation générale des jeunes",
      "Le parcours habituel : le primaire, puis les cinq années du secondaire."
     ]
    ]
   },
   "verifie": "2026-12-27",
   "sources": [
    "systeme-scolaire",
    "frequentation",
    "gratuite-regles",
    "gratuite-scolaire",
    "frais-scolaires",
    "programme-secondaire",
    "tableau-education"
   ]
  },
  {
   "id": "projets-particuliers",
   "nom": "Projets particuliers",
   "ligne": 1,
   "x": 1000,
   "y": 272,
   "cote": "g",
   "motsCles": "sport-études arts-études concentration programme international PEI profil douance frais sélection",
   "question": "Une école publique peut-elle faire payer une concentration ?",
   "definition": "Oui, pour certains services seulement. Les cours obligatoires restent gratuits, même dans une concentration, un programme Sport-études ou un programme international.",
   "points": [
    "Ce qui peut être facturé : un entraîneur ou un spécialiste, la location d’une installation, du matériel spécialisé.",
    "Le montant ne peut pas dépasser le coût réel. La facture doit être claire et détaillée.",
    "La sélection et l’ouverture du dossier sont gratuites.",
    "Une école ordinaire doit aussi offrir un parcours sans ces frais."
   ],
   "reperes": {
    "preuves": "La facture détaillée et les critères d’admission.",
    "delai": null,
    "contact": "L’école choisie, pour l’admission. Le conseil d’établissement approuve les frais.",
    "cout": "Il varie d’une école à l’autre. Une aide du Ministère, jusqu’à 300 $ par élève, est versée au réseau scolaire pour réduire ces frais."
   },
   "complet": {
    "etapes": [
     "Demander à l’école ses critères d’admission : chaque établissement fixe les siens.",
     "Demander la liste des frais avant de s’inscrire, et ce que chacun paie.",
     "Pour Sport-études, être d’abord identifié par sa fédération sportive : Espoir, Relève, Élite ou Excellence.",
     "Prévoir un rythme plus rapide. En Sport-études et en Arts-études, il y a moins de temps en classe, donc il faut plus d’autonomie.",
     "Si une facture semble contraire aux règles, en parler à la direction. On peut ensuite porter plainte."
    ],
    "exemple": "Une école ajoute 40 $ de « frais de sélection » à une concentration en danse. La sélection doit être gratuite : le parent peut demander qu’on retire ce montant. Le cachet du répétiteur, lui, peut être facturé au coût réel.",
    "confondre": [
     [
      "Sport-études et concentration sportive",
      "Sport-études est un nom réservé aux programmes reconnus par le Ministère. Une concentration est créée par l’école."
     ],
     [
      "École à projet particulier",
      "Quelques écoles sont créées exprès pour un projet, avec l’accord du ministre. Elles peuvent demander des frais à tous leurs élèves."
     ]
    ],
    "mots": [
     [
      "Projet pédagogique particulier",
      "Le nom officiel d’une concentration, d’un profil, de Sport-études, d’Arts-études ou d’un programme international."
     ],
     [
      "Appellation réservée",
      "Un nom qu’une école peut utiliser seulement si son programme est reconnu."
     ]
    ]
   },
   "verifie": "2026-12-27",
   "sources": [
    "frais-scolaires",
    "gratuite-scolaire",
    "gratuite-regles",
    "sport-etudes",
    "sport-etudes-inscription",
    "sport-etudes-aide",
    "arts-etudes",
    "tableau-education",
    "plainte-ecole"
   ]
  },
  {
   "id": "diplome-d-etudes-secondaires",
   "nom": "Diplôme d’études secondaires",
   "ligne": 1,
   "x": 1000,
   "y": 195,
   "cote": "g",
   "motsCles": "DES 54 unités secondaire 5 graduation finissant sanction réussir relevé",
   "question": "Que faut-il réussir pour l’obtenir ?",
   "definition": "Il faut 54 unités de 4e et de 5e secondaire. Au moins 20 viennent de la 5e secondaire ou de la formation professionnelle. Certaines matières sont obligatoires.",
   "points": [
    "De la 4e secondaire : mathématique, science, histoire du Québec et du Canada, arts.",
    "De la 5e secondaire : langue d’enseignement, langue seconde, et éducation physique ou éthique et culture religieuse.",
    "La note de passage est de 60 %.",
    "S’il manque six unités ou moins, un cégep peut admettre l’élève sous condition."
   ],
   "reperes": {
    "preuves": "Le relevé des apprentissages. Il indique ce qui manque et, une fois tout réussi, le diplôme obtenu.",
    "delai": "Avec une admission sous condition au cégep, les unités manquantes s’obtiennent pendant la première session.",
    "contact": "L’école ou un conseiller d’orientation. Pour le relevé : la Direction de la sanction des études, 418 643-1761 à Québec ou 514 788-3325 à Montréal.",
    "cout": null
   },
   "complet": {
    "etapes": [
     "Ouvrir son relevé des apprentissages, reçu par la poste ou en ligne dans le Dossier scolaire de l’élève.",
     "Regarder la colonne de gauche : elle montre les unités qui manquent. Une exigence remplie disparaît de la liste.",
     "Planifier une reprise si une matière est échouée. Les épreuves du Ministère reviennent en janvier, en juin et en août.",
     "Après 16 ans, un centre d’éducation des adultes peut aussi mener à ce diplôme. Les matières exigées ne sont pas tout à fait les mêmes."
    ],
    "exemple": "En juin, le relevé d’un élève affiche 50 unités sur 54. Il lui manque l’histoire de 4e secondaire, qui vaut 4 unités. Il s’inscrit à la reprise d’août et demande à son cégep s’il peut commencer sous condition.",
    "confondre": [
     [
      "Diplôme d’études professionnelles (DEP)",
      "Il prépare à un métier. Le DES, lui, est un diplôme de formation générale. On peut parfois faire les deux en même temps."
     ],
     [
      "Éthique et culture religieuse",
      "La page officielle du relevé nomme encore ce cours. Au programme, il a laissé la place à Culture et citoyenneté québécoise."
     ]
    ],
    "mots": [
     [
      "Unité",
      "Ce que donne une matière réussie en 4e ou en 5e secondaire. On additionne les unités jusqu’au diplôme."
     ],
     [
      "Langue d’enseignement",
      "La langue dans laquelle l’école enseigne : le français ou l’anglais."
     ]
    ]
   },
   "verifie": "2026-12-27",
   "sources": [
    "releve-apprentissages",
    "resultats-secondaire",
    "epreuves",
    "horaire-epreuves",
    "formation-adultes",
    "retour-formation",
    "programme-secondaire",
    {
     "titre": "Culture et citoyenneté québécoise remplacera Éthique et culture religieuse",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/nouvelles/actualites/details/culture-et-citoyennete-quebecoise-remplacera-lancien-programme-ethique-et-culture-religieuse-35604",
     "relue": true
    }
   ]
  },
  {
   "id": "formation-professionnelle",
   "nom": "Formation professionnelle",
   "ligne": 2,
   "x": 1090,
   "y": 350,
   "cote": "d",
   "motsCles": "DEP métier",
   "question": "Peut-on apprendre un métier sans passer par l’université ?",
   "definition": "La formation professionnelle prépare à un métier. Elle fait partie du secondaire et mène, entre autres, au diplôme d’études professionnelles (DEP).",
   "points": [
    "Certains programmes alternent études et travail.",
    "À temps plein, elle peut donner droit aux prêts et bourses."
   ],
   "verifie": "2026-12-26",
   "sources": [
    "formation-pro",
    "prets-bourses"
   ]
  },
  {
   "id": "cegep",
   "nom": "Cégep",
   "ligne": 2,
   "x": 1090,
   "y": 195,
   "cote": "d",
   "motsCles": "collégial DEC"
  },
  {
   "id": "universite",
   "nom": "Université",
   "ligne": 2,
   "x": 1200,
   "y": 90,
   "cote": "h",
   "motsCles": "baccalauréat maîtrise doctorat crédits session",
   "question": "Comment sont organisées les études ?",
   "definition": "Des études non obligatoires, après le collégial, réparties en trois cycles. Le Québec compte 18 établissements universitaires.",
   "points": [
    "Au premier cycle, le temps plein commence à 12 crédits par session, soit environ 4 cours.",
    "Une session dure en général 15 semaines."
   ],
   "verifie": "2026-12-26",
   "sources": [
    "universite"
   ]
  },
  {
   "id": "frais-de-scolarite",
   "nom": "Frais de scolarité",
   "ligne": 2,
   "x": 1340,
   "y": 90,
   "cote": "b",
   "motsCles": "droits de scolarité coût"
  },
  {
   "id": "prets-et-bourses",
   "nom": "Prêts et bourses",
   "ligne": 2,
   "x": 1470,
   "y": 90,
   "cote": "h",
   "motsCles": "AFE aide financière aux études dette étudiante",
   "question": "Faut-il tout rembourser ?",
   "definition": "Une aide du gouvernement pour étudier à temps plein. Elle est d’abord versée en prêt, puis en bourse si le prêt ne suffit pas.",
   "points": [
    "Le prêt se rembourse après les études. La bourse, non.",
    "Pendant les études à temps plein, le gouvernement paie les intérêts.",
    "Le remboursement commence 6 mois après la fin des études à temps plein."
   ],
   "verifie": "2026-12-26",
   "sources": [
    "prets-bourses"
   ]
  },
  {
   "id": "formation-continue",
   "nom": "Formation continue",
   "ligne": 2,
   "x": 1560,
   "y": 380,
   "cote": "b",
   "motsCles": "éducation des adultes"
  },
  {
   "id": "soutien-a-l-eleve",
   "nom": "Soutien à l’élève",
   "ligne": 3,
   "x": 530,
   "y": 570,
   "cote": "d",
   "motsCles": "orthopédagogue orthophoniste TES difficulté apprentissage",
   "question": "Quelle aide existe à l’école ?",
   "definition": "Des services éducatifs complémentaires accompagnent l’élève tout au long de son parcours.",
   "points": [
    "Orthopédagogie, orthophonie, éducation spécialisée, psychoéducation, psychologie, orientation.",
    "Les services de santé et les services sociaux en font aussi partie."
   ],
   "verifie": "2026-12-26",
   "sources": [
    "complementaires"
   ]
  },
  {
   "id": "plan-d-intervention",
   "nom": "Plan d’intervention",
   "ligne": 3,
   "x": 530,
   "y": 675,
   "cote": "d",
   "motsCles": "EHDAA handicap difficulté apprentissage comportement rencontre direction parents mesures",
   "question": "À quoi sert le plan d’intervention de mon enfant ?",
   "definition": "À écrire ses forces, ses besoins et les moyens prévus pour l’aider à l’école. La direction l’établit avec les parents, le personnel et l’élève lui-même, s’il en est capable.",
   "points": [
    "Il est utilisé auprès d’élèves handicapés ou qui ont des difficultés scolaires ou de comportement.",
    "Les parents ont le droit de participer et d’avoir une copie du plan. Leur signature n’est pas obligatoire : l’école peut appliquer le plan sans leur consentement.",
    "On peut demander une rencontre pour l’ajuster en cours d’année."
   ],
   "reperes": {
    "preuves": "Une copie du plan et vos notes des rencontres.",
    "delai": "Une première rencontre a habituellement lieu en septembre ou en octobre.",
    "contact": "La direction de l’école. Pour un enfant handicapé, l’Office des personnes handicapées du Québec peut vous accompagner : 1 800 567-1465.",
    "cout": null
   },
   "verifie": "2026-12-26",
   "sources": [
    "ophq-parcours"
   ]
  },
  {
   "id": "psychologue-scolaire",
   "nom": "Psychologue scolaire",
   "ligne": 3,
   "x": 690,
   "y": 780,
   "cote": "h",
   "motsCles": "psy anxiété santé mentale",
   "question": "Peut-on voir un psychologue à l’école ?",
   "definition": "La psychologie et la psychoéducation font partie des services éducatifs complémentaires de l’école.",
   "points": [
    "Ces services aident l’élève à chercher des solutions aux difficultés qu’il rencontre.",
    "Pour un avis tout de suite, Info-Social 811 répond jour et nuit."
   ],
   "verifie": "2026-12-26",
   "sources": [
    "complementaires",
    "info-social"
   ]
  },
  {
   "id": "intimidation",
   "nom": "Intimidation",
   "ligne": 3,
   "x": 880,
   "y": 780,
   "cote": "h",
   "motsCles": "violence harcèlement cour récréation cyberintimidation victime témoin plan de lutte",
   "question": "Que faire si mon enfant se fait intimider ?",
   "definition": "En parler rapidement à un adulte de l’école : enseignant, professionnel ou direction. Chaque établissement doit avoir un plan de lutte contre l’intimidation et la violence, avec un moyen de signaler et du soutien pour les victimes.",
   "points": [
    "À la maison : écouter sans juger, noter ce qui est dit et chercher une solution ensemble.",
    "Si le suivi de l’école ne convient pas : le centre de services scolaire ou la commission scolaire, puis le Protecteur national de l’élève.",
    "Si sa sécurité est menacée, vous pouvez appeler la police, peu importe ce que fait l’école. En danger immédiat : 911.",
    "S’il parle de suicide : 1 866 APPELLE (277-3553), jour et nuit."
   ],
   "reperes": {
    "preuves": "Des notes : les dates, les mots de votre enfant et les réponses de l’école.",
    "delai": null,
    "contact": "Un adulte de l’école. Pour en parler à quelqu’un : 811, option 2.",
    "cout": null
   },
   "verifie": "2026-12-26",
   "sources": [
    "intimidation-ecole",
    "plainte-ecole"
   ]
  },
  {
   "id": "decrochage",
   "nom": "Décrochage",
   "ligne": 3,
   "x": 1280,
   "y": 640,
   "cote": "g",
   "motsCles": "abandon quitter lâcher l’école absences motivation persévérance raccrocher SARCA",
   "question": "Mon ado veut quitter l’école. Que faire ?",
   "definition": "En parler avec lui et avec l’école, sans attendre. Quitter l’école ordinaire ne ferme pas la porte : la formation des adultes et la formation professionnelle mènent aussi à un diplôme.",
   "points": [
    "L’école reste obligatoire jusqu’à la fin de l’année scolaire des 16 ans.",
    "À l’école publique, l’orientation, la psychologie et l’orthopédagogie sont gratuites.",
    "Si les absences se répètent, la direction cherche une solution avec les parents. Si rien ne change, elle doit le signaler à la protection de la jeunesse, après les avoir avisés par écrit.",
    "Pour un avis sur sa détresse ou la vôtre : 811, option 2, jour et nuit."
   ],
   "reperes": {
    "preuves": "Le dernier relevé des apprentissages : il montre ce qui manque pour le diplôme.",
    "delai": "En formation générale des adultes, on peut s’inscrire en tout temps pendant l’année scolaire.",
    "contact": "La direction de l’école. Dès 16 ans, aussi les services d’accompagnement (SARCA) du centre de services scolaire.",
    "cout": "L’aide à l’école publique est gratuite pour l’élève."
   },
   "complet": {
    "etapes": [
     "Écouter d’abord : une matière, un conflit, l’ennui, l’envie de travailler ? La solution n’est pas la même.",
     "Demander une rencontre à l’école et nommer ce qui bloque.",
     "Demander quels services existent : tutorat, orientation, soutien à l’élève, plan d’intervention.",
     "Regarder les autres parcours avec un conseiller : formation professionnelle, métier semi-spécialisé, formation des adultes.",
     "Dès 16 ans, prendre rendez-vous avec les SARCA. Ils aident à bâtir un plan, même si on n’est plus aux études."
    ],
    "exemple": "Une élève de 16 ans manque ses cours depuis un mois. À la rencontre, elle dit qu’elle veut travailler de ses mains. L’école lui propose de visiter un centre de formation professionnelle. Elle termine sa 4e secondaire, qui est exigée par le programme choisi.",
    "confondre": [
     [
      "Sorties sans diplôme ni qualification",
      "C’est la mesure du Ministère. Elle compte aussi des jeunes partis pour d’autres raisons, comme un déménagement hors du Québec."
     ],
     [
      "Pas de diplôme après sept ans",
      "Ce n’est pas toujours un décrochage : une partie de ces jeunes étudient encore."
     ]
    ],
    "mots": [
     [
      "SARCA",
      "Services d’accueil, de référence, de conseil et d’accompagnement. Ils aident dès 16 ans à choisir une formation ou à retourner aux études."
     ],
     [
      "Formation générale des adultes",
      "L’école pour les personnes de 16 ans et plus. Elle peut mener au diplôme d’études secondaires."
     ],
     [
      "Persévérance scolaire",
      "Le fait de continuer ses études malgré les difficultés."
     ]
    ]
   },
   "verifie": "2026-12-27",
   "sources": [
    "frequentation",
    "gratuite-scolaire",
    "formation-adultes",
    "retour-formation",
    "sarca",
    "tableau-education",
    "perseverance",
    "info-social",
    "tutorat"
   ]
  },
  {
   "id": "francisation",
   "nom": "Francisation",
   "ligne": 3,
   "x": 1470,
   "y": 380,
   "cote": "h",
   "motsCles": "cours de français immigration",
   "question": "Où apprendre le français ?",
   "definition": "Le gouvernement du Québec offre des cours de français gratuits aux personnes de 16 ans et plus qui vivent au Québec.",
   "points": [
    "À temps complet, à temps partiel ou en ligne.",
    "Une aide financière est possible pour les personnes immigrantes, sous certaines conditions."
   ],
   "verifie": "2026-12-26",
   "sources": [
    "francais"
   ]
  },
  {
   "id": "ecole-publique-ou-privee",
   "nom": "École publique ou privée",
   "ligne": 4,
   "x": 150,
   "y": 650,
   "cote": "d",
   "motsCles": "école privée"
  },
  {
   "id": "conseil-d-etablissement",
   "nom": "Conseil d’établissement",
   "ligne": 4,
   "x": 330,
   "y": 870,
   "cote": "h"
  },
  {
   "id": "centre-de-services-scolaire",
   "nom": "Centre de services scolaire",
   "ligne": 4,
   "x": 600,
   "y": 870,
   "cote": "b",
   "motsCles": "commission scolaire CSS"
  },
  {
   "id": "protecteur-de-l-eleve",
   "nom": "Protecteur de l’élève",
   "ligne": 4,
   "x": 880,
   "y": 870,
   "cote": "b",
   "motsCles": "plainte ombudsman protecteur national régional recours école",
   "question": "Qui peut intervenir quand l’école n’a pas réglé le problème ?",
   "definition": "Le Protecteur national de l’élève. C’est l’ombudsman de l’éducation, indépendant du réseau scolaire. Des protecteurs régionaux examinent les plaintes.",
   "points": [
    "En général, on passe d’abord par l’école, puis par le responsable du traitement des plaintes. Le Protecteur est la troisième étape.",
    "Pour une violence à caractère sexuel, toute personne peut lui faire un signalement directement. Il est traité en urgence.",
    "Le protecteur régional peut faire des recommandations. L’école doit dire ce qu’elle en fera et, si elle refuse, expliquer pourquoi."
   ],
   "reperes": {
    "preuves": "Les réponses reçues aux deux premières étapes et vos notes.",
    "delai": "Votre demande est traitée dans les 48 heures ouvrables. Si la plainte est recevable, le protecteur régional a 20 jours ouvrables pour l’examiner.",
    "contact": "Le Protecteur national de l’élève : 1 833 420-5233. L’équipe peut aider à formuler la plainte.",
    "cout": null
   },
   "verifie": "2026-12-26",
   "sources": [
    "protecteur-eleve",
    "plainte-ecole"
   ]
  },
  {
   "id": "ministere-de-l-education",
   "nom": "Ministère de l’Éducation",
   "ligne": 4,
   "x": 1130,
   "y": 870,
   "cote": "b"
  },
  {
   "id": "financement-des-ecoles",
   "nom": "Financement des écoles",
   "ligne": 4,
   "x": 1370,
   "y": 870,
   "cote": "b",
   "motsCles": "budget argent",
   "question": "D’où vient l’argent ?",
   "definition": "L’éducation est le deuxième plus gros portefeuille du budget du Québec, après la santé.",
   "points": [
    "En 2026-2027, elle reçoit environ 15 % des dépenses des portefeuilles du gouvernement.",
    "L’enseignement supérieur a son propre portefeuille."
   ],
   "verifie": "2026-12-26",
   "sources": [
    "budget-depenses"
   ]
  },
  {
   "id": "numerique-et-ia",
   "nom": "Numérique et IA",
   "ligne": 5,
   "x": 1610,
   "y": 690,
   "cote": "g"
  },
  {
   "id": "penurie-d-enseignants",
   "nom": "Pénurie d’enseignants",
   "ligne": 5,
   "x": 1610,
   "y": 610,
   "cote": "g"
  },
  {
   "id": "litteratie",
   "nom": "Littératie",
   "ligne": 5,
   "x": 1490,
   "y": 500,
   "cote": "b"
  },
  {
   "id": "reussite",
   "nom": "Réussite",
   "ligne": 5,
   "x": 1370,
   "y": 640,
   "cote": "d"
  },
  {
   "id": "inegalites-scolaires",
   "nom": "Inégalités scolaires",
   "ligne": 5,
   "x": 1370,
   "y": 722,
   "cote": "d"
  },
  {
   "id": "ecoles-a-renover",
   "nom": "Écoles à rénover",
   "ligne": 5,
   "x": 1370,
   "y": 803,
   "cote": "d"
  }
 ],
 "liens": [
  [
   "maternelle-4-ans",
   "maternelle-5-ans",
   "Il faut 4 ans au 30 septembre pour l’une, 5 ans pour l’autre."
  ],
  [
   "maternelle-5-ans",
   "primaire",
   "L’entrée à l’école se fait par la maternelle 5 ans. Le primaire suit.",
   1
  ],
  [
   "trouver-une-place",
   "contribution-parentale",
   "Une place dans un service subventionné coûte un tarif unique par jour."
  ],
  [
   "primaire",
   "choisir-son-ecole",
   "L’adresse détermine l’école de bassin. Une preuve de résidence sert donc à l’inscription."
  ],
  [
   "primaire",
   "soutien-a-l-eleve",
   "Les services d’aide accompagnent l’élève tout au long de son parcours.",
   1
  ],
  [
   "soutien-a-l-eleve",
   "plan-d-intervention",
   "Le plan écrit les moyens d’aide prévus pour l’élève."
  ],
  [
   "soutien-a-l-eleve",
   "psychologue-scolaire",
   "La psychologie fait partie des services offerts à l’élève."
  ],
  [
   "psychologue-scolaire",
   "intimidation",
   "Un élève qui vit de l’intimidation peut en parler à un professionnel de l’école."
  ],
  [
   "intimidation",
   "protecteur-de-l-eleve",
   "Si le suivi de l’école ne convient pas, le Protecteur est la troisième étape.",
   1
  ],
  [
   "formation-professionnelle",
   "prets-et-bourses",
   "À temps plein, la formation professionnelle peut donner droit à cette aide."
  ],
  [
   "universite",
   "prets-et-bourses",
   "L’aide vise les études à temps plein. Au premier cycle, cela commence à 12 crédits par session."
  ],
  [
   "secondaire",
   "formation-professionnelle",
   "La formation professionnelle fait partie du secondaire et prépare à un métier.",
   1
  ],
  [
   "diplome-d-etudes-secondaires",
   "cegep",
   "Le cégep vient après le secondaire.",
   1
  ],
  [
   "penurie-d-enseignants",
   "decrochage"
  ],
  [
   "financement-des-ecoles",
   "ecoles-a-renover",
   "Rénover une école publique, c’est aussi une question de budget.",
   1
  ],
  [
   "ecole-publique-ou-privee",
   "choisir-son-ecole"
  ],
  [
   "decrochage",
   "diplome-d-etudes-secondaires",
   "Après un départ, ce diplôme reste possible dans un centre d’éducation des adultes."
  ],
  [
   "francisation",
   "formation-continue",
   "Des cours de français gratuits sont offerts à partir de 16 ans, aussi à temps partiel ou en ligne.",
   1
  ],
  [
   "inegalites-scolaires",
   "prets-et-bourses"
  ],
  [
   "maternelle-4-ans",
   "soutien-a-l-eleve"
  ],
  [
   "decrochage",
   "reussite",
   "La même question vue des deux côtés : partir avant le diplôme, ou s’y rendre.",
   1
  ],
  [
   "bulletin-et-examens",
   "diplome-d-etudes-secondaires",
   "En 4e et en 5e secondaire, chaque matière réussie donne des unités pour le diplôme."
  ],
  [
   "secondaire",
   "projets-particuliers",
   "Ces projets s’ajoutent au parcours habituel du secondaire."
  ],
  [
   "projets-particuliers",
   "conseil-d-etablissement",
   "Le conseil approuve les frais demandés aux parents."
  ],
  [
   "decrochage",
   "formation-professionnelle",
   "Apprendre un métier est une autre façon d’obtenir un diplôme."
  ],
  [
   "decrochage",
   "soutien-a-l-eleve",
   "Ces services peuvent aider avant que le jeune parte."
  ]
 ]
};
