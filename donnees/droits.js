/* Couche Droits. Chaque fiche dit : le droit (definition), pourquoi on le croise dans ce lieu (pourquoi),
   puis quatre repères : preuves, délai, contact, coût. Un délai n'est écrit que s'il figure sur une page officielle lue. */
(window.RESEAU ??= {}).droits = {
 "nom": "Droits",
 "statut": "en-preparation",
 "resume": "Travail, achats, famille, égalité, justice, État.",
 "lignes": [
  {
   "nom": "Travail",
   "couleur": "#B93A08",
   "trace": [
    [
     820,
     330
    ],
    [
     820,
     210
    ],
    [
     900,
     130
    ],
    [
     1120,
     130
    ]
   ],
   "borne": [
    820,
    402
   ],
   "encre": "#B93A08"
  },
  {
   "nom": "Achats et dettes",
   "couleur": "#C92A2A",
   "trace": [
    [
     130,
     360
    ],
    [
     130,
     210
    ],
    [
     210,
     130
    ],
    [
     500,
     130
    ],
    [
     580,
     210
    ],
    [
     580,
     385
    ]
   ],
   "borne": [
    130,
    430
   ],
   "encre": "#C92A2A"
  },
  {
   "nom": "Famille",
   "couleur": "#2B8A3E",
   "trace": [
    [
     300,
     630
    ],
    [
     300,
     780
    ],
    [
     380,
     860
    ],
    [
     880,
     860
    ],
    [
     960,
     780
    ],
    [
     960,
     575
    ]
   ],
   "borne": [
    300,
    558
   ],
   "encre": "#237032"
  },
  {
   "nom": "Égalité et respect",
   "couleur": "#7048E8",
   "trace": [
    [
     1240,
     130
    ],
    [
     1240,
     660
    ],
    [
     1160,
     740
    ],
    [
     1055,
     740
    ]
   ],
   "borne": [
    1240,
    45
   ],
   "encre": "#5F3DC4"
  },
  {
   "nom": "Justice",
   "couleur": "#1864AB",
   "trace": [
    [
     210,
     480
    ],
    [
     1145,
     480
    ]
   ],
   "borne": [
    138,
    480
   ],
   "encre": "#1864AB"
  },
  {
   "nom": "Citoyen et État",
   "couleur": "#364A5E",
   "trace": [
    [
     1540,
     130
    ],
    [
     1410,
     130
    ],
    [
     1330,
     210
    ],
    [
     1330,
     660
    ],
    [
     1410,
     740
    ],
    [
     1540,
     740
    ]
   ],
   "borne": [
    1540,
    68
   ],
   "encre": "#364A5E"
  }
 ],
 "stations": [
  {
   "id": "stagiaire",
   "nom": "Droits du stagiaire",
   "ligne": 0,
   "motsCles": "stage étudiant étudiante non payé CNESST harcèlement congé absence maladie échec convention de stage",
   "pourquoi": "Un programme d’études peut comprendre un stage.",
   "question": "En stage, ai-je des droits ?",
   "definition": "Oui. Depuis août 2022, une loi protège les stagiaires, payés ou non. Elle permet de courtes absences et protège contre le harcèlement et les représailles.",
   "x": 820,
   "y": 330,
   "cote": "d",
   "points": [
    "On peut s’absenter par exemple pour un jour férié, une maladie, un enfant malade ou un deuil.",
    "L’employeur et l’école doivent prendre des moyens raisonnables pour que cette absence ne fasse pas échouer le stage.",
    "Une association étudiante peut porter plainte au nom d’un stagiaire."
   ],
   "reperes": {
    "preuves": "La convention de stage, l’horaire et les échanges écrits.",
    "delai": "Agir vite : des délais s’appliquent aux plaintes. La CNESST peut les confirmer.",
    "contact": "L’école, l’association étudiante ou la CNESST.",
    "cout": null
   },
   "complet": {
    "etapes": [
     "Lire la convention de stage : les heures, les tâches, la personne à appeler.",
     "En cas d’absence, avertir le milieu de stage le plus tôt possible. Avertir aussi l’école.",
     "Garder une preuve, comme un message ou un billet. L’employeur peut parfois la demander.",
     "S’il y a un problème, noter les faits et en parler à l’école.",
     "Si rien ne change, écrire une plainte à la CNESST. L’association étudiante peut aider."
    ],
    "schemas": [
     {
      "type": "tableau",
      "titre": "Quand peut-on s’absenter ?",
      "colonnes": [
       "La raison",
       "Par exemple"
      ],
      "lignes": [
       [
        "Un jour férié",
        "La fête nationale"
       ],
       [
        "La santé",
        "Une maladie, un examen de grossesse"
       ],
       [
        "La famille",
        "Un enfant ou un proche malade"
       ],
       [
        "Un grand événement",
        "Un décès, des funérailles, un mariage, une naissance"
       ]
      ]
     },
     {
      "type": "tableau",
      "titre": "Qui fait quoi ?",
      "colonnes": [
       "Qui ?",
       "Son rôle"
      ],
      "lignes": [
       [
        "Le milieu de stage",
        "Prévenir le harcèlement, montrer sa politique, accepter les absences permises"
       ],
       [
        "L’école",
        "Protéger la réussite et aider quand il y a un problème"
       ],
       [
        "La CNESST",
        "Recevoir les plaintes"
       ]
      ]
     }
    ],
    "exemple": "Maya fait un stage non payé dans une garderie. Son fils est malade pendant deux jours. Elle avertit tout de suite la garderie et son cégep. À son retour, on lui dit que son stage est compromis à cause de l’absence. Elle en parle à son association étudiante, qui l’aide à porter plainte.",
    "confondre": [
     [
      "Stage payé et stage non payé",
      "La loi sur les stagiaires protège dans les deux cas. Un stagiaire payé peut avoir des droits de plus, grâce aux normes du travail."
     ],
     [
      "Stage et bénévolat",
      "Le stage dont on parle ici fait partie des études, ou il est exigé par un ordre professionnel."
     ]
    ],
    "mots": [
     [
      "Convention de stage",
      "L’entente entre l’école, le milieu de stage et l’étudiant."
     ],
     [
      "Représailles",
      "Une punition donnée à quelqu’un parce qu’il a utilisé un droit."
     ]
    ]
   },
   "verifie": "2026-12-27",
   "sources": [
    "stagiaires",
    "stagiaires-memoire",
    "normes-rapport",
    "violences-campus",
    "stages-etudiants"
   ]
  },
  {
   "id": "salaire-impaye",
   "nom": "Salaire impayé",
   "ligne": 0,
   "motsCles": "paye paie employeur patron normes du travail CNESST heures supplémentaires essai pourboire salaire minimum plainte réclamer",
   "x": 870,
   "y": 160,
   "cote": "d",
   "question": "Mon employeur ne m’a pas payé : que faire ?",
   "definition": "On demande d’abord le paiement à l’employeur, par écrit. S’il refuse, on peut porter plainte à la CNESST. Elle peut faire enquête et poursuivre l’employeur pour récupérer l’argent.",
   "points": [
    "L’employeur doit payer à intervalles réguliers, au plus tous les 16 jours. Il remet un bulletin de paie détaillé.",
    "Pour la plupart des salariés, chaque heure au-delà de 40 par semaine est payée une fois et demie le salaire habituel.",
    "Un essai de travail doit être payé, au moins au salaire minimum : 16,60 $ l’heure, ou 13,30 $ pour un salarié au pourboire.",
    "Il est interdit de punir ou de congédier quelqu’un parce qu’il réclame ce que la loi lui accorde."
   ],
   "reperes": {
    "preuves": "Les bulletins de paie, l’horaire, ses propres notes d’heures et les messages.",
    "delai": "Agir vite : un délai s’applique, et la CNESST peut le confirmer. Après une sanction ou un congédiement interdit : en général 45 jours.",
    "contact": "La CNESST, ou son syndicat si on en a un.",
    "cout": null
   },
   "complet": {
    "etapes": [
     "Vérifier le bulletin de paie : heures, taux, heures supplémentaires, retenues.",
     "Noter ses heures jour par jour. Garder l’horaire et les messages.",
     "Écrire à l’employeur : le montant, les dates et ce qu’on demande.",
     "S’il ne paie pas, porter plainte à la CNESST.",
     "La CNESST peut faire enquête. Elle peut aussi poursuivre l’employeur pour récupérer les sommes."
    ],
    "schemas": [
     {
      "type": "calcul",
      "titre": "Une semaine de 45 heures",
      "sous": "Exemple inventé, à 20 $ l’heure",
      "lignes": [
       [
        "800 $",
        "40 heures à 20 $"
       ],
       [
        "150 $",
        "5 heures à 30 $, soit une fois et demie"
       ],
       [
        "950 $",
        "Salaire de la semaine, avant les retenues"
       ]
      ]
     },
     {
      "type": "tableau",
      "titre": "À qui s’adresser ?",
      "colonnes": [
       "Mon travail",
       "Les règles",
       "Où demander de l’aide"
      ],
      "lignes": [
       [
        "La plupart des emplois au Québec",
        "Loi sur les normes du travail",
        "La CNESST"
       ],
       [
        "Banque, télécommunications, transport entre provinces, gouvernement fédéral",
        "Code canadien du travail",
        "Le gouvernement du Canada"
       ],
       [
        "Travail autonome",
        "Le contrat avec le client",
        "Un centre Info Justice, ou les petites créances"
       ]
      ]
     }
    ],
    "exemple": "Amir fait deux soirs d’essai dans un restaurant. On ne l’engage pas et on ne le paie pas. Il a noté ses heures : huit en tout. Il écrit au patron pour demander son salaire. Deux semaines plus tard, toujours rien. Il porte plainte à la CNESST avec ses notes et ses messages.",
    "confondre": [
     [
      "Salaire et pourboire",
      "Les pourboires appartiennent au salarié. L’employeur doit payer au moins le salaire minimum sans en tenir compte."
     ],
     [
      "Argent et congé",
      "L’employeur ne peut pas imposer un congé à la place des heures supplémentaires. C’est au salarié de le demander, sauf si une convention collective le prévoit."
     ],
     [
      "Salarié et travailleur autonome",
      "Les normes du travail protègent les salariés, même en télétravail. Elles ne protègent pas les travailleurs autonomes."
     ]
    ],
    "mots": [
     [
      "CNESST",
      "La Commission des normes, de l’équité, de la santé et de la sécurité du travail. Elle reçoit les plaintes des salariés."
     ],
     [
      "Bulletin de paie",
      "Le document remis à chaque paie. Il montre le salaire, les retenues et le montant reçu."
     ],
     [
      "Plainte pécuniaire",
      "Une plainte pour de l’argent que l’employeur doit encore."
     ]
    ]
   },
   "verifie": "2026-12-27",
   "sources": [
    "normes-travail",
    "salaire-minimum",
    "heures-supplementaires",
    "sanctions-interdites",
    "normes-rapport"
   ]
  },
  {
   "id": "harcelement-au-travail",
   "nom": "Harcèlement au travail",
   "ligne": 0,
   "motsCles": "psychologique sexuel intimidation patron collègue client employeur CNESST politique plainte télétravail",
   "x": 1120,
   "y": 130,
   "cote": "b",
   "question": "À partir de quand est-ce du harcèlement ?",
   "definition": "Ce sont des paroles ou des gestes blessants et non désirés, en général répétés. Ils portent atteinte à la dignité et rendent le milieu de travail néfaste. Un seul geste grave peut suffire.",
   "points": [
    "En danger ? Appeler le 911. Info-aide violence sexuelle répond jour et nuit, gratuitement : 1 888 933-9007.",
    "L’employeur doit prévenir le harcèlement et le faire cesser dès qu’il le sait. C’est vrai aussi en télétravail, et même si l’auteur est un client.",
    "Dire « c’était une blague » n’est pas une excuse : l’intention ne compte pas. Et se taire ne veut pas dire qu’on était d’accord."
   ],
   "reperes": {
    "preuves": "Des notes datées, les messages, le nom des témoins et la politique de l’employeur.",
    "delai": "2 ans après le dernier événement pour porter plainte.",
    "contact": "La CNESST ou son syndicat. Juripop et le GAIHST sont des organismes qui peuvent aider.",
    "cout": null
   },
   "complet": {
    "etapes": [
     "Se mettre en sécurité et en parler à quelqu’un de confiance.",
     "Noter chaque événement : la date, le lieu, les paroles, les témoins.",
     "Lire la politique de l’employeur. Elle dit à qui parler et comment porter plainte.",
     "Avertir l’employeur ou le syndicat. L’employeur doit agir.",
     "Si on n’est pas syndiqué, porter plainte à la CNESST. Elle analyse la plainte et peut faire enquête.",
     "Si l’enquête est favorable, la CNESST représente gratuitement la personne devant le Tribunal administratif du travail."
    ],
    "schemas": [
     {
      "type": "etapes",
      "titre": "Cinq questions à se poser",
      "etapes": [
       [
        "Est-ce blessant ?",
        "Des paroles ou des gestes humiliants, abusifs ou offensants."
       ],
       [
        "Est-ce répété ?",
        "Ou bien une seule fois, mais très grave."
       ],
       [
        "Est-ce non désiré ?",
        "La personne ne le veut pas, même si elle n’a rien dit."
       ],
       [
        "Est-ce que cela blesse la personne ?",
        "Dans sa dignité, son corps ou son esprit."
       ],
       [
        "Le travail devient-il pénible ?",
        "Le milieu de travail est devenu néfaste."
       ]
      ],
      "note": "Si on répond oui aux cinq questions, il est possible que ce soit du harcèlement."
     },
     {
      "type": "tableau",
      "titre": "Est-ce du harcèlement ?",
      "colonnes": [
       "La situation",
       "En général"
      ],
      "lignes": [
       [
        "Des surnoms ou des commentaires blessants, encore et encore",
        "Possible"
       ],
       [
        "Des avances ou des remarques sexuelles non désirées",
        "Possible"
       ],
       [
        "Une agression sexuelle ou des menaces de mort",
        "Oui, une seule fois peut suffire"
       ],
       [
        "Un collègue de mauvaise humeur, une remarque désagréable",
        "Non"
       ]
      ]
     }
    ],
    "exemple": "Chaque semaine, un client régulier fait des remarques sexuelles à Sofia, serveuse dans un café. Elle les note, avec les dates. Elle avertit sa patronne, qui lui répond : « C’est un bon client. » Or, la patronne doit agir. Sofia porte plainte à la CNESST huit mois après la dernière remarque. Elle est dans les délais.",
    "confondre": [
     [
      "Harcèlement et discrimination",
      "La discrimination vise ce qu’une personne est : son origine, son âge, son handicap. Les deux peuvent se produire ensemble."
     ],
     [
      "Avertir l’employeur et porter plainte",
      "Avertir l’employeur lui permet d’agir. La plainte à la CNESST est une autre démarche, avec un délai."
     ],
     [
      "Salarié et travailleur autonome",
      "La plupart des salariés sont protégés par ces règles. Les travailleurs autonomes ne le sont pas."
     ]
    ],
    "mots": [
     [
      "Conduite vexatoire",
      "Un comportement humiliant, abusif ou offensant."
     ],
     [
      "Tribunal administratif du travail",
      "Le tribunal qui règle les conflits entre salariés et employeurs."
     ]
    ]
   },
   "verifie": "2026-12-27",
   "sources": [
    "harcelement-psychologique",
    "harcelement-sexuel",
    "violence-conjugale-aide",
    "harcelement-rapport",
    "sanctions-interdites"
   ]
  },
  {
   "id": "vol-d-identite",
   "nom": "Vol d’identité",
   "ligne": 1,
   "motsCles": "fraude arnaque renseignements personnels NAS numéro d’assurance sociale Equifax TransUnion hameçonnage courriel texto carte de crédit gel alerte police",
   "x": 130,
   "y": 360,
   "cote": "d",
   "question": "On a utilisé mon identité : que faire en premier ?",
   "definition": "Appeler sa banque, puis la police, puis les deux agences de crédit. Plus on agit vite, plus on limite les dégâts.",
   "points": [
    "Sûreté du Québec : 310-4141, ou la police de sa ville. Centre antifraude du Canada : 1 888 495-8501.",
    "Agences de crédit. TransUnion, au Québec : 1 877 713-3393. Equifax : 1 866 779-6440.",
    "Carte de crédit volée ou utilisée : dès qu’on avertit l’émetteur, on n’est plus responsable des nouveaux achats. Avant, on risque de payer 50 $ au maximum."
   ],
   "reperes": {
    "preuves": "Les messages reçus, les relevés, le numéro du rapport de police et la liste des appels faits.",
    "delai": "Agir dès qu’on s’en aperçoit.",
    "contact": "Sa banque, la police et les deux agences de crédit.",
    "cout": "L’alerte au dossier de crédit est gratuite. Pour le gel, des frais raisonnables sont possibles."
   },
   "complet": {
    "etapes": [
     "Appeler sa banque et l’émetteur de sa carte de crédit.",
     "Changer les mots de passe des comptes touchés. Activer la double vérification.",
     "Avertir la police. Noter le numéro du rapport et le nom de l’agent.",
     "Appeler TransUnion et Equifax. Demander une alerte ou un gel, et une copie de son dossier.",
     "Écrire aux entreprises où un compte a été ouvert en son nom. Leur demander de le fermer.",
     "Surveiller ses relevés et son dossier de crédit dans les mois qui suivent."
    ],
    "schemas": [
     {
      "type": "colonnes",
      "titre": "Alerte ou gel ?",
      "colonnes": [
       {
        "titre": "L’alerte",
        "lignes": [
         [
          "Son effet",
          "Le prêteur doit vérifier que c’est bien vous"
         ],
         [
          "Si vous voulez du crédit",
          "Vous pouvez encore en demander"
         ],
         [
          "Son prix",
          "Gratuite"
         ]
        ]
       },
       {
        "titre": "Le gel",
        "lignes": [
         [
          "Son effet",
          "Le dossier est bloqué pour un nouveau crédit ou un forfait de cellulaire"
         ],
         [
          "Si vous voulez du crédit",
          "Il faut d’abord enlever le gel"
         ],
         [
          "Son prix",
          "Des frais raisonnables sont possibles"
         ]
        ]
       }
      ],
      "note": "Les deux restent en place jusqu’à ce qu’on demande de les enlever. Il faut appeler les deux agences."
     },
     {
      "type": "tableau",
      "titre": "Les signes à surveiller",
      "colonnes": [
       "Ce qu’on voit",
       "Ce que cela peut vouloir dire"
      ],
      "lignes": [
       [
        "Une demande de crédit inconnue dans son dossier",
        "Quelqu’un emprunte en votre nom"
       ],
       [
        "Un avis d’impôt pour un revenu qu’on n’a pas gagné",
        "Quelqu’un travaille avec votre numéro d’assurance sociale"
       ],
       [
        "Une agence réclame une dette inconnue",
        "Un compte a peut-être été ouvert en votre nom"
       ]
      ]
     }
    ],
    "exemple": "Léa reçoit un texto qui semble venir de sa banque. Elle clique et donne son mot de passe. Une heure plus tard, elle a un doute. Elle appelle sa banque au numéro écrit sur sa carte, puis change son mot de passe. Elle avertit la police. Elle demande une alerte à TransUnion et à Equifax. Trois jours plus tard, un prêteur l’appelle pour vérifier une demande de crédit. Ce n’est pas elle : la fraude est arrêtée.",
    "confondre": [
     [
      "Fuite de données et vol d’identité",
      "Après une fuite, des renseignements circulent. Il y a vol d’identité quand quelqu’un s’en sert. Dans les deux cas, on surveille son dossier."
     ],
     [
      "Alerte et gel",
      "L’alerte oblige à vérifier. Le gel empêche de consulter le dossier pour un nouveau crédit."
     ],
     [
      "Surveiller son numéro et le changer",
      "Changer de numéro d’assurance sociale n’est pas conseillé. Il faut prouver une fraude, et l’ancien numéro n’est pas effacé."
     ]
    ],
    "mots": [
     [
      "Agence d’évaluation du crédit",
      "Une entreprise qui garde l’historique de nos emprunts et de nos paiements. Il y en a deux : Equifax et TransUnion."
     ],
     [
      "Gel de sécurité",
      "Une mesure qui bloque l’accès au dossier de crédit pour un nouveau contrat."
     ],
     [
      "Hameçonnage",
      "Un faux message qui imite une banque ou un service pour obtenir vos renseignements."
     ]
    ]
   },
   "verifie": "2026-12-27",
   "sources": [
    "cyberattaque",
    "nas-fraude",
    "dossier-credit-erreurs",
    "dossier-credit-droits",
    "gel-securite",
    "opc-carte-fraude"
   ]
  },
  {
   "id": "dettes-et-recouvrement",
   "nom": "Dettes et recouvrement",
   "ligne": 1,
   "motsCles": "agence huissier saisie faillite créancier appels harcèlement salaire dépôt volontaire proposition de consommateur ACEF budget",
   "x": 250,
   "y": 130,
   "cote": "h",
   "question": "On me réclame une dette : quels sont mes droits ?",
   "definition": "Une agence de recouvrement peut réclamer une dette, mais elle doit suivre des règles. Avoir des dettes ne mène pas en prison. Et même en cas de saisie, la loi protège une partie du salaire et des biens.",
   "points": [
    "De l’aide gratuite existe : les associations de consommateurs et les ACEF aident à faire un budget et à régler ses dettes.",
    "L’agence doit écrire avant de téléphoner. Elle peut appeler du lundi au samedi, de 8 à 20 heures, sauf les jours fériés.",
    "Les menaces et le harcèlement sont interdits. L’agence ne peut pas non plus ajouter ses propres frais.",
    "Si on reçoit un papier du tribunal ou d’un huissier, il ne faut pas l’ignorer."
   ],
   "reperes": {
    "preuves": "L’avis de l’agence, les factures, les reçus, et la date de chaque appel.",
    "delai": "15 jours pour s’opposer à une saisie. 3 ans pour poursuivre une agence qui ne respecte pas la loi.",
    "contact": "Une ACEF pour le budget. L’Office de la protection du consommateur pour une plainte contre une agence.",
    "cout": "La consultation budgétaire est gratuite."
   },
   "complet": {
    "etapes": [
     "Ne pas payer tout de suite. Vérifier que la dette est bien la sienne.",
     "Vérifier que l’agence a un permis de l’Office.",
     "Demander par écrit les détails de la dette. L’agence a 10 jours pour répondre.",
     "Demander aussi les preuves, comme les factures. L’agence a 30 jours.",
     "Si les appels dérangent, demander par écrit que tout se fasse par écrit. C’est valable 3 mois, et on peut recommencer.",
     "Parler de son budget avec une ACEF avant de choisir une solution."
    ],
    "schemas": [
     {
      "type": "etapes",
      "titre": "De la dette à la saisie",
      "etapes": [
       [
        "La réclamation",
        "Le créancier ou une agence demande l’argent."
       ],
       [
        "Le tribunal",
        "Le créancier peut demander un jugement qui oblige à payer."
       ],
       [
        "L’avis de l’huissier",
        "Si on ne paie toujours pas, un huissier remet un avis."
       ],
       [
        "La saisie",
        "Une partie du revenu ou certains biens peuvent être pris."
       ]
      ],
      "note": "On peut demander de l’aide à chaque étape."
     },
     {
      "type": "calcul",
      "titre": "Quelle part de la paie peut être saisie ?",
      "sous": "Exemple inventé : une personne seule, payée aux 2 semaines",
      "lignes": [
       [
        "1 200,00 $",
        "Salaire brut pour 2 semaines"
       ],
       [
        "− 760,38 $",
        "Part protégée, sans personne à charge"
       ],
       [
        "439,62 $",
        "Reste"
       ],
       [
        "131,89 $",
        "Part qui peut être saisie : 30 % du reste"
       ]
      ],
      "note": "Montant protégé du 1er avril 2026 au 31 mars 2027. Il monte avec le nombre de personnes à charge. Les règles changent pour une pension alimentaire."
     },
     {
      "type": "tableau",
      "titre": "Trois façons de s’en sortir",
      "colonnes": [
       "La solution",
       "En bref"
      ],
      "lignes": [
       [
        "Le dépôt volontaire",
        "On verse régulièrement une partie de son revenu à la cour, qui paie les créanciers. Cela peut éviter la saisie."
       ],
       [
        "La proposition de consommateur",
        "Une solution à regarder avant la faillite. Le Bureau du surintendant des faillites peut l’expliquer."
       ],
       [
        "La faillite",
        "Le dernier recours. Elle efface la plupart des dettes, mais des biens peuvent être pris."
       ]
      ]
     }
    ],
    "exemple": "Une agence téléphone à Karim un dimanche pour une facture de 600 $. Il n’a jamais reçu de lettre. Il note la date et donne son adresse. Il demande par écrit les détails et la facture. Il découvre qu’il avait déjà payé 400 $. Il s’entend pour payer le reste. Il porte aussi plainte à l’Office pour l’appel du dimanche.",
    "confondre": [
     [
      "Agence et huissier",
      "L’agence demande un paiement. Elle ne peut pas saisir. L’huissier, lui, agit après une décision du tribunal."
     ],
     [
      "Dette et prison",
      "Un agent qui menace de faire arrêter quelqu’un pour une dette ne respecte pas la loi."
     ],
     [
      "Ce qui est à moi et ce qu’on peut prendre",
      "La nourriture, les vêtements nécessaires et les animaux de compagnie sont protégés. On peut aussi garder des meubles et des objets personnels, jusqu’à 7 000 $."
     ]
    ],
    "mots": [
     [
      "Créancier",
      "La personne ou l’entreprise à qui on doit de l’argent."
     ],
     [
      "Huissier",
      "La personne chargée de remettre des papiers du tribunal et de faire les saisies."
     ],
     [
      "Saisie",
      "Le fait de prendre une partie du revenu ou des biens d’une personne pour payer sa dette."
     ],
     [
      "ACEF",
      "Association coopérative d’économie familiale. Elle aide gratuitement pour le budget et les dettes."
     ]
    ]
   },
   "verifie": "2026-12-27",
   "sources": [
    "opc-recouvrement",
    "opc-recouvrement-conseils",
    "opc-recouvrement-harcelement",
    "opc-recouvrement-recours",
    "opc-consultation-budgetaire",
    "saisie-procedure",
    "saisie-protection",
    "saisie-revenu",
    "saisie-exemptions",
    "saisie-opposition",
    "depot-volontaire",
    "faillite"
   ]
  },
  {
   "id": "garanties",
   "nom": "Garanties",
   "ligne": 1,
   "motsCles": "garantie légale prolongée supplémentaire appareil brisé commerçant fabricant réparation remboursement électroménager cellulaire laveuse auto occasion OPC",
   "x": 460,
   "y": 130,
   "cote": "h",
   "question": "Mon appareil est brisé : ai-je encore une garantie ?",
   "definition": "Très souvent, oui. Au Québec, la loi donne des garanties gratuites sur ce qu’on achète d’un commerçant. Elles existent même si le commerçant dit le contraire.",
   "points": [
    "Un bien doit durer un temps raisonnable, selon son prix et l’usage qu’on en fait. C’est vrai aussi pour un bien d’occasion vendu par un commerçant.",
    "Depuis le 5 octobre 2026, plusieurs appareils neufs ont en plus une garantie de réparation gratuite. Elle dure de 3 à 6 ans.",
    "On choisit à qui s’adresser : le commerçant ou le fabricant. L’un ne peut pas nous obliger à aller voir l’autre."
   ],
   "reperes": {
    "preuves": "La facture, et un document qui montre la date de livraison.",
    "delai": "De 3 à 6 ans pour les appareils neufs visés. Pour annuler une garantie payante : 10 jours après l’achat.",
    "contact": "Le commerçant ou le fabricant, puis l’Office de la protection du consommateur.",
    "cout": "Les garanties prévues par la loi sont gratuites."
   },
   "complet": {
    "etapes": [
     "Retrouver la facture et la date de livraison.",
     "Regarder dans le tableau si l’appareil est encore couvert.",
     "Écrire au commerçant ou au fabricant. Expliquer le problème et demander une réparation gratuite.",
     "S’il refuse, lui envoyer une mise en demeure et porter plainte à l’Office.",
     "En dernier recours, aller aux petites créances."
    ],
    "schemas": [
     {
      "type": "tableau",
      "titre": "La réparation gratuite",
      "colonnes": [
       "L’appareil neuf",
       "Durée après la livraison"
      ],
      "lignes": [
       [
        "Cuisinière, réfrigérateur, congélateur, climatiseur, thermopompe",
        "6 ans"
       ],
       [
        "Laveuse, sécheuse, lave-vaisselle",
        "5 ans"
       ],
       [
        "Téléviseur",
        "4 ans"
       ],
       [
        "Ordinateur, tablette, cellulaire, console de jeu",
        "3 ans"
       ]
      ],
      "note": "Pour un appareil acheté ou loué neuf chez un commerçant depuis le 5 octobre 2026."
     },
     {
      "type": "colonnes",
      "titre": "Ce qui est couvert, ou non",
      "colonnes": [
       {
        "titre": "Couvert",
        "lignes": [
         [
          "La réparation",
          "Les pièces et le travail"
         ],
         [
          "Le transport",
          "Les frais raisonnables"
         ]
        ]
       },
       {
        "titre": "Pas couvert",
        "lignes": [
         [
          "Un mauvais usage",
          "Par exemple, une cuve abîmée par des objets"
         ],
         [
          "L’entretien normal",
          "Par exemple, changer un filtre"
         ]
        ]
       }
      ]
     }
    ],
    "exemple": "En novembre 2026, Nadia achète une laveuse neuve. Deux ans plus tard, la laveuse ne tourne plus. Le magasin lui dit : « Appelez le fabricant. » Nadia répond qu’elle a le choix et montre sa facture. La laveuse est couverte pendant 5 ans. Le magasin doit s’occuper de la réparation, sans frais.",
    "confondre": [
     [
      "Garantie légale et garantie supplémentaire",
      "La garantie légale est gratuite et automatique. La garantie supplémentaire est un achat, et on peut la refuser."
     ],
     [
      "Bon fonctionnement et durée raisonnable",
      "La première a une durée fixe et donne une réparation. La seconde n’a pas de durée fixe. Elle peut servir après, ou pour demander un remboursement."
     ],
     [
      "Commerçant et particulier",
      "Ces garanties visent les achats faits à un commerçant. Mais si on achète un appareil encore couvert à un particulier, la garantie suit l’appareil."
     ]
    ],
    "mots": [
     [
      "Garantie de durée raisonnable",
      "Une garantie gratuite : un bien doit servir normalement pendant un temps raisonnable."
     ],
     [
      "Garantie de bon fonctionnement",
      "Une garantie gratuite, d’une durée fixe, qui donne droit à une réparation."
     ],
     [
      "Mise en demeure",
      "Une lettre qui demande à quelqu’un de respecter ses obligations, avant d’aller devant un tribunal."
     ]
    ]
   },
   "verifie": "2026-12-27",
   "sources": [
    "opc-garanties",
    "opc-bon-fonctionnement",
    "opc-garantie-achat",
    "opc-garantie-annulation"
   ]
  },
  {
   "id": "vendeur-itinerant",
   "nom": "Vendeur itinérant",
   "ligne": 1,
   "motsCles": "porte-à-porte thermopompe annuler contrat OPC consommateur 10 jours isolation décontamination",
   "pourquoi": "C’est à votre porte que le vendeur se présente.",
   "question": "Puis-je annuler ce que j’ai signé à ma porte ?",
   "definition": "Oui, dans un certain délai. Un contrat conclu avec un vendeur itinérant peut être annulé sans frais ni explication, même si le bien ou le service a déjà été fourni.",
   "x": 580,
   "y": 385,
   "cote": "g",
   "points": [
    "Solliciter les gens chez eux pour vendre une thermopompe, un climatiseur, de l’isolation ou de la décontamination est interdit.",
    "Après l’annulation, le commerçant doit rembourser dans les 15 jours.",
    "L’annulation fait aussi tomber le contrat de crédit ou de garantie conclu à la suite de l’intervention du vendeur."
   ],
   "reperes": {
    "preuves": "L’exemplaire signé du contrat, la date où vous l’avez reçu et la preuve d’envoi de l’annulation.",
    "delai": "10 jours en général, à compter du lendemain de la réception du contrat signé. Jusqu’à un an dans certains cas, par exemple si le vendeur n’avait pas de permis.",
    "contact": "L’Office de la protection du consommateur.",
    "cout": "L’annulation est sans frais ni pénalité."
   },
   "complet": {
    "etapes": [
     "Ne rien signer tout de suite. Demander le numéro de permis du vendeur et le vérifier auprès de l’Office.",
     "Si on a signé, retrouver le contrat et la date où on l’a reçu.",
     "Remplir le formulaire de résolution joint au contrat, ou écrire une lettre.",
     "L’envoyer au commerçant dans le délai, de préférence par courrier recommandé.",
     "Si on a reçu un bien, le garder en bon état et le remettre. Les frais de retour sont payés par le commerçant.",
     "Si on a signé un crédit ou une garantie en même temps, envoyer une copie à cet autre commerçant."
    ],
    "schemas": [
     {
      "type": "tableau",
      "titre": "Combien de temps pour annuler ?",
      "colonnes": [
       "La situation",
       "Le délai"
      ],
      "lignes": [
       [
        "Un contrat normal",
        "10 jours après avoir reçu son exemplaire signé"
       ],
       [
        "Un contrat interdit, comme une thermopompe ou de l’isolation",
        "1 an après la signature"
       ],
       [
        "Le vendeur n’avait pas de permis",
        "1 an après la signature"
       ],
       [
        "Il manque des renseignements ou le formulaire de résolution",
        "1 an après la signature"
       ],
       [
        "Le bien ou le service n’est pas fourni dans les 30 jours suivant la date prévue",
        "1 an après la signature"
       ]
      ]
     },
     {
      "type": "etapes",
      "titre": "Compter les 10 jours",
      "etapes": [
       [
        "Mardi",
        "Vous recevez votre exemplaire signé."
       ],
       [
        "Mercredi",
        "C’est le jour 1."
       ],
       [
        "Vendredi de la semaine suivante",
        "C’est le jour 10, le dernier jour pour annuler."
       ]
      ],
      "note": "Si le dernier jour tombe la fin de semaine ou un jour férié, on a jusqu’au prochain jour de semaine non férié."
     }
    ],
    "exemple": "Un vendeur sonne chez Robert et lui parle d’une subvention. Robert signe pour une thermopompe et un prêt. Trois mois plus tard, sa fille lit le contrat. Ce type de vente est interdit : Robert a donc un an pour annuler. Il envoie une lettre recommandée au commerçant, et une copie au prêteur. Le prêt est annulé aussi.",
    "confondre": [
     [
      "Vendeur itinérant et commerçant qu’on a appelé",
      "Si vous l’appelez vous-même pour un achat précis, les règles peuvent être différentes. S’il vous a contacté en premier, c’est un vendeur itinérant."
     ],
     [
      "Permis et honnêteté",
      "Le permis est obligatoire pour une vente de plus de 100 $. Mais il ne prouve pas que le vendeur est honnête."
     ],
     [
      "Annuler et ne plus payer",
      "Arrêter de payer n’annule pas le contrat. Il faut envoyer un avis écrit."
     ]
    ],
    "mots": [
     [
      "Vendeur itinérant",
      "Un commerçant qui vend ailleurs qu’à son magasin : à votre porte, dans la rue, dans un kiosque."
     ],
     [
      "Résolution",
      "L’annulation d’un contrat : chacun rend ce qu’il a reçu."
     ],
     [
      "Courrier recommandé",
      "Un envoi par la poste qui donne une preuve de livraison."
     ]
    ]
   },
   "verifie": "2026-12-27",
   "sources": [
    "opc-annulation",
    "opc-itinerant",
    "opc-itinerant-conseils",
    "opc-itinerant-interdits",
    "opc-itinerant-delai"
   ]
  },
  {
   "id": "residence-familiale",
   "nom": "Résidence familiale",
   "ligne": 2,
   "motsCles": "union parentale conjoint de fait mariage séparation vendre maison couple bail hypothèque registre foncier",
   "pourquoi": "La maison peut être à un seul nom et abriter toute une famille.",
   "question": "Mon conjoint peut-il vendre la maison sans moi ?",
   "definition": "Pas si nous sommes mariés, unis civilement ou en union parentale. Même si la maison est à son nom seulement, il lui faut mon accord écrit.",
   "x": 300,
   "y": 630,
   "cote": "d",
   "points": [
    "L’accord est nécessaire pour vendre ou louer la maison, et dans certains cas pour l’hypothéquer. Il l’est aussi pour sous-louer un logement loué ou mettre fin au bail.",
    "L’union parentale se forme automatiquement quand deux conjoints de fait, qui vivent ensemble et se présentent comme un couple, ont un enfant né après le 29 juin 2025.",
    "Si l’enfant est né avant, les conjoints peuvent y adhérer par acte notarié ou par contrat écrit devant deux témoins.",
    "Les autres conjoints de fait n’ont pas cette protection."
   ],
   "reperes": {
    "preuves": "L’acte de naissance de l’enfant ou l’acte de mariage, et le bail ou l’acte de propriété.",
    "delai": "En union parentale, la protection continue 120 jours après la fin de la vie commune.",
    "contact": "Un notaire, un avocat ou un centre Info Justice.",
    "cout": null
   },
   "complet": {
    "etapes": [
     "Vérifier sa situation : mariage, union civile, union parentale ou union de fait.",
     "Si on est propriétaire, faire inscrire une déclaration de résidence familiale au Registre foncier. Un seul conjoint peut le faire.",
     "Si on est locataire, aviser le propriétaire que le logement sert de résidence familiale.",
     "Avant de signer un accord pour vendre ou hypothéquer, demander conseil.",
     "Si l’autre a agi sans accord, voir vite un avocat. Selon le cas, on peut demander d’annuler la vente ou réclamer de l’argent."
    ],
    "schemas": [
     {
      "type": "tableau",
      "titre": "Suis-je protégé ?",
      "colonnes": [
       "Le couple",
       "Protection",
       "Pendant combien de temps ?"
      ],
      "lignes": [
       [
        "Marié ou uni civilement",
        "Oui",
        "Pendant toute l’union"
       ],
       [
        "En union parentale",
        "Oui",
        "Pendant l’union, puis 120 jours"
       ],
       [
        "En union de fait",
        "Non",
        "On peut prévoir des règles dans un contrat de vie commune"
       ]
      ]
     },
     {
      "type": "tableau",
      "titre": "L’autre a agi sans mon accord",
      "colonnes": [
       "Le logement",
       "Ce qu’on peut demander"
      ],
      "lignes": [
       [
        "Maison ou immeuble de moins de 5 logements",
        "D’annuler la vente, la location ou l’hypothèque"
       ],
       [
        "Immeuble de 5 logements ou plus, avec déclaration inscrite",
        "De rester comme locataire du nouveau propriétaire, si l’immeuble est vendu"
       ],
       [
        "Logement loué",
        "D’annuler la sous-location ou la fin du bail, si le propriétaire avait été avisé"
       ]
      ]
     }
    ],
    "exemple": "Inès et Paul ne sont pas mariés. Leur fille est née en mars 2026 : ils sont donc en union parentale. La maison est au nom de Paul. Ils se séparent le 1er septembre. En octobre, Paul veut vendre. Il doit encore obtenir l’accord écrit d’Inès, car les 120 jours ne sont pas passés.",
    "confondre": [
     [
      "Protéger et posséder",
      "La protection empêche de vendre sans accord. Elle ne rend pas l’autre conjoint propriétaire."
     ],
     [
      "Union de fait et union parentale",
      "Vivre ensemble longtemps ne suffit pas. L’union parentale demande un enfant commun et suit des règles précises."
     ]
    ],
    "mots": [
     [
      "Union parentale",
      "Un régime de protection pour des conjoints de fait qui ont un enfant ensemble."
     ],
     [
      "Déclaration de résidence familiale",
      "Une mention, au Registre foncier ou dans le bail, qui dit que la famille habite là."
     ],
     [
      "Contrat de vie commune",
      "Un contrat où des conjoints de fait prévoient leurs propres règles, par exemple en cas de rupture."
     ]
    ]
   },
   "verifie": "2026-12-27",
   "sources": [
    "union-parentale",
    "union-parentale-faq",
    "residence-conjoints",
    "residence-protection",
    "residence-portee",
    "residence-union-fait"
   ]
  },
  {
   "id": "testament-et-succession",
   "nom": "Testament et succession",
   "ligne": 2,
   "motsCles": "héritage décès mort liquidateur notaire hériter dettes conjoint de fait volontés",
   "x": 560,
   "y": 860,
   "cote": "h",
   "question": "Qui hérite s’il n’y a pas de testament ?",
   "definition": "Sans testament, c’est la loi qui décide. Elle partage les biens entre le conjoint reconnu par la loi et la famille. Un testament permet de choisir soi-même.",
   "points": [
    "Un conjoint de fait qui n’est pas en union parentale n’hérite de rien sans testament, même après 20 ans de vie commune.",
    "On peut écrire son testament soi-même, le signer devant deux témoins ou le faire chez un notaire. Une vidéo ne compte pas.",
    "Un héritier peut refuser une succession, par exemple s’il y a trop de dettes. S’il laisse passer le délai, il est considéré comme l’ayant acceptée."
   ],
   "reperes": {
    "preuves": "L’acte de décès, le testament s’il y en a un et les deux certificats de recherche de testament.",
    "delai": "6 mois après le décès pour refuser une succession. Ce délai peut être prolongé.",
    "contact": "Un notaire, un avocat ou un centre Info Justice.",
    "cout": "Écrire son testament soi-même est gratuit. Le faire vérifier après le décès est payant."
   },
   "complet": {
    "etapes": [
     "Obtenir une preuve officielle du décès.",
     "Chercher le dernier testament. C’est obligatoire. La demande se fait en ligne ou par la poste, dans les registres des notaires et des avocats.",
     "Faire vérifier le testament par un notaire ou par la Cour supérieure, sauf s’il est notarié.",
     "Inscrire le liquidateur au registre public. Cela coûte 51 $ en ligne. Il dresse ensuite la liste des biens et des dettes.",
     "Attendre cette liste avant d’accepter ou de refuser l’héritage.",
     "Payer les dettes et les impôts. Attendre l’autorisation de Revenu Québec et de l’Agence du revenu du Canada, puis partager ce qui reste."
    ],
    "schemas": [
     {
      "type": "tableau",
      "titre": "Trois façons de faire son testament",
      "colonnes": [
       "Le testament",
       "Comment le faire",
       "Après le décès"
      ],
      "lignes": [
       [
        "Chez le notaire",
        "Le notaire l’écrit, le lit et garde l’original",
        "Il s’applique tout de suite"
       ],
       [
        "Devant deux témoins",
        "À la main ou à l’ordinateur, signé devant deux adultes qui n’y gagnent rien",
        "Il faut le faire vérifier"
       ],
       [
        "À la main",
        "Écrit et signé en entier de sa main, sans témoin",
        "Il faut le faire vérifier"
       ]
      ]
     },
     {
      "type": "tableau",
      "titre": "Sans testament, qui reçoit quoi ?",
      "sous": "Le conjoint, ici, est marié, uni civilement ou en union parentale.",
      "colonnes": [
       "La famille",
       "Le conjoint",
       "Les autres"
      ],
      "lignes": [
       [
        "Un conjoint et des enfants",
        "Un tiers",
        "Deux tiers aux enfants"
       ],
       [
        "Un conjoint, pas d’enfant",
        "Deux tiers",
        "Un tiers aux parents. S’ils sont décédés, aux frères et sœurs"
       ],
       [
        "Des enfants, pas de conjoint",
        "Aucune part",
        "Tout aux enfants"
       ]
      ],
      "note": "Avant ce partage, le conjoint reçoit d’abord sa part des biens de la famille."
     }
    ],
    "exemple": "Luc et Mona vivent ensemble depuis 20 ans, sans être mariés ni en union parentale. Ils possèdent une maison à deux. Luc meurt sans testament. Ses deux enfants héritent de tout, même de sa moitié de la maison. Mona garde sa moitié, mais elle possède maintenant la maison avec eux.",
    "confondre": [
     [
      "Hériter et liquider",
      "L’héritier reçoit des biens. Le liquidateur règle les affaires du défunt. La même personne peut faire les deux."
     ],
     [
      "Aider et accepter",
      "Utiliser un bien du défunt comme s’il était à soi peut compter comme une acceptation. Mieux vaut attendre d’avoir décidé."
     ],
     [
      "Dettes et héritage",
      "En général, un héritier ne paie pas plus que ce qu’il reçoit. Mais s’il renonce à l’inventaire, il peut devoir payer toutes les dettes."
     ]
    ],
    "mots": [
     [
      "Succession",
      "L’ensemble des biens et des dettes que laisse une personne décédée."
     ],
     [
      "Liquidateur",
      "La personne qui règle la succession : inventaire, dettes, impôts, partage."
     ],
     [
      "Codicille",
      "Un ajout ou un changement à un testament. Il suit les mêmes règles que lui."
     ]
    ]
   },
   "verifie": "2026-12-27",
   "sources": [
    "testament",
    "testament-formes",
    "testament-notarie",
    "testament-temoins",
    "testament-main",
    "testament-modifier",
    "succession-refuser",
    "succession-recherche",
    "succession-liquidateur",
    "succession-etapes",
    "succession-sans-testament",
    "union-fait-deces"
   ]
  },
  {
   "id": "mandat-de-protection",
   "nom": "Mandat de protection",
   "ligne": 2,
   "motsCles": "inaptitude inapte curateur public notaire tutelle procuration alzheimer avc mandataire proche",
   "x": 960,
   "y": 740,
   "cote": "g",
   "question": "Qui décidera pour moi si je ne peux plus ?",
   "definition": "La personne que j’aurai choisie, si j’ai fait un mandat de protection. Ce document nomme quelqu’un de confiance pour prendre soin de moi et de mes biens si j’en deviens incapable.",
   "points": [
    "Une maladie ou un accident peut arriver à tout âge. Il faut faire son mandat pendant qu’on a toutes ses capacités.",
    "Le mandat signé n’a aucun effet tout de suite. Il compte seulement quand le tribunal l’approuve.",
    "Sans mandat, le tribunal peut ouvrir une tutelle. Les proches lui proposent alors une personne."
   ],
   "reperes": {
    "preuves": "L’original du mandat, l’évaluation d’un médecin et celle d’un travailleur social.",
    "delai": "L’approbation du tribunal peut prendre plusieurs mois.",
    "contact": "Le Curateur public : 1 844 532-8728.",
    "cout": "Le formulaire du Curateur public est gratuit. Un notaire, un avocat et la démarche au tribunal sont payants."
   },
   "complet": {
    "etapes": [
     "Choisir une personne adulte, fiable et d’accord. Prévoir aussi quelqu’un pour la remplacer.",
     "Écrire ce qu’on veut : où vivre, quels soins, comment gérer l’argent.",
     "Signer chez un notaire, ou devant deux témoins adultes qui n’ont aucun rôle dans le mandat.",
     "Dire à ses proches que le mandat existe et où se trouve l’original.",
     "Si la personne devient inapte, faire faire les deux évaluations : médicale et psychosociale.",
     "Demander l’approbation du tribunal. Après le jugement, la personne choisie peut agir."
    ],
    "schemas": [
     {
      "type": "tableau",
      "titre": "Quatre façons d’aider quelqu’un",
      "colonnes": [
       "L’outil",
       "Pour qui ?",
       "Ce que fait la personne de confiance"
      ],
      "lignes": [
       [
        "Procuration",
        "Une personne qui a ses capacités",
        "Elle agit à sa place pour ses biens : factures, banque, bail"
       ],
       [
        "Mesure d’assistance",
        "Une personne qui a une difficulté et veut de l’aide",
        "Elle conseille et parle aux organismes, sans décider"
       ],
       [
        "Mandat de protection",
        "Une personne devenue inapte, qui avait tout prévu",
        "Elle prend soin d’elle et de ses biens, selon le mandat"
       ],
       [
        "Tutelle",
        "Une personne inapte, sans mandat",
        "Elle la représente, selon la décision du tribunal"
       ]
      ]
     },
     {
      "type": "etapes",
      "titre": "Quand le mandat commence-t-il à compter ?",
      "etapes": [
       [
        "Il est signé",
        "Il n’a encore aucun effet."
       ],
       [
        "La personne devient inapte",
        "Deux évaluations le confirment. Le mandat n’a toujours pas d’effet."
       ],
       [
        "Le tribunal l’approuve",
        "La personne choisie peut enfin agir, par exemple à la banque."
       ]
      ]
     }
    ],
    "exemple": "À 62 ans, Rosa nomme sa nièce Léa dans un mandat signé devant deux amis. Dix ans plus tard, Rosa a la maladie d’Alzheimer et oublie ses factures. La banque refuse de parler à Léa. Léa obtient les deux évaluations et s’adresse au tribunal. Après le jugement, elle peut payer les factures de Rosa et organiser l’aide à la maison.",
    "confondre": [
     [
      "Mandat et testament",
      "Le mandat sert pendant la vie. Le testament sert après la mort."
     ],
     [
      "Mandat et directives médicales",
      "Les directives médicales anticipées disent d’avance ce qu’on veut pour certains soins. On peut avoir les deux documents."
     ],
     [
      "Protéger et tout enlever",
      "Même avec un mandat approuvé, la personne garde ses droits. On la consulte et on tient compte de ses préférences."
     ]
    ],
    "mots": [
     [
      "Inapte",
      "Qui n’a plus les capacités de prendre soin de soi ou de gérer ses biens. L’âge n’est pas une raison suffisante."
     ],
     [
      "Mandataire",
      "La personne choisie dans le mandat pour agir au nom d’une autre."
     ],
     [
      "Homologuer",
      "Faire approuver un document par le tribunal."
     ]
    ]
   },
   "verifie": "2026-12-27",
   "sources": [
    "mandat-protection",
    "mandat-faire",
    "mandat-homologuer",
    "mandat-mandataire",
    "proche-inapte",
    "procuration",
    "soins-inaptitude"
   ]
  },
  {
   "id": "separation",
   "nom": "Séparation et garde",
   "ligne": 2,
   "motsCles": "divorce rupture garde partagée enfants pension alimentaire médiation familiale médiateur conjoint de fait violence conjugale",
   "x": 960,
   "y": 575,
   "cote": "g",
   "question": "On se sépare : comment décider pour les enfants ?",
   "definition": "Les parents peuvent s’entendre entre eux, avec l’aide d’un médiateur si besoin. S’ils n’y arrivent pas, un juge décide selon l’intérêt de l’enfant.",
   "points": [
    "En danger ? Appeler le 911. SOS violence conjugale répond jour et nuit, gratuitement : 1 800 363-9010.",
    "Aucun modèle de garde n’est favorisé. Pour les grandes décisions, comme l’école ou la santé, les deux parents doivent se consulter.",
    "Les deux parents paient pour les besoins de l’enfant, mariés ou non. La pension ne s’arrête pas toute seule à 18 ans.",
    "Des heures de médiation sont gratuites pour tous les couples qui se séparent, avec ou sans enfant."
   ],
   "reperes": {
    "preuves": "Les revenus des deux parents, la liste des biens et des dettes, les ententes écrites.",
    "delai": "Divorce : un an de vie séparée, sauf en cas d’infidélité ou de cruauté.",
    "contact": "Un médiateur familial accrédité ou un centre Info Justice.",
    "cout": "Avec un enfant à charge : 2 heures et demie d’information et jusqu’à 5 heures de médiation gratuites. Sans enfant à charge : jusqu’à 3 heures."
   },
   "complet": {
    "etapes": [
     "S’il y a de la violence, penser d’abord à la sécurité. SOS violence conjugale peut aider à trouver une maison d’hébergement.",
     "Parler des enfants : où ils vivent, l’école, les congés, les soins.",
     "Demander un médiateur. Il est neutre et aide à trouver une entente.",
     "Estimer la pension avec l’outil de calcul du gouvernement. Elle dépend des revenus, du nombre d’enfants et du temps de garde.",
     "Partager les biens. Les règles changent selon qu’on est marié, en union parentale ou en union de fait.",
     "Faire homologuer l’entente. Elle a alors la force d’un jugement, et Revenu Québec perçoit la pension. Pour divorcer, il faut toujours un jugement."
    ],
    "schemas": [
     {
      "type": "tableau",
      "titre": "Les règles selon le couple",
      "colonnes": [
       "La question",
       "Mariés",
       "Union parentale",
       "Union de fait"
      ],
      "lignes": [
       [
        "Que partage-t-on ?",
        "Le patrimoine familial, puis le reste selon le contrat ou la loi",
        "La valeur des résidences, des meubles et des véhicules de la famille",
        "Rien d’automatique : chacun garde ses biens"
       ],
       [
        "Une pension pour l’ex-conjoint ?",
        "Possible",
        "Pas prévue par la loi",
        "Pas prévue par la loi"
       ],
       [
        "Une pension pour les enfants ?",
        "Oui",
        "Oui",
        "Oui"
       ]
      ]
     },
     {
      "type": "tableau",
      "titre": "Le nom de la garde selon le temps",
      "colonnes": [
       "La garde",
       "La part du temps",
       "En jours par année"
      ],
      "lignes": [
       [
        "Exclusive",
        "Plus de 80 % chez un parent",
        "Plus de 292 jours"
       ],
       [
        "Exclusive, avec visites prolongées",
        "De 20 à 40 % chez l’autre parent",
        "De 73 à 146 jours"
       ],
       [
        "Partagée",
        "De 40 à 60 % chez chacun",
        "De 146 à 219 jours"
       ]
      ]
     }
    ],
    "exemple": "Nadia et Karim ont deux enfants et ne sont pas mariés. Ils se séparent. Avec un médiateur, ils choisissent une semaine chez l’un, une semaine chez l’autre. Karim gagne plus, alors il verse une pension. La médiation dure quatre heures et ne leur coûte rien. Ils font homologuer leur entente.",
    "confondre": [
     [
      "Se séparer et divorcer",
      "Des gens mariés qui vivent chacun de leur côté restent mariés. Seul le divorce met fin au mariage."
     ],
     [
      "Garde et autorité parentale",
      "Le parent chez qui est l’enfant règle le quotidien. Les décisions importantes se prennent à deux."
     ],
     [
      "Entente simple et entente homologuée",
      "Une entente simple repose sur la bonne volonté. Revenu Québec ne perçoit pas la pension."
     ]
    ],
    "mots": [
     [
      "Médiateur familial",
      "Une personne neutre et accréditée qui aide un couple à s’entendre."
     ],
     [
      "Patrimoine familial",
      "Les biens de la famille dont la valeur se partage à la fin d’un mariage ou d’une union civile."
     ],
     [
      "Pension alimentaire",
      "L’argent versé pour les besoins d’un enfant ou, parfois, d’un ex-conjoint."
     ]
    ]
   },
   "verifie": "2026-12-27",
   "sources": [
    "violence-conjugale-aide",
    "separation-guide",
    "separation-garde",
    "separation-pension",
    "mediation-cout",
    "mediation-sans-enfant",
    "mediation-apres",
    "divorce",
    "separation-patrimoine",
    "separation-pension-conjoint",
    "separation-union-fait",
    "separation-union-parentale"
   ]
  },
  {
   "id": "discrimination",
   "nom": "Refusé pour ce qu’on est",
   "ligne": 3,
   "motsCles": "discrimination harcèlement racisme CDPDJ Charte enfants aide sociale handicap logement annonce",
   "pourquoi": "Un refus peut arriver dès l’annonce ou la visite d’un logement.",
   "question": "Peut-on me refuser un logement parce que j’ai des enfants ?",
   "definition": "La Charte interdit de traiter une personne différemment pour un motif comme l’origine, l’âge, le handicap, la grossesse ou la condition sociale. Elle s’applique au logement, au travail et aux services.",
   "x": 1240,
   "y": 130,
   "cote": "h",
   "points": [
    "Un propriétaire ne peut pas exiger de caution parce qu’une personne reçoit de l’aide sociale.",
    "Une annonce de logement ne peut pas non plus être discriminatoire.",
    "Un organisme peut porter plainte au nom de la personne."
   ],
   "reperes": {
    "preuves": "L’annonce, les messages, les dates et les noms des témoins.",
    "delai": "Au plus tard 3 ans après les faits, ou 6 mois si une police ou une municipalité est en cause. Après 2 ans, la plainte peut être refusée.",
    "contact": "La Commission des droits de la personne : 1 800 361-6477.",
    "cout": "Gratuit. Un avocat n’est pas obligatoire."
   },
   "complet": {
    "etapes": [
     "Noter tout de suite la date, les paroles et les noms des témoins. Garder l’annonce et les messages.",
     "Appeler la Commission des droits de la personne. Elle dit si elle peut aider et aide à formuler la plainte.",
     "Remplir le formulaire en ligne, en une seule fois. On peut envoyer les documents plus tard.",
     "Dire oui ou non à la médiation. Elle peut régler le problème plus vite.",
     "Sans entente, la Commission enquête, puis envoie sa décision par écrit."
    ],
    "schemas": [
     {
      "type": "colonnes",
      "titre": "Les 14 motifs interdits",
      "colonnes": [
       {
        "titre": "Qui je suis",
        "lignes": [
         [
          "Race",
          ""
         ],
         [
          "Couleur",
          "La couleur de la peau"
         ],
         [
          "Origine ethnique ou nationale",
          ""
         ],
         [
          "Sexe",
          ""
         ],
         [
          "Identité ou expression de genre",
          "Par exemple, une personne trans"
         ],
         [
          "Orientation sexuelle",
          ""
         ],
         [
          "Âge",
          "Sauf si la loi fixe un âge minimum"
         ]
        ]
       },
       {
        "titre": "Ma situation",
        "lignes": [
         [
          "Grossesse",
          "Et le congé de maternité"
         ],
         [
          "État civil",
          "Marié, célibataire, parent"
         ],
         [
          "Handicap",
          "Et le moyen de le pallier, comme un chien guide"
         ],
         [
          "Condition sociale",
          "Le revenu, l’aide sociale, le métier"
         ],
         [
          "Langue",
          "Et l’accent"
         ],
         [
          "Religion",
          "Ou l’absence de religion"
         ],
         [
          "Convictions politiques",
          ""
         ]
        ]
       }
      ]
     },
     {
      "type": "etapes",
      "titre": "Le chemin d’une plainte",
      "etapes": [
       [
        "Réception",
        "La Commission confirme qu’elle a reçu la plainte."
       ],
       [
        "Évaluation",
        "Elle dit par écrit si elle peut la traiter. Elle offre la médiation."
       ],
       [
        "Enquête",
        "Elle cherche des preuves et entend chaque personne."
       ],
       [
        "Décision",
        "Trois membres de la Commission décident si la preuve suffit."
       ],
       [
        "Réparation",
        "Par exemple, cesser l’acte, payer une somme ou changer une pratique."
       ]
      ],
      "note": "La Commission vise un délai de 15 mois. Un dossier complexe peut prendre plus de temps."
     }
    ],
    "exemple": "Amélie visite un appartement avec ses deux enfants. Le propriétaire lui écrit ensuite : « Je préfère un couple sans enfants. » Amélie garde le message et note la date. Elle appelle la Commission, puis remplit le formulaire. Le propriétaire accepte la médiation. Ils s’entendent sur une somme d’argent.",
    "confondre": [
     [
      "Injustice et discrimination",
      "Une situation peut être injuste sans être de la discrimination. Il faut un lien avec un des 14 motifs. Au travail, les antécédents judiciaires peuvent aussi compter."
     ],
     [
      "Discrimination et harcèlement",
      "La discrimination, c’est être exclu ou traité autrement. Le harcèlement, ce sont des paroles ou des gestes hostiles et répétés. La Charte interdit les deux."
     ],
     [
      "Québec et fédéral",
      "Pour une banque, une compagnie de téléphone ou une compagnie aérienne, il faut s’adresser à la Commission canadienne des droits de la personne."
     ]
    ],
    "mots": [
     [
      "Charte",
      "La Charte des droits et libertés de la personne : une loi du Québec qui protège les droits de tous."
     ],
     [
      "Motif interdit",
      "Une raison que la Charte défend d’utiliser pour exclure quelqu’un."
     ],
     [
      "Médiation",
      "Une rencontre où une personne neutre aide les deux côtés à s’entendre."
     ],
     [
      "Accommodement raisonnable",
      "Un changement à une règle pour qu’une personne ne soit pas exclue. Par exemple, adapter un poste de travail à un handicap."
     ]
    ]
   },
   "verifie": "2026-12-27",
   "sources": [
    "cdpdj-plainte",
    "cdpdj-logement",
    "cdpdj-annonces",
    "cdpdj-egalite",
    "cdpdj-travail",
    "cdpdj-services",
    "cdpdj-enquete",
    "cdpdj-accommodement"
   ]
  },
  {
   "id": "vie-privee",
   "nom": "Vie privée",
   "ligne": 3,
   "motsCles": "renseignements personnels caméra données consentement CAI photo image intime droit à l’image numéro d’assurance sociale pièce d’identité entreprise dossier",
   "x": 1240,
   "y": 300,
   "cote": "g",
   "pourquoi": "Un propriétaire, un employeur ou un commerce ne peut pas tout demander.",
   "question": "Qui a le droit d’utiliser ma photo ou mes données ?",
   "definition": "En principe, il faut votre accord. Une entreprise ou un organisme ne peut demander que les renseignements nécessaires, et doit dire à quoi ils serviront.",
   "points": [
    "Image intime partagée, ou menace de le faire : un juge peut ordonner très vite d’arrêter et de tout effacer.",
    "On peut demander pourquoi un renseignement est nécessaire avant de le donner.",
    "On peut voir le dossier qu’une entreprise ou un organisme garde sur nous, et faire corriger une erreur."
   ],
   "reperes": {
    "preuves": "Des captures d’écran, l’adresse de la page, les dates et une copie des demandes envoyées.",
    "delai": "Après un refus ou une absence de réponse pour un dossier : 30 jours pour aller à la Commission d’accès à l’information.",
    "contact": "La Commission d’accès à l’information : 1 888 528-7741.",
    "cout": "Voir son dossier est gratuit en principe. Des copies peuvent coûter quelque chose. Pour une image intime, la demande au juge est gratuite de 14 à 17 ans. Un adulte paie des frais."
   },
   "complet": {
    "etapes": [
     "Garder une preuve : une capture d’écran, la date, l’adresse de la page.",
     "Pour une image intime, remplir le formulaire de demande d’ordonnance du gouvernement. Un juge la traite en urgence.",
     "Pour une autre photo, demander à la personne ou au réseau social de la retirer.",
     "Pour des renseignements personnels, écrire à la personne responsable dans l’entreprise ou l’organisme.",
     "Si la réponse est non, ou s’il n’y a pas de réponse, s’adresser à la Commission d’accès à l’information."
    ],
    "schemas": [
     {
      "type": "tableau",
      "titre": "Ce qu’on peut me demander",
      "colonnes": [
       "Qui",
       "Permis",
       "Pas permis"
      ],
      "lignes": [
       [
        "Un propriétaire, avant le bail",
        "Voir une pièce d’identité. Vérifier le crédit, avec mon accord.",
        "Photocopier la pièce. Exiger mon salaire ou le nom de mon employeur."
       ],
       [
        "Un employeur, à l’entrevue",
        "Ce qui est utile pour le poste.",
        "Le numéro d’assurance sociale. Il se donne après le début de l’emploi."
       ],
       [
        "Une entreprise",
        "Ce qui est nécessaire pour le service.",
        "Utiliser mes renseignements pour autre chose sans mon accord, sauf exception."
       ]
      ]
     },
     {
      "type": "etapes",
      "titre": "Voir mon dossier",
      "etapes": [
       [
        "Écrire",
        "Demander à voir ses renseignements, ou à corriger une erreur. La Commission offre des modèles de lettres."
       ],
       [
        "Attendre la réponse",
        "Une entreprise a 30 jours. Un organisme public a 20 jours, parfois 10 de plus."
       ],
       [
        "Refus ou silence",
        "Ne pas répondre à temps compte comme un refus. On a alors 30 jours pour écrire à la Commission d’accès à l’information."
       ]
      ]
     }
    ],
    "exemple": "Samuel veut louer un appartement. Le propriétaire demande une photo de sa carte d’assurance maladie. Samuel répond : « Vous pouvez regarder ma carte, mais pas la copier. » Le propriétaire insiste. Samuel appelle la Commission d’accès à l’information pour savoir comment porter plainte.",
    "confondre": [
     [
      "Recours et plainte",
      "Le recours sert à obtenir son dossier ou une correction : on a 30 jours. La plainte sert à dénoncer une mauvaise pratique, et elle peut être anonyme. La Commission ne peut pas accorder d’argent."
     ],
     [
      "Prendre une photo et la publier",
      "Pour publier une photo où on me reconnaît, il faut mon accord. Il y a des exceptions : par exemple, une foule, une place publique ou une personnalité connue."
     ],
     [
      "Surveiller un peu et surveiller sans arrêt",
      "Au travail, filmer les employés sans arrêt est généralement une atteinte à leurs droits. Une caméra dans les toilettes ou les vestiaires est interdite, selon la Commission des droits de la personne."
     ],
     [
      "Donner son accord une fois et pour toujours",
      "Pour une image intime, on peut changer d’avis. La personne avertie doit faire son possible pour que l’image ne soit plus accessible."
     ]
    ],
    "mots": [
     [
      "Renseignement personnel",
      "Une information qui permet de reconnaître une personne. Par exemple, son nom, son adresse ou son dossier médical."
     ],
     [
      "Consentement",
      "Un accord donné en comprenant ce qu’on accepte."
     ],
     [
      "Image intime",
      "Une photo, une vidéo ou un son où une personne est nue ou a une activité sexuelle. Une fausse image faite par ordinateur compte aussi."
     ],
     [
      "Ordonnance",
      "Un ordre donné par un juge."
     ]
    ]
   },
   "verifie": "2026-12-27",
   "sources": [
    "cai-droits",
    "cai-recours",
    "cai-embauche",
    "renseignements-protection",
    "renseignements-recours",
    "images-intimes",
    "droit-image",
    "cdpdj-cameras",
    "tal-renseignements"
   ]
  },
  {
   "id": "violences-campus",
   "nom": "Violences sexuelles sur le campus",
   "ligne": 3,
   "motsCles": "agression harcèlement sexuel cégep université signalement plainte politique",
   "pourquoi": "Chaque cégep et chaque université doit avoir une politique pour prévenir et combattre ces violences.",
   "question": "Que doit faire mon établissement ?",
   "definition": "L’établissement doit offrir de l’accueil, de l’accompagnement et du soutien, que la personne porte plainte ou non.",
   "x": 1240,
   "y": 480,
   "cote": "so",
   "points": [
    "En danger maintenant : 911. Pour parler à quelqu’un, jour et nuit : 1 888 933-9007.",
    "On a droit à du soutien même sans porter plainte. La personne choisit sa démarche, et peut aller à la police en tout temps.",
    "L’établissement a au plus 7 jours pour offrir du soutien et des accommodements, et au plus 90 jours pour traiter une plainte."
   ],
   "reperes": {
    "preuves": "Rien n’est exigé pour demander du soutien.",
    "delai": "Aucun délai pour signaler ou pour déposer une plainte à l’établissement.",
    "contact": "Info-aide violence sexuelle : 1 888 933-9007, 24 heures sur 24, ou la ressource spécialisée du campus.",
    "cout": "Info-aide est gratuit, anonyme et confidentiel. Rebâtir offre 4 heures de conseils juridiques gratuits."
   },
   "complet": {
    "etapes": [
     "En danger, appeler le 911.",
     "Parler à quelqu’un : Info-aide violence sexuelle, ou une personne de confiance.",
     "Écrire ou téléphoner à la ressource spécialisée du cégep ou de l’université. Ses coordonnées sont dans la politique de l’établissement.",
     "Dire de quoi on a besoin : du soutien, un changement de groupe, un examen reporté.",
     "Décider, à son rythme, si on veut signaler, porter plainte ou aller à la police."
    ],
    "schemas": [
     {
      "type": "tableau",
      "titre": "La personne choisit",
      "colonnes": [
       "Démarche",
       "Ce que ça donne"
      ],
      "lignes": [
       [
        "Demander du soutien",
        "De l’écoute, de l’accompagnement et des accommodements."
       ],
       [
        "Signaler",
        "L’établissement est au courant. Ce n’est pas une plainte."
       ],
       [
        "Porter plainte à l’établissement",
        "Une décision, et des sanctions possibles selon la politique."
       ],
       [
        "Porter plainte à la police",
        "Une enquête, qui peut mener à des accusations criminelles."
       ]
      ],
      "note": "On peut faire plusieurs démarches. La ressource du campus peut accompagner la personne à la police."
     },
     {
      "type": "colonnes",
      "titre": "Des accommodements possibles",
      "colonnes": [
       {
        "titre": "Pour les études",
        "lignes": [
         [
          "Reporter un examen",
          "Sans pénalité"
         ],
         [
          "Abandonner un cours",
          "Sans pénalité"
         ],
         [
          "Changer de groupe",
          "Pour éviter la personne"
         ]
        ]
       },
       {
        "titre": "Pour la vie de tous les jours",
        "lignes": [
         [
          "S’absenter",
          "Sans pénalité"
         ],
         [
          "Quitter la résidence",
          "Mettre fin au bail sans pénalité"
         ]
        ]
       }
      ]
     }
    ],
    "exemple": "Un étudiant de son groupe a fait des gestes sexuels que Noémie ne voulait pas. Elle appelle Info-aide, puis écrit à la ressource du cégep. Elle ne veut pas porter plainte pour l’instant. Le cégep lui offre quand même du soutien et la change de groupe. Deux mois plus tard, elle décide de porter plainte. Il n’est pas trop tard.",
    "confondre": [
     [
      "Signalement et plainte",
      "Signaler, c’est informer l’établissement. Porter plainte, c’est lui demander d’examiner les faits et de décider."
     ],
     [
      "L’établissement et la police",
      "L’établissement peut donner des sanctions selon sa politique. Seule la police fait une enquête criminelle."
     ],
     [
      "Confidentialité et silence",
      "L’établissement protège la confidentialité. Mais il ne peut pas forcer une personne à se taire juste pour protéger sa réputation."
     ],
     [
      "Adulte et mineur",
      "Si la victime a moins de 18 ans et que sa sécurité peut être en danger, le personnel doit avertir la protection de la jeunesse."
     ]
    ],
    "mots": [
     [
      "Signalement",
      "Le fait d’informer un responsable d’une situation, sans forcément porter plainte."
     ],
     [
      "Accommodement",
      "Un changement qui aide une personne à continuer ses études malgré ce qu’elle a vécu."
     ],
     [
      "Rebâtir",
      "Un service gratuit de conseils juridiques pour les victimes de violence sexuelle ou conjugale : 1 833 732-2847."
     ]
    ]
   },
   "verifie": "2026-12-27",
   "sources": [
    "violences-campus",
    "aide-agression",
    "violence-conjugale-aide"
   ]
  },
  {
   "id": "maltraitance",
   "nom": "Maltraitance d’un aîné",
   "ligne": 3,
   "motsCles": "abus négligence signaler personne âgée résidence CHSLD LAMAA commissaire",
   "pourquoi": "Les résidences pour aînés doivent afficher une politique contre la maltraitance.",
   "question": "Vers qui me tourner si je m’inquiète ?",
   "definition": "La maltraitance fait du tort à une personne dans une relation de confiance. Une loi protège les aînés et les autres adultes vulnérables. Tout témoin peut signaler une situation.",
   "x": 1055,
   "y": 740,
   "cote": "b",
   "points": [
    "Danger immédiat : 911. Pour un conseil, la Ligne Aide Maltraitance : 1 888 489-2287.",
    "On peut appeler juste pour s’informer. La ligne écoute, évalue la situation et dirige vers la bonne ressource.",
    "La loi protège contre les représailles la personne qui signale de bonne foi. On ne peut pas non plus la poursuivre pour cela."
   ],
   "reperes": {
    "preuves": "Des notes datées de ce qui a été vu ou entendu.",
    "delai": "Un signalement volontaire peut se faire en tout temps. Pour une plainte d’exploitation : 3 ans après avoir appris les faits.",
    "contact": "Ligne Aide Maltraitance : 1 888 489-2287, de 8 à 20 heures, 7 jours sur 7. La nuit : Info-Social, au 811.",
    "cout": "Porter plainte à la Commission des droits de la personne est gratuit."
   },
   "complet": {
    "etapes": [
     "S’il y a un danger, appeler le 911.",
     "Parler à la personne, si c’est possible. Lui demander ce qu’elle souhaite.",
     "Noter ce qu’on voit ou entend, avec les dates.",
     "Appeler la Ligne Aide Maltraitance. Elle explique les choix et peut faire un suivi, avec l’accord de la personne.",
     "Signaler la situation au bon endroit, selon le tableau."
    ],
    "schemas": [
     {
      "type": "tableau",
      "titre": "Où signaler ?",
      "colonnes": [
       "La situation",
       "À qui parler"
      ],
      "lignes": [
       [
        "Un danger, une violence physique ou sexuelle",
        "La police : 911 en cas d’urgence"
       ],
       [
        "Je ne sais pas trop",
        "Ligne Aide Maltraitance : 1 888 489-2287"
       ],
       [
        "La personne reçoit des services du réseau de la santé",
        "Le commissaire aux plaintes de l’établissement"
       ],
       [
        "On profite de la personne ou de son argent",
        "1 800 361-6477, à la Commission des droits de la personne"
       ],
       [
        "Un placement ou une assurance suspecte",
        "Autorité des marchés financiers : 1 877 525-0337"
       ],
       [
        "La personne ne peut plus décider seule",
        "Curateur public : 1 844 532-8728"
       ]
      ]
     },
     {
      "type": "colonnes",
      "titre": "Des signes à reconnaître",
      "colonnes": [
       {
        "titre": "Les paroles et les gestes",
        "lignes": [
         [
          "Psychologique",
          "Humilier, menacer, décider à sa place"
         ],
         [
          "Physique",
          "Bousculer, mal donner les médicaments, négliger"
         ],
         [
          "Sexuelle",
          "Des gestes ou des paroles non voulus"
         ]
        ]
       },
       {
        "titre": "L’argent et les droits",
        "lignes": [
         [
          "Financière",
          "Utiliser sa carte, faire pression pour changer un testament"
         ],
         [
          "Organisationnelle",
          "Des règles qui nuisent aux résidents"
         ],
         [
          "Âgisme et droits",
          "Ignorer ses choix à cause de son âge"
         ]
        ]
       }
      ]
     }
    ],
    "exemple": "Depuis quelques mois, le neveu de Rita garde sa carte bancaire. Rita n’a plus d’argent pour ses médicaments. Sa voisine, Claire, est inquiète, mais pas certaine. Elle appelle la Ligne Aide Maltraitance. On l’écoute et on lui explique les choix. Claire en parle à Rita, qui accepte d’appeler à son tour.",
    "confondre": [
     [
      "Fraude et maltraitance",
      "Un fraudeur est souvent un inconnu. La maltraitance vient d’une personne en qui on a confiance."
     ],
     [
      "Signaler par choix et par obligation",
      "Un témoin peut choisir de signaler. Mais dans certains cas, le personnel de la santé et les professionnels sont obligés de le faire. Par exemple, pour une personne qui vit en CHSLD."
     ],
     [
      "Exploitation et âgisme",
      "Profiter d’une personne vulnérable, c’est de l’exploitation. La traiter moins bien à cause de son âge, c’est de la discrimination."
     ]
    ],
    "mots": [
     [
      "Maltraitance",
      "Un geste, une parole ou un manque de soins qui fait du tort à une personne, dans une relation de confiance."
     ],
     [
      "CHSLD",
      "Un centre d’hébergement et de soins de longue durée."
     ],
     [
      "Commissaire aux plaintes",
      "La personne qui reçoit les plaintes et les signalements dans un établissement de santé."
     ],
     [
      "Curateur public",
      "L’organisme qui protège les personnes qui ne peuvent plus décider seules."
     ]
    ]
   },
   "verifie": "2026-12-27",
   "sources": [
    "maltraitance-aide",
    "maltraitance-loi",
    "maltraitance-types",
    "cdpdj-exploitation"
   ]
  },
  {
   "id": "repondre-a-un-avis",
   "nom": "Répondre à un avis",
   "ligne": 4,
   "motsCles": "hausse de loyer augmentation refuser reprise éviction propriétaire TAL silence un mois petites créances poursuite 20 jours jugement par défaut lettre",
   "pourquoi": "L’avis du propriétaire arrive chez vous, et le temps commence à compter ce jour-là.",
   "question": "Et si je ne réponds pas ?",
   "definition": "Ça dépend de l’avis. Pour une hausse de loyer, le silence vaut une acceptation. Pour une reprise de logement, il vaut un refus. Pour une poursuite, le silence peut faire perdre.",
   "x": 210,
   "y": 480,
   "cote": "h",
   "points": [
    "En général, on peut refuser une hausse et garder son logement.",
    "Exceptions : certaines coopératives, et les immeubles construits ou transformés depuis cinq ans ou moins, si le bail l’indique. Refuser oblige alors à partir.",
    "Une reprise est en principe interdite si la personne a 65 ans ou plus, habite là depuis au moins 10 ans et a un revenu modeste. Il existe des exceptions."
   ],
   "reperes": {
    "preuves": "L’avis reçu, la date de réception et une copie de votre réponse écrite.",
    "delai": "Un mois pour un avis du propriétaire. 20 jours pour une demande aux petites créances.",
    "contact": "Pour un logement, le Tribunal administratif du logement : 1 800 683-2245. Sinon, un centre Info Justice.",
    "cout": "Répondre au propriétaire ne coûte rien, sauf l’envoi. Contester aux petites créances : 121 $, 223 $ ou 241 $ en 2026."
   },
   "complet": {
    "etapes": [
     "Noter tout de suite la date où on a reçu l’avis.",
     "Chercher qui l’envoie, ce qu’il demande et le délai pour répondre.",
     "En cas de doute, appeler le Tribunal administratif du logement ou un centre Info Justice.",
     "Répondre par écrit, avant la fin du délai.",
     "Garder une copie et une preuve de l’envoi."
    ],
    "schemas": [
     {
      "type": "tableau",
      "titre": "Si je ne réponds pas",
      "colonnes": [
       "L’avis",
       "Mon délai",
       "Mon silence veut dire"
      ],
      "lignes": [
       [
        "Hausse de loyer ou autre changement au bail",
        "1 mois",
        "J’accepte"
       ],
       [
        "Reprise du logement",
        "1 mois",
        "Je refuse"
       ],
       [
        "Éviction",
        "1 mois",
        "Je refuse"
       ],
       [
        "Demande aux petites créances",
        "20 jours",
        "Un jugement peut être rendu contre moi"
       ]
      ],
      "note": "Une simple lettre qui demande « Restez-vous l’an prochain ? » n’est pas un avis. On n’est pas obligé d’y répondre."
     },
     {
      "type": "etapes",
      "titre": "Après mon refus d’une hausse",
      "etapes": [
       [
        "Je refuse par écrit",
        "Dans le mois qui suit l’avis. Je garde mon logement."
       ],
       [
        "Le propriétaire a un mois",
        "Il peut demander au Tribunal de fixer le loyer."
       ],
       [
        "S’il ne fait rien",
        "Le bail continue au même prix."
       ],
       [
        "S’il va au Tribunal",
        "Le Tribunal décide du loyer. Il peut être plus haut que le prix proposé."
       ]
      ]
     }
    ],
    "exemple": "Le 15 janvier, Inès reçoit un avis : son loyer va augmenter de 90 $. Elle a jusqu’au 15 février pour répondre. Le 2 février, elle écrit : « Je refuse la hausse et je renouvelle mon bail. » Elle garde une copie et la preuve d’envoi. Elle peut rester dans son logement.",
    "confondre": [
     [
      "Refuser la hausse et partir",
      "En général, on peut dire non à la hausse et rester. Partir est un autre choix, et il faut l’écrire aussi."
     ],
     [
      "Reprise et éviction",
      "Une reprise sert à loger le propriétaire ou un proche. Une éviction sert à diviser, à agrandir ou à changer l’usage du logement. Les évictions sont interdites jusqu’au 6 juin 2029, sauf exceptions."
     ],
     [
      "Avis et jugement",
      "Un avis demande une réponse. Un jugement est déjà une décision. Après un jugement rendu sans vous, vous avez 30 jours pour demander de l’annuler, si vous aviez un motif valable."
     ]
    ],
    "mots": [
     [
      "Reconduction du bail",
      "Le renouvellement automatique du bail."
     ],
     [
      "Jugement par défaut",
      "Une décision rendue quand la personne poursuivie n’a pas répondu ou ne s’est pas présentée."
     ]
    ]
   },
   "verifie": "2026-12-27",
   "sources": [
    "tal-avis",
    "tal-reprise",
    "tal-eviction",
    "creances-reponse",
    "creances-defaut",
    "creances-retractation"
   ]
  },
  {
   "id": "vice-cache",
   "nom": "Vice caché",
   "ligne": 4,
   "motsCles": "défaut achat maison condo vendeur fondation infiltration moisissure poursuite avis garantie légale inspection",
   "pourquoi": "Le défaut se découvre une fois qu’on habite la maison.",
   "question": "Que faire si je découvre un défaut après l’achat ?",
   "definition": "Un acheteur peut poursuivre le vendeur pour un vice caché. Il doit d’abord l’aviser par écrit, dans un délai raisonnable après la découverte, pour lui permettre de corriger le problème.",
   "x": 390,
   "y": 480,
   "cote": "h",
   "points": [
    "Il n’est pas recommandé de faire les travaux soi-même avant, sauf urgence.",
    "Le délai peut commencer à la découverte, ou quand on soupçonne la gravité d’un problème graduel.",
    "Les petites créances entendent les réclamations de 15 000 $ ou moins."
   ],
   "reperes": {
    "preuves": "L’avis écrit au vendeur, des photos datées et le rapport d’inspection.",
    "delai": "Avertir le vendeur le plus vite possible. Puis 3 ans après la découverte pour poursuivre.",
    "contact": "Un centre Info Justice ou un conseiller juridique.",
    "cout": "Aux petites créances, de 121 $ à 241 $ en 2026. Les frais d’un expert ou d’un avocat s’ajoutent."
   },
   "complet": {
    "etapes": [
     "Prendre des photos et noter la date de la découverte.",
     "Écrire au vendeur sans attendre. Décrire le défaut et l’inviter à venir voir.",
     "Ne pas réparer tout de suite, sauf urgence. Le vendeur doit pouvoir constater le problème et le corriger.",
     "Essayer de s’entendre, avec un médiateur au besoin. Mettre l’entente par écrit.",
     "Sans entente, poursuivre. Pour 15 000 $ ou moins, on va aux petites créances. Pour plus, mieux vaut consulter un avocat."
    ],
    "schemas": [
     {
      "type": "colonnes",
      "titre": "Est-ce un vice caché ?",
      "colonnes": [
       {
        "titre": "Il faut tout ça",
        "lignes": [
         [
          "Grave",
          "On aurait payé moins cher si on l’avait su"
         ],
         [
          "Caché",
          "Un examen simple et attentif ne le montrait pas"
         ],
         [
          "Inconnu",
          "L’acheteur ne le savait pas"
         ],
         [
          "Déjà là",
          "Le défaut existait au moment de l’achat"
         ]
        ]
       },
       {
        "titre": "Souvent sans recours",
        "lignes": [
         [
          "Un défaut visible",
          "On pouvait le voir en visitant"
         ],
         [
          "Un achat « à ses risques et périls »",
          "Le contrat enlève la garantie"
         ],
         [
          "Une vente ordonnée par un tribunal",
          "La garantie ne s’applique pas"
         ]
        ]
       }
      ]
     },
     {
      "type": "tableau",
      "titre": "Ce qu’on peut demander",
      "colonnes": [
       "La demande",
       "Résultat"
      ],
      "lignes": [
       [
        "Le prix des travaux",
        "Le vendeur rembourse les réparations."
       ],
       [
        "Une baisse du prix",
        "Le vendeur rend une partie du prix payé."
       ],
       [
        "L’annulation de la vente",
        "On rend la maison et on reprend son argent."
       ],
       [
        "Une somme en plus",
        "Dans certains cas, pour les dommages subis."
       ]
      ]
     }
    ],
    "exemple": "Trois mois après l’achat, Olivier découvre de l’eau derrière un mur fini. Rien ne le montrait à la visite. Il prend des photos et écrit au vendeur le jour même. Le vendeur vient voir, mais refuse de payer. Les travaux coûtent 9 000 $. Olivier peut aller aux petites créances.",
    "confondre": [
     [
      "Caché et apparent",
      "Un défaut est apparent si un acheteur prudent pouvait le voir. Le vendeur n’en est généralement pas responsable."
     ],
     [
      "Le vendeur ne savait pas",
      "Il est responsable quand même. S’il savait et n’a rien dit, c’est plus grave pour lui."
     ],
     [
      "Particulier et professionnel",
      "Un particulier peut vendre sans garantie si c’est écrit au contrat. Un vendeur professionnel n’a pas le droit de le faire."
     ],
     [
      "3 ans et la date d’achat",
      "Les 3 ans commencent à la découverte du défaut, pas à l’achat."
     ]
    ],
    "mots": [
     [
      "Vice caché",
      "Un défaut grave qui existait à l’achat et qu’on ne pouvait pas voir."
     ],
     [
      "Garantie légale",
      "Une protection donnée par la loi, sans avoir à la demander."
     ]
    ]
   },
   "verifie": "2026-12-27",
   "sources": [
    "creances-delai",
    "mise-en-demeure",
    "vice-cache-immeuble",
    "vice-cache-etapes",
    "creances-somme"
   ]
  },
  {
   "id": "petites-creances",
   "nom": "Petites créances",
   "ligne": 4,
   "motsCles": "tribunal poursuite mise en demeure 15 000 $ juge médiation réclamer argent rénovation",
   "pourquoi": "Des travaux ou un achat pour la maison peuvent mal tourner.",
   "question": "Comment réclamer une somme sans avocat ?",
   "definition": "Une division de la Cour du Québec entend les litiges de 15 000 $ ou moins, sans compter les intérêts.",
   "x": 580,
   "y": 480,
   "cote": "b",
   "points": [
    "Souvent, la première étape est une mise en demeure : une lettre que l’on peut écrire soi-même.",
    "Pour 5 000 $ ou moins, la médiation est obligatoire si l’autre personne conteste. Elle aide à s’entendre sans procès.",
    "Le jugement est final : on ne peut pas faire appel."
   ],
   "reperes": {
    "preuves": "Le contrat, les factures, les photos et la copie de la mise en demeure.",
    "delai": "Il varie selon la réclamation. Passé ce délai, le recours est perdu. Pour des dommages matériels causés par une municipalité : en général 6 mois, après un avis envoyé dans les 15 jours.",
    "contact": "Un centre Info Justice, qui offre des séances d’information gratuites.",
    "cout": "De 121 $ à 241 $ pour une personne, en 2026. Les prix changent chaque 1er janvier. Gratuit avec l’aide sociale ou une attestation d’aide juridique."
   },
   "complet": {
    "etapes": [
     "Envoyer une mise en demeure. En général, on laisse 10 jours à l’autre personne pour agir.",
     "Remplir la demande et payer les frais au palais de justice ou en ligne.",
     "Attendre la réponse. La personne poursuivie a 20 jours.",
     "Aller en médiation, si elle est obligatoire ou si les deux personnes la veulent.",
     "Sans entente, un arbitre ou un juge décide. Déposer ses preuves au moins 30 jours avant l’audience."
    ],
    "schemas": [
     {
      "type": "tableau",
      "titre": "Les frais pour une personne, en 2026",
      "colonnes": [
       "Je réclame",
       "Je paie"
      ],
      "lignes": [
       [
        "5 000 $ ou moins",
        "121 $"
       ],
       [
        "De 5 000,01 $ à 10 000 $",
        "223 $"
       ],
       [
        "De 10 000,01 $ à 15 000 $",
        "241 $"
       ]
      ],
      "note": "La personne poursuivie paie les mêmes frais si elle conteste. Une entreprise paie plus cher. Ces prix changent chaque 1er janvier."
     },
     {
      "type": "colonnes",
      "titre": "Est-ce le bon endroit ?",
      "colonnes": [
       {
        "titre": "Oui",
        "lignes": [
         [
          "Une dette",
          "Un prêt ou une facture non payés"
         ],
         [
          "Des dommages",
          "Un bien brisé, des travaux mal faits"
         ],
         [
          "Un contrat à annuler",
          "Écrit ou verbal"
         ]
        ]
       },
       {
        "titre": "Non",
        "lignes": [
         [
          "Un bail de logement",
          "Tribunal administratif du logement"
         ],
         [
          "Une pension alimentaire",
          "Cour supérieure"
         ],
         [
          "Une atteinte à la réputation",
          "La diffamation est exclue"
         ],
         [
          "Plus de 15 000 $",
          "Sauf si on accepte de réclamer moins"
         ]
        ]
       }
      ]
     },
     {
      "type": "etapes",
      "titre": "Après le jugement",
      "etapes": [
       [
        "Payer",
        "La personne condamnée a 30 jours. Si elle n’avait pas contesté, elle a 10 jours."
       ],
       [
        "Si elle ne paie pas",
        "On peut faire saisir son salaire ou certains biens. Il faut souvent un huissier."
       ],
       [
        "La limite",
        "Un jugement est bon pendant 10 ans."
       ]
      ]
     }
    ],
    "exemple": "Julien a payé 3 800 $ pour une terrasse. Elle penche, et l’entrepreneur ne répond plus. Julien envoie une mise en demeure avec un délai de 10 jours. Rien ne bouge. Il dépose une demande et paie 121 $. L’entrepreneur conteste. En médiation, ils s’entendent : l’entrepreneur rembourse 2 500 $.",
    "confondre": [
     [
      "Médiateur, arbitre et juge",
      "Le médiateur aide à s’entendre, mais ne décide pas. L’arbitre et le juge décident. On peut refuser l’arbitrage et demander un juge."
     ],
     [
      "Demandeur et défendeur",
      "Le demandeur réclame. Le défendeur est la personne poursuivie. S’il ne répond pas dans les 20 jours, il peut perdre sans être entendu."
     ],
     [
      "Gagner et être payé",
      "Le tribunal ne verse pas l’argent. Si la personne ne paie pas, c’est à nous de faire les démarches."
     ]
    ],
    "mots": [
     [
      "Créance",
      "Une somme d’argent que quelqu’un nous doit."
     ],
     [
      "Arbitrage",
      "Une façon de régler un conflit : une personne neutre écoute, puis décide à la place d’un juge."
     ],
     [
      "Défendeur",
      "La personne qui est poursuivie."
     ]
    ]
   },
   "verifie": "2026-12-27",
   "sources": [
    "creances",
    "creances-delai",
    "mise-en-demeure",
    "creances-mediation",
    "creances-seances",
    "creances-cout",
    "creances-admissibles",
    "creances-somme",
    "creances-tarif",
    "creances-mediation-detail",
    "creances-arbitrage",
    "creances-reponse",
    "creances-preparation",
    "creances-paiement",
    "creances-execution"
   ]
  },
  {
   "id": "information-juridique",
   "nom": "Information juridique gratuite",
   "ligne": 4,
   "motsCles": "centre Info Justice centre de justice de proximité juriste avocat notaire conseil arrestation gratuit téléphone question de droit",
   "pourquoi": "Des juristes sont embauchés pour desservir des organismes communautaires, partout au Québec.",
   "question": "Où poser une question de droit sans payer ?",
   "definition": "Les centres Info Justice, auparavant centres de justice de proximité, offrent un premier soutien juridique gratuit et confidentiel, quel que soit le revenu.",
   "x": 770,
   "y": 480,
   "cote": "b",
   "points": [
    "Il y a un centre dans toutes les régions du Québec. Le site info-justice.ca aide à trouver le sien.",
    "En cas d’arrestation, on peut parler gratuitement à un avocat, jour et nuit : 1 800 842-2213.",
    "Depuis juillet 2026, Québec paie 19 juristes pour aider des organismes communautaires. Demandez si celui de votre coin est desservi."
   ],
   "reperes": {
    "preuves": "Les documents liés à votre question : contrat, lettre, avis.",
    "delai": "Le plus tôt possible : plusieurs droits se perdent avec le temps.",
    "contact": "Le centre Info Justice de votre région.",
    "cout": "Gratuit."
   },
   "complet": {
    "etapes": [
     "Écrire sa question en une ou deux phrases.",
     "Rassembler les papiers : contrat, lettre, avis. Noter les dates importantes.",
     "Trouver son centre sur info-justice.ca. Les heures changent d’un centre à l’autre.",
     "Demander : « Quels sont mes choix ? Quel est mon délai ? Qui peut m’aider ensuite ? »"
    ],
    "schemas": [
     {
      "type": "tableau",
      "titre": "À qui poser ma question ?",
      "colonnes": [
       "Ma question",
       "À qui parler"
      ],
      "lignes": [
       [
        "Je ne sais pas par où commencer",
        "Un centre Info Justice"
       ],
       [
        "Mon logement",
        "Tribunal administratif du logement : 1 800 683-2245"
       ],
       [
        "Une arrestation",
        "Un avocat de garde, jour et nuit : 1 800 842-2213"
       ],
       [
        "Je suis accusé, sans aide juridique",
        "Info-Droit criminel, du Barreau : 1 888 954-9447"
       ],
       [
        "Une violence sexuelle ou conjugale",
        "Rebâtir : 1 833 732-2847"
       ]
      ],
      "note": "Info-Droit criminel répond du lundi au vendredi, de 9 à 17 heures."
     }
    ],
    "exemple": "Rosa reçoit une lettre d’un avocat qui lui réclame 2 000 $. Elle ne comprend pas tout et a peur. Elle apporte la lettre à son centre Info Justice. Une juriste lui explique ce que la lettre veut dire et quels sont ses choix. Rosa ne paie rien pour cette rencontre.",
    "confondre": [
     [
      "Info Justice et aide juridique",
      "Info Justice explique, à tout le monde, sans regarder le revenu. L’aide juridique donne un avocat aux personnes admissibles."
     ],
     [
      "Info Justice et centre de justice de proximité",
      "C’est la même chose. Le nom a changé."
     ]
    ],
    "mots": [
     [
      "Juriste",
      "Une personne formée en droit. Par exemple, un avocat ou un notaire."
     ],
     [
      "Info Justice",
      "Un réseau de centres qui donnent de l’information juridique gratuite."
     ]
    ]
   },
   "verifie": "2026-12-27",
   "sources": [
    "juristes-communautaires",
    "justice-proximite",
    "creances-seances",
    "services-gratuits",
    "violence-conjugale-aide",
    "creances-mediation-detail"
   ]
  },
  {
   "id": "aide-juridique",
   "nom": "Aide juridique",
   "ligne": 4,
   "motsCles": "avocat gratuit admissibilité revenu cour seuil barème contribution bureau révision refus divorce arrestation",
   "pourquoi": "On y cherche un coup de main près de chez soi.",
   "question": "Puis-je avoir un avocat si je n’en ai pas les moyens ?",
   "definition": "Oui, si votre revenu et vos biens sont sous une certaine limite. L’aide juridique donne alors les services d’un avocat, gratuitement ou avec une contribution.",
   "x": 960,
   "y": 480,
   "cote": "h",
   "points": [
    "Une personne seule a droit au service gratuit si elle gagne 30 212 $ ou moins par année.",
    "C’est gratuit avant 18 ans, et pour les personnes qui reçoivent l’aide sociale.",
    "Au-dessus de la limite, on peut parfois payer une contribution de 100 $ à 800 $. Ce prix couvre tout le dossier."
   ],
   "reperes": {
    "preuves": "Les papiers sur vos revenus, vos biens et vos économies.",
    "delai": "Après un refus : 30 jours pour demander une révision.",
    "contact": "Le bureau d’aide juridique le plus près de chez vous.",
    "cout": "Gratuit, ou une contribution de 100 $ à 800 $."
   },
   "complet": {
    "etapes": [
     "Appeler le bureau d’aide juridique le plus près et prendre rendez-vous.",
     "Expliquer sa situation, son revenu, ses biens et ses économies.",
     "Recevoir la décision. Le bureau dit si c’est gratuit ou s’il y a une contribution.",
     "Si c’est accepté, rencontrer l’avocat et lui donner les papiers.",
     "Si c’est refusé, demander une révision dans les 30 jours."
    ],
    "schemas": [
     {
      "type": "tableau",
      "titre": "Le revenu maximal par année",
      "colonnes": [
       "Ma famille",
       "Gratuit",
       "Avec contribution"
      ],
      "lignes": [
       [
        "Une personne seule",
        "30 212 $",
        "42 205 $"
       ],
       [
        "1 adulte et 1 enfant",
        "36 968 $",
        "51 624 $"
       ],
       [
        "1 adulte et 2 enfants ou plus",
        "39 464 $",
        "55 110 $"
       ],
       [
        "Un couple sans enfant",
        "42 049 $",
        "58 732 $"
       ],
       [
        "Un couple et 1 enfant",
        "47 048 $",
        "65 711 $"
       ],
       [
        "Un couple et 2 enfants ou plus",
        "49 546 $",
        "69 202 $"
       ]
      ],
      "note": "Montants depuis le 31 mai 2026. Les biens et les économies comptent aussi. La limite est plus haute dans certaines régions éloignées."
     },
     {
      "type": "colonnes",
      "titre": "Pour quoi faire ?",
      "colonnes": [
       {
        "titre": "Si on est admissible",
        "lignes": [
         [
          "La famille",
          "Séparation, divorce, protection de la jeunesse"
         ],
         [
          "Le logement",
          "Tribunal administratif du logement"
         ],
         [
          "Une décision contestée",
          "Aide sociale, CNESST, assurance-emploi"
         ],
         [
          "L’immigration",
          "Certaines démarches"
         ],
         [
          "Une accusation criminelle",
          "Selon la gravité"
         ]
        ]
       },
       {
        "titre": "Pour tout le monde",
        "lignes": [
         [
          "Une arrestation",
          "Parler à un avocat : 1 800 842-2213"
         ],
         [
          "Une violence sexuelle ou conjugale",
          "Rebâtir : 1 833 732-2847"
         ],
         [
          "Changer une pension pour enfants",
          "Un service simplifié existe"
         ]
        ]
       }
      ]
     }
    ],
    "exemple": "Fatou vit seule avec son fils et gagne 34 000 $ par année. Elle veut divorcer. Dans ce cas, le revenu de son mari ne compte pas. Pour un adulte et un enfant, la limite gratuite est de 36 968 $. Fatou n’a pas d’économies ni de maison. Elle peut avoir un avocat gratuitement.",
    "confondre": [
     [
      "Aide juridique et information juridique",
      "L’information est offerte à tous. Pour l’aide juridique, il faut être admissible."
     ],
     [
      "Revenu et biens",
      "On peut avoir un petit revenu et être refusé, si on a une maison ou beaucoup d’économies."
     ],
     [
      "Gratuit et avec contribution",
      "Avec une contribution, on connaît le prix maximal dès le début. On peut demander à payer en plusieurs fois."
     ]
    ],
    "mots": [
     [
      "Contribution",
      "La somme fixe que certaines personnes paient pour avoir l’aide juridique."
     ],
     [
      "Révision",
      "Une nouvelle étude d’une décision, par d’autres personnes."
     ]
    ]
   },
   "verifie": "2026-12-27",
   "sources": [
    "guide-aines",
    "aide-juridique-seuils",
    "aide-juridique-services",
    "aide-juridique-cout",
    "aide-juridique-refus",
    "creances-tarif"
   ]
  },
  {
   "id": "victimes-d-un-crime",
   "nom": "Victimes d’un crime",
   "ligne": 4,
   "motsCles": "IVAC indemnisation police agression CAVAC violence conjugale sexuelle témoin plainte menace voie de fait SOS",
   "x": 1145,
   "y": 480,
   "cote": "h",
   "pourquoi": "L’aide existe même si on ne va pas à la police.",
   "question": "J’ai été victime d’un crime : qui peut m’aider ?",
   "definition": "Une personne victime a droit à de l’aide, à du respect et à de l’information. C’est vrai aussi pour ses proches et pour les témoins.",
   "points": [
    "En danger maintenant : 911. Pour de l’aide gratuite et confidentielle, le CAVAC : 1 866 532-2822.",
    "On peut recevoir de l’aide même sans porter plainte à la police.",
    "L’IVAC peut payer certains frais, même si l’agresseur n’est pas trouvé ou condamné."
   ],
   "reperes": {
    "preuves": "Le numéro du dossier de police, les reçus et les papiers du médecin.",
    "delai": "IVAC : en général, 3 ans après avoir compris les conséquences du crime. Aucune limite pour la violence conjugale, sexuelle ou vécue dans l’enfance.",
    "contact": "Le CAVAC : 1 866 532-2822. L’IVAC : 1 800 561-4822.",
    "cout": "Les services du CAVAC sont gratuits."
   },
   "complet": {
    "etapes": [
     "En danger, appeler le 911.",
     "Appeler le CAVAC, ou une ligne d’aide du tableau. On peut le faire sans avoir pris de décision.",
     "Décider si on veut porter plainte à la police. Un proche peut venir, mais il attend dehors pendant la déclaration.",
     "Garder le numéro du dossier donné par la police. Il sert à suivre l’enquête.",
     "Faire une demande à l’IVAC si on a été blessé, dans son corps ou dans sa tête. Le CAVAC peut aider à remplir le formulaire."
    ],
    "schemas": [
     {
      "type": "tableau",
      "titre": "Qui peut m’aider ?",
      "colonnes": [
       "La situation",
       "À qui parler"
      ],
      "lignes": [
       [
        "Un danger",
        "911"
       ],
       [
        "Tous les crimes, toutes les victimes",
        "CAVAC : 1 866 532-2822"
       ],
       [
        "Violence conjugale",
        "1 800 363-9010, jour et nuit : SOS violence conjugale"
       ],
       [
        "Violence sexuelle",
        "Info-aide, jour et nuit : 1 888 933-9007"
       ],
       [
        "Un conseil d’avocat, après une violence sexuelle ou conjugale",
        "Rebâtir, 4 heures gratuites : 1 833 732-2847"
       ]
      ]
     },
     {
      "type": "colonnes",
      "titre": "L’aide de l’IVAC",
      "colonnes": [
       {
        "titre": "Peut être couvert",
        "lignes": [
         [
          "Une perte de revenu",
          "Si on ne peut plus travailler"
         ],
         [
          "Des soins",
          "Médicaments, psychothérapie"
         ],
         [
          "Certains frais",
          "Par exemple, un déménagement"
         ],
         [
          "Les proches et les témoins",
          "Eux aussi peuvent faire une demande"
         ]
        ]
       },
       {
        "titre": "Pas couvert",
        "lignes": [
         [
          "Un bien volé",
          "L’IVAC vise les crimes contre une personne"
         ],
         [
          "Une fraude",
          "Mais on peut la dénoncer à la police"
         ]
        ]
       }
      ]
     }
    ],
    "exemple": "Marc se fait frapper dans la rue par un inconnu. La police ne trouve pas l’agresseur. Marc dort mal et ne peut plus travailler. Il appelle le CAVAC, qui l’écoute et l’aide à remplir la demande à l’IVAC. Il peut faire cette demande même si personne n’est arrêté.",
    "confondre": [
     [
      "CAVAC et IVAC",
      "Le CAVAC écoute et accompagne. L’IVAC étudie la demande et peut verser de l’argent."
     ],
     [
      "Plainte à la police et demande à l’IVAC",
      "Ce sont deux démarches. On peut faire l’une sans l’autre."
     ],
     [
      "Aucune limite et accusation",
      "On peut dénoncer un crime à la police en tout temps. Mais pour certains crimes, le procureur a seulement 12 mois pour accuser quelqu’un. Mieux vaut parler tôt."
     ],
     [
      "Un crime au travail",
      "Il faut avertir son employeur et s’adresser à la CNESST."
     ]
    ],
    "mots": [
     [
      "CAVAC",
      "Un centre d’aide aux victimes d’actes criminels. Il y en a dans toutes les régions."
     ],
     [
      "IVAC",
      "Le régime du Québec qui indemnise les victimes de crimes contre la personne."
     ],
     [
      "Procureur",
      "L’avocat de l’État. Il décide si une personne est accusée."
     ]
    ]
   },
   "verifie": "2026-12-27",
   "sources": [
    "victimes-aides",
    "victimes-plainte",
    "victimes-police",
    "victimes-ressources",
    "victimes-droits",
    "ivac-explique",
    "aide-agression",
    "violence-conjugale-aide"
   ]
  },
  {
   "id": "protecteur-du-citoyen",
   "nom": "Protecteur du citoyen",
   "ligne": 5,
   "motsCles": "ombudsman plainte ministère service public retard Revenu Québec CHSLD RAMQ SAAQ CNESST signalement hôpital CLSC",
   "pourquoi": "Quand un service public répond mal, une instance indépendante peut enquêter.",
   "question": "Et si le ministère ne répond pas ?",
   "definition": "Un ombudsman impartial et indépendant qui enquête sur les services publics du Québec et recommande des corrections.",
   "x": 1540,
   "y": 130,
   "cote": "b",
   "points": [
    "Il ne s’occupe ni du fédéral, ni des municipalités, ni des écoles, ni des entreprises privées.",
    "En santé, on passe d’abord par le commissaire aux plaintes. Le Protecteur vient en deuxième.",
    "Pas besoin d’être citoyen canadien pour lui demander de l’aide."
   ],
   "reperes": {
    "preuves": "Le numéro de dossier, les lettres et les dates d’appel.",
    "delai": "En général, un an pour un ministère ou un organisme. En santé, deux ans après la réponse du commissaire.",
    "contact": "Le Protecteur du citoyen : 1 800 463-5070.",
    "cout": "Gratuit et confidentiel."
   },
   "complet": {
    "etapes": [
     "Rassembler ses papiers : numéro de dossier, lettres, dates d’appel.",
     "En santé, écrire d’abord au commissaire aux plaintes. Après 45 jours sans réponse, ou si la réponse ne convient pas, aller au Protecteur.",
     "Appeler le 1 800 463-5070 ou remplir le formulaire en ligne. Un proche peut le faire pour nous, avec notre accord.",
     "Recevoir une première réponse, en 2 jours ouvrables.",
     "Lire les conclusions. Le Protecteur les explique, que la plainte soit fondée ou non."
    ],
    "schemas": [
     {
      "type": "colonnes",
      "titre": "Peut-il m’aider ?",
      "colonnes": [
       {
        "titre": "Oui",
        "lignes": [
         [
          "Un ministère du Québec",
          "Par exemple, celui de la Famille"
         ],
         [
          "Un organisme public",
          "Revenu Québec, RAMQ, SAAQ, CNESST"
         ],
         [
          "La santé",
          "Hôpital, CLSC, CHSLD : après le commissaire"
         ]
        ]
       },
       {
        "titre": "Non",
        "lignes": [
         [
          "Le fédéral",
          "Par exemple, l’assurance-emploi"
         ],
         [
          "Une ville",
          "Les municipalités sont exclues"
         ],
         [
          "Une école, un cégep, une université",
          "L’école a sa propre démarche"
         ],
         [
          "Hydro-Québec, un commerce",
          "Les entreprises sont exclues"
         ],
         [
          "Un jugement",
          "Il ne peut pas changer une décision d’un tribunal"
         ]
        ]
       }
      ]
     },
     {
      "type": "tableau",
      "titre": "Combien de temps ?",
      "colonnes": [
       "L’étape",
       "Le délai"
      ],
      "lignes": [
       [
        "Première réponse",
        "2 jours ouvrables"
       ],
       [
        "Plainte sur un ministère ou un organisme",
        "10 jours ouvrables, en moyenne"
       ],
       [
        "Plainte en santé",
        "60 jours ouvrables, en moyenne"
       ]
      ]
     }
    ],
    "exemple": "Karim attend une réponse d’un organisme public depuis cinq mois. Il a appelé trois fois et noté les dates. Il téléphone au Protecteur du citoyen. Une personne vérifie son dossier et parle à l’organisme. Une erreur avait bloqué la demande. L’organisme la corrige et répond à Karim.",
    "confondre": [
     [
      "Plainte et signalement",
      "On porte plainte pour soi ou pour un proche. On fait un signalement comme témoin. En santé, un signalement va directement au Protecteur, et on peut taire son nom."
     ],
     [
      "Recommander et obliger",
      "Le Protecteur ne peut pas forcer un service public à agir. Mais ses recommandations sont suivies dans plus de 97 % des cas."
     ],
     [
      "Protecteur du citoyen et avocat",
      "Le Protecteur ne prend pas parti pour nous. Il est indépendant et vérifie les deux versions."
     ]
    ],
    "mots": [
     [
      "Ombudsman",
      "Une personne indépendante qui examine les plaintes contre une institution."
     ],
     [
      "Recommandation",
      "Un changement que l’on conseille fortement, sans pouvoir l’imposer."
     ],
     [
      "Jour ouvrable",
      "Un jour de semaine. Le samedi, le dimanche et les jours fériés ne comptent pas."
     ]
    ]
   },
   "verifie": "2026-12-27",
   "sources": [
    "protecteur",
    "protecteur-faq",
    "protecteur-sante",
    "protecteur-ministeres",
    "protecteur-traitement"
   ]
  },
  {
   "id": "acces-information",
   "nom": "Accès à l’information",
   "ligne": 5,
   "motsCles": "document public demande ministère ville municipalité CAI dossier personnel rectification refus caviardé contrat",
   "pourquoi": "Ce qui se décide au loin laisse des documents, et on peut les demander.",
   "question": "Puis-je voir un document du gouvernement ?",
   "definition": "Oui, en général. Un organisme public doit montrer ses documents aux personnes qui le demandent. On peut aussi demander les renseignements qu’il détient sur soi, et les faire corriger.",
   "x": 1330,
   "y": 300,
   "cote": "d",
   "points": [
    "Mieux vaut écrire. Après une demande faite à l’oral, on ne peut pas contester un refus.",
    "Les ministères, les villes, les écoles et les hôpitaux sont visés. Certains documents peuvent être refusés, par exemple pour la sécurité publique.",
    "En cas de refus ou de silence, on peut demander une révision à la Commission d’accès à l’information."
   ],
   "reperes": {
    "preuves": "Une copie de la demande, sa date d’envoi et la réponse reçue.",
    "delai": "L’organisme a 20 jours pour répondre, plus 10 au besoin. Pour demander une révision : 30 jours.",
    "contact": "Le responsable de l’accès de l’organisme.",
    "cout": "La demande est gratuite, en principe. Des copies peuvent être facturées, mais on doit d’abord dire un prix approximatif."
   },
   "complet": {
    "etapes": [
     "Chercher sur le site de l’organisme. Le document y est peut-être déjà.",
     "Trouver le responsable de l’accès. La Commission publie la liste sur son site.",
     "Lui écrire. Nommer le document, ou le décrire assez pour qu’on le trouve.",
     "Noter la date. L’organisme doit répondre en 20 jours, ou avertir qu’il en prend 10 de plus.",
     "En cas de refus ou de silence, demander une révision dans les 30 jours."
    ],
    "schemas": [
     {
      "type": "tableau",
      "titre": "Que demander, et comment ?",
      "colonnes": [
       "Je veux",
       "La demande"
      ],
      "lignes": [
       [
        "Un document public",
        "Par écrit, de préférence"
       ],
       [
        "Mes propres renseignements",
        "Par écrit, avec de quoi m’identifier"
       ],
       [
        "Corriger une erreur dans mon dossier",
        "Par écrit, avec la correction voulue"
       ],
       [
        "Le dossier d’une personne décédée",
        "Par écrit, avec une preuve de mon lien, par exemple comme liquidateur"
       ]
      ]
     },
     {
      "type": "etapes",
      "titre": "Après un refus",
      "etapes": [
       [
        "Je demande une révision",
        "Avec le formulaire de la Commission, dans les 30 jours."
       ],
       [
        "On m’offre une médiation",
        "Elle est libre et confidentielle. Elle se fait surtout par téléphone."
       ],
       [
        "Sans entente, un juge administratif décide",
        "Il peut ordonner à l’organisme de donner le document, en tout ou en partie."
       ]
      ]
     }
    ],
    "exemple": "Léa veut lire le contrat de déneigement de sa ville. Elle écrit au responsable de l’accès, qui reçoit sa lettre le 3 mars. La ville a jusqu’au 23 mars pour répondre. Le 20 mars, Léa reçoit le contrat. Quelques lignes sont cachées, avec une explication.",
    "confondre": [
     [
      "Document et renseignement",
      "On peut demander un document qui existe, sur papier ou à l’ordinateur. On ne peut pas exiger qu’on nous raconte une réunion."
     ],
     [
      "Refus et silence",
      "Après le délai, le silence compte comme un refus. On peut alors demander une révision."
     ],
     [
      "Mon dossier et celui d’un autre",
      "On a accès à ses propres renseignements. En général, on n’a pas accès à ceux des autres."
     ],
     [
      "Organisme public et entreprise",
      "Une entreprise doit aussi montrer les renseignements qu’elle a sur nous. Elle a 30 jours pour répondre."
     ]
    ],
    "mots": [
     [
      "Organisme public",
      "Un service qui relève de l’État, d’une ville, d’une école ou du réseau de la santé."
     ],
     [
      "Responsable de l’accès",
      "La personne qui reçoit les demandes de documents dans un organisme."
     ],
     [
      "Caviarder",
      "Cacher des mots dans un document avant de le donner."
     ]
    ]
   },
   "verifie": "2026-12-27",
   "sources": [
    "acces-information",
    "cai-demande",
    "cai-revision",
    "cai-mediation",
    "cai-organismes",
    "cai-droits"
   ]
  },
  {
   "id": "plainte-ecole",
   "nom": "Plainte à l’école",
   "ligne": 5,
   "motsCles": "protecteur de l’élève intimidation violence centre de services scolaire direction parent école privée représailles",
   "pourquoi": "La première étape se passe à l’école, avec la personne concernée ou son supérieur.",
   "question": "À qui dire que ça ne va pas ?",
   "definition": "Un élève ou son parent peut porter plainte sur les services reçus, ou qui auraient dû l’être. La démarche a trois étapes, au public comme au privé.",
   "x": 1330,
   "y": 480,
   "cote": "d",
   "points": [
    "Violence à caractère sexuel : on peut aller tout de suite au Protecteur national de l’élève, au 1 833 420-5233. C’est traité en urgence.",
    "Pour le reste, on commence à l’école, avec la personne concernée ou son supérieur.",
    "Les représailles contre une personne qui porte plainte sont interdites."
   ],
   "reperes": {
    "preuves": "Une plainte écrite, de préférence, et des notes sur les dates et les réponses.",
    "delai": "Première étape : 10 jours ouvrables. Deuxième : 15 jours ouvrables. Sans réponse à temps, on peut passer à l’étape suivante.",
    "contact": "Le Protecteur national de l’élève, par téléphone ou texto : 1 833 420-5233.",
    "cout": null
   },
   "complet": {
    "etapes": [
     "Écrire ce qui s’est passé : les faits, les dates, les personnes, et ce qu’on demande.",
     "Envoyer la plainte à la personne concernée ou à son supérieur.",
     "Compter 10 jours ouvrables. Garder la réponse, ou noter qu’il n’y en a pas.",
     "Écrire au responsable du traitement des plaintes. Son nom est sur le site du centre de services scolaire ou de l’école privée.",
     "Si ça ne règle rien, joindre le Protecteur national de l’élève. Son équipe peut aider à formuler la plainte."
    ],
    "schemas": [
     {
      "type": "etapes",
      "titre": "Les trois étapes",
      "etapes": [
       [
        "La personne concernée ou son supérieur",
        "Réponse en 10 jours ouvrables."
       ],
       [
        "Le responsable des plaintes",
        "Réponse écrite en 15 jours ouvrables."
       ],
       [
        "Le protecteur régional de l’élève",
        "Il a 20 jours ouvrables pour enquêter et conclure."
       ]
      ],
      "note": "Après les conclusions, l’école a 10 jours ouvrables pour dire ce qu’elle va faire."
     },
     {
      "type": "tableau",
      "titre": "Par où commencer ?",
      "colonnes": [
       "La situation",
       "Où aller d’abord"
      ],
      "lignes": [
       [
        "Un service qui manque ou qui va mal",
        "La personne concernée ou son supérieur"
       ],
       [
        "De l’intimidation ou de la violence",
        "Le responsable du plan de lutte de l’école. Toute personne peut signaler"
       ],
       [
        "Une violence à caractère sexuel",
        "Directement au Protecteur national de l’élève. Toute personne peut signaler"
       ]
      ]
     }
    ],
    "exemple": "Le fils de Nadia devait avoir de l’aide en lecture chaque semaine. Rien n’a commencé. Nadia écrit à la direction le 1er octobre. Trois semaines plus tard, elle n’a pas de réponse, et les 10 jours ouvrables sont passés. Elle écrit au responsable des plaintes. Il lui répond par écrit, et l’aide commence.",
    "confondre": [
     [
      "Protecteur de l’élève et Protecteur du citoyen",
      "Le premier s’occupe des services scolaires. Le second ne traite pas les plaintes sur une école."
     ],
     [
      "Plainte et signalement",
      "La plainte vient de l’élève ou de son parent. Un signalement peut venir de toute personne, pour une violence ou de l’intimidation."
     ],
     [
      "Recommander et obliger",
      "Le protecteur recommande. L’école peut refuser, mais elle doit dire pourquoi."
     ]
    ],
    "mots": [
     [
      "Protecteur régional de l’élève",
      "La personne qui examine les plaintes scolaires dans une région."
     ],
     [
      "Plan de lutte",
      "Le document où l’école dit comment elle combat l’intimidation et la violence."
     ],
     [
      "Facilitation",
      "Une rencontre pour s’entendre, si tout le monde accepte par écrit."
     ]
    ]
   },
   "verifie": "2026-12-27",
   "sources": [
    "plainte-ecole"
   ]
  },
  {
   "id": "plainte-garderie",
   "nom": "Plainte sur une garderie",
   "ligne": 5,
   "motsCles": "CPE service de garde éducatrice expulsion sécurité ministère de la Famille milieu familial liste d’attente DPJ danger",
   "pourquoi": "On en parle d’abord avec le service de garde lui-même.",
   "question": "Que faire si quelque chose m’inquiète ?",
   "definition": "Toute personne peut porter plainte au ministère de la Famille et de la Jeunesse. Par exemple, pour la sécurité, une expulsion ou la gestion d’une liste d’attente.",
   "x": 1330,
   "y": 620,
   "cote": "d",
   "points": [
    "Un enfant est en danger ? Le 911, ou un signalement au DPJ, jour et nuit.",
    "Sinon, parler d’abord au service de garde peut suffire. Si l’inquiétude reste, on écrit au Ministère.",
    "Le Ministère s’engage à garder confidentielle l’identité de la personne qui se plaint."
   ],
   "reperes": {
    "preuves": "Les dates, les faits et les échanges avec le service de garde.",
    "delai": "Le Ministère fait un suivi en 45 jours ouvrables au maximum. Une révision se demande dans les 30 jours ouvrables.",
    "contact": "Le ministère de la Famille et de la Jeunesse : 1 855 336-8568.",
    "cout": null
   },
   "complet": {
    "etapes": [
     "Noter les faits : ce qu’on a vu ou entendu, avec les dates.",
     "Parler au service de garde et demander ce qui va changer.",
     "Si ça ne suffit pas, porter plainte par téléphone, en ligne ou par la poste. Le Ministère peut aider à formuler la plainte.",
     "Attendre le suivi, en 45 jours ouvrables au maximum.",
     "Si la réponse ne convient pas, demander une révision par courriel, dans les 30 jours ouvrables. Ensuite, on peut aller au Protecteur du citoyen."
    ],
    "schemas": [
     {
      "type": "tableau",
      "titre": "Qui reçoit ma plainte ?",
      "colonnes": [
       "La plainte porte sur",
       "À qui parler"
      ],
      "lignes": [
       [
        "Un CPE ou une garderie",
        "1 855 336-8568, au Ministère"
       ],
       [
        "Une garde en milieu familial",
        "Le bureau coordonnateur du territoire"
       ],
       [
        "Une garde qui semble illégale",
        "1 855 336-8568, au Ministère"
       ],
       [
        "Une décision du Ministère",
        "Le Ministère, puis le Protecteur du citoyen"
       ],
       [
        "Un enfant maltraité ou négligé",
        "Le DPJ de la région, jour et nuit"
       ]
      ]
     },
     {
      "type": "etapes",
      "titre": "Ce que fait le Ministère",
      "etapes": [
       [
        "Il classe la plainte",
        "Urgente, prioritaire ou normale."
       ],
       [
        "Il agit",
        "Par un appel, une visite d’inspection ou une enquête."
       ],
       [
        "Il fait un suivi",
        "Par téléphone ou par écrit."
       ]
      ],
      "note": "Dans un cas grave, les personnes visées peuvent être suspendues pendant l’enquête."
     }
    ],
    "exemple": "Hugo remarque que la barrière de la cour reste souvent ouverte à la garderie de sa fille. Il en parle à la direction, qui promet de la réparer. Deux semaines plus tard, rien n’a changé. Il appelle le Ministère et donne les dates. Une inspectrice visite la garderie. Hugo reçoit ensuite un suivi par téléphone.",
    "confondre": [
     [
      "Plainte et signalement au DPJ",
      "La plainte vise un service de garde. Le signalement vise un enfant dont la sécurité ou le développement est en danger."
     ],
     [
      "Plainte et commentaire",
      "Après une plainte, on reçoit un suivi. Après un commentaire, non."
     ],
     [
      "Bureau coordonnateur et Ministère",
      "Le bureau coordonnateur traite les plaintes sur la garde en milieu familial. Le Ministère traite les plaintes sur les CPE et les garderies."
     ]
    ],
    "mots": [
     [
      "Bureau coordonnateur",
      "L’organisme qui surveille les services de garde en milieu familial."
     ],
     [
      "CPE",
      "Centre de la petite enfance. Des parents forment la majorité de son conseil."
     ],
     [
      "DPJ",
      "Directeur de la protection de la jeunesse. Il protège les enfants de moins de 18 ans en difficulté ou en danger."
     ]
    ]
   },
   "verifie": "2026-12-27",
   "sources": [
    "plainte-garde",
    "dpj-signalement",
    "dpj-role"
   ]
  },
  {
   "id": "plainte-pharmacien",
   "nom": "Problème avec un pharmacien",
   "ligne": 5,
   "motsCles": "ordre des pharmaciens syndic enquête erreur médicament refus servir plainte hôpital argent remboursement",
   "pourquoi": "Le premier geste peut être d’en parler au comptoir.",
   "question": "Qui surveille les pharmaciens ?",
   "definition": "L’Ordre des pharmaciens protège le public. On peut lui faire un signalement, même anonyme, ou une demande d’enquête, avec suivi.",
   "x": 1540,
   "y": 740,
   "cote": "b",
   "points": [
    "Un pharmacien peut refuser de servir une personne pour un motif juste, mais jamais pour un motif de discrimination.",
    "Il doit alors s’assurer que la personne pourra être servie ailleurs.",
    "La démarche ne donne pas d’argent. Pour une compensation, il faut un autre recours."
   ],
   "reperes": {
    "preuves": "L’étiquette du médicament, le reçu, les dates et les échanges.",
    "delai": "Une enquête dure en moyenne 12 mois. Pour contester la décision du syndic : 30 jours.",
    "contact": "L’Ordre des pharmaciens du Québec : 1 800 363-0324.",
    "cout": null
   },
   "complet": {
    "etapes": [
     "Garder l’étiquette et le reçu. Noter la date et ce qui s’est passé.",
     "Parler au pharmacien. Souvent, ça règle le problème.",
     "Dans le doute, appeler l’Ordre : 1 800 363-0324. Il peut guider.",
     "Choisir : un signalement ou une demande d’enquête. Les deux se font avec le même formulaire en ligne.",
     "Si on n’est pas d’accord avec la décision, demander une révision dans les 30 jours."
    ],
    "schemas": [
     {
      "type": "tableau",
      "titre": "Signalement ou enquête ?",
      "colonnes": [
       "",
       "Un signalement",
       "Une demande d’enquête"
      ],
      "lignes": [
       [
        "Donner mon nom",
        "Pas obligatoire",
        "Obligatoire"
       ],
       [
        "Recevoir des nouvelles",
        "Non",
        "Oui"
       ],
       [
        "Ce que fait le syndic",
        "Il décide s’il doit agir",
        "Il ouvre une enquête si la demande est recevable"
       ]
      ]
     },
     {
      "type": "etapes",
      "titre": "Le temps d’une enquête",
      "etapes": [
       [
        "Quelques jours",
        "Une première réponse."
       ],
       [
        "90 jours",
        "Un suivi, après l’ouverture du dossier."
       ],
       [
        "Tous les 60 jours",
        "D’autres nouvelles, jusqu’à la fin."
       ],
       [
        "12 mois, en moyenne",
        "La décision."
       ]
      ]
     },
     {
      "type": "tableau",
      "titre": "D’autres chemins",
      "colonnes": [
       "Je veux",
       "Où aller"
      ],
      "lignes": [
       [
        "De l’argent, 15 000 $ ou moins",
        "Les petites créances"
       ],
       [
        "Me plaindre d’un pharmacien d’hôpital",
        "Le commissaire aux plaintes de l’établissement"
       ],
       [
        "Signaler un faux pharmacien",
        "L’Ordre des pharmaciens"
       ]
      ]
     }
    ],
    "exemple": "Simone rentre de la pharmacie et voit que la dose sur l’étiquette n’est pas la bonne. Elle appelle tout de suite. Le pharmacien corrige l’erreur. Un mois plus tard, la même erreur revient. Simone demande une enquête à l’Ordre et joint une photo des deux étiquettes.",
    "confondre": [
     [
      "Signalement anonyme et demande d’enquête",
      "Avec un signalement, on peut taire son nom, mais on ne reçoit pas de nouvelles. Pour une enquête, il faut se nommer."
     ],
     [
      "Demande d’enquête et plainte",
      "On demande une enquête au syndic. C’est lui qui décide s’il porte plainte. On peut aussi porter plainte soi-même, mais on pourrait payer des frais si elle est abusive ou mal fondée."
     ],
     [
      "Sanction et compensation",
      "L’Ordre peut punir un pharmacien. Il ne donne pas d’argent à la personne qui se plaint."
     ]
    ],
    "mots": [
     [
      "Syndic",
      "La personne qui enquête sur les membres d’un ordre professionnel."
     ],
     [
      "Ordre professionnel",
      "Un organisme qui surveille une profession pour protéger le public."
     ],
     [
      "Conseil de discipline",
      "Le groupe qui juge un professionnel et peut lui donner une sanction."
     ]
    ]
   },
   "verifie": "2026-12-27",
   "sources": [
    "opq-plainte",
    "opq-droits",
    "recours-ordres",
    "ordres-poursuites",
    "protecteur-sante"
   ]
  }
 ],
 "liens": [
  [
   "vice-cache",
   "petites-creances",
   "Les petites créances entendent les réclamations de 15 000 $ ou moins."
  ],
  [
   "petites-creances",
   "information-juridique",
   "Avant une démarche, un centre Info Justice offre un premier soutien gratuit."
  ],
  [
   "repondre-a-un-avis",
   "information-juridique",
   "Un doute sur un avis reçu ? Le premier soutien juridique est gratuit."
  ],
  [
   "information-juridique",
   "aide-juridique",
   "L’information est offerte à tous. Pour l’aide juridique, il faut être admissible."
  ],
  [
   "plainte-pharmacien",
   "discrimination",
   "Un pharmacien ne peut jamais refuser de servir quelqu’un pour un motif de discrimination."
  ],
  [
   "plainte-ecole",
   "protecteur-du-citoyen",
   "Pour l’école, la troisième étape est le protecteur régional de l’élève, pas le Protecteur du citoyen."
  ],
  [
   "acces-information",
   "protecteur-du-citoyen",
   "Pour un document refusé : la Commission d’accès à l’information. Pour un service public : le Protecteur du citoyen."
  ],
  [
   "plainte-garderie",
   "plainte-ecole",
   "La garderie relève du ministère de la Famille et de la Jeunesse. L’école a sa propre démarche, en trois étapes."
  ],
  [
   "violences-campus",
   "plainte-ecole",
   "À l’école, pour une violence à caractère sexuel, on peut aller directement au Protecteur national de l’élève.",
   1
  ],
  [
   "vendeur-itinerant",
   "petites-creances",
   "Si le commerçant ne rembourse pas, un litige de 15 000 $ ou moins peut aller aux petites créances.",
   1
  ],
  [
   "separation",
   "aide-juridique",
   "Une personne admissible peut recevoir de l’aide juridique, gratuitement ou avec une contribution.",
   1
  ],
  [
   "mandat-de-protection",
   "maltraitance",
   "Dans les deux cas, il s’agit de protéger une personne en situation de vulnérabilité.",
   1
  ],
  [
   "victimes-d-un-crime",
   "violences-campus",
   "La personne choisit sa démarche. Elle peut s’adresser à la police en tout temps.",
   1
  ],
  [
   "acces-information",
   "vie-privee",
   "On peut demander à un organisme public les renseignements qu’il détient sur soi, et les faire corriger.",
   1
  ],
  [
   "harcelement-au-travail",
   "discrimination",
   "La Charte interdit aussi la discrimination au travail.",
   1
  ],
  [
   "separation",
   "residence-familiale",
   "Après la fin d’une union parentale, la résidence familiale reste protégée pendant 120 jours."
  ],
  [
   "separation",
   "testament-et-succession",
   "Après une séparation, il est prudent de relire son testament et de le changer au besoin."
  ],
  [
   "testament-et-succession",
   "mandat-de-protection",
   "Le mandat sert pendant la vie, le testament après la mort. Un notaire peut préparer les deux."
  ],
  [
   "testament-et-succession",
   "residence-familiale",
   "Un conjoint en union parentale peut hériter sans testament. Un autre conjoint de fait, non."
  ],
  [
   "separation",
   "information-juridique",
   "Un centre Info Justice peut expliquer gratuitement les démarches de séparation."
  ],
  [
   "salaire-impaye",
   "petites-creances",
   "Un travailleur autonome n’est pas protégé par les normes du travail. Il peut réclamer son argent aux petites créances."
  ],
  [
   "salaire-impaye",
   "stagiaire",
   "Un stagiaire payé peut avoir les deux protections : la loi sur les stagiaires et les normes du travail."
  ],
  [
   "harcelement-au-travail",
   "stagiaire",
   "Un stagiaire a aussi droit à un milieu de stage sans harcèlement."
  ],
  [
   "harcelement-au-travail",
   "violences-campus",
   "Un étudiant en stage peut s’adresser à son établissement et à la CNESST."
  ],
  [
   "garanties",
   "petites-creances",
   "Si le commerçant refuse d’appliquer la garantie, les petites créances peuvent trancher."
  ],
  [
   "garanties",
   "vendeur-itinerant",
   "Une garantie vendue à votre porte avec le bien s’annule en même temps que lui."
  ],
  [
   "dettes-et-recouvrement",
   "repondre-a-un-avis",
   "Un avis du tribunal ou de l’huissier demande une réponse rapide."
  ],
  [
   "dettes-et-recouvrement",
   "information-juridique",
   "Un centre Info Justice peut expliquer gratuitement un papier du tribunal."
  ],
  [
   "vol-d-identite",
   "dettes-et-recouvrement",
   "Si une agence réclame une dette qui n’est pas la vôtre, dites-le-lui dès le premier contact."
  ],
  [
   "vie-privee",
   "violences-campus",
   "Si une image intime circule, un juge peut ordonner vite de la retirer."
  ],
  [
   "vie-privee",
   "vol-d-identite",
   "Donner seulement les renseignements nécessaires réduit les risques en cas de fuite."
  ],
  [
   "maltraitance",
   "discrimination",
   "Traiter une personne moins bien à cause de son âge peut être de la discrimination."
  ],
  [
   "victimes-d-un-crime",
   "vie-privee",
   "Le partage d’une image intime sans accord est un crime. La victime peut demander l’aide de l’IVAC."
  ],
  [
   "victimes-d-un-crime",
   "vol-d-identite",
   "L’IVAC ne couvre pas la fraude. Mais on peut la dénoncer à la police."
  ],
  [
   "victimes-d-un-crime",
   "aide-juridique",
   "Rebâtir offre 4 heures de conseils gratuits après une violence sexuelle ou conjugale, sans regarder le revenu."
  ],
  [
   "repondre-a-un-avis",
   "petites-creances",
   "Une personne poursuivie aux petites créances a 20 jours pour répondre."
  ],
  [
   "aide-juridique",
   "petites-creances",
   "Avec une attestation d’aide juridique, on ne paie pas les frais des petites créances."
  ],
  [
   "plainte-garderie",
   "protecteur-du-citoyen",
   "Si la révision du Ministère ne convient pas, on peut s’adresser au Protecteur du citoyen."
  ],
  [
   "plainte-pharmacien",
   "petites-creances",
   "L’Ordre ne donne pas d’argent. Pour réclamer 15 000 $ ou moins, on va aux petites créances."
  ],
  [
   "maltraitance",
   "protecteur-du-citoyen",
   "Un témoin inquiet pour une personne en CHSLD peut faire un signalement directement au Protecteur du citoyen."
  ]
 ]
};
