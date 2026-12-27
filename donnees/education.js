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
     120,
     860
    ],
    [
     120,
     540
    ],
    [
     200,
     460
    ],
    [
     560,
     460
    ]
   ],
   "encre": "#A61E4D",
   "borne": [
    120,
    922
   ]
  },
  {
   "nom": "École primaire et secondaire",
   "couleur": "#1C7ED6",
   "trace": [
    [
     320,
     880
    ],
    [
     620,
     880
    ],
    [
     720,
     780
    ],
    [
     720,
     330
    ]
   ],
   "encre": "#1864AB",
   "borne": [
    720,
    268
   ]
  },
  {
   "nom": "Après le secondaire",
   "couleur": "#2B8A3E",
   "trace": [
    [
     870,
     560
    ],
    [
     870,
     330
    ],
    [
     960,
     240
    ],
    [
     1500,
     240
    ]
   ],
   "encre": "#237032",
   "borne": [
    1562,
    240
   ]
  },
  {
   "nom": "Soutien",
   "couleur": "#7048E8",
   "trace": [
    [
     400,
     620
    ],
    [
     1060,
     620
    ],
    [
     1160,
     520
    ],
    [
     1160,
     340
    ]
   ],
   "encre": "#5F3DC4",
   "borne": [
    338,
    620
   ]
  },
  {
   "nom": "Organisation et argent",
   "couleur": "#D9480F",
   "trace": [
    [
     250,
     330
    ],
    [
     250,
     190
    ],
    [
     350,
     90
    ],
    [
     1080,
     90
    ]
   ],
   "encre": "#B93A08",
   "borne": [
    250,
    392
   ]
  },
  {
   "nom": "Grands enjeux",
   "couleur": "#364A5E",
   "trace": [
    [
     1530,
     400
    ],
    [
     1530,
     760
    ],
    [
     1420,
     870
    ],
    [
     860,
     870
    ]
   ],
   "encre": "#364A5E",
   "borne": [
    1530,
    338
   ]
  }
 ],
 "stations": [
  {
   "id": "developpement-de-l-enfant",
   "nom": "Développement de l’enfant",
   "ligne": 0,
   "x": 120,
   "y": 860,
   "cote": "d",
   "motsCles": "bébé tout-petit"
  },
  {
   "id": "cpe-et-garderies",
   "nom": "CPE et garderies",
   "ligne": 0,
   "x": 120,
   "y": 701,
   "cote": "d",
   "motsCles": "garderie service de garde milieu familial"
  },
  {
   "id": "trouver-une-place",
   "nom": "Trouver une place",
   "ligne": 0,
   "x": 120,
   "y": 543,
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
   "x": 243,
   "y": 460,
   "cote": "h",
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
   "x": 401,
   "y": 460,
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
   "x": 560,
   "y": 460,
   "cote": "h",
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
   "x": 320,
   "y": 880,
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
   "x": 498,
   "y": 880,
   "cote": "h",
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
   "x": 660,
   "y": 840,
   "cote": "d"
  },
  {
   "id": "secondaire",
   "nom": "Secondaire",
   "ligne": 1,
   "x": 720,
   "y": 687,
   "cote": "d",
   "motsCles": "école adolescent"
  },
  {
   "id": "projets-particuliers",
   "nom": "Projets particuliers",
   "ligne": 1,
   "x": 720,
   "y": 508,
   "cote": "d"
  },
  {
   "id": "diplome-d-etudes-secondaires",
   "nom": "Diplôme d’études secondaires",
   "ligne": 1,
   "x": 720,
   "y": 330,
   "cote": "d",
   "motsCles": "DES"
  },
  {
   "id": "formation-professionnelle",
   "nom": "Formation professionnelle",
   "ligne": 2,
   "x": 870,
   "y": 560,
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
   "x": 870,
   "y": 381,
   "cote": "d",
   "motsCles": "collégial DEC"
  },
  {
   "id": "universite",
   "nom": "Université",
   "ligne": 2,
   "x": 962,
   "y": 240,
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
   "x": 1141,
   "y": 240,
   "cote": "h",
   "motsCles": "droits de scolarité coût"
  },
  {
   "id": "prets-et-bourses",
   "nom": "Prêts et bourses",
   "ligne": 2,
   "x": 1321,
   "y": 240,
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
   "x": 1500,
   "y": 240,
   "cote": "h",
   "motsCles": "éducation des adultes"
  },
  {
   "id": "soutien-a-l-eleve",
   "nom": "Soutien à l’élève",
   "ligne": 3,
   "x": 400,
   "y": 620,
   "cote": "h",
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
   "x": 596,
   "y": 620,
   "cote": "h",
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
   "x": 793,
   "y": 620,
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
   "x": 989,
   "y": 620,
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
   "id": "francisation",
   "nom": "Francisation",
   "ligne": 3,
   "x": 1148,
   "y": 532,
   "cote": "d",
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
   "id": "decrochage",
   "nom": "Décrochage",
   "ligne": 3,
   "x": 1160,
   "y": 340,
   "cote": "d",
   "motsCles": "abandon"
  },
  {
   "id": "protecteur-de-l-eleve",
   "nom": "Protecteur de l’élève",
   "ligne": 4,
   "x": 250,
   "y": 330,
   "cote": "d",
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
   "id": "conseil-d-etablissement",
   "nom": "Conseil d’établissement",
   "ligne": 4,
   "x": 294,
   "y": 146,
   "cote": "d"
  },
  {
   "id": "centre-de-services-scolaire",
   "nom": "Centre de services scolaire",
   "ligne": 4,
   "x": 473,
   "y": 90,
   "cote": "h",
   "motsCles": "commission scolaire CSS"
  },
  {
   "id": "ministere-de-l-education",
   "nom": "Ministère de l’Éducation",
   "ligne": 4,
   "x": 675,
   "y": 90,
   "cote": "h"
  },
  {
   "id": "financement-des-ecoles",
   "nom": "Financement des écoles",
   "ligne": 4,
   "x": 878,
   "y": 90,
   "cote": "h",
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
   "id": "ecole-publique-ou-privee",
   "nom": "École publique ou privée",
   "ligne": 4,
   "x": 1080,
   "y": 90,
   "cote": "h",
   "motsCles": "école privée"
  },
  {
   "id": "numerique-et-ia",
   "nom": "Numérique et IA",
   "ligne": 5,
   "x": 1530,
   "y": 400,
   "cote": "g"
  },
  {
   "id": "penurie-d-enseignants",
   "nom": "Pénurie d’enseignants",
   "ligne": 5,
   "x": 1530,
   "y": 615,
   "cote": "g"
  },
  {
   "id": "inegalites-scolaires",
   "nom": "Inégalités scolaires",
   "ligne": 5,
   "x": 1480,
   "y": 810,
   "cote": "g"
  },
  {
   "id": "reussite",
   "nom": "Réussite",
   "ligne": 5,
   "x": 1290,
   "y": 870,
   "cote": "h"
  },
  {
   "id": "ecoles-a-renover",
   "nom": "Écoles à rénover",
   "ligne": 5,
   "x": 1075,
   "y": 870,
   "cote": "h"
  },
  {
   "id": "litteratie",
   "nom": "Littératie",
   "ligne": 5,
   "x": 860,
   "y": 870,
   "cote": "h"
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
   "L’entrée à l’école se fait par la maternelle 5 ans. Le primaire suit."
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
   "Les services d’aide accompagnent l’élève tout au long de son parcours."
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
   "Si le suivi de l’école ne convient pas, le Protecteur est la troisième étape."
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
   "formation-professionnelle"
  ],
  [
   "diplome-d-etudes-secondaires",
   "cegep"
  ],
  [
   "penurie-d-enseignants",
   "decrochage"
  ],
  [
   "financement-des-ecoles",
   "ecoles-a-renover"
  ],
  [
   "ecole-publique-ou-privee",
   "choisir-son-ecole"
  ],
  [
   "decrochage",
   "diplome-d-etudes-secondaires"
  ],
  [
   "francisation",
   "formation-continue"
  ],
  [
   "inegalites-scolaires",
   "prets-et-bourses"
  ],
  [
   "maternelle-4-ans",
   "soutien-a-l-eleve"
  ]
 ]
};
