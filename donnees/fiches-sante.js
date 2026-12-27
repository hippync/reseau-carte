/* Santé : la suite de chaque fiche, affichée par « Tout lire ». Les sections s'affichent dans l'ordre des clés.
   La question et la définition sont dans sante.js. Après le signe =, tout est du JSON valide. */
((window.RESEAU ??= {}).fiches ??= {}).sante = {
 "prevention": {
  "role": "La prévention agit en amont. Une partie dépend de chacun. Une grande partie dépend de décisions collectives, comme la qualité de l’air, le logement ou l’école : c’est le travail de la santé publique.",
  "corps": [
   [
    "Le corps",
    "Bouger, manger varié, ne pas fumer et dormir assez réduisent le risque de nombreuses maladies chroniques."
   ],
   [
    "L’esprit",
    "Le sommeil, l’activité physique et les liens avec les autres protègent aussi le moral. Demander de l’aide tôt fait partie de la prévention."
   ]
  ],
  "schemas": [
   {
    "type": "etapes",
    "titre": "Trois moments pour agir",
    "sous": "La prévention ne s’arrête pas quand un problème apparaît.",
    "etapes": [
     [
      "Avant",
      "Éviter que le problème apparaisse : bouger, dormir, garder des liens, ne pas fumer, se faire vacciner"
     ],
     [
      "Tôt",
      "Repérer un problème avant qu’il s’aggrave : dépistage, écoute, soutien précoce"
     ],
     [
      "Après",
      "Éviter les complications et les rechutes : suivi, réadaptation, entourage"
     ]
    ]
   }
  ],
  "intervenants": [
   [
    "Vous et votre entourage",
    "Les gestes du quotidien et le soutien mutuel"
   ],
   [
    "Santé publique",
    "Surveille l’état de santé de la population et agit sur ses causes"
   ],
   [
    "Écoles, villes, employeurs",
    "Façonnent les milieux où l’on vit"
   ],
   [
    "Organismes communautaires",
    "Entraide, activités, prévention du suicide et des dépendances"
   ]
  ],
  "cas": "Une ville élargit ses trottoirs et ouvre un parc. Les gens marchent davantage et se croisent plus souvent : un gain pour le cœur et pour le moral, sans une seule consultation.",
  "confondre": [
   [
    "Prévention",
    "Agir avant qu’un problème apparaisse ou s’aggrave."
   ],
   [
    "Dépistage",
    "Chercher un problème qui n’a pas encore donné de signes."
   ],
   [
    "Diagnostic",
    "Nommer un problème. Seuls certains professionnels peuvent le faire."
   ]
  ],
  "mots": [
   [
    "Déterminants de la santé",
    "Ce qui influence la santé sans être une maladie : revenu, logement, éducation, environnement, liens sociaux."
   ],
   [
    "Santé publique",
    "La branche du réseau qui s’occupe de la santé de toute la population plutôt que d’une personne à la fois."
   ],
   [
    "Maladie chronique",
    "Une maladie qui dure longtemps et demande un suivi, comme le diabète, l’hypertension ou certaines dépressions."
   ]
  ]
 },
 "depistage": {
  "role": "Le dépistage cherche un problème avant ses premiers signes. La vaccination prépare le corps à se défendre. Des programmes publics définissent à qui ils s’adressent.",
  "corps": [
   [
    "Le corps",
    "Programmes et tests pour les cancers du sein, du col de l’utérus, du côlon et du poumon, ITSS, dépistage chez les nouveau-nés."
   ],
   [
    "L’esprit",
    "Il n’existe pas de programme d’invitation équivalent en santé mentale. Le repérage se fait en consultation, à l’école ou en appelant le 811, option 2."
   ]
  ],
  "schemas": [
   {
    "type": "etapes",
    "titre": "Le chemin d’un dépistage",
    "sous": "L’exemple du Programme québécois de dépistage du cancer du sein.",
    "etapes": [
     [
      "Être visé",
      "Femmes de 50 à 74 ans assurées par le régime public"
     ],
     [
      "Recevoir une invitation",
      "Une mammographie de dépistage tous les deux ans"
     ],
     [
      "Passer l’examen",
      "Gratuit dans un centre désigné par le programme"
     ],
     [
      "Connaître le résultat",
      "S’il faut vérifier davantage, d’autres examens sont proposés"
     ]
    ]
   }
  ],
  "intervenants": [
   [
    "Médecin, IPS ou pharmacien",
    "Discutent de l’utilité d’un test ou d’un vaccin pour vous"
   ],
   [
    "Points de service locaux et CLSC",
    "Vaccins, prélèvements et certains dépistages"
   ],
   [
    "Centres désignés",
    "Font les mammographies du programme"
   ],
   [
    "Santé publique",
    "Définit les programmes et le calendrier de vaccination"
   ]
  ],
  "cas": "Une femme de 52 ans se sent en pleine forme et reçoit une lettre du programme de dépistage du cancer du sein. Elle lit les avantages et les inconvénients, puis décide si elle prend rendez-vous.",
  "confondre": [
   [
    "Test de dépistage",
    "Fait sans symptôme. Il indique un risque, pas une maladie."
   ],
   [
    "Test diagnostique",
    "Fait pour confirmer ou écarter une maladie."
   ]
  ],
  "mots": [
   [
    "PQDCS",
    "Programme québécois de dépistage du cancer du sein : une mammographie tous les deux ans, de 50 à 74 ans."
   ],
   [
    "Calendrier de vaccination",
    "La liste des vaccins recommandés selon l’âge et la situation."
   ],
   [
    "Clic Santé",
    "Le site officiel pour prendre un rendez-vous de vaccination, de prélèvement ou de dépistage."
   ]
  ]
 },
 "info-811": {
  "chapitres": [
   {
    "titre": "Choisir la bonne option",
    "sous": "Un numéro, trois portes",
    "texte": [
     "Le 811 écoute, conseille et dirige vers la bonne porte. Vous pouvez appeler pour vous ou pour un proche."
    ],
    "schemas": [
     {
      "type": "tableau",
      "titre": "Quelle option ?",
      "colonnes": [
       "Votre situation",
       "Option"
      ],
      "lignes": [
       [
        "Mon enfant fait de la fièvre",
        "1"
       ],
       [
        "J’hésite à aller à l’urgence",
        "1"
       ],
       [
        "Je n’arrive plus à gérer mon stress",
        "2"
       ],
       [
        "Je m’inquiète pour un proche",
        "2"
       ],
       [
        "J’ai besoin d’un rendez-vous et je n’ai pas de médecin de famille",
        "3"
       ]
      ]
     }
    ],
    "avantages": [
     "C’est gratuit et confidentiel.",
     "On vous répond aussi en anglais.",
     "Un service de relais aide les personnes malentendantes."
    ],
    "pieges": [
     [
      "Appeler le 811 pour un danger immédiat",
      "Douleur à la poitrine, difficulté à respirer, menace : composez le 911."
     ]
    ],
    "dabord": true
   },
   {
    "titre": "Option 1 : Info-Santé",
    "sous": "Parler à une infirmière ou à un infirmier",
    "texte": [
     "Le personnel infirmier pose des questions, évalue l’urgence et dit quoi faire à la maison. Il peut aussi vous indiquer où consulter."
    ],
    "faire": [
     [
      "Préparer son appel",
      "Notez les symptômes, depuis quand, la température et les médicaments pris."
     ],
     [
      "Gagner du temps en ligne",
      "Au 811.sante.quebec, décrivez la situation. On vous rappelle dès que possible."
     ],
     [
      "Rester près de la personne malade",
      "On pourrait vous demander de vérifier quelque chose."
     ],
     [
      "Noter les consignes",
      "Écrivez surtout les signes qui obligent à consulter."
     ]
    ],
    "avantages": [
     "L’appel dure en moyenne de 12 à 16 minutes.",
     "Il évite souvent un déplacement inutile."
    ],
    "pieges": [
     [
      "Oublier de rappeler",
      "Si l’état change, rappelez ou allez à l’urgence."
     ],
     [
      "Cacher une information",
      "L’alcool, une drogue ou un oubli de médicament peuvent tout changer. L’appel est confidentiel."
     ]
    ],
    "liens": [
     [
      "S:urgence",
      "Les signes qui demandent l’urgence."
     ]
    ]
   },
   {
    "titre": "Option 2 : Info-Social",
    "sous": "Quand c’est le moral, la famille ou la vie qui va mal",
    "texte": [
     "Une personne formée en intervention psychosociale vous écoute. Il n’est pas nécessaire d’être en crise pour appeler."
    ],
    "faire": [
     [
      "Dire simplement ce qui se passe",
      "« Je ne vais pas bien » suffit pour commencer."
     ],
     [
      "Demander de l’aide pour un proche",
      "Vous pouvez appeler même si la personne refuse."
     ],
     [
      "Demander une ressource près de chez soi",
      "Un organisme, un CLSC ou un hébergement de crise."
     ]
    ],
    "avantages": [
     "En situation de crise, une personne peut parfois se déplacer jusqu’à vous.",
     "Vous n’êtes pas obligé de donner votre nom."
    ],
    "pieges": [
     [
      "Attendre d’être à bout",
      "Appelez dès que ça pèse. C’est plus facile d’agir tôt."
     ],
     [
      "Appeler de l’extérieur du Québec",
      "Le service ne fonctionne pas hors du Québec. Il n’est pas offert non plus au Nunavik et dans les Terres-Cries-de-la-Baie-James."
     ]
    ],
    "liens": [
     [
      "S:sante-mentale",
      "Tous les chemins pour trouver de l’aide."
     ]
    ]
   },
   {
    "titre": "Option 3 : pas de médecin de famille",
    "sous": "Le Guichet d’accès à la première ligne (GAP)",
    "texte": [
     "Cette option est pour les personnes sans médecin de famille ni infirmière praticienne spécialisée (IPS)."
    ],
    "schemas": [
     {
      "type": "etapes",
      "titre": "Ce qui se passe",
      "etapes": [
       [
        "Faire la demande",
        "En ligne, ou au 811, option 3"
       ],
       [
        "Attendre le rappel",
        "Une personne du GAP vous appelle, selon l’horaire de votre région"
       ],
       [
        "Expliquer son besoin",
        "La personne du GAP évalue la situation"
       ],
       [
        "Être dirigé",
        "Pharmacie, soins à la maison, ou rendez-vous si c’est nécessaire"
       ]
      ]
     }
    ],
    "pieges": [
     [
      "Manquer l’appel",
      "Le GAP essaie jusqu’à trois fois. Gardez votre téléphone près de vous."
     ],
     [
      "Garder un rendez-vous inutile",
      "Annulez-le sur Rendez-vous santé Québec. Il servira à quelqu’un d’autre."
     ],
     [
      "Utiliser le GAP pour une urgence",
      "Allez à l’urgence ou composez le 911."
     ]
    ],
    "liens": [
     [
      "S:gap",
      "Tout sur le GAP."
     ],
     [
      "S:medecin",
      "S’inscrire pour avoir un médecin de famille."
     ]
    ],
    "dabord": true
   },
   {
    "titre": "Un exemple d’appel",
    "sous": "Il est 2 h du matin",
    "texte": [
     "Votre fille de 4 ans se réveille avec de la fièvre. Vous composez le 811, option 1."
    ],
    "schemas": [
     {
      "type": "etapes",
      "titre": "L’appel, étape par étape",
      "sous": "Exemple inventé.",
      "etapes": [
       [
        "L’infirmière demande",
        "L’âge, la température, les autres signes, si elle boit"
       ],
       [
        "Vous répondez",
        "38,8 °C, elle boit un peu, elle répond bien"
       ],
       [
        "L’infirmière conseille",
        "La faire boire, la surveiller, quel médicament est possible"
       ],
       [
        "Elle vous dit quand agir",
        "Les signes qui demandent d’aller à l’urgence"
       ]
      ]
     }
    ]
   },
   {
    "titre": "Quel numéro composer ?",
    "sous": "911, 811, 211, 311 et 511",
    "schemas": [
     {
      "type": "tableau",
      "titre": "Cinq numéros courts",
      "colonnes": [
       "Numéro",
       "Pour quoi",
       "Exemple"
      ],
      "lignes": [
       [
        "911",
        "Un danger immédiat",
        "Accident grave, personne inconsciente, incendie"
       ],
       [
        "811",
        "La santé et le soutien social",
        "Fièvre, stress, doute"
       ],
       [
        "211",
        "Un organisme près de chez soi",
        "Aide alimentaire, hébergement temporaire"
       ],
       [
        "311",
        "Un service de la ville",
        "Nid-de-poule, bris d’aqueduc"
       ],
       [
        "511",
        "L’état des routes",
        "Fermeture, animal près de la route"
       ]
      ],
      "note": "Le 211 est offert dans certaines régions seulement."
     }
    ],
    "liens": [
     [
      "F:perte-de-revenu",
      "Trouver de l’aide pour manger ou payer l’essentiel."
     ]
    ]
   },
   {
    "titre": "Si ça ne fonctionne pas",
    "sous": "Pas de réponse, pas de solution",
    "faire": [
     [
      "Vérifier le téléphone",
      "Le 811 demande une ligne fixe du Québec ou un cellulaire avec un numéro du Québec."
     ],
     [
      "Appeler son fournisseur",
      "Si composer le 811 ne donne rien."
     ],
     [
      "Demander au pharmacien",
      "Il peut répondre à plusieurs questions de santé."
     ],
     [
      "Aller au CLSC",
      "L’accueil psychosocial aide sans référence."
     ]
    ]
   },
   {
    "titre": "Où trouver de l’aide",
    "sous": "Les numéros à garder",
    "paires": [
     [
      "811",
      "Santé, soutien social, ou accès à un rendez-vous."
     ],
     [
      "911",
      "Danger immédiat."
     ],
     [
      "1 866 APPELLE (277‑3553)",
      "Prévention du suicide, jour et nuit. Texto : 535353."
     ],
     [
      "811.sante.quebec",
      "Pour préparer son appel à l’option 1 en ligne."
     ]
    ]
   }
  ],
  "mots": [
   [
    "Info-Santé",
    "811, option 1 : conseils d’une infirmière ou d’un infirmier, 24 heures sur 24."
   ],
   [
    "Info-Social",
    "811, option 2 : conseils psychosociaux et en santé mentale, 24 heures sur 24."
   ],
   [
    "GAP",
    "Guichet d’accès à la première ligne : le service pour les personnes sans médecin de famille ni IPS."
   ],
   [
    "IPS",
    "Infirmière praticienne spécialisée : elle peut évaluer, prescrire et suivre des patients."
   ],
   [
    "Psychosocial",
    "Ce qui touche les émotions, les relations et les conditions de vie."
   ],
   [
    "Ligne de prévention du suicide",
    "1 866 APPELLE (277‑3553), texto au 535353 ou clavardage à suicide.ca, en tout temps."
   ]
  ]
 },
 "carte-soleil": {
  "chapitres": [
   {
    "titre": "À quoi elle sert",
    "sous": "Se faire soigner sans payer",
    "texte": [
     "La carte prouve que vous êtes couvert par l’assurance maladie du Québec. C’est la Régie de l’assurance maladie du Québec (RAMQ) qui la donne."
    ],
    "avantages": [
     "Voir un médecin ou un psychiatre qui participe au régime, sans payer.",
     "Être soigné à l’hôpital, sans payer les soins couverts.",
     "Prendre rendez-vous en ligne avec Rendez-vous santé Québec."
    ],
    "faire": [
     [
      "L’avoir sur soi",
      "Une urgence ne prévient pas."
     ],
     [
      "La montrer à l’accueil",
      "À chaque visite, même si on vous connaît déjà."
     ],
     [
      "Vérifier la date de fin",
      "Mettez un rappel quelques mois avant."
     ]
    ],
    "pieges": [
     [
      "La prêter",
      "Elle est personnelle. Votre dossier pourrait contenir les soins d’une autre personne."
     ],
     [
      "Croire que tout est couvert",
      "Le dentiste, les lunettes et le psychologue au privé ont leurs propres règles."
     ]
    ]
   },
   {
    "titre": "J’arrive au Québec",
    "sous": "S’inscrire et tenir pendant l’attente",
    "texte": [
     "Chaque membre de la famille doit s’inscrire et recevoir sa carte. En général, les soins ne sont pas couverts pendant les trois premiers mois."
    ],
    "faire": [
     [
      "S’inscrire dès l’arrivée",
      "Préparez les preuves d’identité, de statut et d’adresse."
     ],
     [
      "Prendre une assurance privée",
      "Elle paie les soins imprévus pendant l’attente."
     ],
     [
      "Vérifier son pays d’origine",
      "Avec certains pays, une entente permet d’être couvert dès l’arrivée. Il faut une preuve d’assurance de ce pays."
     ],
     [
      "Demander pour les enfants",
      "L’attente ne vise pas les moins de 18 ans."
     ]
    ],
    "pieges": [
     [
      "Attendre d’être malade pour s’inscrire",
      "L’attente commence seulement avec l’inscription."
     ],
     [
      "Se priver de soins urgents",
      "En cas de danger, allez à l’urgence. Une facture peut suivre, d’où l’assurance privée."
     ],
     [
      "Oublier les situations protégées",
      "Certains soins, par exemple liés à une grossesse ou à une violence, peuvent être couverts pendant l’attente. Demandez à la RAMQ."
     ]
    ],
    "schemas": [
     {
      "type": "etapes",
      "titre": "De l’arrivée à la première visite",
      "etapes": [
       [
        "S’inscrire",
        "Faire sa demande à la RAMQ"
       ],
       [
        "Attendre, dans certains cas",
        "Jusqu’à trois mois, avec une assurance privée"
       ],
       [
        "Recevoir sa carte",
        "Une par personne"
       ],
       [
        "Chercher un médecin",
        "S’inscrire au guichet d’accès"
       ]
      ]
     }
    ],
    "liens": [
     [
      "S:medecin",
      "Trouver un médecin de famille."
     ],
     [
      "E:francisation",
      "Apprendre le français gratuitement."
     ]
    ]
   },
   {
    "titre": "Renouveler sa carte",
    "sous": "Avant la date de fin",
    "faire": [
     [
      "Surveiller le courrier",
      "L’avis arrive environ trois mois avant la fin."
     ],
     [
      "Répondre tout de suite",
      "Suivez les consignes de l’avis, en ligne ou sur papier."
     ],
     [
      "Appeler si rien n’arrive",
      "La RAMQ peut vous dire quoi faire."
     ],
     [
      "Donner sa nouvelle adresse",
      "Sinon, l’avis part au mauvais endroit."
     ]
    ],
    "pieges": [
     [
      "Laisser passer la date",
      "Une carte expirée depuis plus de six mois peut demander plus de démarches et des frais."
     ],
     [
      "Croire qu’on ne peut plus prendre rendez-vous",
      "Rendez-vous santé Québec accepte une carte expirée. Il faut la renouveler avant la visite."
     ]
    ],
    "liens": [
     [
      "L:demenager",
      "Changer son adresse partout, en une fois."
     ]
    ]
   },
   {
    "titre": "Carte perdue, volée ou abîmée",
    "sous": "La remplacer vite",
    "faire": [
     [
      "Demander une nouvelle carte",
      "En ligne ou par la poste, auprès de la RAMQ."
     ],
     [
      "Demander les frais",
      "Des frais peuvent s’appliquer, avec des exceptions, par exemple à 65 ans et plus."
     ],
     [
      "Prévenir son prochain rendez-vous",
      "Demandez à la clinique comment faire sans la carte."
     ],
     [
      "Surveiller son dossier",
      "Si elle a été volée, regardez s’il y a des soins que vous n’avez pas reçus."
     ]
    ],
    "pieges": [
     [
      "La remplacer sans signaler le vol",
      "Votre identité peut servir à quelqu’un d’autre."
     ]
    ],
    "liens": [
     [
      "D:vol-d-identite",
      "Quelqu’un utilise mes papiers."
     ],
     [
      "S:dossier",
      "Voir son dossier en ligne."
     ]
    ]
   },
   {
    "titre": "Je n’ai pas ma carte aujourd’hui",
    "sous": "Se faire soigner quand même",
    "texte": [
     "Sans carte valide, on peut vous demander de payer. Si vous êtes couvert, vous pouvez ensuite demander un remboursement."
    ],
    "faire": [
     [
      "Le dire à l’accueil",
      "Demandez les choix possibles avant la visite."
     ],
     [
      "Garder tous les reçus",
      "Il faut le détail des soins et la preuve de paiement."
     ],
     [
      "Envoyer la demande à la RAMQ",
      "Utilisez son formulaire de remboursement."
     ]
    ],
    "pieges": [
     [
      "Ne pas aller à l’urgence",
      "En cas de danger, allez-y. La carte vient après."
     ],
     [
      "Ne pas être couvert du tout",
      "Une personne non assurée peut payer beaucoup plus : une surcharge de 200 % s’ajoute, sauf exception."
     ]
    ]
   },
   {
    "titre": "Couvert ou non ?",
    "sous": "Les grandes lignes",
    "schemas": [
     {
      "type": "tableau",
      "titre": "Ce que le régime public paie",
      "colonnes": [
       "Service",
       "Couverture publique"
      ],
      "lignes": [
       [
        "Médecin et psychiatre participants",
        "Oui"
       ],
       [
        "Hôpital, chirurgie nécessaire",
        "Oui"
       ],
       [
        "Psychologue",
        "Oui dans le réseau public, non au privé"
       ],
       [
        "Physiothérapie",
        "Oui dans le réseau public, non au privé"
       ],
       [
        "Dentiste",
        "Surtout les moins de 10 ans et certains prestataires d’aide financière"
       ],
       [
        "Examen de la vue",
        "Surtout les moins de 18 ans et les 65 ans et plus"
       ],
       [
        "Ambulance",
        "Non, une facture arrive, avec des exceptions"
       ]
      ],
      "note": "Des conditions s’appliquent. Vérifiez auprès de la RAMQ avant d’engager une dépense. Un régime fédéral de soins dentaires existe aussi, selon le revenu."
     }
    ],
    "faire": [
     [
      "Demander « Est-ce couvert ? »",
      "Posez la question avant le soin, pas après."
     ],
     [
      "Demander si le professionnel participe au régime",
      "Sinon, la RAMQ ne rembourse pas."
     ]
    ],
    "pieges": [
     [
      "Payer sans comprendre",
      "Demandez une facture détaillée et à quoi sert chaque montant."
     ]
    ],
    "liens": [
     [
      "S:public-prive",
      "Public ou privé : qui paie quoi."
     ]
    ],
    "dabord": true
   },
   {
    "titre": "Les médicaments, c’est une autre assurance",
    "sous": "La carte ne suffit pas",
    "texte": [
     "Au Québec, tout le monde doit avoir une assurance médicaments. Elle vient de l’employeur ou d’un ordre professionnel. Si vous n’y avez pas accès, c’est le régime public."
    ],
    "schemas": [
     {
      "type": "calcul",
      "titre": "Une ordonnance de 100 $ au régime public",
      "sous": "Pour le mois, de juillet 2026 à juin 2027.",
      "lignes": [
       [
        "21,25 $",
        "La franchise, payée en premier"
       ],
       [
        "23,63 $",
        "30 % des 78,75 $ qui restent"
       ],
       [
        "44,88 $",
        "Votre part"
       ]
      ],
      "note": "Le maximum est de 105,25 $ par mois. Une prime, jusqu’à 789 $ par année, se paie avec les impôts. Certaines personnes ne paient pas."
     }
    ],
    "pieges": [
     [
      "Refuser l’assurance de son employeur",
      "Si vous y avez accès, vous devez en général la prendre."
     ],
     [
      "Oublier de prévenir la RAMQ",
      "Un nouvel emploi ou une perte d’emploi peut changer votre régime."
     ]
    ],
    "liens": [
     [
      "S:medicaments",
      "Comment un médicament est remboursé."
     ],
     [
      "F:protection",
      "Comprendre ses assurances."
     ]
    ]
   },
   {
    "titre": "Voyager ou quitter le Québec",
    "sous": "Ne pas perdre sa couverture",
    "texte": [
     "Pour rester couvert, il faut en général être au Québec 183 jours ou plus dans l’année."
    ],
    "faire": [
     [
      "Appeler la RAMQ avant un long séjour",
      "Demandez si votre couverture sera maintenue pendant l’absence."
     ],
     [
      "Prendre une assurance voyage",
      "Hors du Québec, la RAMQ rembourse souvent une partie seulement."
     ],
     [
      "Emporter ses médicaments",
      "Ceux achetés hors du Québec ne sont en général pas couverts."
     ]
    ],
    "pieges": [
     [
      "Penser que le Canada, c’est pareil",
      "Même dans une autre province, la RAMQ peut rembourser une partie seulement."
     ],
     [
      "Partir avec une carte presque expirée",
      "Renouvelez-la avant le départ."
     ]
    ]
   },
   {
    "titre": "Où trouver de l’aide",
    "sous": "Selon la question",
    "paires": [
     [
      "La RAMQ",
      "1 800 561‑9749, pour la carte, l’inscription et les remboursements."
     ],
     [
      "Services Québec",
      "Pour changer son adresse et trouver le bon service."
     ],
     [
      "Le 811",
      "Pour une question de santé, pas pour la carte."
     ],
     [
      "Le commissaire aux plaintes",
      "Si un établissement ne respecte pas vos droits."
     ]
    ]
   }
  ],
  "mots": [
   [
    "Délai de carence",
    "La période d’attente, d’au plus trois mois, avant que certaines personnes soient couvertes."
   ],
   [
    "Service assuré",
    "Un service payé par le régime public quand il répond aux conditions prévues."
   ],
   [
    "Carte soleil",
    "Le surnom de la carte d’assurance maladie."
   ],
   [
    "RAMQ",
    "Régie de l’assurance maladie du Québec."
   ],
   [
    "Professionnel participant",
    "Un professionnel payé par la RAMQ pour les services couverts."
   ],
   [
    "Franchise",
    "Le premier montant à payer chaque mois pour ses médicaments."
   ],
   [
    "Prime",
    "Le montant payé chaque année pour être assuré."
   ]
  ]
 },
 "dossier": {
  "role": "Le dossier permet aux équipes de se comprendre et évite de tout répéter. Vous avez le droit de le consulter et d’en restreindre l’accès.",
  "corps": [
   [
    "Le corps",
    "Vous pouvez y lire vos analyses, vos rapports d’imagerie et la liste de vos médicaments."
   ],
   [
    "L’esprit",
    "Les notes en santé mentale sont confidentielles comme les autres. Vous pouvez demander qu’un intervenant précis n’y ait pas accès."
   ]
  ],
  "schemas": [
   {
    "type": "colonnes",
    "titre": "Des noms qui se ressemblent",
    "sous": "Certains outils vous sont destinés, d’autres servent aux équipes de soins.",
    "colonnes": [
     {
      "titre": "Pour vous",
      "lignes": [
       [
        "Carnet santé Québec",
        "Médicaments, prélèvements, imagerie, rendez-vous"
       ],
       [
        "Votre Santé",
        "Portail de Santé Québec, dont « Mon dossier santé » dans deux régions pilotes"
       ]
      ]
     },
     {
      "titre": "Pour les équipes",
      "lignes": [
       [
        "Dossier santé Québec (DSQ)",
        "Partage entre intervenants autorisés"
       ],
       [
        "Dossier santé numérique (DSN)",
        "Nouveau dossier unique, lancé le 9 mai 2026 dans deux régions"
       ]
      ]
     }
    ],
    "note": "Régions du DSN en décembre 2026 : Nord-de-l’Île-de-Montréal et Mauricie-et-Centre-du-Québec."
   }
  ],
  "intervenants": [
   [
    "Vous, dès 14 ans",
    "Consultez et décidez des restrictions"
   ],
   [
    "Équipes de soins autorisées",
    "Consultent ce qui est utile à vos soins"
   ],
   [
    "Archives de l’établissement",
    "Répondent aux demandes de copie du dossier"
   ]
  ],
  "cas": "La fille de votre voisine travaille à votre clinique. Vous pouvez demander par écrit qu’elle n’ait pas accès à un renseignement précis.",
  "confondre": [
   [
    "Consentir à un soin",
    "Accepter un examen ou un traitement."
   ],
   [
    "Autoriser l’accès au dossier",
    "Décider qui peut lire vos renseignements. Ce sont deux décisions différentes."
   ]
  ],
  "mots": [
   [
    "Carnet santé Québec",
    "Le service en ligne gratuit qui réunit vos informations de santé, accessible dès 14 ans."
   ],
   [
    "DSN",
    "Dossier santé numérique : un dossier unique pour les équipes, en déploiement graduel."
   ],
   [
    "Droit de restriction",
    "Le droit d’empêcher une personne ou une catégorie d’intervenants de voir certains renseignements."
   ]
  ]
 },
 "droits": {
  "role": "Un soin demande votre accord, donné librement et en connaissance de cause. Si vos droits ne sont pas respectés, un recours gratuit et confidentiel existe.",
  "corps": [
   [
    "Le corps",
    "Vous pouvez refuser une opération, demander un deuxième avis ou changer de professionnel."
   ],
   [
    "L’esprit",
    "Les mêmes droits s’appliquent. Garder une personne à l’hôpital contre son gré est une exception encadrée par la loi, en cas de danger pour elle-même ou pour autrui."
   ]
  ],
  "schemas": [
   {
    "type": "etapes",
    "titre": "Porter plainte, étape par étape",
    "sous": "Une démarche gratuite et confidentielle, ouverte aussi aux proches.",
    "etapes": [
     [
      "En parler",
      "À la personne concernée ou à la personne responsable du service, si vous vous sentez à l’aise"
     ],
     [
      "Écrire au commissaire",
      "Le commissaire aux plaintes et à la qualité des services de l’établissement"
     ],
     [
      "Se faire aider",
      "Un centre d’assistance et d’accompagnement aux plaintes (CAAP) ou le comité des usagers"
     ],
     [
      "Aller plus loin",
      "Le Protecteur du citoyen, si la réponse ne vous satisfait pas ou tarde plus de 45 jours"
     ]
    ],
    "note": "Une plainte contre un médecin est confiée au médecin examinateur de l’établissement. Le Protecteur du citoyen n’intervient pas dans ce cas."
   }
  ],
  "intervenants": [
   [
    "Commissaire aux plaintes",
    "Examine la plainte de façon indépendante"
   ],
   [
    "Comité des usagers",
    "Informe et défend les droits"
   ],
   [
    "CAAP",
    "Aide à rédiger et à suivre une plainte"
   ],
   [
    "Protecteur du citoyen",
    "Deuxième recours"
   ]
  ],
  "cas": "À 15 ans, une adolescente peut en général consentir seule aux soins que son état de santé demande, y compris en santé mentale.",
  "confondre": [
   [
    "Consentement éclairé",
    "Un oui donné après avoir compris le soin, ses effets et les autres choix."
   ],
   [
    "Directives médicales anticipées",
    "Des refus ou des accords écrits d’avance, au cas où vous deviendriez inapte."
   ]
  ],
  "mots": [
   [
    "Consentement libre et éclairé",
    "Un accord donné sans pression, après avoir reçu l’information utile."
   ],
   [
    "Commissaire aux plaintes",
    "La personne indépendante qui traite les plaintes dans chaque établissement."
   ],
   [
    "Garde en établissement",
    "Le maintien d’une personne à l’hôpital sans son accord, réservé aux situations de danger et encadré par la loi."
   ],
   [
    "Services en anglais",
    "Un droit des personnes d’expression anglaise, selon le programme d’accès de chaque région."
   ]
  ]
 },
 "medecin": {
  "role": "Il connaît votre histoire, traite les problèmes courants, suit les maladies chroniques et demande l’avis d’un spécialiste au besoin.",
  "corps": [
   [
    "Le corps",
    "Tension, diabète, douleurs, suivi de grossesse, renouvellements : il voit l’ensemble plutôt qu’un organe."
   ],
   [
    "L’esprit",
    "Il peut évaluer une dépression ou un trouble anxieux, proposer un traitement et diriger vers la psychothérapie ou la psychiatrie."
   ]
  ],
  "schemas": [
   {
    "type": "etapes",
    "titre": "S’inscrire auprès d’un médecin",
    "sous": "Par le Guichet d’accès à un médecin de famille (GAMF).",
    "etapes": [
     [
      "S’enregistrer",
      "En ligne, par le Carnet santé Québec ou par téléphone, avec une carte d’assurance maladie valide"
     ],
     [
      "Recevoir une priorité",
      "Elle dépend de votre état de santé, pas seulement de l’ordre d’arrivée"
     ],
     [
      "Garder ses coordonnées à jour",
      "Sans réponse de votre part, la demande peut être suspendue"
     ],
     [
      "Être attribué",
      "À un médecin, à une IPS ou à un groupe de médecins"
     ]
    ],
    "note": "Le délai ne peut pas être prévu avec précision. En attendant, le GAP répond aux besoins ponctuels."
   }
  ],
  "intervenants": [
   [
    "Médecin de famille",
    "Diagnostique, prescrit, suit et dirige"
   ],
   [
    "IPS de première ligne",
    "Peut assurer un suivi semblable"
   ],
   [
    "GAMF",
    "Gère la liste d’attente"
   ],
   [
    "RAMQ",
    "Paie les services couverts"
   ]
  ],
  "cas": "Une patiente consulte pour des maux de dos. En parlant, elle mentionne qu’elle ne dort plus depuis des mois. Son médecin, qui la connaît, s’occupe des deux.",
  "confondre": [
   [
    "GAMF",
    "La liste d’attente pour être suivi à long terme."
   ],
   [
    "GAP",
    "Le service qui répond à un besoin ponctuel pendant l’attente."
   ]
  ],
  "mots": [
   [
    "GAMF",
    "Guichet d’accès à un médecin de famille : la liste d’attente officielle pour obtenir un suivi."
   ],
   [
    "Omnipraticien",
    "L’autre nom du médecin de famille."
   ],
   [
    "Rendez-vous santé Québec",
    "Le service en ligne pour prendre un rendez-vous en médecine de famille."
   ]
  ]
 },
 "gmf": {
  "role": "Si votre médecin est absent, un collègue du groupe a accès à votre dossier. L’équipe permet aussi de voir la bonne personne sans toujours passer par le médecin.",
  "corps": [
   [
    "Le corps",
    "Infirmières, physiothérapeutes, nutritionnistes ou inhalothérapeutes peuvent faire partie de l’équipe."
   ],
   [
    "L’esprit",
    "Beaucoup de GMF comptent une travailleuse sociale ou un travailleur social, parfois une ou un psychologue. Demandez à votre clinique."
   ]
  ],
  "schemas": [
   {
    "type": "colonnes",
    "titre": "Quatre sortes de cliniques",
    "sous": "Le nom sur la façade ne dit pas tout : vérifiez qui peut y consulter.",
    "colonnes": [
     {
      "titre": "Dans le régime public",
      "lignes": [
       [
        "GMF",
        "Équipe qui suit des patients inscrits"
       ],
       [
        "GMF-U",
        "GMF universitaire, où la relève est formée sous supervision"
       ],
       [
        "GMF-A/R",
        "GMF « accès/réseau », qui reçoit aussi des gens sans médecin de famille"
       ]
      ]
     },
     {
      "titre": "Autres cliniques",
      "lignes": [
       [
        "Clinique hors GMF",
        "Médecins participants : visite couverte"
       ],
       [
        "Clinique privée",
        "Médecins non participants : visite aux frais du patient"
       ]
      ]
     }
    ]
   }
  ],
  "intervenants": [
   [
    "Médecins et IPS",
    "Évaluent, traitent, prescrivent"
   ],
   [
    "Personnel infirmier",
    "Suit les maladies chroniques, enseigne, évalue"
   ],
   [
    "Travail social et psychologie",
    "Soutien psychosocial"
   ],
   [
    "Pharmacien de GMF",
    "Révise et ajuste les traitements"
   ]
  ],
  "cas": "Votre médecin est en congé et votre toux empire. Un autre médecin du même GMF vous reçoit et voit déjà votre dossier.",
  "confondre": [
   [
    "GMF",
    "Un regroupement de professionnels autour de patients inscrits."
   ],
   [
    "CLSC",
    "Un établissement public qui sert un territoire, inscrit ou non."
   ]
  ],
  "mots": [
   [
    "GMF",
    "Groupe de médecine de famille."
   ],
   [
    "GMF-U",
    "Groupe de médecine de famille universitaire, qui forme la relève."
   ],
   [
    "Médecin participant",
    "Un médecin payé par la RAMQ : la visite couverte ne coûte rien au patient."
   ]
  ]
 },
 "gap": {
  "role": "Il évalue le besoin et dirige vers la bonne porte : pharmacie, infirmière, médecin, service psychosocial ou soins à la maison. Il trouve un rendez-vous si c’est nécessaire.",
  "corps": [
   [
    "Le corps",
    "Infection, douleur persistante, renouvellement, blessure mineure : on vous dirige sans passer par l’urgence."
   ],
   [
    "L’esprit",
    "Le GAP couvre aussi les besoins psychosociaux. Son service en ligne aide à évaluer un besoin en santé mentale, pour soi ou pour un proche."
   ]
  ],
  "schemas": [
   {
    "type": "etapes",
    "titre": "Une demande au GAP",
    "sous": "Pour un besoin non urgent.",
    "etapes": [
     [
      "Faire la demande",
      "En ligne, ou au 811, option 3"
     ],
     [
      "Être rappelé",
      "Le GAP fait jusqu’à trois tentatives"
     ],
     [
      "Être évalué",
      "Une infirmière ou un infirmier précise le besoin"
     ],
     [
      "Être dirigé",
      "Vers un conseil, un service ou un rendez-vous"
     ]
    ],
    "note": "Les heures de rappel varient d’une région à l’autre."
   }
  ],
  "intervenants": [
   [
    "Personnel administratif",
    "Prend les premiers renseignements"
   ],
   [
    "Personnel infirmier",
    "Évalue et dirige"
   ],
   [
    "Cliniques, pharmacies, CLSC",
    "Reçoivent les personnes dirigées"
   ]
  ],
  "cas": "Sans médecin de famille, vous avez mal à l’oreille depuis quatre jours. Le GAP vous rappelle et vous obtient une place le lendemain dans une clinique voisine.",
  "confondre": [
   [
    "GAP",
    "Un besoin ponctuel, maintenant."
   ],
   [
    "GAMF",
    "Une inscription pour un suivi à long terme."
   ],
   [
    "Urgence",
    "Une situation grave ou qui ne peut pas attendre."
   ]
  ],
  "mots": [
   [
    "GAP",
    "Guichet d’accès à la première ligne, joignable en ligne ou au 811, option 3."
   ],
   [
    "Première ligne",
    "Les services que l’on consulte en premier, près de chez soi, pour les besoins courants."
   ]
  ]
 },
 "ips": {
  "role": "L’IPS prend en charge des problèmes de santé de façon autonome, dans sa spécialité, et travaille avec le reste de l’équipe.",
  "corps": [
   [
    "Le corps",
    "Hypertension, diabète, infections, entorses, suivi de grossesse et suivi des enfants."
   ],
   [
    "L’esprit",
    "La spécialité en santé mentale existe : ces IPS évaluent et traitent des troubles mentaux, notamment en CLSC."
   ]
  ],
  "schemas": [
   {
    "type": "colonnes",
    "titre": "Ce qu’une IPS fait, et où",
    "sous": "Cinq spécialités : première ligne, santé mentale, pédiatrie, soins aux adultes et néonatalogie.",
    "colonnes": [
     {
      "titre": "Ses gestes",
      "lignes": [
       [
        "Diagnostiquer",
        "Des maladies de son domaine"
       ],
       [
        "Prescrire",
        "Examens et médicaments"
       ],
       [
        "Diriger",
        "Vers un spécialiste ou un autre professionnel"
       ],
       [
        "Suivre",
        "Grossesse, maladie chronique, arrêt de travail"
       ]
      ]
     },
     {
      "titre": "Ses lieux",
      "lignes": [
       [
        "Clinique publique d’IPS",
        "Certaines suivent des personnes inscrites au GAMF"
       ],
       [
        "GMF et CLSC",
        "Avec le reste de l’équipe"
       ],
       [
        "Hôpital et CHSLD",
        "Selon la spécialité"
       ],
       [
        "Aire ouverte",
        "Pour les 12 à 25 ans"
       ]
      ]
     }
    ]
   }
  ],
  "intervenants": [
   [
    "IPS",
    "Diagnostique, prescrit, suit"
   ],
   [
    "Médecins partenaires",
    "Collaborent et prennent le relais au besoin"
   ],
   [
    "Ordre des infirmières et infirmiers",
    "Délivre le permis et surveille la pratique"
   ]
  ],
  "cas": "Une IPS suit la grossesse d’une patiente, puis son bébé. Quand elle remarque des signes de dépression après l’accouchement, elle organise l’aide sans délai.",
  "confondre": [
   [
    "Infirmière clinicienne",
    "Évalue, soigne et enseigne, sans poser tous les diagnostics d’une IPS."
   ],
   [
    "IPS",
    "Peut diagnostiquer des maladies et prescrire des traitements."
   ]
  ],
  "mots": [
   [
    "IPS",
    "Infirmière praticienne spécialisée : elle peut diagnostiquer, prescrire et assurer un suivi."
   ],
   [
    "IPSPL",
    "Une IPS en soins de première ligne, qui peut inscrire et suivre des patients."
   ]
  ]
 },
 "pharmaciens": {
  "chapitres": [
   {
    "titre": "Ce qu’il peut faire pour vous",
    "sous": "Plus de services depuis le 9 décembre 2026",
    "texte": [
     "Le pharmacien est le spécialiste des médicaments. Il peut aussi évaluer certains problèmes et prescrire un traitement. Ces services arrivent peu à peu, et pas partout en même temps."
    ],
    "schemas": [
     {
      "type": "tableau",
      "titre": "Les services possibles",
      "colonnes": [
       "Besoin",
       "Ce qu’il peut faire"
      ],
      "lignes": [
       [
        "Un problème courant",
        "Évaluer et prescrire au besoin"
       ],
       [
        "Une ordonnance finie",
        "La prolonger, s’il le juge bon"
       ],
       [
        "Une maladie déjà connue",
        "Ajuster, ajouter ou cesser un médicament"
       ],
       [
        "Un vaccin",
        "Vacciner, sans limite d’âge"
       ],
       [
        "Un médicament qui convient mal",
        "Le remplacer, dans certains cas"
       ],
       [
        "Un suivi",
        "Prescrire une prise de sang"
       ]
      ]
     }
    ],
    "avantages": [
     "Vous évitez parfois un rendez-vous médical.",
     "La plupart des services sont gratuits."
    ],
    "faire": [
     [
      "Regarder le site de la pharmacie, ou appeler",
      "Demandez si le service est offert et s’il faut un rendez-vous."
     ]
    ],
    "pieges": [
     [
      "Croire qu’il est obligé de prescrire",
      "Il décide selon votre état. Il peut vous diriger ailleurs."
     ]
    ],
    "dabord": true
   },
   {
    "titre": "J’ai un problème courant",
    "sous": "Sans voir un médecin d’abord",
    "paires": [
     [
      "Exemples possibles",
      "Infection urinaire simple, conjonctivite, feu sauvage, dermatite, constipation, infection à champignons, brûlures d’estomac."
     ]
    ],
    "schemas": [
     {
      "type": "etapes",
      "titre": "Un samedi matin à la pharmacie",
      "sous": "Exemple inventé : une infection urinaire simple.",
      "etapes": [
       [
        "Appeler",
        "La pharmacienne confirme qu’elle offre le service"
       ],
       [
        "Répondre aux questions",
        "Symptômes, maladies, allergies, grossesse possible"
       ],
       [
        "Recevoir un conseil",
        "Un médicament, un autre soin, ou un médecin si le cas est plus complexe"
       ],
       [
        "Surveiller",
        "Elle vous dit quand rappeler ou consulter"
       ]
      ]
     }
    ],
    "faire": [
     [
      "Dire tous ses symptômes",
      "Même ceux qui gênent. Demandez à parler dans un endroit discret."
     ],
     [
      "Nommer ses maladies et une grossesse possible",
      "Cela peut changer le traitement."
     ]
    ],
    "pieges": [
     [
      "Attendre avec une forte fièvre ou une grande douleur",
      "Appelez le 811, option 1, ou allez à l’urgence."
     ],
     [
      "Prendre un vieux reste d’antibiotique",
      "Il peut être inutile, ou dangereux pour vous."
     ]
    ],
    "liens": [
     [
      "S:urgence",
      "Les signes qui demandent l’urgence."
     ]
    ]
   },
   {
    "titre": "Je n’ai plus de renouvellements",
    "sous": "Éviter l’arrêt du traitement",
    "texte": [
     "Le pharmacien peut prolonger une ordonnance terminée. La loi ne fixe plus de durée : il décide selon votre état."
    ],
    "faire": [
     [
      "Appeler quelques jours avant la fin",
      "Il aura le temps de vérifier votre dossier."
     ],
     [
      "Dire comment vous allez",
      "Effets, oublis, nouveaux symptômes."
     ],
     [
      "Prévoir un rendez-vous médical",
      "S’il juge que vous devez être revu."
     ]
    ],
    "pieges": [
     [
      "Couper les doses pour étirer",
      "Demandez de l’aide avant de manquer de pilules."
     ],
     [
      "Compter sur lui pour tous les médicaments",
      "Certains produits contrôlés, comme des opioïdes, ont des règles plus strictes."
     ]
    ]
   },
   {
    "titre": "Je vis avec une maladie connue",
    "sous": "Diabète, tension, cholestérol, anxiété",
    "texte": [
     "Si la maladie a déjà été diagnostiquée, le pharmacien peut ajuster le traitement ou ajouter un médicament. Il peut aussi faire un suivi."
    ],
    "faire": [
     [
      "Demander un suivi",
      "Fixez ensemble un but, par exemple une tension plus basse."
     ],
     [
      "Noter ses mesures",
      "Tension, sucre, humeur ou douleur."
     ],
     [
      "Dire si le médicament dérange",
      "Une autre dose ou un autre produit est parfois possible."
     ]
    ],
    "avantages": [
     "Des ajustements sans toujours attendre le médecin.",
     "Un suivi près de chez soi."
    ],
    "pieges": [
     [
      "Arrêter parce que ça va mieux",
      "C’est souvent le médicament qui aide. Parlez-lui avant d’arrêter, surtout un antidépresseur."
     ]
    ],
    "liens": [
     [
      "S:sante-mentale",
      "Anxiété, dépression : les autres aides."
     ]
    ]
   },
   {
    "titre": "Prévenir",
    "sous": "Vaccins, contraception, tabac",
    "paires": [
     [
      "Vaccins",
      "Grippe, COVID-19, pneumocoque et d’autres. Certains peuvent coûter quelque chose."
     ],
     [
      "Contraception",
      "Il peut la prescrire, y compris la contraception d’urgence. Allez-y le plus tôt possible."
     ],
     [
      "Cesser de fumer",
      "Il peut prescrire un traitement et vous encourager."
     ],
     [
      "Voyage",
      "Il peut prévenir certaines maladies et vérifier vos médicaments."
     ],
     [
      "Morsure de tique",
      "Il peut évaluer si un traitement préventif contre la maladie de Lyme convient."
     ]
    ],
    "pieges": [
     [
      "Attendre pour la contraception d’urgence",
      "Plus on agit tôt, mieux c’est. Si la pharmacie est fermée, appelez le 811."
     ]
    ]
   },
   {
    "titre": "Bien prendre ses médicaments",
    "sous": "Les questions à poser",
    "faire": [
     [
      "À quoi sert-il ?",
      "Et quand vais-je sentir une différence ?"
     ],
     [
      "Quand et comment le prendre ?",
      "Avec de la nourriture, le matin, le soir ?"
     ],
     [
      "Que faire si j’oublie une dose ?",
      "Ne doublez pas sans demander."
     ],
     [
      "Avec quoi ne pas le mélanger ?",
      "Alcool, produits naturels, autres médicaments."
     ]
    ],
    "pieges": [
     [
      "Aller dans plusieurs pharmacies",
      "Un seul endroit voit mieux les mélanges dangereux."
     ],
     [
      "Prendre le médicament d’un autre",
      "La dose et les risques ne sont pas les vôtres."
     ],
     [
      "Garder de vieux médicaments",
      "Demandez à la pharmacie comment vous en défaire."
     ]
    ]
   },
   {
    "titre": "Combien ça coûte",
    "sous": "Le service, puis le médicament",
    "texte": [
     "Le conseil est souvent gratuit. Le médicament, lui, se paie selon votre assurance. Les prélèvements et les tests rapides sont à vos frais."
    ],
    "schemas": [
     {
      "type": "calcul",
      "titre": "Une ordonnance de 60 $ au régime public",
      "sous": "Pour le mois, de juillet 2026 à juin 2027.",
      "lignes": [
       [
        "21,25 $",
        "La franchise, payée en premier"
       ],
       [
        "11,63 $",
        "30 % des 38,75 $ qui restent"
       ],
       [
        "32,88 $",
        "Votre part"
       ]
      ]
     }
    ],
    "faire": [
     [
      "Demander le prix avant",
      "Pour le service et pour le médicament."
     ],
     [
      "Demander un générique",
      "Le même ingrédient actif, en général pour moins cher."
     ],
     [
      "Demander ce qui est couvert",
      "Il peut parfois proposer un produit que votre assurance paie."
     ]
    ],
    "pieges": [
     [
      "Ne pas prendre son médicament à cause du prix",
      "Dites-le. Il y a parfois une autre solution."
     ]
    ],
    "liens": [
     [
      "S:carte-soleil",
      "L’assurance médicaments, avec un calcul."
     ],
     [
      "S:medicaments",
      "Générique, exception, remboursement."
     ]
    ]
   },
   {
    "titre": "Pharmacien, 811 ou médecin ?",
    "sous": "Choisir la bonne porte",
    "schemas": [
     {
      "type": "tableau",
      "titre": "Selon la situation",
      "colonnes": [
       "Situation",
       "Qui voir"
      ],
      "lignes": [
       [
        "Question sur un médicament",
        "Le pharmacien"
       ],
       [
        "Problème courant et connu",
        "Le pharmacien"
       ],
       [
        "Doute, la nuit ou le jour",
        "Le 811, option 1"
       ],
       [
        "Symptôme nouveau qui dure",
        "Le médecin ou le GAP"
       ],
       [
        "Danger, douleur intense",
        "L’urgence ou le 911"
       ]
      ]
     }
    ],
    "liens": [
     [
      "S:info-811",
      "Le 811 et ses trois options."
     ],
     [
      "S:medecin",
      "Trouver un médecin de famille."
     ]
    ]
   },
   {
    "titre": "Où trouver de l’aide",
    "sous": "Et si ça se passe mal",
    "paires": [
     [
      "Votre pharmacie",
      "Demandez à parler au pharmacien, pas seulement au comptoir."
     ],
     [
      "811, option 1",
      "Quand la pharmacie est fermée."
     ],
     [
      "L’Ordre des pharmaciens du Québec",
      "1 800 363‑0324. Il protège le public."
     ]
    ],
    "liens": [
     [
      "D:plainte-pharmacien",
      "Porter plainte contre un pharmacien."
     ]
    ]
   }
  ],
  "mots": [
   [
    "Prolonger une ordonnance",
    "Renouveler un traitement pour éviter une interruption, selon le jugement du pharmacien."
   ],
   [
    "Pharmacien propriétaire",
    "Au Québec, seul un pharmacien peut posséder une pharmacie."
   ],
   [
    "Effet indésirable",
    "Une réaction non voulue à un médicament."
   ],
   [
    "Interaction",
    "Quand deux produits pris ensemble changent leur effet ou deviennent dangereux."
   ],
   [
    "Générique",
    "Le même ingrédient actif que la marque d’origine, souvent moins cher."
   ],
   [
    "Maladie chronique",
    "Une maladie qui dure longtemps, comme le diabète ou l’hypertension."
   ]
  ]
 },
 "clsc": {
  "role": "C’est la porte du quartier pour les soins courants, le soutien à domicile et l’aide psychosociale. Les services varient d’un CLSC à l’autre.",
  "corps": [
   [
    "Le corps",
    "Changer un pansement, faire une prise de sang, recevoir un vaccin ou organiser des soins à la maison."
   ],
   [
    "L’esprit",
    "On peut se présenter à l’accueil psychosocial sans rendez-vous. Ni diagnostic ni référence ne sont exigés."
   ]
  ],
  "schemas": [
   {
    "type": "colonnes",
    "titre": "Deux familles de services sous un même toit",
    "sous": "C’est l’un des rares endroits qui réunit d’emblée la santé et le social.",
    "colonnes": [
     {
      "titre": "Santé",
      "lignes": [
       [
        "Soins infirmiers",
        "Plaies, prélèvements, vaccins, contraception"
       ],
       [
        "Consultations",
        "Médecin ou IPS, selon l’endroit"
       ],
       [
        "Soutien à domicile",
        "Évaluation et organisation des services"
       ]
      ]
     },
     {
      "titre": "Social et santé mentale",
      "lignes": [
       [
        "Accueil psychosocial",
        "Sans rendez-vous et sans référence médicale"
       ],
       [
        "Santé mentale",
        "Équipe pour jeunes et adultes"
       ],
       [
        "Intervention de crise",
        "Équipe disponible jour et nuit"
       ]
      ]
     }
    ]
   }
  ],
  "intervenants": [
   [
    "Personnel infirmier",
    "Soins courants et suivis"
   ],
   [
    "Travail social et psychologie",
    "Accueil, soutien, thérapie"
   ],
   [
    "Équipe de soutien à domicile",
    "Évalue les besoins et planifie les heures"
   ]
  ],
  "cas": "Après une rupture difficile, Karim n’arrive plus à travailler. Il se présente à l’accueil de son CLSC, où une travailleuse sociale évalue la situation et propose un suivi.",
  "confondre": [
   [
    "CLSC",
    "Établissement public de services de proximité."
   ],
   [
    "GMF",
    "Regroupement de professionnels de première ligne."
   ],
   [
    "Hôpital",
    "Soins spécialisés, urgence et séjours."
   ]
  ],
  "mots": [
   [
    "Accueil psychosocial",
    "La porte d’entrée du CLSC pour une difficulté sociale ou psychologique."
   ],
   [
    "Aire ouverte",
    "Des lieux gratuits pour les 12 à 25 ans : santé physique, santé mentale, sexualité, soutien."
   ],
   [
    "Sage-femme",
    "Une professionnelle qui suit les grossesses normales et le bébé jusqu’à six semaines, sans frais avec la carte."
   ]
  ]
 },
 "urgence": {
  "chapitres": [
   {
    "titre": "Quand appeler le 911",
    "sous": "Les signes qui ne peuvent pas attendre",
    "texte": [
     "Le corps et l’esprit comptent autant l’un que l’autre. Une crise qui met quelqu’un en danger est une vraie urgence."
    ],
    "schemas": [
     {
      "type": "tableau",
      "titre": "Les signes de danger",
      "colonnes": [
       "Ce que vous voyez",
       "Ce que ça peut être"
      ],
      "lignes": [
       [
        "Serrement ou douleur à la poitrine, sueurs froides, essoufflement",
        "Un problème au cœur"
       ],
       [
        "Visage affaissé, bras faible, difficulté à parler",
        "Un AVC"
       ],
       [
        "Sensation d’étouffer, lèvres ou langue bleutées",
        "Un problème pour respirer"
       ],
       [
        "Personne inconsciente",
        "Une urgence, quelle que soit la cause"
       ],
       [
        "Hallucinations ou grande agitation, avec un danger",
        "Une crise de santé mentale ou une surdose"
       ]
      ]
     }
    ],
    "faire": [
     [
      "Composer le 911",
      "Prenez un cellulaire ou un téléphone fixe. Un appel par Internet peut causer des retards."
     ],
     [
      "Dire où vous êtes",
      "L’adresse d’abord, puis ce qui se passe."
     ],
     [
      "Répondre calmement aux questions",
      "Elles servent à envoyer la bonne aide."
     ],
     [
      "Rendre l’adresse visible",
      "Allumez dehors ou envoyez quelqu’un à la porte."
     ]
    ],
    "pieges": [
     [
      "Conduire soi-même avec un malaise",
      "Appelez plutôt le 911."
     ],
     [
      "Raccrocher après un appel par erreur",
      "Restez en ligne et expliquez. Sinon, on pourrait envoyer des policiers."
     ]
    ],
    "dabord": true
   },
   {
    "titre": "Comment se passe la visite",
    "sous": "De l’arrivée au départ",
    "schemas": [
     {
      "type": "etapes",
      "titre": "Les étapes",
      "sous": "Le triage suit l’Échelle canadienne de triage et de gravité, en cinq niveaux.",
      "etapes": [
       [
        "Arriver",
        "Par ses propres moyens ou en ambulance"
       ],
       [
        "Être trié",
        "Une infirmière ou un infirmier évalue la gravité, de 1 (réanimation) à 5 (non urgent)"
       ],
       [
        "Attendre",
        "L’ordre peut changer à tout moment"
       ],
       [
        "Être vu",
        "Examen et traitement"
       ],
       [
        "Repartir",
        "Retour à la maison, hospitalisation, ou autre service"
       ]
      ]
     }
    ],
    "faire": [
     [
      "Présenter sa carte d’assurance maladie",
      "Elle évite d’avoir à payer sur place."
     ],
     [
      "Dire ses médicaments et ses allergies",
      "Une liste ou une photo des boîtes suffit."
     ],
     [
      "Signaler tout changement",
      "Plus mal, plus de fièvre, plus de difficulté à respirer : dites-le tout de suite au personnel."
     ],
     [
      "Accepter une autre porte",
      "On peut vous diriger vers un service mieux adapté."
     ]
    ],
    "pieges": [
     [
      "Croire que l’ambulance fait passer en premier",
      "C’est la gravité qui décide, pas la façon d’arriver."
     ],
     [
      "Partir sans prévenir",
      "Parlez d’abord au personnel du triage. Il peut vous dire quoi surveiller."
     ]
    ],
    "dabord": true
   },
   {
    "titre": "Mon enfant fait de la fièvre",
    "sous": "Quand appeler, quand partir",
    "texte": [
     "La fièvre est une défense du corps. Elle n’oblige pas toujours à consulter. On parle de fièvre à partir de 38,5 °C dans les fesses, ou de 38 °C dans la bouche."
    ],
    "schemas": [
     {
      "type": "tableau",
      "titre": "Selon la situation",
      "sous": "En cas de doute, appelez le 811, option 1.",
      "colonnes": [
       "Situation",
       "Où aller"
      ],
      "lignes": [
       [
        "Respire mal, très pâle, ne réagit presque pas",
        "Le 911 ou l’urgence, tout de suite"
       ],
       [
        "Moins de 3 mois, 38 °C ou plus dans les fesses",
        "L’urgence, tout de suite"
       ],
       [
        "Première convulsion avec de la fièvre",
        "L’urgence, dans les 4 heures"
       ],
       [
        "38,5 °C ou plus depuis plus de 48 heures, malgré les médicaments",
        "L’urgence"
       ],
       [
        "Maladie chronique ou défenses affaiblies, plus de 38,5 °C",
        "L’urgence"
       ],
       [
        "Boit et urine moins que d’habitude",
        "Le 811, option 1"
       ],
       [
        "Pas de mieux après 48 heures (moins de 2 ans) ou 72 heures (plus de 2 ans)",
        "Un médecin"
       ]
      ],
      "note": "Un bébé de moins de 3 mois a reçu un vaccin dans les 48 dernières heures ? Appelez d’abord le 811, option 1."
     }
    ],
    "faire": [
     [
      "Le faire boire souvent",
      "Eau, lait, jus ou bouillon, en petites quantités."
     ],
     [
      "L’habiller légèrement",
      "Gardez la pièce autour de 20 °C."
     ],
     [
      "Demander avant de donner un médicament",
      "L’acétaminophène convient en général après 3 mois. Suivez l’étiquette ou demandez au pharmacien."
     ]
    ],
    "pieges": [
     [
      "Donner de l’aspirine",
      "Jamais avant 18 ans."
     ],
     [
      "Lui donner un bain pour faire baisser la fièvre",
      "Il peut causer des frissons et faire monter la température."
     ]
    ],
    "dabord": true
   },
   {
    "titre": "Une crise de santé mentale",
    "sous": "Pour soi ou pour un proche",
    "texte": [
     "Allez à l’urgence ou appelez le 911 si une personne risque de se blesser ou de blesser quelqu’un."
    ],
    "faire": [
     [
      "Rester avec la personne",
      "Parlez doucement, sans faire la morale."
     ],
     [
      "Appeler le 911 si le danger est immédiat",
      "Dites clairement qu’il s’agit d’une crise de santé mentale."
     ],
     [
      "Appeler la ligne de prévention du suicide",
      "1 866 APPELLE (277‑3553), ou un texto au 535353, jour et nuit."
     ],
     [
      "Appeler le 811, option 2",
      "S’il n’y a pas de danger immédiat. Dans certains cas, une personne peut se déplacer."
     ]
    ],
    "pieges": [
     [
      "Garder le secret",
      "Une promesse de silence ne protège pas. Allez chercher de l’aide."
     ]
    ],
    "liens": [
     [
      "S:sante-mentale",
      "Trouver de l’aide avant la crise, ou après."
     ]
    ]
   },
   {
    "titre": "Quand ce n’est pas l’urgence",
    "sous": "Souvent plus rapide ailleurs",
    "texte": [
     "Environ la moitié des gens qui vont à l’urgence n’ont pas un problème urgent. Une autre porte peut répondre plus vite."
    ],
    "schemas": [
     {
      "type": "tableau",
      "titre": "Où aller ?",
      "colonnes": [
       "Le problème",
       "Une bonne porte"
      ],
      "lignes": [
       [
        "Infection urinaire simple, conjonctivite, feu sauvage",
        "La pharmacie"
       ],
       [
        "Gastro sans signe grave, douleur légère à l’oreille",
        "Le 811, option 1"
       ],
       [
        "Coupure mineure, vaccin, prélèvement",
        "Le CLSC"
       ],
       [
        "Douleur stable qui dure",
        "Votre clinique, ou le GAP si vous n’avez pas de médecin"
       ],
       [
        "Anxiété, conflit, deuil",
        "Le 811, option 2"
       ]
      ]
     }
    ],
    "pieges": [
     [
      "Attendre trop longtemps par gêne",
      "Une maladie ou un médicament peut rendre un petit problème plus grave pour vous. Le 811 aide à décider."
     ]
    ],
    "liens": [
     [
      "S:pharmaciens",
      "Ce que la pharmacie peut régler."
     ],
     [
      "S:info-811",
      "Parler à quelqu’un maintenant."
     ],
     [
      "S:gap",
      "Je n’ai pas de médecin de famille."
     ]
    ],
    "dabord": true
   },
   {
    "titre": "Combien coûte l’ambulance",
    "sous": "Et qui n’a pas à payer",
    "texte": [
     "Le gouvernement paie la plus grande partie. La personne transportée reçoit une facture pour le reste, même si quelqu’un d’autre a appelé."
    ],
    "schemas": [
     {
      "type": "calcul",
      "titre": "Un trajet de 20 kilomètres",
      "sous": "Pour une personne qui réside au Canada.",
      "lignes": [
       [
        "125 $",
        "Prise en charge"
       ],
       [
        "35 $",
        "20 kilomètres à 1,75 $"
       ],
       [
        "160 $",
        "La facture"
       ]
      ],
      "note": "Pour une personne qui ne réside pas au Canada, la prise en charge est de 400 $. Les tarifs peuvent être indexés."
     }
    ],
    "paires": [
     [
      "Accident de la route",
      "La SAAQ paie."
     ],
     [
      "Accident de travail",
      "L’employeur paie."
     ],
     [
      "65 ans et plus",
      "L’hôpital paie, si le médecin approuve."
     ],
     [
      "Aide sociale ou solidarité sociale",
      "Le ministère paie, si le médecin approuve."
     ],
     [
      "Assurance privée",
      "Elle rembourse souvent une partie ou la totalité."
     ]
    ],
    "pieges": [
     [
      "Ne pas appeler à cause du prix",
      "Si une vie est en danger, appelez. La facture se règle après."
     ],
     [
      "Payer sans vérifier",
      "Regardez d’abord si une exception ou votre assurance s’applique."
     ]
    ],
    "dabord": true
   },
   {
    "titre": "Avant de repartir",
    "sous": "Les questions à poser",
    "faire": [
     [
      "Qu’est-ce que j’ai ?",
      "Demandez des mots simples. Faites répéter au besoin."
     ],
     [
      "Qu’est-ce que je dois surveiller ?",
      "Demandez quels signes obligent à revenir."
     ],
     [
      "Quels médicaments, et combien de temps ?",
      "Dites ce que vous prenez déjà."
     ],
     [
      "Qui fait le suivi ?",
      "Demandez si vous devez appeler, ou si on vous appellera."
     ]
    ],
    "pieges": [
     [
      "Repartir sans papier",
      "Demandez les consignes par écrit, ou notez-les sur place."
     ]
    ],
    "liens": [
     [
      "S:dossier",
      "Retrouver ses résultats en ligne."
     ],
     [
      "S:droits",
      "Si vos droits n’ont pas été respectés."
     ]
    ]
   },
   {
    "titre": "Où trouver de l’aide",
    "sous": "Les numéros à garder",
    "paires": [
     [
      "911",
      "Danger immédiat."
     ],
     [
      "811, option 1",
      "Une question de santé, jour et nuit."
     ],
     [
      "811, option 2",
      "Une détresse ou une situation difficile, jour et nuit."
     ],
     [
      "1 866 APPELLE (277‑3553)",
      "Prévention du suicide, jour et nuit."
     ],
     [
      "La situation dans les urgences",
      "Le site du gouvernement montre l’attente dans chaque hôpital. Vérifiez aussi l’horaire : certaines urgences ferment la nuit."
     ]
    ]
   }
  ],
  "mots": [
   [
    "Triage",
    "Le classement des patients selon la gravité, de 1 à 5."
   ],
   [
    "Ambulance",
    "Non gratuite : 125 $ plus 1,75 $ par kilomètre pour une personne résidant au Canada, avec des exceptions."
   ],
   [
    "Salle d’attente et civière",
    "Deux parcours distincts à l’urgence : les délais publiés les mesurent séparément."
   ],
   [
    "Paramédic",
    "La personne qui donne les premiers soins et assure le transport en ambulance."
   ],
   [
    "Convulsion",
    "Des mouvements du corps qu’on ne contrôle pas, parfois avec une perte de conscience."
   ],
   [
    "Hospitalisation",
    "Le séjour à l’hôpital, quand il faut rester pour être soigné."
   ]
  ]
 },
 "specialistes": {
  "role": "Ils donnent un avis ou un traitement que la première ligne ne peut pas offrir, puis renvoient le suivi vers elle quand c’est possible.",
  "corps": [
   [
    "Le corps",
    "Orthopédie, cardiologie, dermatologie, gynécologie : de nombreuses spécialités, chacune avec ses délais."
   ],
   [
    "L’esprit",
    "La psychiatrie est une spécialité médicale couverte par la RAMQ, et elle passe par le même mécanisme de demande."
   ]
  ],
  "schemas": [
   {
    "type": "etapes",
    "titre": "Le chemin d’une demande de consultation",
    "sous": "Dans le réseau public.",
    "etapes": [
     [
      "Consulter",
      "Un médecin de famille ou une IPS évalue le besoin"
     ],
     [
      "Faire la demande",
      "Elle part au centre de répartition des demandes de services (CRDS) de la région"
     ],
     [
      "Classer",
      "Une priorité est donnée selon la condition clinique"
     ],
     [
      "Voir le spécialiste",
      "Puis le suivi revient, si possible, à la première ligne"
     ]
    ]
   }
  ],
  "intervenants": [
   [
    "Professionnel qui dirige",
    "Médecin de famille, IPS ou autre professionnel autorisé"
   ],
   [
    "CRDS",
    "Reçoit et répartit les nouvelles demandes"
   ],
   [
    "Spécialiste",
    "Évalue, traite, conseille"
   ]
  ],
  "cas": "Un grain de beauté inquiète votre médecin. La demande part au CRDS avec une priorité élevée, et vous recevez un appel pour un rendez-vous en dermatologie.",
  "confondre": [
   [
    "Psychiatre",
    "Médecin spécialiste. Peut prescrire. Couvert par la RAMQ."
   ],
   [
    "Psychologue",
    "Professionnel de la psychothérapie. Gratuit dans le réseau public, payant au privé."
   ],
   [
    "Psychothérapeute",
    "Titre réservé aux personnes qui détiennent un permis."
   ]
  ],
  "mots": [
   [
    "CRDS",
    "Centre de répartition des demandes de services : le guichet régional des nouvelles consultations spécialisées."
   ],
   [
    "Référence",
    "La demande d’un professionnel pour qu’un collègue spécialisé vous voie."
   ],
   [
    "Psychiatre",
    "Un médecin spécialiste de la santé mentale."
   ]
  ]
 },
 "imagerie": {
  "role": "Un examen éclaire une décision. Il ne remplace pas l’évaluation d’un professionnel, et plus d’examens ne veut pas toujours dire de meilleurs soins.",
  "corps": [
   [
    "Le corps",
    "Une radiographie montre l’os. L’échographie et la résonance magnétique montrent mieux les tissus mous."
   ],
   [
    "L’esprit",
    "Aucune prise de sang ne diagnostique une dépression. Des analyses servent plutôt à écarter une cause physique, comme un problème de thyroïde."
   ]
  ],
  "schemas": [
   {
    "type": "etapes",
    "titre": "De la demande au résultat",
    "sous": "Un examen commence par une question, pas par une machine.",
    "etapes": [
     [
      "Prescrire",
      "Un professionnel autorisé demande l’examen"
     ],
     [
      "Prendre rendez-vous",
      "À l’hôpital, au CLSC, au point de service local ou en clinique"
     ],
     [
      "Analyser",
      "Un laboratoire ou un radiologiste produit le rapport"
     ],
     [
      "Expliquer",
      "Le professionnel qui a prescrit vous dit ce que le résultat signifie"
     ]
    ],
    "note": "Vos résultats apparaissent aussi dans le Carnet santé Québec."
   }
  ],
  "intervenants": [
   [
    "Professionnel qui prescrit",
    "Pose la question et explique la réponse"
   ],
   [
    "Technologues",
    "Font les prélèvements et les images"
   ],
   [
    "Radiologistes et biochimistes",
    "Interprètent les résultats"
   ]
  ],
  "cas": "Votre médecin demande une résonance magnétique. À l’hôpital, elle est couverte, mais il y a un délai. En clinique privée, elle est plus rapide, mais en général à vos frais ou à ceux de votre assurance.",
  "confondre": [
   [
    "À l’hôpital",
    "Examen prescrit et couvert par le régime public."
   ],
   [
    "En clinique privée",
    "La couverture dépend du type d’examen. Demandez le prix avant."
   ]
  ],
  "mots": [
   [
    "Radiologiste",
    "Le médecin spécialiste qui interprète les images médicales."
   ],
   [
    "Frais accessoires",
    "Des frais ajoutés à un service couvert. Ils sont interdits, sauf rares exceptions."
   ]
  ]
 },
 "chirurgie": {
  "role": "Opérer n’est qu’une option parmi d’autres. La décision se prend avec vous, après avoir pesé les bénéfices, les risques et les solutions de rechange.",
  "corps": [
   [
    "Le corps",
    "Cataracte, hanche, genou, vésicule : beaucoup d’interventions se font maintenant en un seul jour."
   ],
   [
    "L’esprit",
    "L’attente et la convalescence pèsent sur le moral. En parler à l’équipe avant l’opération aide à prévoir du soutien."
   ]
  ],
  "schemas": [
   {
    "type": "etapes",
    "titre": "Avant, pendant, après",
    "sous": "Le geste au bloc n’est qu’une partie du parcours.",
    "etapes": [
     [
      "Décider",
      "Comprendre l’intervention et donner son consentement"
     ],
     [
      "Attendre",
      "La liste tient compte de la priorité clinique"
     ],
     [
      "Se préparer",
      "Examens, médicaments à ajuster, retour à la maison à organiser"
     ],
     [
      "Être opéré",
      "Chirurgie d’un jour ou avec hospitalisation"
     ],
     [
      "Récupérer",
      "Suivi, douleur, réadaptation"
     ]
    ]
   }
  ],
  "intervenants": [
   [
    "Chirurgien",
    "Propose, explique et opère"
   ],
   [
    "Anesthésiologiste",
    "Endort et surveille"
   ],
   [
    "Personnel infirmier",
    "Prépare, assiste et suit"
   ],
   [
    "Réadaptation",
    "Aide à retrouver ses capacités"
   ]
  ],
  "cas": "Avant l’opération de sa hanche, Louise prépare son logement et fait des exercices avec une physiothérapeute. Elle rentre plus vite chez elle.",
  "confondre": [
   [
    "Chirurgie d’un jour",
    "Vous rentrez le jour même."
   ],
   [
    "Hospitalisation",
    "Vous restez au moins une nuit."
   ],
   [
    "Centre médical spécialisé",
    "Une clinique privée qui peut opérer, parfois pour le réseau public."
   ]
  ],
  "mots": [
   [
    "Priorité clinique",
    "Le degré d’urgence qui détermine la place sur une liste d’attente."
   ],
   [
    "Chirurgie d’un jour",
    "Une opération sans nuit à l’hôpital."
   ]
  ]
 },
 "hospitalisation": {
  "role": "L’équipe stabilise, traite et prépare la suite. Le départ se planifie dès les premiers jours pour éviter les retours à l’urgence.",
  "corps": [
   [
    "Le corps",
    "Infection grave, chirurgie, accouchement, insuffisance cardiaque : la surveillance est continue."
   ],
   [
    "L’esprit",
    "Une hospitalisation en psychiatrie est le plus souvent volontaire. Le congé devrait prévoir un suivi rapide dans la communauté."
   ]
  ],
  "schemas": [
   {
    "type": "chemins",
    "titre": "Trois façons d’être hospitalisé",
    "sous": "Le lieu change, la surveillance reste.",
    "depart": [
     "Admission",
     "Par l’urgence ou sur rendez-vous"
    ],
    "voies": [
     [
      "Unité de soins physiques",
      "Médecine, chirurgie, maternité, pédiatrie"
     ],
     [
      "Unité de psychiatrie",
      "Pour une crise ou un trouble qui demande une présence constante"
     ],
     [
      "À domicile",
      "Suivi à distance jour et nuit, dans les hôpitaux qui l’offrent"
     ]
    ],
    "arrivee": [
     "Congé",
     "Avec un plan : suivi, médicaments, services à la maison"
    ]
   }
  ],
  "intervenants": [
   [
    "Médecins et résidents",
    "Dirigent le traitement"
   ],
   [
    "Personnel infirmier et préposés",
    "Soignent et accompagnent jour et nuit"
   ],
   [
    "Travail social",
    "Prépare le retour à la maison"
   ],
   [
    "Proches",
    "Informent, soutiennent, prennent parfois le relais"
   ]
  ],
  "cas": "Admis pour une pneumonie, M. Tremblay rentre chez lui après deux jours avec des appareils connectés. Une équipe infirmière le suit à distance.",
  "confondre": [
   [
    "Hospitalisation",
    "Soins actifs, pour une durée limitée."
   ],
   [
    "Hébergement",
    "Milieu de vie avec des soins, à long terme."
   ]
  ],
  "mots": [
   [
    "Congé",
    "L’autorisation de quitter l’hôpital, avec un plan de suivi."
   ],
   [
    "Hospitalisation à domicile",
    "Rester chez soi en étant suivi comme à l’hôpital, si l’état est stable."
   ]
  ]
 },
 "recherche": {
  "role": "Les centres universitaires soignent, enseignent et font de la recherche en même temps. Les résultats changent ensuite les pratiques partout.",
  "corps": [
   [
    "Le corps",
    "Cancer, cœur, maladies rares : plusieurs traitements courants sont passés par ces essais."
   ],
   [
    "L’esprit",
    "La recherche porte aussi sur les psychothérapies, le suicide, les dépendances et la santé mentale des jeunes."
   ]
  ],
  "schemas": [
   {
    "type": "etapes",
    "titre": "D’une question à un nouveau soin",
    "sous": "Le parcours peut prendre des années.",
    "etapes": [
     [
      "Poser une question",
      "À partir d’un problème vu auprès des patients"
     ],
     [
      "Faire approuver",
      "Un comité d’éthique évalue le projet"
     ],
     [
      "Tester",
      "Avec des volontaires informés, qui peuvent se retirer"
     ],
     [
      "Évaluer",
      "Des experts comparent les résultats et les coûts"
     ],
     [
      "Adopter",
      "Les guides et la formation changent"
     ]
    ]
   }
  ],
  "intervenants": [
   [
    "Centres hospitaliers universitaires",
    "Soins, enseignement et recherche"
   ],
   [
    "Résidents",
    "Médecins en formation, toujours supervisés"
   ],
   [
    "Comités d’éthique",
    "Protègent les participants"
   ],
   [
    "Patients partenaires",
    "Aident à choisir les bonnes questions"
   ]
  ],
  "cas": "On vous propose de participer à une étude. Vous recevez l’information par écrit, prenez le temps d’y penser et pouvez dire non sans effet sur vos soins.",
  "confondre": [
   [
    "Résident",
    "Médecin diplômé qui se spécialise."
   ],
   [
    "Externe",
    "Étudiant en médecine en stage."
   ]
  ],
  "mots": [
   [
    "CHU",
    "Centre hospitalier universitaire : soins surspécialisés, enseignement et recherche."
   ],
   [
    "Essai clinique",
    "Une étude qui teste un traitement auprès de volontaires, selon des règles strictes."
   ]
  ]
 },
 "sante-mentale": {
  "chapitres": [
   {
    "titre": "Je pense au suicide",
    "sous": "De l’aide maintenant, jour et nuit",
    "texte": [
     "Votre souffrance est réelle, et vous n’avez pas à la porter sans aide. Des personnes formées répondent en tout temps. C’est gratuit et confidentiel."
    ],
    "faire": [
     [
      "Appeler",
      "1 866 APPELLE (277‑3553)."
     ],
     [
      "Écrire",
      "Envoyez un texto au 535353, ou clavardez sur suicide.ca."
     ],
     [
      "Ne pas rester seul",
      "Appelez une personne de confiance, ou allez vers quelqu’un."
     ],
     [
      "Composer le 911",
      "Si le danger est immédiat."
     ]
    ],
    "pieges": [
     [
      "Attendre que ça passe",
      "Il n’est jamais trop tôt pour appeler."
     ],
     [
      "Penser déranger",
      "Ces lignes existent pour vous, à toute heure."
     ]
    ]
   },
   {
    "titre": "Quand demander de l’aide",
    "sous": "Reconnaître les signes",
    "texte": [
     "Tout le monde a de mauvaises journées. Consultez quand ça dure, quand ça revient, ou quand votre vie de tous les jours en souffre."
    ],
    "schemas": [
     {
      "type": "colonnes",
      "titre": "Des signes à surveiller",
      "sous": "Ils ne disent pas tout. Seul un professionnel peut poser un diagnostic.",
      "colonnes": [
       {
        "titre": "Dans le corps",
        "lignes": [
         [
          "Sommeil",
          "Trop, ou pas assez"
         ],
         [
          "Appétit",
          "Il baisse"
         ],
         [
          "Énergie",
          "Grande fatigue, nausées, étourdissements"
         ]
        ]
       },
       {
        "titre": "Dans la vie",
        "lignes": [
         [
          "Isolement",
          "Éviter les amis et la famille"
         ],
         [
          "Consommation",
          "Plus d’alcool ou de drogue"
         ],
         [
          "Quotidien",
          "Du mal à se concentrer ou à faire ses tâches"
         ]
        ]
       }
      ]
     }
    ],
    "faire": [
     [
      "Noter ce qui change",
      "Depuis quand, et à quel point."
     ],
     [
      "Écouter ses proches",
      "S’ils s’inquiètent, prenez-le au sérieux."
     ],
     [
      "En parler, même sans être sûr",
      "Vous n’avez pas besoin d’un diagnostic pour consulter."
     ]
    ],
    "pieges": [
     [
      "Attendre l’urgence",
      "Plus on consulte tôt, meilleures sont les chances d’aller mieux."
     ],
     [
      "Croire que c’est une faiblesse",
      "Environ une personne sur cinq vivra un trouble mental."
     ]
    ],
    "dabord": true
   },
   {
    "titre": "Par où commencer",
    "sous": "Cinq portes, une seule suffit",
    "schemas": [
     {
      "type": "tableau",
      "titre": "Choisir sa porte",
      "colonnes": [
       "Porte",
       "Bon choix si…"
      ],
      "lignes": [
       [
        "811, option 2",
        "Vous voulez parler à quelqu’un maintenant"
       ],
       [
        "Le CLSC",
        "Vous voulez une aide gratuite près de chez vous"
       ],
       [
        "Votre médecin ou votre clinique",
        "Vous avez déjà un suivi, ou des symptômes physiques"
       ],
       [
        "L’école, le cégep ou l’université",
        "Vous êtes aux études"
       ],
       [
        "Un centre de crise",
        "Vous traversez une crise et avez besoin d’aide vite"
       ]
      ]
     }
    ],
    "faire": [
     [
      "Dire l’essentiel",
      "Ce que vous vivez, depuis quand, ce qui vous inquiète le plus."
     ],
     [
      "Demander le délai",
      "Et quoi faire en attendant."
     ],
     [
      "Rappeler si ça empire",
      "Dites-le clairement : votre situation peut devenir plus urgente."
     ]
    ],
    "pieges": [
     [
      "Abandonner après un premier essai",
      "Si une porte ne convient pas, essayez-en une autre."
     ]
    ],
    "liens": [
     [
      "S:clsc",
      "Trouver de l’aide au CLSC."
     ],
     [
      "E:psychologue-scolaire",
      "De l’aide à l’école."
     ]
    ],
    "dabord": true
   },
   {
    "titre": "La première rencontre",
    "sous": "À quoi s’attendre",
    "texte": [
     "La personne vous pose des questions sur votre situation, votre santé, votre famille, votre travail et vos habitudes. Elle propose ensuite des solutions."
    ],
    "faire": [
     [
      "Poser ses questions",
      "Quelles aides existent ? Combien de temps ? Est-ce confidentiel ?"
     ],
     [
      "Demander les avantages et les risques",
      "Pour chaque traitement proposé."
     ],
     [
      "Dire ce qui compte pour vous",
      "Vos choix sont importants et doivent être appuyés quand c’est possible."
     ],
     [
      "Demander la suite",
      "Qui vous rappelle, et quand ?"
     ]
    ],
    "pieges": [
     [
      "Cacher une partie de l’histoire",
      "On ne vous juge pas. L’aide sera mieux choisie."
     ],
     [
      "Penser qu’il faut tout accepter",
      "Vous pouvez demander du temps pour réfléchir."
     ]
    ],
    "liens": [
     [
      "S:droits",
      "Accepter ou refuser un soin."
     ]
    ]
   },
   {
    "titre": "Les traitements",
    "sous": "Du plus léger au plus intensif",
    "texte": [
     "On commence par ce qui suffit, puis on ajoute au besoin. On peut entrer au niveau qui convient."
    ],
    "schemas": [
     {
      "type": "etapes",
      "titre": "Des soins par paliers",
      "sous": "Le Programme québécois pour les troubles mentaux va des autosoins à la psychothérapie.",
      "etapes": [
       [
        "S’outiller",
        "Autosoins, information, groupes d’entraide"
       ],
       [
        "Être soutenu",
        "Rencontres d’accompagnement ou de groupe, en CLSC ou en GMF"
       ],
       [
        "Suivre une thérapie",
        "Psychothérapie, médicaments ou les deux"
       ],
       [
        "Recevoir des soins spécialisés",
        "Psychiatrie et équipes spécialisées, si les besoins sont plus grands"
       ]
      ]
     }
    ],
    "pieges": [
     [
      "Arrêter un médicament d’un coup",
      "C’est risqué, même si vous allez mieux. Parlez-en au médecin ou au pharmacien."
     ],
     [
      "Se décourager vite",
      "Trouver le bon traitement demande parfois quelques essais."
     ]
    ],
    "liens": [
     [
      "S:pharmaciens",
      "Parler d’un effet indésirable."
     ]
    ],
    "dabord": true
   },
   {
    "titre": "Au public ou au privé ?",
    "sous": "Le prix et le choix",
    "schemas": [
     {
      "type": "tableau",
      "titre": "Comparer",
      "colonnes": [
       "",
       "Réseau public",
       "Au privé"
      ],
      "lignes": [
       [
        "Prix",
        "Gratuit",
        "La personne paie, parfois avec l’aide d’une assurance"
       ],
       [
        "Pour commencer",
        "811, CLSC, médecin",
        "Appeler directement un professionnel"
       ],
       [
        "Choix du professionnel",
        "Limité",
        "Plus grand"
       ]
      ]
     }
    ],
    "paires": [
     [
      "Psychologue",
      "Offre la psychothérapie et l’évaluation. Ne prescrit pas."
     ],
     [
      "Psychiatre",
      "Médecin spécialiste. Diagnostique et prescrit. Couvert par la RAMQ."
     ],
     [
      "Travailleur social",
      "Agit sur la situation de vie et les relations. Peut être psychothérapeute s’il a le permis."
     ]
    ],
    "faire": [
     [
      "Vérifier son assurance",
      "Au travail, aux études ou par un conjoint. Demandez le montant remboursé par année."
     ],
     [
      "Demander un programme d’aide aux employés",
      "Certains employeurs paient quelques rencontres."
     ],
     [
      "Vérifier le permis",
      "Au Québec, il faut un permis pour offrir la psychothérapie."
     ]
    ],
    "pieges": [
     [
      "Commencer sans connaître le prix",
      "Demandez le tarif et les frais d’annulation avant le premier rendez-vous."
     ]
    ],
    "dabord": true
   },
   {
    "titre": "Aider un proche",
    "sous": "Quoi dire, quoi éviter",
    "faire": [
     [
      "Écouter d’abord",
      "Montrez que vous comprenez, sans faire la morale."
     ],
     [
      "Parler au « je »",
      "« Je m’inquiète pour toi » passe mieux que « Tu ne fais plus rien »."
     ],
     [
      "Poser la question du suicide",
      "Demandez-le clairement et directement. Si la réponse est oui, appelez de l’aide avec la personne."
     ],
     [
      "Offrir de l’accompagner",
      "Un appel ou un rendez-vous est plus facile à deux."
     ],
     [
      "Se faire aider aussi",
      "Le 811, option 2, répond aux proches."
     ]
    ],
    "pieges": [
     [
      "Promettre de garder le secret",
      "En cas de danger, il faut demander de l’aide."
     ],
     [
      "Se fier à un mieux soudain",
      "Après une période très sombre, un calme subit peut être un signe de danger."
     ],
     [
      "Tout porter seul",
      "Vous n’êtes pas responsable des gestes de l’autre."
     ]
    ]
   },
   {
    "titre": "Enfants, ados et jeunes adultes",
    "sous": "Des services faits pour eux",
    "paires": [
     [
      "Tel-jeunes",
      "1 800 263‑2266, au moins de 8 h à minuit. Texto : 514 600‑1002, de 8 h à 22 h 30. Pour les jeunes, gratuit et confidentiel."
     ],
     [
      "Aire ouverte",
      "Des services gratuits pour les 12 à 25 ans. Demandez au 811 où est la plus proche."
     ],
     [
      "Tel-jeunes parents",
      "1 800 361‑5085, au moins de 8 h à minuit. Pour les parents d’un enfant de 0 à 20 ans."
     ],
     [
      "L’école",
      "Demandez à parler à un professionnel ou à un adulte de confiance."
     ]
    ],
    "pieges": [
     [
      "Penser que c’est juste l’adolescence",
      "Si le changement dure ou inquiète, demandez conseil."
     ]
    ],
    "liens": [
     [
      "E:intimidation",
      "Mon enfant se fait intimider."
     ],
     [
      "E:psychologue-scolaire",
      "La psychologie à l’école."
     ]
    ]
   },
   {
    "titre": "Des outils gratuits en ligne",
    "sous": "À faire seul, à son rythme",
    "texte": [
     "Ces outils ne remplacent pas une personne, mais ils peuvent aider pendant l’attente."
    ],
    "paires": [
     [
      "MesOutils.ca",
      "Respiration, journal, évaluation de soi et plan de sécurité."
     ],
     [
      "AppSanteMentale.ca",
      "Une vingtaine d’applications vérifiées par des spécialistes."
     ],
     [
      "Aller mieux à ma façon",
      "Pour l’anxiété, la dépression ou le trouble bipolaire."
     ],
     [
      "Retrouver son entrain",
      "Un programme avec accompagnement, à partir de 14 ans."
     ]
    ],
    "pieges": [
     [
      "S’en contenter quand ça empire",
      "Si la détresse augmente, appelez."
     ]
    ]
   },
   {
    "titre": "Où trouver de l’aide",
    "sous": "Les numéros à garder",
    "paires": [
     [
      "1 866 APPELLE (277‑3553)",
      "Prévention du suicide, jour et nuit. Texto : 535353."
     ],
     [
      "811, option 2",
      "Écoute et conseils, jour et nuit."
     ],
     [
      "911",
      "Danger immédiat."
     ],
     [
      "Votre CLSC",
      "Accueil psychosocial, sans référence."
     ],
     [
      "Pair·e·s aidant·e·s famille",
      "1 800 349‑9915, pour les proches."
     ]
    ]
   }
  ],
  "mots": [
   [
    "Psychothérapie",
    "Un traitement psychologique offert seulement par des personnes qui détiennent un permis."
   ],
   [
    "PQPTM",
    "Programme québécois pour les troubles mentaux : des autosoins à la psychothérapie."
   ],
   [
    "Autosoins",
    "Des gestes ou des exercices qu’on fait soi-même, seul ou avec un peu d’aide."
   ],
   [
    "Pair aidant",
    "Une personne qui a vécu un trouble mental et qui soutient les autres grâce à son expérience."
   ],
   [
    "Centre de crise",
    "Un service gratuit et spécialisé pour traverser une crise, ouvert à la personne et à ses proches."
   ],
   [
    "Diagnostic",
    "Le nom donné à un problème de santé, après une évaluation par un professionnel habilité."
   ]
  ]
 },
 "domicile": {
  "role": "Le soutien à domicile permet de vivre chez soi le plus longtemps possible. Le CLSC évalue les besoins, puis planifie les services.",
  "corps": [
   [
    "Le corps",
    "Hygiène, habillage, repas, plaies, médicaments, prélèvements à la maison."
   ],
   [
    "L’esprit",
    "Des visites régulières brisent l’isolement. Des équipes suivent aussi à domicile des personnes qui vivent avec un trouble mental."
   ]
  ],
  "schemas": [
   {
    "type": "etapes",
    "titre": "Obtenir du soutien à domicile",
    "sous": "La porte d’entrée est le CLSC de votre territoire.",
    "etapes": [
     [
      "Appeler son CLSC",
      "Pour soi ou pour un proche"
     ],
     [
      "Être évalué",
      "Un intervenant vérifie l’admissibilité et les besoins"
     ],
     [
      "Recevoir un plan",
      "Des heures de service sont attribuées"
     ],
     [
      "Choisir qui vient",
      "CLSC, entreprise d’économie sociale, organisme, entreprise privée ou personne que vous engagez"
     ],
     [
      "Ajuster",
      "Le plan change quand la situation change"
     ]
    ]
   }
  ],
  "intervenants": [
   [
    "CLSC",
    "Évalue, coordonne, offre une partie des soins"
   ],
   [
    "Auxiliaires et préposés",
    "Aident au quotidien"
   ],
   [
    "Personnel infirmier et ergothérapeutes",
    "Soignent et adaptent le logement"
   ],
   [
    "Proches aidants",
    "Souvent au cœur du plan"
   ]
  ],
  "cas": "Mme Nguyen, 82 ans, reçoit une préposée trois matins par semaine. Elle a choisi la personne elle-même, grâce à l’allocation autonomie à domicile.",
  "confondre": [
   [
    "Soutien à domicile",
    "Aide et soins dans la durée."
   ],
   [
    "Hospitalisation à domicile",
    "Soins actifs de l’hôpital, à la maison, pour une courte période."
   ]
  ],
  "mots": [
   [
    "Allocation autonomie à domicile",
    "Le nouveau nom du chèque emploi-service depuis le 29 janvier 2026 : la personne aidée choisit et emploie qui l’aide."
   ],
   [
    "Entreprise d’économie sociale",
    "Un organisme sans but lucratif ou une coopérative qui offre notamment l’entretien ménager."
   ],
   [
    "Perte d’autonomie",
    "La difficulté croissante à accomplir seul les gestes du quotidien."
   ]
  ]
 },
 "readaptation": {
  "role": "La réadaptation part de ce que la personne veut refaire : marcher, parler, travailler, voir du monde. Elle fixe des objectifs et mesure les progrès.",
  "corps": [
   [
    "Le corps",
    "Après une opération, un AVC, un accident ou une douleur au genou qui dure."
   ],
   [
    "L’esprit",
    "Après une psychose, une dépression majeure ou une dépendance : retrouver une routine, un rôle, des liens."
   ]
  ],
  "schemas": [
   {
    "type": "colonnes",
    "titre": "Se rétablir, sur deux plans",
    "sous": "La logique est la même : des objectifs, de la pratique, du soutien.",
    "colonnes": [
     {
      "titre": "Réadaptation physique",
      "lignes": [
       [
        "Physiothérapie",
        "Bouger, réduire la douleur, reprendre des forces"
       ],
       [
        "Ergothérapie",
        "Refaire les gestes du quotidien, adapter le milieu"
       ],
       [
        "Orthophonie",
        "Parler, comprendre, avaler"
       ]
      ]
     },
     {
      "titre": "Réadaptation psychosociale",
      "lignes": [
       [
        "Autonomie",
        "Logement, budget, transport, routine"
       ],
       [
        "Études et travail",
        "Retour graduel avec accompagnement"
       ],
       [
        "Dépendance",
        "Programmes en centre ou à l’externe"
       ]
      ]
     }
    ]
   }
  ],
  "intervenants": [
   [
    "Physiothérapeutes et technologues",
    "Mouvement et douleur"
   ],
   [
    "Ergothérapeutes",
    "Autonomie au quotidien"
   ],
   [
    "Psychoéducateurs et éducateurs",
    "Habiletés et milieu de vie"
   ],
   [
    "Centres de réadaptation",
    "Équipes spécialisées, à l’interne ou à l’externe"
   ]
  ],
  "cas": "Après une opération au genou, Samuel fait de la physiothérapie à l’hôpital, puis dans une clinique privée. La seconde est payée par son assurance collective, pas par la RAMQ.",
  "confondre": [
   [
    "Dans le réseau public",
    "Couvert, avec une évaluation et parfois une attente."
   ],
   [
    "En clinique privée",
    "Payé par vous, votre assurance, la CNESST ou la SAAQ, selon le cas."
   ]
  ],
  "mots": [
   [
    "CNESST",
    "L’organisme qui couvre les soins liés à un accident du travail ou à une maladie professionnelle."
   ],
   [
    "SAAQ",
    "L’organisme qui couvre les soins liés à un accident de la route."
   ],
   [
    "Ergothérapie",
    "La profession qui aide à refaire les activités du quotidien."
   ]
  ]
 },
 "hebergement": {
  "role": "Le CHSLD accueille des adultes dont les besoins dépassent ce qui peut se faire à domicile. D’autres milieux conviennent à des besoins plus légers.",
  "corps": [
   [
    "Le corps",
    "Soins infirmiers, aide à la mobilité, repas adaptés, médicaments, soins de fin de vie."
   ],
   [
    "L’esprit",
    "Quitter sa maison est un deuil. Certaines ressources accueillent aussi des adultes qui vivent avec un trouble mental."
   ]
  ],
  "schemas": [
   {
    "type": "tableau",
    "titre": "Quatre milieux, quatre logiques",
    "colonnes": [
     "Milieu",
     "Pour qui",
     "Comment on y entre"
    ],
    "lignes": [
     [
      "CHSLD",
      "Grande perte d’autonomie, soins constants",
      "Évaluation par le réseau"
     ],
     [
      "Maison des aînés ou alternative",
      "Aînés et adultes handicapés, en petites maisonnées",
      "Évaluation par le réseau"
     ],
     [
      "Ressource intermédiaire (RI)",
      "Besoin d’aide, avec un suivi du réseau",
      "Évaluation par le réseau"
     ],
     [
      "Résidence privée pour aînés (RPA)",
      "Personnes autonomes ou en légère perte d’autonomie",
      "Bail signé avec la résidence"
     ]
    ]
   }
  ],
  "intervenants": [
   [
    "CLSC ou hôpital",
    "Évalue les besoins et fait la demande"
   ],
   [
    "Préposés et personnel infirmier",
    "Soignent au quotidien"
   ],
   [
    "Comité des résidents",
    "Défend les droits"
   ],
   [
    "RAMQ",
    "Calcule la contribution financière"
   ]
  ],
  "cas": "Après trois chutes en un mois, la famille de M. Roy demande une évaluation au CLSC. On ajoute d’abord des heures à domicile. L’hébergement viendra si cela ne suffit plus.",
  "confondre": [
   [
    "CHSLD public ou conventionné",
    "Contribution calculée selon les moyens de la personne, jusqu’à un maximum."
   ],
   [
    "CHSLD privé non conventionné",
    "Prix fixé par l’établissement."
   ],
   [
    "RPA",
    "Un logement avec services, soumis à un bail."
   ]
  ],
  "mots": [
   [
    "CHSLD",
    "Centre d’hébergement et de soins de longue durée."
   ],
   [
    "Maison des aînés",
    "Un milieu public divisé en maisonnées de 12 chambres."
   ],
   [
    "Contribution de l’adulte hébergé",
    "La part que paie la personne hébergée, calculée par la RAMQ selon sa capacité de payer."
   ]
  ]
 },
 "services-sociaux": {
  "role": "Au Québec, santé et services sociaux font partie du même réseau, parce qu’on se soigne mal sans toit, sans revenu ou sans entourage.",
  "corps": [
   [
    "Le corps",
    "S’occuper d’un proche malade use aussi la santé : dos, sommeil, fatigue. Le répit est un soin."
   ],
   [
    "L’esprit",
    "Isolement, violence, itinérance, deuil : agir sur la situation de vie allège souvent la détresse."
   ]
  ],
  "schemas": [
   {
    "type": "colonnes",
    "titre": "À chacun son point d’entrée",
    "sous": "En cas de doute, Info-Social (811, option 2) dirige vers la bonne ressource.",
    "colonnes": [
     {
      "titre": "Pour une personne ou une famille",
      "lignes": [
       [
        "Difficulté personnelle ou familiale",
        "Accueil psychosocial du CLSC"
       ],
       [
        "Enfant en danger",
        "Direction de la protection de la jeunesse (DPJ)"
       ],
       [
        "Jeunes de 12 à 25 ans",
        "Aire ouverte"
       ]
      ]
     },
     {
      "titre": "Pour les proches aidants",
      "lignes": [
       [
        "Souffler",
        "Répit et soutien à domicile"
       ],
       [
        "S’informer",
        "Organismes pour proches aidants"
       ],
       [
        "Concilier",
        "Mesures fiscales et congés du travail"
       ]
      ]
     }
    ]
   }
  ],
  "intervenants": [
   [
    "Travailleurs sociaux",
    "Évaluent la situation et accompagnent"
   ],
   [
    "DPJ",
    "Protège les enfants dont la sécurité ou le développement est compromis"
   ],
   [
    "Organismes communautaires",
    "Entraide, logement, dépannage"
   ],
   [
    "Proches aidants",
    "Soutiennent une personne, sans être payés pour le faire"
   ]
  ],
  "cas": "Nadia s’occupe de son père atteint d’alzheimer et travaille à temps plein. Une travailleuse sociale du CLSC organise du répit et l’inscrit à un groupe de soutien.",
  "confondre": [
   [
    "Services sociaux",
    "Accompagnement et protection."
   ],
   [
    "Aide sociale",
    "Une aide financière d’un autre ministère."
   ]
  ],
  "mots": [
   [
    "Proche aidant",
    "Une personne qui soutient un membre de son entourage, à cause d’une incapacité ou d’une maladie."
   ],
   [
    "DPJ",
    "Direction de la protection de la jeunesse : elle reçoit les signalements, jour et nuit."
   ],
   [
    "Répit",
    "Un moment de relève offert au proche aidant."
   ]
  ]
 },
 "palliatifs": {
  "role": "Ils soulagent la douleur et la détresse, sans hâter ni retarder la mort. Ils peuvent commencer tôt, en même temps que des traitements.",
  "corps": [
   [
    "Le corps",
    "Soulager la douleur, l’essoufflement, la nausée, la fatigue."
   ],
   [
    "L’esprit",
    "Peur, tristesse, questions de sens, deuil : le soutien psychologique et spirituel fait partie des soins, pour la personne et ses proches."
   ]
  ],
  "schemas": [
   {
    "type": "colonnes",
    "titre": "Trois notions à distinguer",
    "sous": "Elles relèvent de règles différentes. Un professionnel peut répondre à vos questions.",
    "colonnes": [
     {
      "titre": "Soulager et prévoir",
      "lignes": [
       [
        "Soins palliatifs",
        "Confort et soutien, à la maison, en maison spécialisée ou à l’hôpital"
       ],
       [
        "Directives médicales anticipées",
        "Accepter ou refuser d’avance certains soins, en cas d’inaptitude"
       ]
      ]
     },
     {
      "titre": "Demander",
      "lignes": [
       [
        "Aide médicale à mourir",
        "Conditions strictes prévues par la loi, à la demande de la personne"
       ],
       [
        "Demande anticipée",
        "Pour une maladie grave et incurable menant à l’inaptitude, comme l’alzheimer"
       ]
      ]
     }
    ]
   }
  ],
  "intervenants": [
   [
    "Équipe de soins palliatifs",
    "Médecins, personnel infirmier, travail social, soutien spirituel"
   ],
   [
    "CLSC",
    "Soins à la maison"
   ],
   [
    "Maisons de soins palliatifs",
    "Milieu de vie des derniers temps"
   ],
   [
    "Proches et bénévoles",
    "Présence et accompagnement"
   ]
  ],
  "cas": "Atteint d’un cancer avancé, Paul veut rester chez lui. Une équipe du CLSC ajuste ses médicaments à domicile, et sa conjointe peut appeler une infirmière la nuit.",
  "confondre": [
   [
    "Soins palliatifs",
    "Soulager, sans hâter ni retarder la mort."
   ],
   [
    "Aide médicale à mourir",
    "Un soin distinct, demandé par la personne et encadré par la loi."
   ]
  ],
  "mots": [
   [
    "Aide médicale à mourir",
    "Un soin administré à la demande d’une personne qui remplit toutes les conditions de la loi. Un trouble mental seul n’y donne pas accès."
   ],
   [
    "Directives médicales anticipées",
    "Un écrit qui indique les soins acceptés ou refusés si l’on devient inapte."
   ]
  ]
 },
 "ministere": {
  "role": "Il dit où aller et avec quel argent. Il ne gère pas les hôpitaux au quotidien : c’est le travail de Santé Québec.",
  "corps": [
   [
    "Le corps",
    "Il fixe des cibles comme l’accès aux chirurgies ou aux médecins de famille."
   ],
   [
    "L’esprit",
    "Il établit aussi les plans en santé mentale, en itinérance et en dépendance. Une personne est ministre déléguée à la Santé mentale et aux Services sociaux."
   ]
  ],
  "schemas": [
   {
    "type": "chemins",
    "titre": "De la décision au service",
    "sous": "Schéma simplifié.",
    "depart": [
     "Ministère",
     "Orientations, lois, budget, résultats attendus"
    ],
    "voies": [
     [
      "Santé Québec",
      "Gère les opérations et les établissements"
     ],
     [
      "RAMQ",
      "Administre l’assurance maladie et l’assurance médicaments"
     ]
    ],
    "arrivee": [
     "Vous",
     "Des services dans votre région"
    ]
   }
  ],
  "intervenants": [
   [
    "Ministre et ministres délégués",
    "Décident et rendent des comptes à l’Assemblée nationale"
   ],
   [
    "Sous-ministre et équipes",
    "Préparent et suivent les politiques"
   ],
   [
    "Santé publique nationale",
    "Conseille et protège la population"
   ],
   [
    "INESSS et INSPQ",
    "Fournissent des avis scientifiques"
   ]
  ],
  "cas": "Le ministère décide de réduire l’attente en chirurgie et fixe une cible. Santé Québec organise les blocs opératoires pour l’atteindre.",
  "confondre": [
   [
    "Ministère",
    "Décide : quoi, pourquoi, avec quel budget."
   ],
   [
    "Santé Québec",
    "Gère : comment, où, avec quelles équipes."
   ]
  ],
  "mots": [
   [
    "Ministère de la Santé, de la Prévention et des Aînés",
    "Le nom actuel du ministère, longtemps appelé ministère de la Santé et des Services sociaux (MSSS)."
   ],
   [
    "INSPQ",
    "Institut national de santé publique du Québec : expertise en santé publique."
   ]
  ]
 },
 "sante-quebec": {
  "role": "Elle gère les opérations, uniformise les pratiques et chapeaute les établissements qui offrent les services dans chaque région.",
  "corps": [
   [
    "Le corps",
    "Elle gère les hôpitaux, les CLSC, les CHSLD et les centres de réadaptation publics."
   ],
   [
    "L’esprit",
    "Info-Social, les équipes en santé mentale et la protection de la jeunesse relèvent de ses établissements."
   ]
  ],
  "schemas": [
   {
    "type": "etapes",
    "titre": "Les étapes d’une structure récente",
    "sous": "Un système qui a souvent changé depuis sa création en 1971.",
    "etapes": [
     [
      "Décembre 2023",
      "La loi sur la gouvernance du système est adoptée"
     ],
     [
      "Mai 2024",
      "Santé Québec est créée et commence ses activités"
     ],
     [
      "1er décembre 2024",
      "La majorité de la loi s’applique : les CISSS et les CIUSSS deviennent des établissements de Santé Québec"
     ],
     [
      "Novembre 2026",
      "Le gouvernement annonce vouloir abolir la haute direction et le statut de société d’État"
     ]
    ]
   }
  ],
  "intervenants": [
   [
    "Conseil d’administration",
    "15 membres"
   ],
   [
    "Établissements territoriaux",
    "Les anciens CISSS et CIUSSS, par région"
   ],
   [
    "Établissements spécialisés",
    "Certains centres universitaires et instituts"
   ],
   [
    "Bureau de certification",
    "Vérifie des produits technologiques, dont des outils d’IA"
   ]
  ],
  "cas": "Une infirmière de Laval veut travailler en Estrie. L’employeur est le même : elle ne repart pas de zéro.",
  "confondre": [
   [
    "CISSS et CIUSSS",
    "Les anciens noms des établissements territoriaux, encore très utilisés."
   ],
   [
    "Santé Québec",
    "L’organisation qui les regroupe."
   ]
  ],
  "mots": [
   [
    "Établissement territorial",
    "L’organisation qui offre hôpital, CLSC et hébergement sur un territoire."
   ],
   [
    "CISSS et CIUSSS",
    "Centres intégrés de santé et de services sociaux, universitaires ou non. Depuis décembre 2024, ce sont des établissements de Santé Québec."
   ]
  ]
 },
 "ramq": {
  "role": "Elle inscrit les personnes, paie les médecins et rembourse les médicaments couverts. Elle ne gère ni les hôpitaux ni les rendez-vous.",
  "corps": [
   [
    "Le corps",
    "Visites médicales, opérations, séjours à l’hôpital, une partie des médicaments."
   ],
   [
    "L’esprit",
    "Le psychiatre et les antidépresseurs sont couverts selon les règles habituelles. La thérapie au privé ne l’est pas : c’est l’un des plus grands trous de la couverture."
   ]
  ],
  "schemas": [
   {
    "type": "tableau",
    "titre": "Couvert ou non ? Les grandes lignes",
    "colonnes": [
     "Service",
     "Couverture publique"
    ],
    "lignes": [
     [
      "Médecin et psychiatre participants",
      "Oui"
     ],
     [
      "Hôpital, chirurgie nécessaire",
      "Oui"
     ],
     [
      "Psychologue",
      "Oui dans le réseau public, non au privé"
     ],
     [
      "Physiothérapie",
      "Oui dans le réseau public, non au privé"
     ],
     [
      "Dentiste",
      "Surtout les moins de 10 ans et certains prestataires d’aide financière"
     ],
     [
      "Examen de la vue",
      "Surtout les moins de 18 ans et les 65 ans et plus"
     ],
     [
      "Médicaments",
      "Oui avec le régime public ou un régime privé, avec une part à payer"
     ]
    ],
    "note": "Des conditions s’appliquent. Vérifiez auprès de la RAMQ avant d’engager une dépense. Un régime fédéral de soins dentaires existe aussi, selon le revenu."
   }
  ],
  "intervenants": [
   [
    "RAMQ",
    "Inscrit, paie, rembourse et contrôle"
   ],
   [
    "Assureurs privés",
    "Couvrent les médicaments et d’autres soins par l’employeur"
   ],
   [
    "Revenu Québec",
    "Perçoit la prime d’assurance médicaments"
   ],
   [
    "Régime canadien de soins dentaires",
    "Programme fédéral distinct"
   ]
  ],
  "cas": "Du 1er juillet 2026 au 30 juin 2027, une personne au régime public paie d’abord 21,25 $ par mois à la pharmacie, puis 30 % du reste, jusqu’à 105,25 $ par mois.",
  "confondre": [
   [
    "Franchise",
    "Le premier montant payé chaque mois."
   ],
   [
    "Coassurance",
    "Le pourcentage payé ensuite."
   ],
   [
    "Prime",
    "Le montant annuel payé avec la déclaration de revenus, jusqu’à 789 $."
   ]
  ],
  "mots": [
   [
    "RAMQ",
    "Régie de l’assurance maladie du Québec."
   ],
   [
    "Franchise",
    "La somme à payer chaque mois avant que l’assurance médicaments commence à contribuer."
   ],
   [
    "Coassurance",
    "La part du coût qui reste à payer après la franchise : 30 % au régime public."
   ]
  ]
 },
 "financement": {
  "role": "Mettre les coûts en commun permet à chacun d’être soigné selon ses besoins plutôt que selon ses moyens.",
  "corps": [
   [
    "Le corps",
    "Hôpitaux, médecins, médicaments et équipements prennent la plus grande part."
   ],
   [
    "L’esprit",
    "La part réservée à la santé mentale est un débat récurrent : ses besoins se voient moins, et une partie des coûts retombe sur les personnes elles-mêmes."
   ]
  ],
  "schemas": [
   {
    "type": "barres",
    "titre": "Les dépenses de santé au Québec en 2026",
    "sous": "Prévision de l’Institut canadien d’information sur la santé : 89,3 milliards de dollars au total.",
    "lignes": [
     {
      "nom": "Dépenses publiques",
      "valeur": 65.5,
      "affiche": "65,5 G$"
     },
     {
      "nom": "Dépenses privées",
      "valeur": 23.8,
      "affiche": "23,8 G$"
     }
    ],
    "note": "La part publique représente 73,4 % du total. Le privé comprend les assurances et ce que les gens paient directement."
   }
  ],
  "intervenants": [
   [
    "Gouvernement du Québec",
    "Perçoit impôts et taxes, vote le budget"
   ],
   [
    "Gouvernement fédéral",
    "Verse des transferts et fixe de grands principes"
   ],
   [
    "Employeurs et particuliers",
    "Cotisent au Fonds des services de santé"
   ],
   [
    "Ménages et assureurs privés",
    "Paient ce qui n’est pas couvert"
   ]
  ],
  "cas": "Une opération de la hanche ne vous coûte rien à l’hôpital. Elle est pourtant payée : par vos impôts, ceux de vos voisins et les transferts d’Ottawa.",
  "confondre": [
   [
    "Gratuit",
    "Rien à payer au moment du soin."
   ],
   [
    "Financé collectivement",
    "Payé d’avance, par les impôts et les cotisations."
   ]
  ],
  "mots": [
   [
    "Transferts fédéraux",
    "L’argent versé par Ottawa aux provinces, notamment pour la santé."
   ],
   [
    "Fonds des services de santé",
    "Un fonds alimenté surtout par les cotisations des employeurs."
   ],
   [
    "Loi canadienne sur la santé",
    "La loi fédérale qui fixe les principes à respecter pour recevoir le plein transfert, dont l’accessibilité et l’universalité."
   ]
  ]
 },
 "remuneration": {
  "role": "Le mode de paiement influence l’organisation du travail : le nombre de visites, leur durée et le suivi des patients.",
  "corps": [
   [
    "Le corps",
    "Une visite courte et une visite longue ne sont pas payées de la même façon, ce qui pèse sur l’organisation d’une clinique."
   ],
   [
    "L’esprit",
    "Écouter prend du temps. Un mode qui valorise le suivi peut faciliter les consultations en santé mentale, qui sont souvent plus longues."
   ]
  ],
  "schemas": [
   {
    "type": "tableau",
    "titre": "Quatre façons de payer",
    "colonnes": [
     "Mode",
     "Ce qui est payé",
     "Exemple"
    ],
    "lignes": [
     [
      "À l’acte",
      "Chaque service rendu",
      "Le mode principal des médecins"
     ],
     [
      "Par capitation",
      "Chaque patient suivi",
      "Prévue pour les médecins de famille"
     ],
     [
      "Au taux horaire",
      "Le temps travaillé",
      "Certaines gardes et certains milieux"
     ],
     [
      "À salaire",
      "Un poste",
      "Personnel infirmier, psychologues et travailleurs sociaux du réseau"
     ]
    ]
   }
  ],
  "intervenants": [
   [
    "RAMQ",
    "Paie les médecins du régime public"
   ],
   [
    "FMOQ et FMSQ",
    "Négocient pour les médecins de famille et les spécialistes"
   ],
   [
    "Santé Québec",
    "Emploie et paie le personnel du réseau"
   ],
   [
    "Conseil du trésor",
    "Encadre les négociations"
   ]
  ],
  "cas": "Avec le paiement à l’acte, dix visites rapportent plus que cinq. Avec la capitation, suivre un patient toute l’année compte, même s’il vient peu.",
  "confondre": [
   [
    "Médecin",
    "Le plus souvent travailleur autonome, payé par la RAMQ."
   ],
   [
    "Infirmière du réseau",
    "Salariée d’un établissement public."
   ]
  ],
  "mots": [
   [
    "Paiement à l’acte",
    "Un tarif pour chaque service rendu."
   ],
   [
    "Capitation",
    "Un montant pour chaque patient suivi, peu importe le nombre de visites."
   ]
  ]
 },
 "public-prive": {
  "role": "Un service peut être offert par une entreprise privée et payé par l’État. Un service public peut aussi comporter des frais. Il faut poser les deux questions.",
  "corps": [
   [
    "Le corps",
    "Physiothérapie, imagerie, chirurgie : les mêmes gestes existent dans les deux univers, avec des règles différentes."
   ],
   [
    "L’esprit",
    "La psychothérapie est l’exemple le plus frappant : gratuite en CLSC, mais avec une attente possible, ou payante au privé."
   ]
  ],
  "schemas": [
   {
    "type": "tableau",
    "titre": "Qui offre, qui paie ?",
    "colonnes": [
     "Situation",
     "Qui offre",
     "Qui paie"
    ],
    "lignes": [
     [
      "Médecin de GMF",
      "Clinique le plus souvent privée",
      "RAMQ"
     ],
     [
      "Chirurgie à l’hôpital",
      "Réseau public",
      "Régime public"
     ],
     [
      "Médecin non participant",
      "Privé",
      "Le patient"
     ],
     [
      "Psychologue au privé",
      "Privé",
      "Le patient ou son assurance"
     ],
     [
      "Transport en ambulance",
      "Service public",
      "En partie l’usager"
     ]
    ],
    "note": "La page Repères présente d’autres situations, une à une."
   }
  ],
  "intervenants": [
   [
    "Médecins participants",
    "Payés par la RAMQ"
   ],
   [
    "Médecins non participants",
    "Payés par le patient, avec une autorisation de Santé Québec"
   ],
   [
    "Assureurs privés",
    "Remboursent selon le contrat"
   ],
   [
    "Établissements privés conventionnés",
    "Privés, mais financés par l’État"
   ]
  ],
  "cas": "Vous voyez votre médecin dans une clinique qui lui appartient. L’immeuble est privé, mais vous présentez votre carte et ne payez rien.",
  "confondre": [
   [
    "Clinique privée",
    "Peut accepter la carte d’assurance maladie si ses médecins participent au régime."
   ],
   [
    "Médecin non participant",
    "Hors du régime : vous payez tout."
   ]
  ],
  "mots": [
   [
    "Médecin non participant",
    "Un médecin qui pratique hors du régime public. Le patient paie et la RAMQ ne rembourse pas."
   ],
   [
    "Établissement conventionné",
    "Un établissement privé financé par l’État grâce à une convention."
   ]
  ]
 },
 "vieillissement": {
  "role": "On vit plus longtemps, ce qui est une bonne nouvelle. Les besoins se déplacent vers les maladies chroniques, le domicile et le soutien aux proches.",
  "corps": [
   [
    "Le corps",
    "Arthrose, cœur, mémoire, chutes : plusieurs problèmes à la fois demandent un suivi coordonné."
   ],
   [
    "L’esprit",
    "La dépression n’est pas une conséquence normale de l’âge. L’isolement et le deuil pèsent, et des traitements existent à tout âge."
   ]
  ],
  "schemas": [
   {
    "type": "barres",
    "titre": "La part des 65 ans et plus au Québec",
    "sous": "Institut de la statistique du Québec. Les valeurs de 2031 et 2071 sont des projections, mises à jour en juillet 2026.",
    "lignes": [
     {
      "nom": "2021",
      "valeur": 20,
      "affiche": "20 %"
     },
     {
      "nom": "2031",
      "valeur": 25,
      "affiche": "25 %"
     },
     {
      "nom": "2071",
      "valeur": 27,
      "affiche": "27 %"
     }
    ]
   }
  ],
  "intervenants": [
   [
    "Première ligne",
    "Suit les maladies chroniques"
   ],
   [
    "Soutien à domicile",
    "Permet de rester chez soi"
   ],
   [
    "Proches aidants",
    "Assurent une grande partie de l’aide"
   ],
   [
    "Municipalités",
    "Aménagent des milieux de vie accessibles"
   ]
  ],
  "cas": "À 78 ans, Fernand voit un cardiologue, un médecin de famille et une physiothérapeute. Quelqu’un doit relier tous ces avis : c’est le rôle de la première ligne.",
  "confondre": [
   [
    "Vieillir",
    "Un processus normal."
   ],
   [
    "Perdre son autonomie",
    "Une situation que l’on peut souvent retarder ou compenser."
   ]
  ],
  "mots": [
   [
    "Gériatrie",
    "La spécialité médicale des personnes âgées."
   ],
   [
    "Trouble neurocognitif",
    "Une atteinte de la mémoire ou du raisonnement, comme la maladie d’Alzheimer."
   ]
  ]
 },
 "main-doeuvre": {
  "role": "Sans personnel, un lit, un appareil ou un budget ne soigne personne. C’est le goulot de presque tous les autres enjeux.",
  "corps": [
   [
    "Le corps",
    "Moins de personnel au bloc ou à l’urgence, c’est plus d’attente et des lits fermés."
   ],
   [
    "L’esprit",
    "Le réseau public peine à garder ses psychologues. Le personnel vit aussi de l’épuisement : prendre soin des soignants fait partie de la solution."
   ]
  ],
  "schemas": [
   {
    "type": "etapes",
    "titre": "La fin graduelle des agences privées",
    "sous": "Dates limites pour que les établissements cessent d’y recourir, sauf exceptions.",
    "etapes": [
     [
      "1er avril 2025",
      "Montréal, Laval, Capitale-Nationale, Chaudière-Appalaches, Montérégie"
     ],
     [
      "19 octobre 2025",
      "Estrie, Lanaudière, Laurentides, Mauricie-et-Centre-du-Québec, Saguenay–Lac-Saint-Jean"
     ],
     [
      "18 octobre 2026",
      "Abitibi-Témiscamingue, Bas-Saint-Laurent, Côte-Nord, Gaspésie–Îles-de-la-Madeleine, Nord-du-Québec, Nunavik, Outaouais"
     ]
    ]
   }
  ],
  "intervenants": [
   [
    "Santé Québec",
    "Embauche et répartit le personnel"
   ],
   [
    "Universités, cégeps et centres de formation",
    "Forment la relève"
   ],
   [
    "Ordres professionnels",
    "Délivrent les permis"
   ],
   [
    "Syndicats",
    "Négocient les conditions de travail"
   ]
  ],
  "cas": "Un hôpital a dix salles d’opération et du personnel pour sept. Trois restent fermées, et la liste d’attente s’allonge.",
  "confondre": [
   [
    "Pénurie",
    "Il manque de personnes formées."
   ],
   [
    "Rétention",
    "Les personnes formées partent ou réduisent leurs heures."
   ]
  ],
  "mots": [
   [
    "Main-d’œuvre indépendante",
    "Le personnel d’agences privées engagé pour combler des quarts de travail."
   ],
   [
    "Ordre professionnel",
    "L’organisme qui protège le public en encadrant une profession."
   ]
  ]
 },
 "acces": {
  "role": "L’attente n’est pas une file unique. Elle se forme à plusieurs endroits, et un blocage à un bout ralentit tout le reste.",
  "corps": [
   [
    "Le corps",
    "Urgence, chirurgie, imagerie, spécialistes : chaque liste a ses priorités et ses délais."
   ],
   [
    "L’esprit",
    "En santé mentale, l’attente est moins visible, mais elle a des conséquences. Le CLSC et le 811 peuvent offrir du soutien en attendant une thérapie."
   ]
  ],
  "schemas": [
   {
    "type": "etapes",
    "titre": "Comment un blocage se propage",
    "sous": "Un exemple simplifié.",
    "etapes": [
     [
      "Pas de place en CHSLD ou à domicile",
      "Une personne prête à sortir reste à l’hôpital"
     ],
     [
      "Pas de lit libre",
      "Un patient de l’urgence attend sur une civière"
     ],
     [
      "Pas de civière",
      "Les ambulances et la salle d’attente se remplissent"
     ],
     [
      "Pas de rendez-vous en clinique",
      "Des cas non urgents arrivent à l’urgence"
     ]
    ]
   }
  ],
  "intervenants": [
   [
    "Ministère",
    "Publie les cibles et les indicateurs"
   ],
   [
    "Santé Québec",
    "Gère les listes"
   ],
   [
    "Professionnels",
    "Fixent les priorités cliniques"
   ],
   [
    "Vous",
    "Signalez tout changement de votre état"
   ]
  ],
  "cas": "Environ une personne sur deux qui se présente à l’urgence n’a pas un problème urgent, souvent parce qu’elle n’a pas trouvé d’autre porte.",
  "confondre": [
   [
    "Délai",
    "Le temps écoulé."
   ],
   [
    "Priorité",
    "L’ordre établi selon la gravité. Un délai court pour l’un peut être trop long pour l’autre."
   ]
  ],
  "mots": [
   [
    "Tableau de bord",
    "La page publique qui montre l’évolution des listes d’attente et des urgences."
   ],
   [
    "Télésanté",
    "Une consultation à distance, par téléphone ou par vidéo, quand un examen sur place n’est pas nécessaire."
   ]
  ]
 },
 "ia": {
  "role": "Ces outils peuvent faire gagner du temps et repérer des signes. Ils se trompent aussi. La décision et la responsabilité restent humaines.",
  "corps": [
   [
    "Le corps",
    "L’analyse assistée d’images ou de tracés cardiaques est un des usages les plus étudiés."
   ],
   [
    "L’esprit",
    "Un robot conversationnel peut informer, mais il ne remplace pas une thérapie ni une ligne de crise. En détresse, parlez à une personne : 811, option 2, ou 1 866 APPELLE."
   ]
  ],
  "schemas": [
   {
    "type": "colonnes",
    "titre": "Promesses et précautions",
    "sous": "Les deux vont ensemble.",
    "colonnes": [
     {
      "titre": "Ce qui peut aider",
      "lignes": [
       [
        "Prise de notes",
        "Un outil résume la consultation, le médecin relit"
       ],
       [
        "Lecture d’images",
        "Une aide au repérage"
       ],
       [
        "Planification",
        "Prévoir l’affluence"
       ]
      ]
     },
     {
      "titre": "Ce qui se surveille",
      "lignes": [
       [
        "Confidentialité",
        "Outils certifiés et lois sur les renseignements de santé"
       ],
       [
        "Erreurs et biais",
        "Validation par un professionnel"
       ],
       [
        "Consentement",
        "Vous pouvez poser des questions et refuser"
       ]
      ]
     }
    ]
   }
  ],
  "intervenants": [
   [
    "Santé Québec",
    "Certifie des outils et déploie le dossier numérique"
   ],
   [
    "Professionnels",
    "Vérifient tout ce que l’outil produit"
   ],
   [
    "Commission d’accès à l’information",
    "Veille à la protection des renseignements"
   ],
   [
    "Équipes de recherche",
    "Développent et évaluent"
   ]
  ],
  "cas": "Votre médecin demande si un outil peut transcrire la rencontre. Vous pouvez demander où vont les données, et dire non.",
  "confondre": [
   [
    "Outil d’aide",
    "Suggère ou résume."
   ],
   [
    "Professionnel",
    "Décide et porte la responsabilité."
   ]
  ],
  "mots": [
   [
    "Scribe IA",
    "Un outil qui transcrit et résume une consultation. Le professionnel doit valider le texte."
   ],
   [
    "Loi sur les renseignements de santé",
    "La loi québécoise (LRSSS) qui encadre l’accès, l’usage et la protection de vos données de santé."
   ]
  ]
 },
 "medicaments": {
  "role": "Chaque étape répond à une question différente : est-il sûr et efficace ? Vaut-il son prix ? Qui y aura droit ?",
  "corps": [
   [
    "Le corps",
    "Cancer, diabète, maladies rares : les nouveaux traitements sont parfois très efficaces, et parfois très coûteux."
   ],
   [
    "L’esprit",
    "Les antidépresseurs et les antipsychotiques suivent le même parcours. Trouver le bon demande souvent des ajustements, à faire avec un professionnel."
   ]
  ],
  "schemas": [
   {
    "type": "etapes",
    "titre": "De la recherche à la pharmacie",
    "sous": "Un médicament peut être autorisé au Canada sans être remboursé au Québec.",
    "etapes": [
     [
      "Santé Canada",
      "Autorise la vente après avoir examiné la sécurité, l’efficacité et la qualité"
     ],
     [
      "INESSS",
      "Évalue la valeur du traitement et fait une recommandation"
     ],
     [
      "Ministre",
      "Décide de l’inscrire ou non sur la liste"
     ],
     [
      "RAMQ et assureurs",
      "Remboursent selon les règles"
     ],
     [
      "Pharmacie",
      "Vérifie, conseille et remet le médicament"
     ]
    ]
   }
  ],
  "intervenants": [
   [
    "Santé Canada",
    "Autorise"
   ],
   [
    "INESSS",
    "Évalue"
   ],
   [
    "RAMQ",
    "Rembourse"
   ],
   [
    "Pharmaciens",
    "Conseillent et surveillent les interactions"
   ]
  ],
  "cas": "Votre ordonnance porte le nom d’une marque, et la pharmacie remet un générique. L’ingrédient actif est le même et le prix est plus bas.",
  "confondre": [
   [
    "Générique",
    "Même ingrédient actif que la marque d’origine."
   ],
   [
    "Biosimilaire",
    "Très semblable à un médicament biologique d’origine, sans être identique."
   ]
  ],
  "mots": [
   [
    "INESSS",
    "Institut national d’excellence en santé et en services sociaux : il évalue médicaments, technologies et pratiques."
   ],
   [
    "Liste des médicaments",
    "La liste des produits couverts par le régime public."
   ],
   [
    "Médicament d’exception",
    "Un médicament remboursé seulement dans certaines situations."
   ]
  ]
 },
 "inegalites": {
  "role": "Le système soigne tout le monde, mais les risques ne sont pas répartis également. Réduire ces écarts demande d’agir aussi hors des hôpitaux.",
  "corps": [
   [
    "Le corps",
    "Logement insalubre, travail pénible, distance d’un hôpital : tout cela use la santé."
   ],
   [
    "L’esprit",
    "La précarité, la discrimination et l’isolement augmentent la détresse. La détresse rend aussi plus difficile l’accès aux soins."
   ]
  ],
  "schemas": [
   {
    "type": "barres",
    "titre": "Espérance de vie des hommes, selon les conditions de vie",
    "sous": "Québec. Donnée rapportée par le ministère à partir de travaux en santé publique.",
    "lignes": [
     {
      "nom": "Milieu très défavorisé",
      "valeur": 75.3,
      "affiche": "75,3 ans"
     },
     {
      "nom": "Milieu très favorisé",
      "valeur": 83.9,
      "affiche": "83,9 ans"
     }
    ],
    "note": "Un écart de 8,6 ans."
   }
  ],
  "intervenants": [
   [
    "Santé publique",
    "Mesure les écarts et propose des actions"
   ],
   [
    "Organismes communautaires",
    "Rejoignent les personnes éloignées du réseau"
   ],
   [
    "Établissements autochtones et nordiques",
    "Autonomes au Nunavik et en territoire cri"
   ],
   [
    "Municipalités et ministères",
    "Agissent sur le logement, le revenu et le transport"
   ]
  ],
  "cas": "À Montréal, un spécialiste peut être à vingt minutes de métro. Pour une famille du Nunavik, la même consultation peut demander un vol et plusieurs jours d’absence.",
  "confondre": [
   [
    "Égalité",
    "Offrir la même chose à tous."
   ],
   [
    "Équité",
    "Adapter l’aide pour que chacun ait une vraie chance d’être en santé."
   ]
  ],
  "mots": [
   [
    "Inégalités sociales de santé",
    "Des écarts de santé liés au revenu, à la scolarité ou au milieu de vie."
   ],
   [
    "Équité",
    "Donner plus d’appui à ceux qui partent de plus loin."
   ]
  ]
 }
};
