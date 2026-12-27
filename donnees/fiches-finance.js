/* Finance : la suite de chaque fiche, affichée par « Tout lire ». Les sections s'affichent dans l'ordre des clés.
   La question et la définition sont dans finance.js. Après le signe =, tout est du JSON valide. */
((window.RESEAU ??= {}).fiches ??= {}).finance = {
 "budget": {
  "chapitres": [
   {
    "titre": "Faire son budget",
    "sous": "Cinq étapes, avec un papier et un crayon",
    "texte": [
     "Un budget répond à deux questions : combien arrive, et où ça va ? Il sert à choisir avant de dépenser, pas à se punir."
    ],
    "avantages": [
     "On voit venir les mois difficiles.",
     "On sait ce qu’on peut dépenser sans inquiétude.",
     "On peut enfin prévoir un projet."
    ],
    "faire": [
     [
      "Écrire ce qui entre",
      "Prenez le montant qui arrive vraiment dans le compte, pas le salaire annoncé."
     ],
     [
      "Écrire ce qui sort",
      "Regardez les factures et les relevés récents."
     ],
     [
      "Séparer besoins et désirs",
      "Un besoin est essentiel : toit, nourriture, vêtements, médicaments. Un désir peut attendre."
     ],
     [
      "Donner un rôle au reste",
      "Une dette, une réserve ou un plaisir : décidez-le d’avance."
     ],
     [
      "Comparer chaque mois",
      "Si le budget et la réalité ne se ressemblent pas, corrigez le budget."
     ]
    ],
    "pieges": [
     [
      "Compter sur la paie brute",
      "Les impôts et les cotisations partent avant que l’argent arrive."
     ],
     [
      "Oublier tous les plaisirs",
      "Un budget trop dur ne dure pas. Gardez une petite somme libre."
     ]
    ],
    "schemas": [
     {
      "type": "etapes",
      "titre": "Le parcours d’une paie",
      "sous": "Un ordre courant pour répartir son argent. À adapter à votre situation.",
      "etapes": [
       [
        "Paie brute",
        "Le montant avant toute retenue"
       ],
       [
        "Retenues",
        "Impôts, RRQ, assurance-emploi, RQAP"
       ],
       [
        "Paie nette",
        "Ce que vous pouvez vraiment utiliser"
       ],
       [
        "Besoins",
        "Logement, nourriture, transport"
       ],
       [
        "Dettes",
        "Paiements minimums, puis taux élevés"
       ],
       [
        "Sécurité",
        "Fonds d’urgence, assurances"
       ],
       [
        "Avenir et plaisir",
        "CELI, REER, projets, sorties"
       ]
      ]
     }
    ]
   },
   {
    "titre": "Un budget complet",
    "sous": "L’exemple de Samira, qui vit seule",
    "texte": [
     "Samira reçoit 2 800 $ par mois, après les retenues. Voici où va son argent."
    ],
    "schemas": [
     {
      "type": "calcul",
      "titre": "Le mois de Samira",
      "sous": "Exemple inventé.",
      "lignes": [
       [
        "2 800 $",
        "Ce qui entre"
       ],
       [
        "− 1 050 $",
        "Loyer et électricité"
       ],
       [
        "− 450 $",
        "Épicerie et pharmacie"
       ],
       [
        "− 250 $",
        "Transport"
       ],
       [
        "− 140 $",
        "Téléphone, internet, assurance habitation"
       ],
       [
        "− 200 $",
        "Paiements de dettes"
       ],
       [
        "− 160 $",
        "Dépenses de l’année, mises de côté"
       ],
       [
        "− 300 $",
        "Sorties, vêtements, cadeaux"
       ],
       [
        "− 150 $",
        "Épargne, le jour de la paie"
       ],
       [
        "100 $",
        "Ce qui reste, pour les surprises"
       ]
      ]
     }
    ],
    "pieges": [
     [
      "Copier le budget d’un autre",
      "Le loyer, la famille et la santé changent tout. Votre budget n’a pas à ressembler à celui-ci."
     ]
    ]
   },
   {
    "titre": "Trouver où l’argent disparaît",
    "sous": "Les petites sommes et les paiements oubliés",
    "texte": [
     "Souvent, ce n’est pas un gros achat qui vide le compte. Ce sont de petites sommes qui reviennent."
    ],
    "faire": [
     [
      "Tout noter pendant un ou deux mois",
      "Un carnet ou le téléphone suffit. Notez aussi le café et le stationnement."
     ],
     [
      "Relire son relevé ligne par ligne",
      "Cherchez les abonnements que vous n’utilisez plus."
     ],
     [
      "Choisir une ou deux coupes",
      "Mieux vaut une coupe facile à garder que dix coupes abandonnées."
     ]
    ],
    "pieges": [
     [
      "Attendre d’avoir fini de compter",
      "Annulez dès aujourd’hui ce qui ne sert plus."
     ]
    ],
    "schemas": [
     {
      "type": "calcul",
      "titre": "Un café de 3 $ par jour",
      "sous": "Sur une année.",
      "lignes": [
       [
        "3 $",
        "Par jour"
       ],
       [
        "× 365",
        "Jours dans l’année"
       ],
       [
        "1 095 $",
        "Par année"
       ]
      ],
      "note": "Le but n’est pas d’interdire le café, mais de savoir ce qu’il coûte et de choisir."
     }
    ]
   },
   {
    "titre": "Les dépenses d’une fois par année",
    "sous": "Celles qui surprennent tout le monde",
    "texte": [
     "Les pneus, la rentrée, les cadeaux ou l’immatriculation ne sont pas de vraies surprises. On sait qu’elles viendront."
    ],
    "faire": [
     [
      "Faire la liste",
      "Relisez les relevés des 12 derniers mois."
     ],
     [
      "Diviser le total par 12",
      "C’est la somme à mettre de côté chaque mois."
     ],
     [
      "Ranger cet argent ailleurs",
      "Un compte séparé évite de le dépenser."
     ]
    ],
    "schemas": [
     {
      "type": "calcul",
      "titre": "Étaler les grosses dépenses",
      "sous": "Exemple inventé.",
      "lignes": [
       [
        "600 $",
        "Entretien de l’auto"
       ],
       [
        "500 $",
        "Cadeaux et fêtes"
       ],
       [
        "420 $",
        "Rentrée et vêtements"
       ],
       [
        "400 $",
        "Dentiste et lunettes"
       ],
       [
        "1 920 $",
        "Total de l’année"
       ],
       [
        "160 $",
        "À mettre de côté par mois"
       ]
      ]
     }
    ]
   },
   {
    "titre": "Il manque de l’argent",
    "sous": "Quand on dépense plus qu’on reçoit",
    "texte": [
     "Si cela arrive chaque mois, la différence devient une dette. Agissez tôt : il reste alors plus de choix."
    ],
    "faire": [
     [
      "Protéger l’essentiel",
      "Le loyer, la nourriture, les médicaments et l’électricité passent en premier."
     ],
     [
      "Arrêter les nouveaux achats à crédit",
      "Sinon, le trou se creuse pendant que vous le remplissez."
     ],
     [
      "Appeler avant la date",
      "Un prêteur peut parfois étaler ou réduire un paiement."
     ],
     [
      "Vérifier les aides",
      "Une déclaration de revenus à jour peut ouvrir le droit à des versements."
     ],
     [
      "Voir une ACEF",
      "Quelqu’un regarde les chiffres avec vous, sans juger."
     ]
    ],
    "pieges": [
     [
      "Payer celui qui crie le plus fort",
      "Un appel insistant n’est pas toujours la dette la plus urgente."
     ],
     [
      "Emprunter pour finir le mois",
      "Le mois prochain commence alors avec un paiement de plus."
     ]
    ],
    "liens": [
     [
      "F:perte-de-revenu",
      "Je n’ai plus de paie."
     ],
     [
      "F:credit",
      "Je n’arrive plus à payer mes dettes."
     ],
     [
      "D:dettes-et-recouvrement",
      "Une agence m’appelle."
     ]
    ]
   },
   {
    "titre": "Un revenu qui change",
    "sous": "Pourboires, contrats, heures variables",
    "faire": [
     [
      "Partir du plus petit mois",
      "Faites votre budget avec le revenu le plus bas des derniers mois."
     ],
     [
      "Remplir une réserve les bons mois",
      "Elle paie les factures des mois plus faibles."
     ],
     [
      "Mettre l’impôt à part",
      "Si personne ne le retient pour vous, il faudra le payer plus tard."
     ]
    ],
    "pieges": [
     [
      "Dépenser le bon mois au complet",
      "Il doit souvent payer aussi le mois d’après."
     ]
    ],
    "schemas": [
     {
      "type": "barres",
      "titre": "Quatre mois de pourboires",
      "sous": "Exemple inventé. Le budget se fait sur 2 100 $.",
      "lignes": [
       {
        "nom": "Mai",
        "valeur": 2600,
        "part": 2100,
        "affiche": "2 600 $"
       },
       {
        "nom": "Juin",
        "valeur": 3100,
        "part": 2100,
        "affiche": "3 100 $"
       },
       {
        "nom": "Juillet",
        "valeur": 3000,
        "part": 2100,
        "affiche": "3 000 $"
       },
       {
        "nom": "Août",
        "valeur": 2100,
        "part": 2100,
        "affiche": "2 100 $"
       }
      ],
      "legende": [
       "Budget du mois",
       "Réserve"
      ]
     }
    ]
   },
   {
    "titre": "Partager les dépenses à deux",
    "sous": "Moitié-moitié, ou selon le revenu",
    "texte": [
     "Il n’y a pas une seule bonne façon. L’important est d’en parler avant qu’une facture fasse mal."
    ],
    "schemas": [
     {
      "type": "tableau",
      "titre": "2 500 $ de dépenses communes",
      "sous": "Exemple inventé : Léa reçoit 3 000 $ et Noé, 2 000 $.",
      "colonnes": [
       "Façon de faire",
       "Léa paie",
       "Noé paie",
       "Il reste à Noé"
      ],
      "lignes": [
       [
        "Moitié-moitié",
        "1 250 $",
        "1 250 $",
        "750 $"
       ],
       [
        "Selon le revenu",
        "1 500 $",
        "1 000 $",
        "1 000 $"
       ]
      ]
     }
    ],
    "faire": [
     [
      "Choisir ce qui est commun",
      "Loyer, épicerie, enfants : faites la liste ensemble."
     ],
     [
      "Se reparler si un revenu change",
      "Un congé ou une perte d’emploi change ce qui est juste."
     ]
    ],
    "pieges": [
     [
      "Ne rien savoir des comptes",
      "Chacun devrait connaître les factures, les dettes et les dates de paiement du ménage."
     ]
    ],
    "liens": [
     [
      "L:colocation",
      "Partager un loyer avec un colocataire."
     ],
     [
      "D:separation",
      "Quand le couple se sépare."
     ]
    ]
   },
   {
    "titre": "Payer moins de frais à la banque",
    "sous": "Les comptes à frais modiques",
    "texte": [
     "Plusieurs banques offrent un compte simple et peu cher. Il est ouvert à tous."
    ],
    "avantages": [
     "4 $ par mois au maximum.",
     "Au moins 18 paiements ou retraits par mois.",
     "Aucuns frais pour certaines personnes, comme les jeunes, les étudiants et des aînés à faible revenu."
    ],
    "faire": [
     [
      "Compter ses opérations",
      "Regardez combien de paiements vous faites par mois."
     ],
     [
      "Demander le compte à frais modiques",
      "Nommez-le ainsi au comptoir ou au téléphone."
     ],
     [
      "Comparer",
      "L’Agence de la consommation en matière financière du Canada a un outil gratuit."
     ]
    ],
    "pieges": [
     [
      "Payer un forfait trop gros",
      "Un compte à 15 $ par mois coûte 180 $ par année."
     ]
    ]
   },
   {
    "titre": "Savoir où j’en suis vraiment",
    "sous": "La valeur nette",
    "texte": [
     "Le budget regarde le mois. La valeur nette regarde l’ensemble : ce que vous avez, moins ce que vous devez."
    ],
    "schemas": [
     {
      "type": "calcul",
      "titre": "Une valeur nette",
      "sous": "Exemple inventé.",
      "lignes": [
       [
        "25 000 $",
        "Ce que vous possédez"
       ],
       [
        "− 10 000 $",
        "Ce que vous devez"
       ],
       [
        "15 000 $",
        "Votre valeur nette"
       ]
      ],
      "note": "Elle peut être négative, par exemple après des études. Ce qui compte, c’est qu’elle s’améliore."
     }
    ],
    "faire": [
     [
      "La calculer une fois par année",
      "Choisissez toujours le même mois pour comparer."
     ]
    ]
   },
   {
    "titre": "Où trouver de l’aide",
    "sous": "Des gens et des outils",
    "paires": [
     [
      "Une ACEF",
      "Une association de consommateurs qui aide à refaire un budget et à régler ses dettes."
     ],
     [
      "Le Planificateur budgétaire",
      "Un outil gratuit du gouvernement du Canada, en ligne."
     ],
     [
      "Services Québec",
      "Si le revenu ne suffit plus pour l’essentiel : 1 877 767‑8773."
     ],
     [
      "211",
      "Pour trouver une ressource près de chez vous, comme une banque alimentaire."
     ]
    ]
   }
  ],
  "mots": [
   [
    "Revenu net",
    "Ce qui arrive dans le compte après impôts et cotisations."
   ],
   [
    "Dépenses fixes",
    "Loyer, assurances, forfaits : presque identiques chaque mois."
   ],
   [
    "Dépenses variables",
    "Épicerie, sorties, vêtements : c’est là que vous avez le plus de contrôle."
   ],
   [
    "Valeur nette",
    "Tout ce que vous possédez, moins tout ce que vous devez."
   ],
   [
    "Compte à frais modiques",
    "Un compte bancaire simple, à 4 $ par mois au maximum."
   ],
   [
    "ACEF",
    "Une association qui aide les gens à faire leur budget et à régler leurs dettes."
   ]
  ]
 },
 "epargne": {
  "chapitres": [
   {
    "titre": "Par où commencer",
    "sous": "L’ordre qui protège le mieux",
    "texte": [
     "Épargner, ce n’est pas garder ce qui reste. C’est mettre une petite somme de côté en premier, avec un but précis."
    ],
    "faire": [
     [
      "Garder un petit coussin",
      "Quelques centaines de dollars évitent déjà d’emprunter pour une réparation."
     ],
     [
      "Rembourser les dettes chères",
      "Une carte de crédit coûte souvent plus que ce qu’un placement rapporte."
     ],
     [
      "Compléter le fonds d’urgence",
      "Visez de 3 à 6 mois de dépenses."
     ],
     [
      "Penser aux projets",
      "Maison, études, retraite : chaque but a son compte."
     ]
    ],
    "pieges": [
     [
      "Attendre d’avoir plus d’argent",
      "L’habitude compte plus que le montant, au début."
     ],
     [
      "Tout bloquer",
      "Gardez toujours une somme facile à retirer."
     ]
    ],
    "schemas": [
     {
      "type": "calcul",
      "titre": "Rembourser ou épargner ?",
      "sous": "1 000 $ pendant un an. Taux inventés.",
      "lignes": [
       [
        "190 $",
        "Intérêts évités sur une carte à 19 %"
       ],
       [
        "30 $",
        "Intérêts gagnés dans un compte à 3 %"
       ],
       [
        "160 $",
        "L’avantage de rembourser d’abord"
       ]
      ]
     }
    ],
    "liens": [
     [
      "F:credit",
      "Rembourser sa carte plus vite."
     ],
     [
      "F:budget",
      "Trouver la somme à mettre de côté."
     ]
    ]
   },
   {
    "titre": "Fonds d’urgence",
    "sous": "L’argent des vrais imprévus",
    "texte": [
     "C’est une réserve pour un besoin important et soudain : une perte d’emploi, une réparation, un problème de santé."
    ],
    "avantages": [
     "Il évite d’emprunter à un taux élevé.",
     "Il donne du temps pour réfléchir.",
     "Il reste disponible sans pénalité."
    ],
    "faire": [
     [
      "Choisir un premier but",
      "Un mois de dépenses, puis trois."
     ],
     [
      "Ouvrir un compte d’épargne séparé",
      "Prenez-en un avec peu de frais et sans pénalité de retrait."
     ],
     [
      "Programmer un virement",
      "Il part tout seul, le jour de la paie."
     ],
     [
      "Le remplir après usage",
      "Reprenez les virements dès que possible."
     ]
    ],
    "pieges": [
     [
      "S’en servir pour un solde ou un voyage",
      "Ce sont des projets. Ils méritent leur propre compte."
     ],
     [
      "Le placer en bourse",
      "Sa valeur peut baisser juste au moment où vous en avez besoin."
     ]
    ],
    "schemas": [
     {
      "type": "barres",
      "titre": "Un peu chaque semaine",
      "sous": "Ce qu’on a après un an, sans compter les intérêts.",
      "lignes": [
       {
        "nom": "5 $",
        "valeur": 260,
        "affiche": "260 $"
       },
       {
        "nom": "10 $",
        "valeur": 520,
        "affiche": "520 $"
       },
       {
        "nom": "15 $",
        "valeur": 780,
        "affiche": "780 $"
       },
       {
        "nom": "20 $",
        "valeur": 1040,
        "affiche": "1 040 $"
       }
      ]
     },
     {
      "type": "calcul",
      "titre": "Combien viser ?",
      "sous": "Exemple inventé.",
      "lignes": [
       [
        "2 500 $",
        "Dépenses par mois"
       ],
       [
        "× 3",
        "Mois de protection"
       ],
       [
        "7 500 $",
        "Le fonds d’urgence"
       ]
      ]
     }
    ]
   },
   {
    "titre": "CELI",
    "sous": "Pour presque tous les projets",
    "texte": [
     "Le compte d’épargne libre d’impôt est une enveloppe. On peut y mettre un simple compte d’épargne ou des placements. Ce qu’il rapporte n’est pas imposé."
    ],
    "avantages": [
     "Vous retirez quand vous voulez, sans payer d’impôt.",
     "Les droits non utilisés s’ajoutent à ceux des années suivantes.",
     "Il convient à un petit revenu comme à un grand."
    ],
    "faire": [
     [
      "Vérifier ses droits",
      "Regardez dans Mon dossier, sur le site de l’Agence du revenu du Canada."
     ],
     [
      "Tenir son propre compte",
      "L’Agence met les droits à jour une fois par année, au printemps. Notez vos dépôts depuis."
     ],
     [
      "Choisir ce qu’on met dedans",
      "Argent pour bientôt : compte d’épargne. Argent pour longtemps : des placements sont possibles."
     ]
    ],
    "pieges": [
     [
      "Remettre l’argent la même année",
      "Après un retrait, la place revient seulement le 1er janvier suivant."
     ],
     [
      "Dépasser le plafond du CELI",
      "L’excédent coûte 1 % par mois."
     ]
    ],
    "schemas": [
     {
      "type": "calcul",
      "titre": "Un dépôt de trop",
      "sous": "Exemple inventé.",
      "lignes": [
       [
        "2 000 $",
        "Déposés au-dessus des droits"
       ],
       [
        "20 $",
        "Pénalité par mois, à 1 %"
       ],
       [
        "120 $",
        "Après 6 mois"
       ]
      ],
      "note": "Le plafond annuel est de 7 000 $ en 2026 et de 7 500 $ en 2027."
     }
    ]
   },
   {
    "titre": "REER",
    "sous": "Pour la retraite, avec moins d’impôt maintenant",
    "texte": [
     "L’argent déposé dans un REER réduit le revenu imposable de l’année. L’impôt se paie plus tard, au retrait."
    ],
    "avantages": [
     "Il réduit l’impôt aujourd’hui.",
     "Les placements grandissent sans impôt tant qu’ils restent dans le compte.",
     "Votre employeur ajoute parfois sa part : demandez-le."
    ],
    "faire": [
     [
      "Trouver son maximum",
      "Il est écrit sur votre avis de cotisation fédéral."
     ],
     [
      "Cotiser à temps",
      "Pour l’année 2026, la date limite est le 1er mars 2027."
     ],
     [
      "Placer le remboursement",
      "Mettez-le dans l’épargne ou sur une dette, au lieu de le dépenser."
     ]
    ],
    "pieges": [
     [
      "Retirer avant la retraite",
      "Une partie est retenue tout de suite pour l’impôt, et le retrait s’ajoute à votre revenu."
     ],
     [
      "Cotiser avec un très petit revenu",
      "L’économie d’impôt est faible. Le CELI peut être plus utile."
     ],
     [
      "Dépasser son maximum",
      "Au-delà de 2 000 $ de trop, la pénalité est de 1 % par mois."
     ]
    ],
    "schemas": [
     {
      "type": "calcul",
      "titre": "Une cotisation de 1 000 $",
      "sous": "Avec un taux marginal supposé de 36 %.",
      "lignes": [
       [
        "1 000 $",
        "Déposés dans le REER"
       ],
       [
        "− 360 $",
        "Impôt en moins"
       ],
       [
        "640 $",
        "Le coût réel, cette année"
       ]
      ],
      "note": "Le maximum est de 18 % du revenu gagné, jusqu’à 33 810 $ en 2026 et 35 390 $ en 2027. La dernière cotisation se fait l’année des 71 ans."
     }
    ],
    "liens": [
     [
      "F:retraite",
      "Préparer sa retraite."
     ],
     [
      "F:impots",
      "Comprendre le taux marginal."
     ]
    ]
   },
   {
    "titre": "CELIAPP",
    "sous": "Pour une première maison",
    "texte": [
     "Ce compte combine deux avantages : le dépôt réduit l’impôt, et le retrait pour acheter une première propriété n’est pas imposé."
    ],
    "avantages": [
     "Jusqu’à 8 000 $ par année.",
     "Jusqu’à 40 000 $ dans toute la vie."
    ],
    "faire": [
     [
      "Vérifier les conditions",
      "Il faut résider au Canada, être majeur et ne pas avoir habité récemment une maison dont vous étiez propriétaire."
     ],
     [
      "Prévoir le temps",
      "Le compte peut rester ouvert 15 ans au maximum."
     ],
     [
      "Demander avant de retirer",
      "Le retrait doit respecter des règles pour ne pas être imposé."
     ]
    ],
    "pieges": [
     [
      "Retirer pour autre chose",
      "Le montant s’ajoute alors à votre revenu imposable."
     ]
    ],
    "schemas": [
     {
      "type": "calcul",
      "titre": "Cinq ans de dépôts",
      "sous": "Le chemin le plus rapide.",
      "lignes": [
       [
        "8 000 $",
        "Par année, au maximum"
       ],
       [
        "× 5",
        "Années"
       ],
       [
        "40 000 $",
        "Le maximum à vie"
       ]
      ]
     }
    ],
    "liens": [
     [
      "L:mise-de-fonds",
      "Rassembler la mise de fonds."
     ]
    ]
   },
   {
    "titre": "REEE",
    "sous": "Pour les études d’un enfant",
    "texte": [
     "Vous déposez de l’argent pour les études d’un enfant. Les gouvernements en ajoutent."
    ],
    "avantages": [
     "Ottawa ajoute 20 %, jusqu’à 500 $ par année et 7 200 $ en tout.",
     "Québec ajoute 10 %.",
     "Avec un faible revenu, le Bon d’études peut donner jusqu’à 2 000 $, sans aucun dépôt de votre part."
    ],
    "faire": [
     [
      "Obtenir le numéro d’assurance sociale de l’enfant",
      "Il est nécessaire pour ouvrir le compte."
     ],
     [
      "Demander le Bon d’études",
      "Posez la question, même si vous ne pouvez rien déposer."
     ],
     [
      "Comparer les frais",
      "Demandez ce qui arrive si vous arrêtez les dépôts."
     ]
    ],
    "pieges": [
     [
      "Croire qu’il faut être riche",
      "Le Bon d’études vise justement les familles à faible revenu."
     ],
     [
      "Dépasser 50 000 $",
      "C’est le maximum à vie pour un même enfant, tous comptes réunis."
     ]
    ],
    "schemas": [
     {
      "type": "calcul",
      "titre": "Un dépôt de 2 500 $",
      "sous": "Pour une année.",
      "lignes": [
       [
        "2 500 $",
        "Votre dépôt"
       ],
       [
        "500 $",
        "Ajoutés par Ottawa"
       ],
       [
        "250 $",
        "Ajoutés par Québec"
       ],
       [
        "3 250 $",
        "Dans le compte"
       ]
      ]
     }
    ],
    "liens": [
     [
      "E:prets-et-bourses",
      "L’aide financière pendant les études."
     ]
    ]
   },
   {
    "titre": "Faire grandir son épargne",
    "sous": "Le temps et les intérêts",
    "texte": [
     "Les intérêts rapportent à leur tour des intérêts. Plus on commence tôt, plus l’effet est grand."
    ],
    "faire": [
     [
      "Choisir selon la date",
      "Besoin d’ici 2 ans : la sécurité d’abord. Dans 6 ans ou plus : le temps aide à traverser les baisses."
     ],
     [
      "Demander les frais",
      "Un petit pourcentage, chaque année, finit par compter beaucoup."
     ],
     [
      "Comprendre avant de signer",
      "Si vous ne pouvez pas l’expliquer, posez encore des questions."
     ]
    ],
    "pieges": [
     [
      "Croire à un rendement garanti et élevé",
      "C’est un signe courant de fraude."
     ],
     [
      "Vendre dans la panique",
      "Une baisse devient une perte réelle quand on vend."
     ]
    ],
    "schemas": [
     {
      "type": "barres",
      "titre": "La force du temps",
      "sous": "200 $ par mois à un rendement supposé de 5 % par an, avant inflation et frais.",
      "lignes": [
       {
        "nom": "10 ans",
        "valeur": 31056,
        "part": 24000,
        "affiche": "31 056 $"
       },
       {
        "nom": "20 ans",
        "valeur": 82207,
        "part": 48000,
        "affiche": "82 207 $"
       },
       {
        "nom": "30 ans",
        "valeur": 166452,
        "part": 72000,
        "affiche": "166 452 $"
       },
       {
        "nom": "40 ans",
        "valeur": 305204,
        "part": 96000,
        "affiche": "305 204 $"
       }
      ],
      "legende": [
       "Argent versé",
       "Intérêts composés"
      ]
     }
    ],
    "liens": [
     [
      "F:actifs",
      "Actions, obligations et autres placements."
     ],
     [
      "F:risque",
      "Comprendre le risque."
     ]
    ]
   },
   {
    "titre": "Mon argent est-il protégé ?",
    "sous": "Si la banque fait faillite",
    "texte": [
     "L’assurance-dépôts protège l’argent déposé dans une institution membre. Elle est automatique et gratuite pour vous."
    ],
    "avantages": [
     "À la banque : jusqu’à 100 000 $ par catégorie de dépôt.",
     "Dans une caisse du Québec : un régime du Québec s’applique."
    ],
    "faire": [
     [
      "Vérifier que l’institution est membre",
      "Regardez sur le site de la Société d’assurance-dépôts du Canada."
     ],
     [
      "Séparer les grosses sommes",
      "Au-delà de la limite, demandez comment rester protégé."
     ]
    ],
    "pieges": [
     [
      "Croire que tout est couvert",
      "Les actions, les fonds, les obligations et la cryptomonnaie ne le sont pas."
     ]
    ],
    "liens": [
     [
      "F:surveillance",
      "Qui surveille les banques."
     ]
    ]
   },
   {
    "titre": "Quel compte choisir ?",
    "sous": "Les quatre comptes côte à côte",
    "schemas": [
     {
      "type": "tableau",
      "titre": "Quatre comptes à avantage fiscal",
      "colonnes": [
       "Compte",
       "Sert surtout à",
       "Le dépôt réduit l’impôt",
       "Le retrait est imposé",
       "Plafond"
      ],
      "lignes": [
       [
        "CELI",
        "Tout projet",
        "Non",
        "Non",
        "7 500 $ en 2027"
       ],
       [
        "REER",
        "Retraite",
        "Oui",
        "Oui",
        "18 % du revenu gagné, maximum 35 390 $ en 2027"
       ],
       [
        "CELIAPP",
        "Première propriété",
        "Oui",
        "Non, pour un achat admissible",
        "8 000 $ par an, 40 000 $ à vie"
       ],
       [
        "REEE",
        "Études d’un enfant",
        "Non",
        "Subventions et revenus : oui, pour l’étudiant",
        "50 000 $ à vie par enfant"
       ]
      ]
     }
    ],
    "paires": [
     [
      "Je n’ai pas de réserve",
      "Un compte d’épargne simple, dans un CELI ou non."
     ],
     [
      "Je veux acheter une première maison",
      "Le CELIAPP d’abord, puis le CELI."
     ],
     [
      "J’ai un enfant",
      "Le REEE, au moins pour les subventions."
     ],
     [
      "J’ai un bon revenu et je pense à la retraite",
      "Le REER, souvent avec un CELI."
     ],
     [
      "J’ai un petit revenu",
      "Le CELI, en général."
     ]
    ]
   },
   {
    "titre": "Où trouver de l’aide",
    "sous": "Avant de signer",
    "paires": [
     [
      "Agence du revenu du Canada",
      "Pour vos droits de cotisation, dans Mon dossier."
     ],
     [
      "Autorité des marchés financiers",
      "Pour vérifier qu’un conseiller a le droit de vous vendre un placement."
     ],
     [
      "Une ACEF",
      "Une association de consommateurs qui aide à refaire un budget et à régler ses dettes."
     ],
     [
      "Votre employeur",
      "Pour savoir s’il cotise avec vous à un régime de retraite."
     ]
    ]
   }
  ],
  "mots": [
   [
    "Fonds d’urgence",
    "Un repère courant : 3 à 6 mois de dépenses, dans un compte facile d’accès."
   ],
   [
    "Droits de cotisation",
    "La somme que vous avez encore le droit de déposer."
   ],
   [
    "Court terme",
    "Un besoin d’ici 2 ans environ : la sécurité passe avant le rendement."
   ],
   [
    "Long terme",
    "Un besoin dans 6 ans ou plus : le temps aide à absorber les baisses."
   ],
   [
    "Intérêt composé",
    "Vos intérêts rapportent à leur tour des intérêts."
   ],
   [
    "Rendement",
    "Ce qu’un placement rapporte, en pourcentage."
   ],
   [
    "Assurance-dépôts",
    "La protection de l’argent déposé, si l’institution fait faillite."
   ]
  ]
 },
 "credit": {
  "chapitres": [
   {
    "titre": "Carte de crédit",
    "sous": "Pour payer, pas pour emprunter longtemps",
    "texte": [
     "C’est une limite d’argent prêtée d’avance. Vous l’utilisez pour acheter. Chaque mois, un relevé dit combien vous devez, et avant quelle date payer.",
     "Bien utilisée, elle ne coûte aucun intérêt. Mal utilisée, c’est une des façons les plus chères d’emprunter."
    ],
    "avantages": [
     "Aucun intérêt sur les achats si le relevé est payé au complet, à temps.",
     "Au moins 21 jours pour payer, une fois le relevé envoyé.",
     "Des paiements à temps améliorent votre cote de crédit.",
     "Certaines cartes donnent des remises. Elles valent la peine seulement si elles dépassent les frais annuels."
    ],
    "faire": [
     [
      "Choisir selon votre habitude",
      "Vous payez tout chaque mois ? Cherchez une carte sans frais annuels. Vous gardez souvent un solde ? Cherchez d’abord un taux réduit."
     ],
     [
      "Fixer votre limite",
      "Demandez un montant que vous pourriez rembourser en entier chaque mois. Au Québec, la limite ne peut pas monter sans une demande claire de votre part."
     ],
     [
      "Payer tout le relevé",
      "Notez la date d’échéance. S’il reste une partie du solde après cette date, des intérêts s’ajoutent."
     ],
     [
      "Lire le relevé",
      "Une erreur ? Écrivez à l’émetteur de la carte. Vous avez habituellement un mois."
     ]
    ],
    "pieges": [
     [
      "Payer seulement le minimum",
      "Au Québec, il est d’au moins 5 % du solde. Il évite le retard, mais la dette descend très lentement."
     ],
     [
      "Retirer de l’argent avec la carte",
      "C’est une avance d’argent. Les intérêts courent dès le premier jour, souvent à un taux plus élevé, et des frais peuvent s’ajouter."
     ],
     [
      "Le petit taux de départ",
      "Il est temporaire. Demandez quand il finit, et quel taux le remplace."
     ],
     [
      "« Achetez maintenant, payez plus tard »",
      "Si tout n’est pas payé à la fin de la période, des intérêts s’ajoutent, à un taux souvent élevé."
     ],
     [
      "La carte de magasin",
      "Son taux est généralement plus élevé que celui d’une banque. Les intérêts peuvent dépasser le rabais reçu à la caisse."
     ]
    ],
    "schemas": [
     {
      "type": "barres",
      "titre": "Un solde de 2 000 $ à 19 %",
      "sous": "Les intérêts payés, selon votre façon de rembourser.",
      "lignes": [
       {
        "nom": "Le minimum de 5 % : 7 ans et 5 mois",
        "valeur": 858,
        "affiche": "858 $"
       },
       {
        "nom": "100 $ chaque mois : 2 ans et 1 mois",
        "valeur": 424,
        "affiche": "424 $"
       },
       {
        "nom": "200 $ chaque mois : 11 mois",
        "valeur": 195,
        "affiche": "195 $"
       }
      ],
      "note": "Calcul simplifié : aucun nouvel achat, et un minimum jamais sous 10 $. Au premier mois, le minimum est d’environ 100 $, puis il baisse. Continuer à payer 100 $ change tout."
     }
    ]
   },
   {
    "titre": "Marge de crédit",
    "sous": "Un emprunt souple, à surveiller",
    "texte": [
     "C’est une limite d’argent où vous puisez au besoin. Vous remboursez à votre rythme, avec un minimum chaque mois.",
     "La différence avec la carte : il n’y a pas de période sans intérêt. Les intérêts courent dès le jour du retrait. En échange, le taux est habituellement plus bas."
    ],
    "avantages": [
     "Un taux habituellement plus bas que celui d’une carte ou d’un prêt personnel.",
     "Des intérêts seulement sur la somme utilisée, pas sur toute la limite.",
     "Un remboursement possible en tout temps.",
     "Pratique pour une dépense que vous rembourserez vite, ou pour remplacer un solde de carte plus cher."
    ],
    "faire": [
     [
      "Comparer",
      "Le taux et les conditions changent d’un établissement à l’autre."
     ],
     [
      "Poser trois questions",
      "Le taux est-il variable ? Y a-t-il des frais ? Un bien, comme la maison, sert-il de garantie ?"
     ],
     [
      "Choisir votre propre paiement",
      "Payez les intérêts, plus une part de la dette, chaque mois."
     ],
     [
      "Fixer une date de fin",
      "Décidez avant de retirer l’argent quand la marge reviendra à zéro."
     ]
    ],
    "pieges": [
     [
      "Payer seulement les intérêts",
      "C’est souvent le minimum demandé. À ce rythme, la dette ne se rembourse jamais."
     ],
     [
      "Le taux qui monte",
      "Il est habituellement variable. Si le contrat le prévoit, il peut monter sans avis."
     ],
     [
      "L’argent trop facile",
      "La marge reste ouverte. On peut la remplir de nouveau sans y penser."
     ],
     [
      "La maison en garantie",
      "Le taux est souvent plus bas. Mais si vous ne payez plus, le prêteur peut saisir la maison."
     ]
    ],
    "schemas": [
     {
      "type": "calcul",
      "titre": "10 000 $ sur une marge",
      "sous": "Les intérêts d’un mois, si le taux monte.",
      "lignes": [
       [
        "58 $",
        "À 7 %"
       ],
       [
        "75 $",
        "À 9 %"
       ],
       [
        "10 000 $",
        "La dette après un an, si vous payez seulement les intérêts"
       ]
      ],
      "note": "Taux choisis pour l’exemple. Le vôtre est dans votre contrat."
     }
    ]
   },
   {
    "titre": "Prêt",
    "sous": "Une somme, des paiements égaux, une fin",
    "texte": [
     "Vous recevez une somme en une fois. Vous la remboursez par des paiements égaux, jusqu’à une date connue. Le prêt personnel et le prêt auto suivent ce principe."
    ],
    "avantages": [
     "Vous connaissez le paiement et la date de fin dès le départ.",
     "Le taux reste le même, sauf si le contrat dit qu’il est variable.",
     "Au Québec, vous pouvez rembourser un prêt d’argent avant la fin, sans pénalité. Pour une hypothèque, les règles sont différentes."
    ],
    "faire": [
     [
      "Chercher « obligation totale »",
      "Cette ligne du contrat dit tout ce que vous paierez : la somme empruntée et tous les frais."
     ],
     [
      "Prendre la durée la plus courte possible",
      "Le paiement est plus gros, mais le prêt coûte moins cher."
     ],
     [
      "Vérifier le prêteur",
      "Hors des banques et des caisses, il lui faut un permis. L’Office de la protection du consommateur a un outil pour le vérifier en ligne."
     ],
     [
      "Changer d’avis à temps",
      "Vous avez 2 jours pour annuler un prêt d’argent sans frais, et 10 jours pour un crédit à coût élevé. Il faut rendre la somme reçue."
     ],
     [
      "Garder le choix de l’assurance",
      "Le prêteur peut en exiger une. Vous n’êtes pas obligé de la prendre chez lui."
     ]
    ],
    "pieges": [
     [
      "L’auto payée sur 7 ou 8 ans",
      "Le paiement semble petit. Mais l’auto perd souvent sa valeur plus vite que la dette ne baisse. En cas de vente ou d’accident, vous pouvez devoir plus qu’elle ne vaut."
     ],
     [
      "Le prêt rapide et très cher",
      "Au Canada, la loi limite le taux à 35 % par an, tous frais compris. Un prêt légal peut donc quand même coûter très cher."
     ],
     [
      "Le prêt sur salaire",
      "C’est une petite somme à rendre à la prochaine paie. Dans plusieurs provinces, 300 $ pour 14 jours coûtent 42 $, soit environ 365 % par an. Le Québec ne fait pas partie de ces provinces : la limite de 35 % s’applique."
     ],
     [
      "Le courtier qui se fait payer d’avance",
      "Un courtier en crédit n’a pas le droit de vous demander de l’argent, sauf s’il est membre d’un ordre professionnel."
     ]
    ],
    "schemas": [
     {
      "type": "barres",
      "titre": "Une auto de 25 000 $ à 5 %",
      "sous": "Les intérêts payés, selon la durée du prêt.",
      "lignes": [
       {
        "nom": "3 ans, 749 $ par mois",
        "valeur": 1974,
        "affiche": "1 974 $"
       },
       {
        "nom": "7 ans, 353 $ par mois",
        "valeur": 4681,
        "affiche": "4 681 $"
       }
      ],
      "note": "Exemple de l’Agence de la consommation en matière financière du Canada. Paiements calculés pour cette fiche."
     },
     {
      "type": "calcul",
      "titre": "Une hypothèque de 400 000 $ sur 25 ans",
      "sous": "Le paiement par mois, pour un seul point de plus.",
      "lignes": [
       [
        "2 104 $",
        "À 4 %"
       ],
       [
        "2 326 $",
        "À 5 %"
       ],
       [
        "222 $",
        "La différence, chaque mois"
       ]
      ]
     }
    ]
   },
   {
    "titre": "Dossier et cote de crédit",
    "sous": "Le bâtir, le vérifier, le réparer",
    "texte": [
     "Le dossier raconte comment vous remboursez. La cote le résume par une note, généralement de 300 à 900. Plus elle est haute, mieux c’est. Deux entreprises les tiennent : Equifax et TransUnion."
    ],
    "avantages": [
     "Une bonne cote aide à obtenir un prêt, et souvent à un taux plus bas.",
     "Consulter son propre dossier est gratuit en ligne.",
     "Le consulter soi-même ne fait pas baisser la cote."
    ],
    "faire": [
     [
      "Bâtir",
      "Faites de petits achats avec une carte, et payez-les à temps. Votre demande est refusée ? Une carte garantie par un dépôt peut servir à commencer."
     ],
     [
      "Garder de la place",
      "Utilisez moins de 30 % de votre limite, même si vous payez tout chaque mois."
     ],
     [
      "Vérifier",
      "Demandez votre dossier aux deux entreprises. Elles ne gardent pas toutes les informations aussi longtemps l’une que l’autre."
     ],
     [
      "Corriger",
      "Vous voyez une erreur ? Signalez-la à l’entreprise qui tient le dossier, avec vos preuves."
     ],
     [
      "Réparer",
      "Payez à temps : c’est ce qui compte le plus. Un retard peut rester au dossier jusqu’à 6 ans."
     ]
    ],
    "pieges": [
     [
      "Trop de demandes rapprochées",
      "Elles peuvent faire croire que vous avez un besoin urgent d’argent. Pour une auto ou une hypothèque, comparez les offres en moins de 2 semaines : elles comptent pour une seule demande."
     ],
     [
      "Fermer sa plus vieille carte",
      "Vous pouvez perdre une partie de votre historique. S’il n’y a pas de frais annuels, mieux vaut la garder."
     ],
     [
      "Bloquer un paiement contesté",
      "Vous contestez des frais ? Payez quand même au moins le minimum. Un paiement sauté nuit à la cote."
     ]
    ],
    "schemas": [
     {
      "type": "calcul",
      "titre": "Une limite de 5 000 $",
      "sous": "La part utilisée, vue par un prêteur.",
      "lignes": [
       [
        "20 %",
        "Solde de 1 000 $ : bien"
       ],
       [
        "30 %",
        "Solde de 1 500 $ : le seuil à ne pas dépasser"
       ],
       [
        "90 %",
        "Solde de 4 500 $ : vu comme risqué"
       ]
      ]
     }
    ]
   },
   {
    "titre": "Je n’arrive plus à payer",
    "sous": "Agir tôt laisse plus de choix",
    "texte": [
     "Appelez votre prêteur tôt, avant de manquer un paiement si vous le pouvez. Il peut parfois baisser le taux ou étaler la dette."
    ],
    "faire": [
     [
      "Faire la liste",
      "Écrivez chaque dette : le montant, le paiement minimum et le taux. Cochez celles qui sont en retard."
     ],
     [
      "Appeler chaque prêteur",
      "Demandez un taux plus bas ou des paiements plus petits. Étaler la dette aide tout de suite, mais ajoute des intérêts."
     ],
     [
      "Payer dans le bon ordre",
      "Réglez d’abord les retards. Payez ensuite le minimum partout. Mettez le surplus sur la dette au taux le plus élevé."
     ],
     [
      "Demander de l’aide gratuite",
      "Une association de consommateurs, comme une ACEF, aide à faire un budget et à régler ses dettes."
     ],
     [
      "Répondre à l’avis de 30 jours",
      "Un « avis de déchéance du bénéfice du terme » veut dire que le prêteur va réclamer toute la dette. Vous avez 30 jours pour payer les retards, ou pour demander au tribunal de changer les paiements."
     ]
    ],
    "pieges": [
     [
      "Emprunter pour payer un emprunt",
      "Une avance d’argent sur la carte ajoute des intérêts dès le premier jour."
     ],
     [
      "Regrouper ses dettes sans calculer",
      "Un seul paiement, c’est plus simple. Mais si la durée s’allonge ou si le taux n’est pas plus bas, vous paierez plus au total."
     ],
     [
      "« Nous réglons vos dettes »",
      "Une entreprise qui négocie pour vous, ou qui garde votre argent pour payer vos dettes, a besoin d’un permis de l’Office. Vérifiez-le avant de signer."
     ],
     [
      "Ne rien dire",
      "Le compte peut aller à une agence de recouvrement, puis devant un tribunal."
     ]
    ],
    "schemas": [
     {
      "type": "calcul",
      "titre": "Pourquoi viser le taux le plus élevé",
      "sous": "Ce que coûte une dette de 1 000 $ pendant un an.",
      "lignes": [
       [
        "190 $",
        "Sur une carte à 19 %"
       ],
       [
        "90 $",
        "Sur une marge à 9 %"
       ],
       [
        "100 $",
        "Économie, si vous payez la carte d’abord"
       ]
      ],
      "note": "Taux choisis pour l’exemple. Calcul simplifié."
     }
    ],
    "liens": [
     [
      "D:dettes-et-recouvrement",
      "Vos droits face à une agence, et ce qu’on peut saisir ou non."
     ],
     [
      "F:budget",
      "Voir ce qui entre, ce qui sort, et ce qui reste."
     ]
    ]
   },
   {
    "titre": "Carte, marge ou prêt ?",
    "sous": "Le tableau pour choisir",
    "schemas": [
     {
      "type": "tableau",
      "titre": "Selon votre besoin",
      "colonnes": [
       "Votre besoin",
       "À regarder",
       "Pourquoi"
      ],
      "lignes": [
       [
        "Un achat remboursé ce mois-ci",
        "La carte",
        "Aucun intérêt, si tout le relevé est payé."
       ],
       [
        "Un imprévu, remboursé en quelques mois",
        "La marge",
        "Un taux habituellement plus bas que la carte."
       ],
       [
        "Un gros achat, comme une auto",
        "Le prêt",
        "Un paiement et une date de fin connus."
       ],
       [
        "De l’argent comptant",
        "La marge, pas la carte",
        "L’avance sur la carte coûte habituellement plus cher."
       ],
       [
        "Arriver à la fin du mois",
        "Aucun des trois",
        "Le crédit cache le manque. Commencez par le budget, avec de l’aide."
       ]
      ]
     },
     {
      "type": "tableau",
      "titre": "Les trois, côte à côte",
      "colonnes": [
       "À comparer",
       "Carte",
       "Marge",
       "Prêt"
      ],
      "lignes": [
       [
        "Quand on paie des intérêts",
        "Si le relevé n’est pas payé au complet",
        "Dès le jour du retrait",
        "Dès la date écrite au contrat"
       ],
       [
        "Le taux",
        "Souvent autour de 19 %",
        "Habituellement plus bas, et variable",
        "Fixe ou variable, 35 % au maximum"
       ],
       [
        "Le paiement",
        "Au moins 5 % du solde, au Québec",
        "Souvent les intérêts du mois",
        "Le même montant chaque fois"
       ],
       [
        "La fin",
        "Quand vous payez tout",
        "Quand vous payez tout",
        "À la date prévue, ou avant"
       ],
       [
        "Le risque",
        "Le solde qui traîne",
        "La dette qui ne baisse pas",
        "La durée trop longue"
       ]
      ]
     }
    ]
   },
   {
    "titre": "Où trouver de l’aide",
    "sous": "Qui appeler, et pourquoi",
    "paires": [
     [
      "Votre banque, votre caisse ou votre prêteur",
      "Pour changer un paiement, baisser une limite ou signaler une erreur sur un relevé."
     ],
     [
      "Une association de consommateurs ou une ACEF",
      "Pour le budget et les dettes. La consultation est gratuite dans certaines associations. Le site Tout bien calculé donne la liste par région."
     ],
     [
      "Office de la protection du consommateur",
      "Pour vérifier un permis ou porter plainte contre un commerçant de crédit."
     ],
     [
      "Equifax et TransUnion",
      "Pour votre dossier. Equifax : 1 800 465-7166. TransUnion : 1 800 663-9980."
     ]
    ],
    "liens": [
     [
      "D:vol-d-identite",
      "Quelqu’un emprunte à votre nom ? Quoi faire en premier."
     ]
    ]
   }
  ],
  "mots": [
   [
    "Taux d’intérêt",
    "Le prix annuel de l’argent emprunté."
   ],
   [
    "Taux fixe ou variable",
    "Le fixe est stable pour le terme. Le variable suit le taux préférentiel."
   ],
   [
    "Paiement minimum",
    "Le plus petit montant à payer ce mois-ci pour ne pas être en retard."
   ],
   [
    "Avance d’argent",
    "De l’argent comptant retiré avec une carte de crédit."
   ],
   [
    "Obligation totale",
    "Tout ce que vous rembourserez : la somme empruntée et les frais."
   ],
   [
    "Amortissement",
    "La durée totale pour rembourser. Plus elle est longue, plus l’intérêt total monte."
   ],
   [
    "Cote de crédit",
    "Une note de 300 à 900 qui résume votre historique de remboursement."
   ],
   [
    "Garantie",
    "Un bien que le prêteur peut saisir si vous ne payez plus."
   ]
  ]
 },
 "protection": {
  "mots": [
   [
    "Prime",
    "Le montant payé pour être assuré."
   ],
   [
    "Franchise",
    "La part du sinistre que vous assumez vous-même."
   ],
   [
    "Assurance invalidité",
    "Remplace une partie du revenu si vous ne pouvez plus travailler."
   ],
   [
    "Assurance vie",
    "Verse un capital aux proches qui dépendent de votre revenu."
   ]
  ],
  "cas": "Au Québec, la SAAQ couvre les blessures de la route. Les dommages au véhicule relèvent de votre assureur privé."
 },
 "impots": {
  "chapitres": [
   {
    "titre": "Comment l’impôt est calculé",
    "sous": "Par tranches, comme un escalier",
    "texte": [
     "Le revenu est coupé en tranches. Chaque tranche a son taux. Le taux le plus haut touche seulement les derniers dollars gagnés."
    ],
    "schemas": [
     {
      "type": "tableau",
      "titre": "Les tranches fédérales de 2026",
      "colonnes": [
       "Revenu imposable",
       "Taux"
      ],
      "lignes": [
       [
        "Jusqu’à 58 523 $",
        "14 %"
       ],
       [
        "De 58 523 $ à 117 045 $",
        "20,5 %"
       ],
       [
        "De 117 045 $ à 181 440 $",
        "26 %"
       ],
       [
        "De 181 440 $ à 258 482 $",
        "29 %"
       ],
       [
        "Plus de 258 482 $",
        "33 %"
       ]
      ],
      "note": "Le Québec a aussi ses propres tranches. La première s’arrête à 54 345 $ en 2026 et à 56 055 $ en 2027."
     },
     {
      "type": "calcul",
      "titre": "Avec 65 000 $ de revenu imposable",
      "sous": "Calcul fédéral, avant les crédits. Il montre l’idée, pas votre impôt réel.",
      "lignes": [
       [
        "8 193 $",
        "14 % sur les premiers 58 523 $"
       ],
       [
        "1 328 $",
        "20,5 % sur les 6 477 $ qui restent"
       ],
       [
        "9 521 $",
        "Au total, soit environ 14,6 % du revenu"
       ]
      ]
     }
    ],
    "pieges": [
     [
      "Refuser une augmentation à cause de l’impôt",
      "Le nouveau taux touche seulement les dollars au-dessus de la limite. Certaines aides peuvent baisser, mais pas toute la paie."
     ]
    ]
   },
   {
    "titre": "Faire ses déclarations",
    "sous": "Deux au Québec : une par gouvernement",
    "texte": [
     "Chaque année, vous envoyez une déclaration à Revenu Québec et une autre à l’Agence du revenu du Canada."
    ],
    "faire": [
     [
      "Rassembler ses papiers",
      "Les feuillets de l’employeur, de la banque et des programmes d’aide, puis les reçus."
     ],
     [
      "Choisir sa façon",
      "Un logiciel, des bénévoles ou un professionnel."
     ],
     [
      "Envoyer à temps",
      "Au fédéral, la date habituelle est le 30 avril. Un travailleur autonome a jusqu’au 15 juin, mais doit payer au 30 avril."
     ],
     [
      "Lire l’avis de cotisation",
      "Ce document confirme le résultat. Comparez-le à votre déclaration."
     ],
     [
      "Garder les papiers 6 ans",
      "Le gouvernement peut demander des preuves."
     ]
    ],
    "pieges": [
     [
      "Oublier un petit revenu",
      "Un deuxième emploi, un contrat ou des pourboires se déclarent aussi."
     ],
     [
      "Ne pas dire qu’on a déménagé ou changé de situation",
      "Un versement peut être retardé, ou devoir être remboursé."
     ]
    ],
    "schemas": [
     {
      "type": "etapes",
      "titre": "Une année d’impôt",
      "etapes": [
       [
        "Janvier et février",
        "Les feuillets arrivent. On les range au même endroit."
       ],
       [
        "Mars et avril",
        "On prépare et on envoie les deux déclarations."
       ],
       [
        "Le 30 avril",
        "Date habituelle pour envoyer et payer, au fédéral."
       ],
       [
        "Après",
        "L’avis de cotisation arrive. On le vérifie et on le garde."
       ]
      ]
     }
    ]
   },
   {
    "titre": "De l’argent à réclamer",
    "sous": "Même avec un très petit revenu",
    "texte": [
     "Plusieurs versements dépendent de la déclaration de revenus. Sans elle, le gouvernement ne peut pas les calculer."
    ],
    "faire": [
     [
      "Déclarer même zéro",
      "C’est utile pour les aides, pas seulement pour l’impôt."
     ],
     [
      "Le faire à deux",
      "Pour l’allocation pour enfants, votre conjoint doit aussi envoyer sa déclaration."
     ],
     [
      "Tenir son dossier à jour",
      "Adresse, compte bancaire, naissance, séparation : annoncez les changements."
     ]
    ],
    "pieges": [
     [
      "Payer quelqu’un pour toucher ces aides",
      "Elles sont gratuites à demander. Voyez d’abord les bénévoles."
     ]
    ],
    "schemas": [
     {
      "type": "tableau",
      "titre": "Quatre aides à connaître",
      "sous": "Montants maximaux. Ils baissent quand le revenu monte.",
      "colonnes": [
       "Aide",
       "Pour qui",
       "Maximum"
      ],
      "lignes": [
       [
        "Allocation canadienne pour enfants",
        "Familles, de juillet 2026 à juin 2027",
        "8 157 $ par année par enfant de moins de 6 ans, 6 883 $ de 6 à 17 ans"
       ],
       [
        "Crédit pour la solidarité (Québec)",
        "Revenu faible ou moyen, de juillet 2026 à juin 2027",
        "1 281 $ par année pour une personne vivant seule"
       ],
       [
        "Prime au travail (Québec)",
        "Travailleurs à faible revenu",
        "1 207 $ pour une personne seule, en 2026"
       ],
       [
        "Allocation pour l’épicerie et les besoins essentiels",
        "Revenu faible ou moyen",
        "445 $ par adulte et 234 $ par enfant"
       ]
      ]
     }
    ]
   },
   {
    "titre": "Déduction ou crédit ?",
    "sous": "Deux façons de payer moins",
    "texte": [
     "La déduction réduit le revenu sur lequel l’impôt est calculé. Le crédit réduit l’impôt lui-même."
    ],
    "schemas": [
     {
      "type": "calcul",
      "titre": "Une déduction de 1 000 $",
      "sous": "Une cotisation REER, avec un taux marginal supposé de 36 %.",
      "lignes": [
       [
        "1 000 $",
        "Retirés du revenu imposable"
       ],
       [
        "× 36 %",
        "Le taux sur ces dollars"
       ],
       [
        "360 $",
        "Impôt en moins, environ"
       ]
      ]
     }
    ],
    "paires": [
     [
      "Crédit remboursable",
      "Il peut être versé même si vous ne devez aucun impôt."
     ],
     [
      "Crédit non remboursable",
      "Il réduit l’impôt, mais ne descend pas sous zéro."
     ],
     [
      "Gain en capital",
      "Le profit à la vente d’un placement. En règle générale, la moitié est imposable."
     ]
    ],
    "pieges": [
     [
      "Dépenser pour économiser de l’impôt",
      "Une dépense de 100 $ ne vous rend jamais 100 $."
     ],
     [
      "Confondre remboursement et cadeau",
      "Un remboursement d’impôt, c’est souvent votre propre argent payé en trop pendant l’année."
     ]
    ],
    "liens": [
     [
      "F:epargne",
      "CELI, REER, CELIAPP et REEE."
     ],
     [
      "E:contribution-parentale",
      "Les frais de garde et l’impôt."
     ]
    ]
   },
   {
    "titre": "Les faire remplir gratuitement",
    "sous": "Les bénévoles en impôt",
    "texte": [
     "Des bénévoles remplissent les déclarations des personnes au revenu modeste, quand leur situation est simple. Au Québec, c’est le Service d’aide en impôt."
    ],
    "avantages": [
     "C’est gratuit pour la déclaration fédérale.",
     "Vous pouvez poser vos questions à une personne."
    ],
    "faire": [
     [
      "Vérifier son revenu",
      "Le tableau donne les limites suggérées."
     ],
     [
      "Trouver une clinique près de chez soi",
      "La liste est sur le site de l’Agence du revenu du Canada."
     ],
     [
      "Apporter tous ses papiers",
      "Pièce d’identité, feuillets et avis de l’an dernier."
     ]
    ],
    "pieges": [
     [
      "Attendre la fin d’avril",
      "Les places se remplissent."
     ],
     [
      "Une situation plus compliquée",
      "Une entreprise ou un immeuble loué demande souvent un professionnel."
     ]
    ],
    "schemas": [
     {
      "type": "tableau",
      "titre": "Les revenus suggérés",
      "colonnes": [
       "Taille de la famille",
       "Revenu total"
      ],
      "lignes": [
       [
        "1 personne",
        "40 000 $"
       ],
       [
        "2 personnes",
        "55 000 $"
       ],
       [
        "3 personnes",
        "60 000 $"
       ],
       [
        "4 personnes",
        "65 000 $"
       ],
       [
        "5 personnes",
        "70 000 $"
       ]
      ],
      "note": "De petits frais peuvent s’ajouter pour la déclaration du Québec."
     }
    ]
   },
   {
    "titre": "Je dois de l’impôt",
    "sous": "Et je ne peux pas tout payer",
    "texte": [
     "Le pire est de ne rien envoyer. La pénalité de retard s’évite en produisant la déclaration à temps, même sans payer."
    ],
    "faire": [
     [
      "Envoyer la déclaration à temps",
      "Même si le compte est vide."
     ],
     [
      "Payer ce qu’on peut",
      "Les intérêts se calculent sur ce qui reste."
     ],
     [
      "Proposer une entente",
      "Au fédéral, faites-le dans Mon dossier ou au 1 866 256‑1147, du lundi au vendredi, de 7 h à 22 h."
     ],
     [
      "Faire de même avec Revenu Québec",
      "Les deux dettes sont séparées."
     ]
    ],
    "pieges": [
     [
      "Ignorer les lettres",
      "La dette grossit, et les choix diminuent."
     ],
     [
      "Payer l’impôt avec une carte de crédit",
      "Comparez d’abord avec une entente de paiement."
     ]
    ],
    "schemas": [
     {
      "type": "calcul",
      "titre": "Trois mois de retard",
      "sous": "Pour 2 000 $ d’impôt dû au fédéral, avant les intérêts.",
      "lignes": [
       [
        "100 $",
        "Pénalité de 5 %"
       ],
       [
        "60 $",
        "1 % par mois, pendant 3 mois"
       ],
       [
        "160 $",
        "Pénalité totale"
       ]
      ],
      "note": "Le 1 % par mois s’arrête après 12 mois."
     }
    ],
    "liens": [
     [
      "D:dettes-et-recouvrement",
      "Vos droits face à une dette."
     ]
    ]
   },
   {
    "titre": "Je ne suis pas d’accord",
    "sous": "Contester un avis de cotisation",
    "faire": [
     [
      "Relire l’avis",
      "Trouvez la ligne qui a changé et la raison donnée."
     ],
     [
      "Appeler",
      "Une erreur simple se règle parfois avec un document."
     ],
     [
      "S’opposer par écrit",
      "Au fédéral, vous avez 90 jours après l’avis, ou un an après la date limite de production. Le délai le plus long s’applique."
     ]
    ],
    "pieges": [
     [
      "Croire qu’un seul avis suffit",
      "Le Québec et le Canada prennent chacun leur décision. Il faut contester chaque avis."
     ]
    ],
    "liens": [
     [
      "D:repondre-a-un-avis",
      "Répondre à une lettre officielle."
     ]
    ]
   },
   {
    "titre": "Reconnaître une fraude",
    "sous": "Faux textos, faux appels",
    "texte": [
     "Les fraudeurs aiment la saison des impôts. Ils promettent un remboursement ou menacent de vous faire arrêter."
    ],
    "faire": [
     [
      "Raccrocher et ne pas cliquer",
      "Prenez le temps, même si on vous presse."
     ],
     [
      "Vérifier soi-même",
      "Ouvrez Mon dossier, ou appelez au numéro du site officiel."
     ],
     [
      "Agir si c’est trop tard",
      "Appelez votre banque tout de suite."
     ]
    ],
    "paires": [
     [
      "Carte-cadeau ou cryptomonnaie",
      "L’Agence du revenu du Canada n’en demande jamais."
     ],
     [
      "Texto avec un remboursement",
      "L’Agence n’envoie pas d’argent par texto ni par transfert électronique."
     ],
     [
      "Menace d’arrestation",
      "L’Agence ne menace jamais de vous arrêter ou de vous expulser."
     ]
    ],
    "liens": [
     [
      "D:vol-d-identite",
      "Quelqu’un utilise mon identité."
     ]
    ]
   },
   {
    "titre": "Où trouver de l’aide",
    "sous": "Selon la question",
    "paires": [
     [
      "Agence du revenu du Canada",
      "Pour la déclaration fédérale et l’allocation canadienne pour enfants."
     ],
     [
      "Revenu Québec",
      "Pour la déclaration du Québec, le crédit pour la solidarité et la prime au travail."
     ],
     [
      "Service d’aide en impôt",
      "Pour des bénévoles, si votre revenu est modeste."
     ],
     [
      "Un comptable ou un fiscaliste",
      "Pour une entreprise, un immeuble ou une succession."
     ]
    ]
   }
  ],
  "mots": [
   [
    "Revenu imposable",
    "Le revenu qui reste après les déductions."
   ],
   [
    "Taux marginal",
    "Le taux payé sur le prochain dollar gagné, pas sur tout le revenu."
   ],
   [
    "Déduction",
    "Réduit le revenu imposable. Exemple : une cotisation REER."
   ],
   [
    "Crédit d’impôt",
    "Réduit directement l’impôt à payer."
   ],
   [
    "Gain en capital",
    "Profit à la vente d’un placement. En règle générale, la moitié est imposable."
   ],
   [
    "Feuillet",
    "Le document qui résume un revenu ou une retenue de l’année."
   ],
   [
    "Avis de cotisation",
    "La lettre qui confirme le résultat de votre déclaration."
   ]
  ]
 },
 "retraite": {
  "mots": [
   [
    "RRQ",
    "Rente liée au travail : dès 60 ans, 100 % à 65 ans, jusqu’à 158,8 % à 72 ans."
   ],
   [
    "PSV",
    "Pension fédérale dès 65 ans, majorée de 36 % si elle est reportée à 70 ans."
   ],
   [
    "Régime d’employeur",
    "À prestations déterminées (rente prévue) ou à cotisations déterminées (selon les marchés)."
   ],
   [
    "Testament",
    "Notarié, olographe ou devant témoins. Sans lui, la loi décide du partage."
   ]
  ],
  "cas": "Une rente RRQ de 1 000 $ par mois à 65 ans devient 640 $ à 60 ans, ou 1 588 $ à 72 ans."
 },
 "marches": {
  "mots": [
   [
    "Marché primaire",
    "Les titres sont vendus pour la première fois. L’émetteur reçoit l’argent."
   ],
   [
    "Marché secondaire",
    "Les investisseurs s’échangent des titres déjà émis."
   ],
   [
    "Marché monétaire",
    "Prêts de moins d’un an entre grands acteurs."
   ],
   [
    "Marché des changes",
    "On y échange les devises."
   ]
  ],
  "cas": "Quand vous achetez une action en Bourse, l’argent va au vendeur, pas à l’entreprise."
 },
 "institutions": {
  "mots": [
   [
    "Banque",
    "Reçoit des dépôts et accorde des prêts, comme la Banque Nationale ou BMO."
   ],
   [
    "Coopérative",
    "Appartient à ses membres, comme Desjardins."
   ],
   [
    "Assureur",
    "Regroupe les primes pour payer les sinistres."
   ],
   [
    "Caisse de retraite",
    "Investit pour payer des rentes. La Caisse (CDPQ) gère notamment les fonds du RRQ."
   ]
  ],
  "cas": "La marge d’intérêt d’une banque : elle prête à 6 %, paie 2 % sur les dépôts et garde 4 % avant ses frais.",
  "schemas": [
   {
    "type": "chemins",
    "titre": "Comment l’argent circule",
    "sous": "Deux chemins mènent de l’épargne aux projets.",
    "depart": [
     "Ceux qui ont de l’argent",
     "Ménages, caisses de retraite, entreprises en surplus"
    ],
    "voies": [
     [
      "Par une institution",
      "La banque reçoit le dépôt, puis prête. Elle assume le risque."
     ],
     [
      "Par un marché",
      "L’investisseur achète directement l’action ou l’obligation."
     ]
    ],
    "arrivee": [
     "Ceux qui en ont besoin",
     "Acheteurs de maison, entreprises, gouvernements"
    ]
   }
  ],
  "piege": {
   "titre": "Penser que l’argent dort à la banque",
   "texte": "Une grande partie des dépôts est prêtée ou investie."
  }
 },
 "instruments": {
  "mots": [
   [
    "Dépôt",
    "Votre argent, prêté à l’institution et remboursable."
   ],
   [
    "Titre",
    "Une action ou une obligation négociable."
   ],
   [
    "Option",
    "Le droit, sans obligation, d’acheter ou de vendre à un prix fixé."
   ],
   [
    "Contrat à terme",
    "L’obligation d’acheter ou de vendre à une date et à un prix fixés."
   ]
  ],
  "cas": "Les produits dérivés tirent leur valeur d’un autre actif : une action, un taux, un baril de pétrole.",
  "quebec": "La Bourse de Montréal se spécialise dans les dérivés. Les actions canadiennes se négocient surtout à Toronto."
 },
 "services": {
  "mots": [
   [
    "Paiements",
    "Virements, cartes et chèques passent d’une institution à l’autre."
   ],
   [
    "Courtage",
    "Transmet vos ordres au marché."
   ],
   [
    "Compensation",
    "Une chambre se place entre acheteur et vendeur pour garantir l’échange."
   ],
   [
    "Garde de titres",
    "Conserve et enregistre qui possède quoi."
   ]
  ],
  "cas": "Une vente d’actions au Canada se règle un jour ouvrable après la transaction (T+1)."
 },
 "politique-monetaire": {
  "mots": [
   [
    "Taux directeur",
    "Le taux cible pour les prêts d’un jour entre institutions."
   ],
   [
    "Cible d’inflation",
    "2 %, au milieu d’une fourchette de 1 à 3 %."
   ],
   [
    "Taux préférentiel",
    "Le taux de base des banques, qui suit le taux directeur."
   ],
   [
    "Assouplissement quantitatif",
    "Acheter des obligations pour faire baisser les taux à long terme."
   ]
  ],
  "cas": "La Banque du Canada a porté son taux directeur à 2,75 % le 9 décembre 2026.",
  "schemas": [
   {
    "type": "etapes",
    "titre": "Quand le taux directeur monte",
    "sous": "Une réaction en chaîne, avec des délais.",
    "etapes": [
     [
      "Le taux directeur monte",
      "La Banque du Canada agit"
     ],
     [
      "Emprunter coûte plus",
      "Prêts et hypothèques"
     ],
     [
      "On dépense moins",
      "Ménages et entreprises"
     ],
     [
      "L’inflation ralentit",
      "Souvent après plus d’un an"
     ]
    ]
   },
   {
    "type": "barres",
    "titre": "Et le prix des obligations baisse",
    "sous": "Obligation de 1 000 $ qui paie 4 % pendant 10 ans, selon le taux du marché.",
    "lignes": [
     {
      "nom": "Taux à 3 %",
      "valeur": 1085,
      "affiche": "1 085 $"
     },
     {
      "nom": "Taux à 4 %",
      "valeur": 1000,
      "affiche": "1 000 $"
     },
     {
      "nom": "Taux à 5 %",
      "valeur": 923,
      "affiche": "923 $"
     }
    ]
   }
  ],
  "piege": {
   "titre": "Confondre la Banque du Canada et le gouvernement",
   "texte": "Elle fixe le taux directeur de façon indépendante au quotidien."
  }
 },
 "surveillance": {
  "mots": [
   [
    "Capital réglementaire",
    "Le coussin exigé pour absorber les pertes."
   ],
   [
    "Ruée bancaire",
    "Tous retirent en même temps, alors que l’argent est prêté."
   ],
   [
    "Risque systémique",
    "La chute d’un acteur en entraîne d’autres."
   ],
   [
    "Assurance-dépôts",
    "Protège les dépôts admissibles et réduit le risque de panique."
   ]
  ],
  "cas": "Un compte conjoint et un CELI forment deux catégories, chacune protégée jusqu’à 100 000 $.",
  "schemas": [
   {
    "type": "tableau",
    "titre": "Qui surveille quoi au Québec ?",
    "colonnes": [
     "Organisme",
     "Palier",
     "Son rôle"
    ],
    "lignes": [
     [
      "Banque du Canada",
      "Fédéral",
      "Taux directeur, inflation, stabilité du système"
     ],
     [
      "BSIF",
      "Fédéral",
      "Solidité des banques et des assureurs fédéraux"
     ],
     [
      "SADC",
      "Fédéral",
      "Protection des dépôts des institutions membres"
     ],
     [
      "AMF",
      "Québec",
      "Encadrement du secteur financier québécois et protection des dépôts chez Desjardins"
     ],
     [
      "OCRI",
      "Pancanadien",
      "Autoréglementation des courtiers et surveillance des marchés"
     ]
    ],
    "note": "Les actions, les FNB (fonds négociés en Bourse) et les cryptoactifs ne sont pas couverts par l’assurance-dépôts."
   }
  ],
  "piege": {
   "titre": "Croire que tout est garanti",
   "texte": "L’assurance-dépôts ne protège pas contre une baisse de vos placements."
  },
  "quebec": "Vos dépôts admissibles sont protégés jusqu’à 100 000 $ par catégorie et par institution : SADC pour les banques, AMF pour Desjardins."
 },
 "actifs": {
  "mots": [
   [
    "Action",
    "Une part de propriété dans une entreprise."
   ],
   [
    "Obligation",
    "Un prêt à un gouvernement ou à une entreprise, contre des intérêts."
   ],
   [
    "FNB",
    "Un panier de titres qui se négocie en Bourse comme une action."
   ],
   [
    "Actifs non traditionnels",
    "Immobilier, matières premières, capital privé, cryptoactifs."
   ]
  ],
  "cas": "Un seul FNB d’actions mondiales peut contenir des milliers d’entreprises.",
  "schemas": [
   {
    "type": "barres",
    "titre": "L’escalier du risque",
    "sous": "Plus on descend dans la liste, plus le rendement espéré et les pertes possibles augmentent. Longueurs illustratives.",
    "lignes": [
     {
      "nom": "Compte d’épargne",
      "valeur": 1,
      "affiche": "Capital stable"
     },
     {
      "nom": "Obligations d’État",
      "valeur": 2,
      "affiche": "Sensibles aux taux"
     },
     {
      "nom": "Obligations de sociétés",
      "valeur": 3,
      "affiche": "Risque de défaut"
     },
     {
      "nom": "FNB d’actions",
      "valeur": 4,
      "affiche": "Risque de marché"
     },
     {
      "nom": "Actions individuelles",
      "valeur": 5,
      "affiche": "Risque d’entreprise"
     },
     {
      "nom": "Options, cryptoactifs",
      "valeur": 6,
      "affiche": "Perte totale possible"
     }
    ]
   }
  ]
 },
 "analyse": {
  "mots": [
   [
    "Fondamentale",
    "Étudier les profits, la dette et le secteur pour estimer une valeur."
   ],
   [
    "Technique",
    "Étudier les prix et les volumes passés."
   ],
   [
    "Quantitative",
    "Tester des règles avec des données et des statistiques."
   ],
   [
    "Ratio cours-bénéfice",
    "Le prix payé pour chaque dollar de profit annuel."
   ]
  ],
  "cas": "Une action à 60 $ avec un bénéfice de 4 $ se négocie à 15 fois les bénéfices."
 },
 "portefeuille": {
  "mots": [
   [
    "Répartition d’actifs",
    "Le partage entre actions, obligations et liquidités."
   ],
   [
    "Diversification",
    "Combiner des actifs qui ne bougent pas tous ensemble."
   ],
   [
    "Rééquilibrage",
    "Revenir à la répartition cible après de fortes variations."
   ],
   [
    "Horizon",
    "Le temps avant d’avoir besoin de l’argent."
   ]
  ],
  "cas": "Cible 60/40. Après une hausse des actions, vous êtes à 70/30 : rééquilibrer ramène le risque au niveau choisi.",
  "piege": {
   "titre": "Tout miser sur un titre",
   "texte": "Une bonne entreprise peut quand même faire un mauvais placement."
  }
 },
 "strategies": {
  "mots": [
   [
    "Indicielle",
    "Suivre le marché entier à faible coût."
   ],
   [
    "Valeur",
    "Acheter ce qui semble sous-évalué."
   ],
   [
    "Croissance",
    "Payer plus cher pour des profits qui augmentent vite."
   ],
   [
    "Revenu",
    "Rechercher des dividendes et des intérêts réguliers."
   ]
  ],
  "cas": "Achats périodiques : investir 200 $ chaque mois évite d’avoir à deviner le bon moment.",
  "schemas": [
   {
    "type": "barres",
    "titre": "Ce que coûtent les frais",
    "sous": "10 000 $ investis pendant 25 ans, à un rendement supposé de 6 % avant frais.",
    "lignes": [
     {
      "nom": "Frais de 0,2 %",
      "valeur": 40939,
      "affiche": "40 939 $"
     },
     {
      "nom": "Frais de 1 %",
      "valeur": 33864,
      "affiche": "33 864 $"
     },
     {
      "nom": "Frais de 2 %",
      "valeur": 26658,
      "affiche": "26 658 $"
     }
    ],
    "note": "Entre le premier et le dernier, l’écart est de 14 281 $. C’est plus que la mise de départ."
   }
  ],
  "piege": {
   "titre": "Ignorer les frais",
   "texte": "Un écart de 1 ou 2 points par an change fortement le résultat à long terme."
  }
 },
 "trading": {
  "mots": [
   [
    "Ordre au marché",
    "Exécuté tout de suite, au prix disponible."
   ],
   [
    "Ordre à cours limité",
    "Exécuté seulement au prix fixé ou mieux."
   ],
   [
    "Ordre stop",
    "Se déclenche à un seuil, souvent pour limiter une perte."
   ],
   [
    "Vente à découvert",
    "Miser sur une baisse. La perte possible est illimitée."
   ]
  ],
  "cas": "Un stop à 48 $ peut s’exécuter plus bas si le prix ouvre brusquement à 45 $.",
  "schemas": [
   {
    "type": "tableau",
    "titre": "Investir ou négocier : quatre horizons",
    "colonnes": [
     "Style",
     "Durée typique",
     "Temps à y consacrer",
     "Risque principal"
    ],
    "lignes": [
     [
      "Investissement",
      "Des années",
      "Quelques heures par an",
      "Vendre en panique pendant une baisse"
     ],
     [
      "Position",
      "Semaines à mois",
      "Quelques heures par semaine",
      "Changement de tendance"
     ],
     [
      "Swing",
      "Jours à semaines",
      "Environ une heure par jour",
      "Écart de prix pendant la nuit"
     ],
     [
      "Intrajournalier",
      "Minutes à heures",
      "Des journées complètes",
      "Frais, levier et décisions rapides"
     ]
    ],
    "note": "Pour regagner une perte de 20 %, il faut +25 %. Pour une perte de 50 %, il faut +100 %."
   }
  ]
 },
 "risque": {
  "mots": [
   [
    "Volatilité",
    "L’ampleur des variations du prix."
   ],
   [
    "Perte maximale",
    "La plus forte baisse entre un sommet et un creux."
   ],
   [
    "Taille de position",
    "Le nombre de titres, calculé selon la perte acceptée."
   ],
   [
    "Ratio de Sharpe",
    "Le rendement excédentaire obtenu par unité de risque."
   ]
  ],
  "cas": "Capital de 10 000 $, risque de 1 % (100 $). Entrée à 50 $, stop à 48 $ : 100 ÷ 2 = 50 actions.",
  "piege": {
   "titre": "Croire un rendement garanti élevé",
   "texte": "C’est un signe classique de fraude. Vérifiez l’inscription au registre de l’AMF."
  }
 },
 "choix-investissement": {
  "mots": [
   [
    "VAN",
    "Valeur actuelle nette : les entrées d’argent futures ramenées à aujourd’hui, moins la mise."
   ],
   [
    "TRI",
    "Taux de rendement interne : le taux qui rend la VAN égale à zéro."
   ],
   [
    "Délai de récupération",
    "Le temps nécessaire pour regagner la mise de départ."
   ],
   [
    "Analyse de sensibilité",
    "Tester le projet si les ventes ou les coûts changent."
   ]
  ],
  "cas": "Règle de base : une VAN positive crée de la valeur, une VAN négative en détruit.",
  "schemas": [
   {
    "type": "barres",
    "titre": "Faut-il ouvrir ce café ?",
    "sous": "Mise de 100 000 $, puis 30 000 $ par an pendant 5 ans, avec un rendement exigé de 10 %. Chaque barre montre la valeur d’aujourd’hui.",
    "lignes": [
     {
      "nom": "An 1",
      "valeur": 27273,
      "affiche": "27 273 $"
     },
     {
      "nom": "An 2",
      "valeur": 24793,
      "affiche": "24 793 $"
     },
     {
      "nom": "An 3",
      "valeur": 22539,
      "affiche": "22 539 $"
     },
     {
      "nom": "An 4",
      "valeur": 20490,
      "affiche": "20 490 $"
     },
     {
      "nom": "An 5",
      "valeur": 18628,
      "affiche": "18 628 $"
     }
    ],
    "note": "Total actualisé : 123 724 $. Moins la mise de 100 000 $, la VAN est de +13 724 $ : le projet crée de la valeur. Son TRI est d’environ 15,2 %."
   }
  ],
  "piege": {
   "titre": "Oublier le temps",
   "texte": "100 $ reçus dans cinq ans valent moins que 100 $ aujourd’hui."
  }
 },
 "structure-capital": {
  "mots": [
   [
    "Dette",
    "À rembourser avec intérêts, mais les prêteurs n’ont pas de part de propriété."
   ],
   [
    "Capitaux propres",
    "Aucun remboursement obligatoire, mais la propriété est partagée."
   ],
   [
    "CMPC",
    "Coût moyen pondéré du capital : le rendement minimal que les projets doivent dépasser."
   ],
   [
    "Levier",
    "La dette amplifie les gains comme les pertes."
   ]
  ],
  "cas": "60 % d’actions à 10 % et 40 % de dette à 6 %, impôt de 26,5 % : le CMPC est d’environ 7,8 %.",
  "schemas": [
   {
    "type": "colonnes",
    "titre": "Le bilan en une image",
    "sous": "Tout ce que l’entreprise possède a été financé par quelqu’un.",
    "colonnes": [
     {
      "titre": "Ce que l’entreprise possède",
      "lignes": [
       [
        "Actif à court terme",
        "Encaisse, stocks, comptes clients"
       ],
       [
        "Actif à long terme",
        "Équipement, immeubles, logiciels, brevets"
       ]
      ]
     },
     {
      "titre": "D’où vient l’argent",
      "lignes": [
       [
        "Dettes à court terme",
        "Fournisseurs, marge de crédit"
       ],
       [
        "Dettes à long terme",
        "Prêts, obligations"
       ],
       [
        "Capitaux propres",
        "Mise des propriétaires, profits gardés"
       ]
      ]
     }
    ]
   },
   {
    "type": "tableau",
    "titre": "Quatre façons de financer une entreprise",
    "colonnes": [
     "Source",
     "Remboursement",
     "Contrôle cédé",
     "Convient surtout à"
    ],
    "lignes": [
     [
      "Prêt bancaire",
      "Oui, avec intérêts",
      "Aucun, mais des conditions",
      "Entreprise rentable avec des garanties"
     ],
     [
      "Obligations",
      "Oui, à l’échéance",
      "Aucun, mais des conditions",
      "Grande entreprise connue des marchés"
     ],
     [
      "Capital de risque",
      "Non",
      "Oui, souvent un siège au conseil",
      "Jeune entreprise à forte croissance"
     ],
     [
      "Actions en Bourse",
      "Non",
      "Oui, partagé avec le public",
      "Entreprise mature, prête à publier ses résultats"
     ]
    ],
    "note": "Au Québec, le taux général d’impôt combiné des sociétés est de 26,5 % en 2026. Les PME admissibles paient moins."
   }
  ],
  "piege": {
   "titre": "Croire que les actions sont gratuites",
   "texte": "Les actionnaires exigent un rendement, en général plus élevé que celui des prêteurs."
  },
  "quebec": "Une PME peut se tourner vers sa banque, la BDC, Investissement Québec ou le Fonds de solidarité FTQ."
 },
 "fonds-roulement": {
  "mots": [
   [
    "Stocks",
    "De l’argent immobilisé sur les tablettes."
   ],
   [
    "Comptes clients",
    "Les ventes faites, mais pas encore encaissées."
   ],
   [
    "Comptes fournisseurs",
    "Les achats reçus, mais pas encore payés."
   ],
   [
    "Cycle de conversion",
    "Le nombre de jours entre l’argent sorti et l’argent rentré."
   ]
  ],
  "cas": "40 jours en stock + 35 jours pour être payé − 30 jours pour payer = 45 jours à financer."
 },
 "partage-profits": {
  "mots": [
   [
    "Bénéfices réinvestis",
    "Financent la croissance sans dette ni nouveaux actionnaires."
   ],
   [
    "Dividende",
    "Une somme versée pour chaque action détenue."
   ],
   [
    "Rachat d’actions",
    "Moins d’actions en circulation, donc une plus grande part pour chacune."
   ],
   [
    "Ratio de distribution",
    "La part du bénéfice versée en dividendes."
   ]
  ],
  "cas": "Bénéfice de 4 $ par action et dividende de 1 $ : le ratio de distribution est de 25 %."
 },
 "evaluation": {
  "mots": [
   [
    "Flux actualisés",
    "La valeur est la somme des liquidités futures, ramenées à aujourd’hui."
   ],
   [
    "Multiples",
    "Comparer avec des entreprises semblables, par exemple 6 fois le BAIIA."
   ],
   [
    "PAPE",
    "Premier appel public à l’épargne : l’entreprise entre en Bourse."
   ],
   [
    "Rachat par emprunt",
    "Acheter une entreprise surtout avec de la dette."
   ]
  ],
  "cas": "BAIIA de 500 000 $ × 6 = 3 M$. Moins 800 000 $ de dette nette : les actions valent 2,2 M$."
 },
 "tresorerie": {
  "mots": [
   [
    "État des flux de trésorerie",
    "Montre l’argent réel qui entre et qui sort."
   ],
   [
    "Prévisions",
    "Le budget comparé aux résultats, mois après mois."
   ],
   [
    "Couverture",
    "Fixer d’avance un taux de change ou un prix pour réduire l’incertitude."
   ],
   [
    "Gouvernance",
    "Conseil d’administration, audit et contrôles internes."
   ]
  ],
  "cas": "Une PME montréalaise payée en dollars américains peut fixer son taux de change avec un contrat à terme.",
  "piege": {
   "titre": "Confondre profit et liquidités",
   "texte": "Une entreprise rentable peut manquer d’argent si ses clients paient trop tard."
  }
 },
 "revenus-publics": {
  "mots": [
   [
    "Impôt sur le revenu",
    "Progressif : le taux augmente par paliers avec le revenu."
   ],
   [
    "Taxes à la consommation",
    "TPS de 5 % et TVQ de 9,975 % sur la plupart des achats."
   ],
   [
    "Taxe foncière",
    "Calculée selon la valeur de l’immeuble. Principale source de revenus des villes."
   ],
   [
    "Sociétés d’État",
    "Hydro-Québec, la SAQ et Loto-Québec versent leurs profits à l’État."
   ]
  ],
  "cas": "Un achat de 100 $ coûte 114,98 $ : 5,00 $ de TPS et 9,98 $ de TVQ.",
  "schemas": [
   {
    "type": "barres",
    "titre": "D’où vient l’argent du Québec : 168,4 G$",
    "sous": "Budget 2026-2027, prévisions en milliards de dollars.",
    "lignes": [
     {
      "nom": "Impôt des particuliers",
      "valeur": 50.9,
      "affiche": "50,9 G$"
     },
     {
      "nom": "Transferts fédéraux",
      "valeur": 33,
      "affiche": "33,0 G$"
     },
     {
      "nom": "Taxes à la consommation",
      "valeur": 30.7,
      "affiche": "30,7 G$"
     },
     {
      "nom": "Impôts des sociétés",
      "valeur": 14.7,
      "affiche": "14,7 G$"
     },
     {
      "nom": "Cotisations santé",
      "valeur": 9.5,
      "affiche": "9,5 G$"
     },
     {
      "nom": "Sociétés d’État",
      "valeur": 5.9,
      "affiche": "5,9 G$"
     },
     {
      "nom": "Autres revenus",
      "valeur": 23.6,
      "affiche": "23,6 G$"
     }
    ]
   }
  ],
  "piege": {
   "titre": "Craindre le palier d’impôt supérieur",
   "texte": "Seuls les dollars au-dessus du seuil sont imposés au taux plus élevé."
  },
  "quebec": "Trois paliers se partagent la facture : Ottawa, Québec et la municipalité, qui dépend surtout des taxes foncières."
 },
 "depenses-publiques": {
  "mots": [
   [
    "Dépenses courantes",
    "Salaires, médicaments, entretien : consommées dans l’année."
   ],
   [
    "Dépenses en capital",
    "Hôpitaux, écoles, ponts : utilisés pendant des décennies."
   ],
   [
    "Service de la dette",
    "Les intérêts sur les emprunts passés."
   ],
   [
    "Portefeuille",
    "L’enveloppe confiée à un ministère."
   ]
  ],
  "cas": "La santé et les services sociaux représentent environ 41 % des dépenses du Québec en 2026-2027.",
  "schemas": [
   {
    "type": "barres",
    "titre": "Où va l’argent du Québec : 171,6 G$",
    "sous": "Budget 2026-2027, prévisions en milliards de dollars.",
    "lignes": [
     {
      "nom": "Santé et services sociaux",
      "valeur": 70,
      "affiche": "70,0 G$"
     },
     {
      "nom": "Éducation",
      "valeur": 24.4,
      "affiche": "24,4 G$"
     },
     {
      "nom": "Enseignement supérieur",
      "valeur": 11.8,
      "affiche": "11,8 G$"
     },
     {
      "nom": "Service de la dette",
      "valeur": 10.5,
      "affiche": "10,5 G$"
     },
     {
      "nom": "Famille",
      "valeur": 10.1,
      "affiche": "10,1 G$"
     },
     {
      "nom": "Transports",
      "valeur": 7.9,
      "affiche": "7,9 G$"
     },
     {
      "nom": "Autres dépenses",
      "valeur": 36.9,
      "affiche": "36,9 G$"
     }
    ]
   }
  ],
  "piege": {
   "titre": "Comparer des milliards bruts",
   "texte": "Rapportez toujours les montants au PIB ou au nombre d’habitants."
  }
 },
 "transferts": {
  "mots": [
   [
    "Péréquation",
    "Versement fédéral aux provinces dont la capacité fiscale est sous la moyenne."
   ],
   [
    "Transfert en santé",
    "Contribution d’Ottawa aux systèmes de santé provinciaux."
   ],
   [
    "Aide aux ménages",
    "Allocation famille, crédit pour la solidarité, pensions."
   ],
   [
    "Subvention",
    "Somme versée pour soutenir une activité précise."
   ]
  ],
  "cas": "En 2026-2027, Québec prévoit recevoir 13,9 G$ en péréquation."
 },
 "budget-public": {
  "mots": [
   [
    "Surplus",
    "Les revenus dépassent les dépenses."
   ],
   [
    "Déficit",
    "Les dépenses dépassent les revenus sur une année."
   ],
   [
    "Année financière",
    "Du 1er avril au 31 mars à Ottawa et à Québec. Année civile à Montréal."
   ],
   [
    "Vérificateur général",
    "Contrôle de façon indépendante l’usage des fonds publics."
   ]
  ],
  "cas": "Montréal doit adopter un budget équilibré. Celui de 2027 s’élève à 7,95 G$.",
  "schemas": [
   {
    "type": "calcul",
    "titre": "Comment naît un déficit",
    "sous": "Le même budget du Québec, en milliards de dollars.",
    "lignes": [
     [
      "168,4",
      "Revenus"
     ],
     [
      "− 171,6",
      "Dépenses"
     ],
     [
      "− 2,0",
      "Provision pour imprévus"
     ],
     [
      "= −5,2",
      "Déficit comptable"
     ]
    ],
    "note": "Le gouvernement emprunte pour combler ce manque, et l’emprunt s’ajoute à la dette. Une loi exige aussi des versements au Fonds des générations, qui sert à réduire la dette. En les comptant (2,5 G$), le solde passe à −7,7 G$."
   },
   {
    "type": "tableau",
    "titre": "Qui fait quoi ? Les trois paliers",
    "colonnes": [
     "Palier",
     "Revenus principaux",
     "Responsabilités principales",
     "Déficit permis ?"
    ],
    "lignes": [
     [
      "Ottawa",
      "Impôts, TPS",
      "Défense, pensions, assurance-emploi, transferts",
      "Oui"
     ],
     [
      "Québec",
      "Impôts, TVQ, transferts fédéraux",
      "Santé, éducation, famille, routes",
      "Oui, encadré par une loi"
     ],
     [
      "Une municipalité (exemple : Montréal)",
      "Taxes foncières, transferts, tarifs",
      "Eau, rues, police, parcs, transport collectif",
      "Non, au budget de fonctionnement"
     ]
    ],
    "note": "À Montréal, les taxes représentent environ les deux tiers des revenus de la Ville."
   }
  ]
 },
 "dette-publique": {
  "mots": [
   [
    "Obligation",
    "Un prêt des investisseurs au gouvernement, remboursé à une date fixée."
   ],
   [
    "Bon du Trésor",
    "Un emprunt de moins d’un an."
   ],
   [
    "Dette sur PIB",
    "Compare la dette à la taille de l’économie."
   ],
   [
    "Cote de crédit",
    "L’avis d’agences sur la capacité de rembourser."
   ]
  ],
  "cas": "La dette nette du Québec est prévue à 37,9 % du PIB au 31 mars 2027.",
  "piege": {
   "titre": "Confondre déficit et dette",
   "texte": "Le déficit est le manque d’une année. La dette est le total accumulé."
  }
 },
 "politique-budgetaire": {
  "mots": [
   [
    "Politique de relance",
    "Dépenser plus ou taxer moins pour soutenir la demande."
   ],
   [
    "Politique de restriction",
    "Dépenser moins ou taxer plus pour réduire le déficit ou l’inflation."
   ],
   [
    "Stabilisateurs automatiques",
    "L’assurance-emploi augmente d’elle-même en récession."
   ],
   [
    "Effet multiplicateur",
    "L’effet total d’un dollar public. Son ampleur est débattue."
   ]
  ],
  "cas": "À ne pas confondre avec la politique monétaire, menée par la Banque du Canada avec les taux d’intérêt."
 },
 "finance-internationale": {
  "mots": [
   [
    "Taux de change",
    "Le prix d’une devise exprimé dans une autre."
   ],
   [
    "Balance des paiements",
    "Le relevé des échanges d’un pays avec le reste du monde."
   ],
   [
    "Parité des pouvoirs d’achat",
    "L’idée qu’un même panier devrait coûter le même prix partout, une fois converti."
   ],
   [
    "Risque pays",
    "Instabilité politique, contrôle des capitaux, défaut de paiement."
   ]
  ],
  "cas": "1 000 $ US achetés à 1,35 valent 1 350 $ CA. Placement : +8 %. Si le dollar US tombe à 1,28, il reste 1 382 $, soit +2,4 %.",
  "piege": {
   "titre": "Oublier la devise",
   "texte": "Un gain à l’étranger peut disparaître à la conversion."
  }
 },
 "finance-quantitative": {
  "mots": [
   [
    "Black-Scholes",
    "Une formule pour estimer le prix d’une option."
   ],
   [
    "Monte-Carlo",
    "Simuler des milliers de scénarios au hasard pour voir l’éventail des résultats."
   ],
   [
    "Valeur à risque (VaR)",
    "La perte qui ne devrait pas être dépassée, à un niveau de confiance donné."
   ],
   [
    "Surapprentissage",
    "Un modèle parfait sur le passé, mais mauvais dans le réel."
   ]
  ],
  "cas": "VaR d’un jour à 95 % de 1 000 $ : on s’attend à perdre plus de 1 000 $ environ un jour sur vingt.",
  "piege": {
   "titre": "Prendre un modèle pour la réalité",
   "texte": "Un modèle simplifie. Les crises arrivent souvent hors de ses hypothèses."
  }
 },
 "finance-comportementale": {
  "mots": [
   [
    "Aversion aux pertes",
    "Perdre 100 $ fait plus mal que gagner 100 $ ne fait plaisir."
   ],
   [
    "Excès de confiance",
    "Surestimer ses connaissances, donc prendre trop de risque."
   ],
   [
    "Effet de troupeau",
    "Acheter parce que tout le monde achète."
   ],
   [
    "Ancrage",
    "Rester accroché à un chiffre, comme son prix d’achat."
   ]
  ],
  "cas": "Garder un titre perdant « jusqu’à ce qu’il revienne à mon prix » combine ancrage et aversion aux pertes.",
  "schemas": [
   {
    "type": "courbe",
    "titre": "Pourquoi perdre fait si mal",
    "sous": "L’aversion aux pertes, en une courbe illustrative.",
    "note": "La douleur descend plus bas que la joie ne monte. Selon la théorie des perspectives de Kahneman et Tversky, une perte pèse environ deux fois plus qu’un gain égal. Résultat : on vend trop tôt ses gagnants et on garde trop longtemps ses perdants. Quelle spécialité répond à quelle question ?DomaineQuestion centraleOutilsMétiersInternationaleQue vaut cet argent ailleurs ?Taux de change, couvertureCambiste, trésorierQuantitativeQuelle est la probabilité ?Python, statistiques, simulationAnalyste quantitatifComportementalePourquoi agit-on ainsi ?Expériences, donnéesChercheur, conseillerFintechPeut-on faire plus simple ?API, IA, infonuagiqueDéveloppeur, chef de produitDurableQuel est l’impact réel ?Normes ISSB, données ESGAnalyste ESGThéorieQuel est le juste prix ?MEDAF, actualisationChercheur, évaluateurCes domaines se combinent : un robot-conseiller utilise la théorie, le calcul et la technologie."
   }
  ],
  "piege": {
   "titre": "Se croire à l’abri des biais",
   "texte": "Les connaître aide, mais des règles écrites d’avance aident davantage."
  }
 },
 "fintech": {
  "mots": [
   [
    "Robot-conseiller",
    "Un portefeuille géré par des règles automatisées, à frais réduits."
   ],
   [
    "Chaîne de blocs",
    "Un registre partagé, difficile à modifier après coup."
   ],
   [
    "Système bancaire ouvert",
    "Partager ses données financières de façon sécurisée avec d’autres services."
   ],
   [
    "Regtech",
    "Automatiser la conformité et la détection de fraude."
   ]
  ],
  "cas": "Montréal compte des acteurs connus du commerce et des paiements, dont Lightspeed et Nuvei."
 },
 "finance-durable": {
  "mots": [
   [
    "ESG",
    "Critères environnementaux, sociaux et de gouvernance."
   ],
   [
    "Obligation verte",
    "Un emprunt réservé à des projets environnementaux."
   ],
   [
    "Écoblanchiment",
    "Se présenter comme plus vert que la réalité."
   ],
   [
    "Microfinance",
    "De petits prêts à des gens exclus du système bancaire."
   ]
  ],
  "cas": "Le bureau montréalais de l’ISSB travaille à des normes communes pour comparer les entreprises.",
  "quebec": "Montréal accueille un bureau de l’ISSB, l’organisme qui rédige des normes mondiales d’information sur la durabilité."
 },
 "theorie-financiere": {
  "mots": [
   [
    "Valeur temporelle",
    "Un dollar aujourd’hui vaut plus qu’un dollar demain."
   ],
   [
    "Risque et rendement",
    "Espérer plus exige d’accepter plus d’incertitude."
   ],
   [
    "MEDAF (CAPM)",
    "Rendement attendu = taux sans risque + bêta × prime de marché."
   ],
   [
    "Efficience des marchés",
    "L’idée que les prix reflètent déjà l’information connue."
   ]
  ],
  "cas": "Taux sans risque de 3 %, bêta de 1,2 et prime de 5 % : rendement attendu de 9 %.",
  "schemas": [
   {
    "type": "etapes",
    "titre": "La machine à voyager dans le temps",
    "sous": "L’idée la plus utile de toute la finance : la valeur temporelle de l’argent.",
    "etapes": [
     [
      "614 $ aujourd’hui",
      "Capitaliser : avancer dans le temps"
     ],
     [
      "1 000 $ dans 10 ans",
      "Actualiser : ramener à aujourd’hui"
     ]
    ],
    "note": "À 5 % par an, recevoir 614 $ maintenant ou 1 000 $ dans 10 ans revient au même. C’est ce calcul qui sert à évaluer un projet, une obligation ou une entreprise."
   },
   {
    "type": "tableau",
    "titre": "Quelle spécialité répond à quelle question ?",
    "colonnes": [
     "Domaine",
     "Question centrale",
     "Outils",
     "Métiers"
    ],
    "lignes": [
     [
      "Internationale",
      "Que vaut cet argent ailleurs ?",
      "Taux de change, couverture",
      "Cambiste, trésorier"
     ],
     [
      "Quantitative",
      "Quelle est la probabilité ?",
      "Python, statistiques, simulation",
      "Analyste quantitatif"
     ],
     [
      "Comportementale",
      "Pourquoi agit-on ainsi ?",
      "Expériences, données",
      "Chercheur, conseiller"
     ],
     [
      "Fintech",
      "Peut-on faire plus simple ?",
      "API, IA, infonuagique",
      "Développeur, chef de produit"
     ],
     [
      "Durable",
      "Quel est l’impact réel ?",
      "Normes ISSB, données ESG",
      "Analyste ESG"
     ],
     [
      "Théorie",
      "Quel est le juste prix ?",
      "MEDAF, actualisation",
      "Chercheur, évaluateur"
     ]
    ],
    "note": "Ces domaines se combinent : un robot-conseiller utilise la théorie, le calcul et la technologie."
   }
  ]
 },
 "perte-de-revenu": {
  "chapitres": [
   {
    "titre": "Les premiers jours",
    "sous": "Quoi faire, dans l’ordre",
    "texte": [
     "Le plus urgent n’est pas de trouver un emploi demain. C’est de faire les demandes d’aide, puis de faire durer l’argent qui reste."
    ],
    "faire": [
     [
      "Demander l’assurance-emploi",
      "Faites-le en ligne, dès le premier jour sans travail. La demande prend environ une heure."
     ],
     [
      "Rassembler ses papiers",
      "Il faut le numéro d’assurance sociale, les coordonnées de la banque et la liste des emplois des 52 dernières semaines."
     ],
     [
      "Vérifier la dernière paie",
      "Un préavis est souvent obligatoire. Sans préavis, l’employeur peut devoir une indemnité."
     ],
     [
      "Couper vite, mais au bon endroit",
      "Gardez le toit, la nourriture et les médicaments. Mettez en pause ce qui peut attendre."
     ],
     [
      "Prévenir avant les retards",
      "Appelez vos prêteurs. Ils peuvent parfois baisser ou étaler un paiement."
     ]
    ],
    "pieges": [
     [
      "Attendre le relevé d’emploi",
      "Vous pouvez faire la demande sans lui. Les papiers qui manquent s’envoient après."
     ],
     [
      "Laisser passer 4 semaines",
      "Après ce délai, vous risquez de perdre des semaines de prestations."
     ],
     [
      "Vivre sur la carte de crédit",
      "Les intérêts s’ajoutent au moment où la paie manque. Regardez d’abord les aides."
     ]
    ],
    "schemas": [
     {
      "type": "tableau",
      "titre": "Le préavis minimum",
      "sous": "Selon le temps passé chez l’employeur. Sans préavis, l’indemnité est égale au salaire de ces semaines.",
      "colonnes": [
       "Temps au travail",
       "Préavis"
      ],
      "lignes": [
       [
        "Moins de 3 mois",
        "Aucun"
       ],
       [
        "3 mois à moins d’un an",
        "1 semaine"
       ],
       [
        "1 an à moins de 5 ans",
        "2 semaines"
       ],
       [
        "5 ans à moins de 10 ans",
        "4 semaines"
       ],
       [
        "10 ans ou plus",
        "8 semaines"
       ]
      ],
      "note": "Il n’y a pas de préavis à la fin d’un contrat à durée fixe, ni après une faute grave."
     },
     {
      "type": "calcul",
      "titre": "Combien de temps l’argent peut durer",
      "sous": "Exemple inventé.",
      "lignes": [
       [
        "3 000 $",
        "Ce qui reste à la banque"
       ],
       [
        "1 500 $",
        "Le strict nécessaire, par mois"
       ],
       [
        "2 mois",
        "Le temps devant soi, sans aucune aide"
       ]
      ]
     }
    ],
    "liens": [
     [
      "D:salaire-impaye",
      "Il manque de l’argent sur la dernière paie."
     ]
    ]
   },
   {
    "titre": "Assurance-emploi",
    "sous": "Une partie de la paie, pendant un temps",
    "texte": [
     "C’est une assurance que vous payez sur chaque paie. Elle verse de l’argent si vous perdez votre emploi sans que ce soit votre faute, et si vous êtes prêt à travailler."
    ],
    "avantages": [
     "Pour la plupart des gens, elle verse 55 % de la paie moyenne, jusqu’à 729 $ par semaine en 2026.",
     "Elle dure de 14 à 45 semaines, selon la région et les heures travaillées.",
     "Vous pouvez travailler un peu et garder une partie des prestations."
    ],
    "faire": [
     [
      "Compter ses heures",
      "Il faut de 420 à 700 heures de travail assurées, en général dans les 52 dernières semaines. Le nombre dépend du chômage dans votre région."
     ],
     [
      "Faire la demande en ligne",
      "Choisissez le dépôt direct pour recevoir l’argent plus simplement."
     ],
     [
      "Remplir une déclaration toutes les 2 semaines",
      "Sans elle, pas de paiement. Vous avez 3 semaines pour l’envoyer."
     ],
     [
      "Déclarer chaque heure travaillée",
      "Inscrivez-la dans la semaine où le travail a été fait, même si la paie arrive plus tard."
     ],
     [
      "Prévoir l’attente",
      "Le premier paiement arrive environ 28 jours après la demande."
     ]
    ],
    "pieges": [
     [
      "Oublier l’impôt",
      "Les prestations sont imposables. De l’impôt est retenu sur chaque paiement."
     ],
     [
      "Compter sur la première semaine",
      "D’habitude, elle n’est pas payée. Une mesure temporaire annule cette attente pour les demandes qui commencent avant le 10 octobre 2027. Confirmez-le auprès de Service Canada."
     ],
     [
      "Cacher un petit revenu",
      "Il faut tout déclarer. Une fausse déclaration peut augmenter le nombre d’heures exigé la prochaine fois."
     ]
    ],
    "schemas": [
     {
      "type": "calcul",
      "titre": "Une paie de 800 $ par semaine",
      "sous": "Montants avant l’impôt.",
      "lignes": [
       [
        "440 $",
        "La prestation : 55 % de 800 $"
       ],
       [
        "200 $",
        "Une petite journée de travail, ajoutée"
       ],
       [
        "− 100 $",
        "La moitié de ce revenu est retirée"
       ],
       [
        "540 $",
        "Le total de la semaine"
       ]
      ],
      "note": "Le maximum de 729 $ est celui de 2026. Service Canada peut vous donner celui de 2027."
     }
    ]
   },
   {
    "titre": "On me refuse l’assurance-emploi",
    "sous": "Démission, congédiement, révision",
    "texte": [
     "Un refus n’est pas toujours la fin. La raison du départ compte beaucoup, et une décision peut être revue."
    ],
    "faire": [
     [
      "Lire la raison du refus",
      "Heures manquantes, démission ou inconduite : la réponse n’est pas la même."
     ],
     [
      "Rassembler ses preuves",
      "Gardez les messages, les dates, le nom des témoins et les papiers médicaux."
     ],
     [
      "Demander une révision",
      "Vous avez 30 jours après avoir reçu la décision. C’est gratuit, en personne ou par la poste, à Service Canada."
     ],
     [
      "Aller plus loin",
      "Toujours non ? Vous avez encore 30 jours pour vous adresser au Conseil d’appel en assurance-emploi."
     ],
     [
      "Demander l’aide sociale en attendant",
      "N’attendez pas la réponse si vous n’avez plus rien pour vivre."
     ]
    ],
    "pieges": [
     [
      "Démissionner sans réfléchir",
      "Il faut montrer que partir était la seule solution raisonnable. Des conditions dangereuses ou du harcèlement peuvent compter."
     ],
     [
      "Confondre erreur et inconduite",
      "Manquer de compétences n’est généralement pas une inconduite."
     ]
    ],
    "liens": [
     [
      "D:harcelement-au-travail",
      "Partir ou rester quand le travail fait du mal."
     ],
     [
      "D:information-juridique",
      "Comprendre une lettre ou préparer une contestation."
     ]
    ]
   },
   {
    "titre": "Aide sociale",
    "sous": "Le dernier filet, quand il ne reste presque rien",
    "texte": [
     "C’est une aide du Québec pour la nourriture, le logement et les vêtements. On l’appelle aide de dernier recours. Avec des contraintes sévères de santé, c’est plutôt le programme de solidarité sociale."
    ],
    "avantages": [
     "En 2026, une personne seule et sans contrainte de santé peut recevoir 870 $ par mois.",
     "Vous pouvez posséder une maison et une auto, jusqu’à une certaine valeur.",
     "Une personne de votre choix peut vous accompagner dans vos démarches."
    ],
    "faire": [
     [
      "Vérifier si vous y avez droit",
      "L’outil en ligne SimulAide donne une idée en quelques questions."
     ],
     [
      "Déposer la demande vite",
      "L’aide se calcule à partir du jour où le bureau reçoit vos formulaires. C’est possible en ligne, par la poste ou à un bureau de Services Québec."
     ],
     [
      "Envoyer tous les papiers",
      "La décision vient dans les 5 jours ouvrables après le dernier document essentiel."
     ],
     [
      "Annoncer les changements",
      "Un emploi, une séparation, une naissance : dites-le dès que ça arrive."
     ],
     [
      "Contester au besoin",
      "Vous pouvez demander la révision d’une décision."
     ]
    ],
    "pieges": [
     [
      "Avoir trop d’argent le jour de la demande",
      "En 2026, la limite est de 887 $ pour une personne seule, et de 1 319 $ pour un couple sans enfant."
     ],
     [
      "Donner ses biens pour y avoir droit",
      "C’est interdit. L’aide peut être réduite ou arrêtée."
     ],
     [
      "Oublier le revenu des parents",
      "Dans certains cas, il compte dans le calcul, même si vous êtes adulte. Demandez-le à l’agent."
     ],
     [
      "Recevoir trop",
      "Si une somme est versée en trop, il faudra la rembourser."
     ]
    ],
    "schemas": [
     {
      "type": "calcul",
      "titre": "Une personne seule, en 2026",
      "sous": "L’aide sociale pour un mois.",
      "lignes": [
       [
        "825 $",
        "La prestation de base"
       ],
       [
        "45 $",
        "L’ajustement"
       ],
       [
        "870 $",
        "Total, sans contrainte de santé"
       ]
      ],
      "note": "Les montants changent le 1er janvier de chaque année. Avec des contraintes de santé, le total est de 1 044 $."
     }
    ]
   },
   {
    "titre": "Arrêter pour maladie",
    "sous": "Quand c’est la santé qui empêche de travailler",
    "texte": [
     "Regardez d’abord si votre employeur ou votre syndicat a une assurance salaire. Sinon, l’assurance-emploi a des prestations de maladie."
    ],
    "avantages": [
     "Jusqu’à 26 semaines de prestations de maladie.",
     "Le même calcul que l’assurance-emploi : 55 % de la paie, jusqu’à 729 $ par semaine en 2026."
    ],
    "faire": [
     [
      "Demander un certificat médical",
      "Il est obligatoire."
     ],
     [
      "Compter ses heures",
      "Il faut 600 heures de travail assurées dans les 52 dernières semaines."
     ],
     [
      "Faire la demande sans attendre",
      "Là aussi, n’attendez pas le relevé d’emploi."
     ]
    ],
    "pieges": [
     [
      "Frapper à la mauvaise porte",
      "Blessure au travail : c’est la CNESST. Accident de la route : c’est la SAAQ."
     ]
    ],
    "liens": [
     [
      "S:info-811",
      "Parler à une infirmière, ou à une personne du service social."
     ],
     [
      "F:protection",
      "Comprendre l’assurance invalidité."
     ]
    ]
   },
   {
    "titre": "Manger et garder son toit",
    "sous": "Les besoins qui n’attendent pas",
    "faire": [
     [
      "Appeler le 211",
      "Ce service aide à trouver une ressource près de chez vous, comme une banque alimentaire. Demandez les conditions avant de vous déplacer."
     ],
     [
      "Parler au propriétaire avant le retard",
      "Proposez une date et un montant précis. Gardez une trace écrite."
     ],
     [
      "Vérifier l’aide au loyer",
      "L’Allocation-logement peut aider certains ménages à faible revenu."
     ],
     [
      "Être à jour dans ses impôts",
      "Plusieurs aides, comme les allocations pour enfants, dépendent de la déclaration de revenus."
     ]
    ],
    "pieges": [
     [
      "Arrêter de payer le loyer sans rien dire",
      "Le propriétaire peut s’adresser au Tribunal administratif du logement."
     ],
     [
      "Le prêt rapide et cher",
      "Il règle une semaine et complique les mois suivants."
     ]
    ],
    "liens": [
     [
      "L:allocation-logement",
      "Une aide pour payer le loyer."
     ],
     [
      "L:tribunal-du-logement",
      "Si un avis du tribunal arrive."
     ],
     [
      "F:credit",
      "Je n’arrive plus à payer : l’ordre à suivre."
     ]
    ]
   },
   {
    "titre": "Retrouver un emploi",
    "sous": "De l’aide existe, même sans chômage",
    "texte": [
     "Services Québec aide les personnes qui reçoivent l’assurance-emploi ou l’aide sociale, et aussi celles qui n’ont ni emploi ni aide."
    ],
    "avantages": [
     "Un accompagnement pour chercher, choisir un métier ou garder un emploi.",
     "Certains frais peuvent être remboursés, comme la garde des enfants ou le transport.",
     "De courts stages permettent d’essayer un métier."
    ],
    "faire": [
     [
      "Faire une demande de services",
      "En ligne, par la poste ou à un bureau de Services Québec, avec une pièce d’identité."
     ],
     [
      "Rencontrer un agent",
      "Il regarde votre situation et propose un programme."
     ],
     [
      "Consulter les offres",
      "Le site Québec emploi en affiche partout au Québec."
     ]
    ],
    "pieges": [
     [
      "S’inscrire à une formation sans prévenir",
      "Pour l’assurance-emploi, il faut rester prêt à travailler. Parlez-en avant de vous inscrire."
     ]
    ],
    "liens": [
     [
      "E:formation-professionnelle",
      "Apprendre un métier."
     ],
     [
      "E:formation-continue",
      "Reprendre des cours comme adulte."
     ]
    ]
   },
   {
    "titre": "Quelle aide pour moi ?",
    "sous": "Le tableau pour choisir",
    "schemas": [
     {
      "type": "tableau",
      "titre": "Selon votre situation",
      "colonnes": [
       "Votre situation",
       "À demander",
       "Où"
      ],
      "lignes": [
       [
        "Mise à pied, fin de contrat",
        "L’assurance-emploi",
        "Service Canada"
       ],
       [
        "Pas assez d’heures, presque plus d’argent",
        "L’aide sociale",
        "Services Québec"
       ],
       [
        "Trop malade pour travailler",
        "L’assurance salaire, sinon l’assurance-emploi maladie",
        "L’employeur, puis Service Canada"
       ],
       [
        "Blessure au travail",
        "Une indemnité",
        "La CNESST"
       ],
       [
        "Naissance ou adoption",
        "L’assurance parentale",
        "Le RQAP"
       ],
       [
        "Accident de la route",
        "Une indemnité",
        "La SAAQ"
       ],
       [
        "Paie ou préavis non versé",
        "Une plainte",
        "La CNESST"
       ]
      ]
     }
    ]
   },
   {
    "titre": "Où trouver de l’aide",
    "sous": "Les numéros à garder",
    "paires": [
     [
      "Service Canada, assurance-emploi",
      "1 800 808‑6352, du lundi au vendredi, de 8 h 30 à 16 h 30."
     ],
     [
      "Services Québec, aide sociale",
      "1 877 767‑8773, ou 514 873‑4000 dans la région de Montréal."
     ],
     [
      "211",
      "Pour trouver une banque alimentaire ou un organisme."
     ],
     [
      "811, option 2",
      "Pour parler à une personne du service social, si tout devient trop lourd."
     ],
     [
      "Une ACEF",
      "Pour refaire le budget et parler des dettes."
     ]
    ]
   }
  ],
  "mots": [
   [
    "Relevé d’emploi",
    "Le document où l’employeur écrit vos heures, votre paie et la raison du départ."
   ],
   [
    "Heures assurables",
    "Les heures de travail qui comptent pour l’assurance-emploi."
   ],
   [
    "Prestation",
    "L’argent versé par un programme d’aide."
   ],
   [
    "Mise à pied",
    "L’arrêt du travail, souvent parce qu’il en manque. Il peut être temporaire."
   ],
   [
    "Congédiement",
    "La fin d’emploi décidée par l’employeur à cause de la personne ou de son travail."
   ],
   [
    "Inconduite",
    "Une faute volontaire au travail, assez grave pour perdre son emploi."
   ],
   [
    "Révision",
    "La demande pour qu’une décision soit regardée de nouveau."
   ]
  ]
 }
};
