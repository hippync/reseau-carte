(window.RESEAU ??= {}).logement = {
 "nom": "Logement",
 "statut": "en-preparation",
 "resume": "Louer, acheter, droits, aide.",
 "lignes": [
  {
   "nom": "Louer",
   "couleur": "#0B7285",
   "trace": [
    [
     160,
     140
    ],
    [
     160,
     600
    ],
    [
     240,
     680
    ],
    [
     460,
     680
    ]
   ],
   "encre": "#0B7285",
   "borne": [
    160,
    68
   ]
  },
  {
   "nom": "Acheter et posséder",
   "couleur": "#C92A2A",
   "trace": [
    [
     340,
     130
    ],
    [
     900,
     130
    ],
    [
     980,
     210
    ],
    [
     980,
     360
    ]
   ],
   "encre": "#C92A2A",
   "borne": [
    330,
    68
   ]
  },
  {
   "nom": "Droits et recours",
   "couleur": "#1971C2",
   "trace": [
    [
     250,
     420
    ],
    [
     250,
     340
    ],
    [
     330,
     260
    ],
    [
     700,
     260
    ],
    [
     780,
     340
    ],
    [
     780,
     510
    ]
   ],
   "encre": "#1864AB",
   "borne": [
    250,
    482
   ]
  },
  {
   "nom": "Logement social et aide",
   "couleur": "#6741D9",
   "trace": [
    [
     170,
     810
    ],
    [
     1275,
     810
    ]
   ],
   "encre": "#5F3DC4",
   "borne": [
    108,
    810
   ]
  },
  {
   "nom": "Construire et aménager",
   "couleur": "#2F7A33",
   "trace": [
    [
     1070,
     470
    ],
    [
     1070,
     210
    ],
    [
     1150,
     130
    ],
    [
     1480,
     130
    ],
    [
     1560,
     210
    ],
    [
     1560,
     600
    ],
    [
     1480,
     680
    ],
    [
     1275,
     680
    ]
   ],
   "encre": "#2F7A33",
   "borne": [
    1310,
    68
   ]
  },
  {
   "nom": "Grands enjeux",
   "couleur": "#364A5E",
   "trace": [
    [
     600,
     680
    ],
    [
     900,
     680
    ],
    [
     980,
     600
    ],
    [
     980,
     470
    ]
   ],
   "encre": "#364A5E",
   "borne": [
    700,
    580
   ]
  }
 ],
 "stations": [
  {
   "id": "demenager",
   "nom": "Déménager",
   "ligne": 0,
   "x": 160,
   "y": 140,
   "cote": "d",
   "motsCles": "déménagement déménageur camion changement adresse 1er juillet acompte boîtes contrat",
   "question": "Qui prévenir quand on change d’adresse ?",
   "definition": "Un service en ligne du gouvernement du Québec prévient sept organismes d’un seul coup. Il reste ensuite les autres, comme l’école, la banque et l’assureur.",
   "points": [
    "Les sept : Revenu Québec, la Régie de l’assurance maladie, la Société de l’assurance automobile, Retraite Québec, Élections Québec, la CNESST et le ministère du Travail, de l’Emploi et de la Solidarité sociale.",
    "Avec un déménageur, on demande toujours un contrat écrit. Mieux vaut ne pas donner d’acompte, ou une très petite somme.",
    "Le déménageur ne peut pas exiger plus que le prix prévu au contrat."
   ],
   "reperes": {
    "preuves": "Le contrat, la facture et des photos des meubles avant le départ.",
    "delai": "Dès que possible pour le gouvernement. Dans les 30 jours après le déménagement pour l’Aide financière aux études.",
    "contact": "Pour l’adresse : le Service québécois de changement d’adresse. Pour un déménageur : l’Office de la protection du consommateur.",
    "cout": null
   },
   "complet": {
    "etapes": [
     "Vérifier la date de fin de son bail avant de réserver quoi que ce soit.",
     "Comparer les déménageurs et demander un contrat écrit : tarif, date et heure, nombre de personnes, taille du camion, calcul du total et frais possibles.",
     "Payer avec prudence. Si le contrat est conclu par téléphone ou par Internet, une avance ne peut être demandée que par carte de crédit.",
     "Donner sa nouvelle adresse au gouvernement, puis à l’école, à la banque, à l’assureur et à l’employeur.",
     "Si aucun logement n’est trouvé à temps, appeler le service d’aide à la recherche de logement ou la municipalité. Une aide existe pour l’hébergement temporaire et l’entreposage."
    ],
    "exemple": "Un déménageur annonce 40 $ l’heure. Le jour venu, trois personnes arrivent et réclament 40 $ chacune, donc 120 $ l’heure. Ce détail devait être dit avant de conclure le contrat. On peut refuser le surplus, ou payer en écrivant « sous protestation » et réclamer ensuite.",
    "confondre": [
     [
      "Éviction",
      "Quand une éviction est permise, le propriétaire paie des frais raisonnables de déménagement. Un départ choisi reste à ses propres frais."
     ],
     [
      "Annuler un contrat",
      "Il n’existe pas de droit général de changer d’idée dans les 10 jours. On signe donc quand on est décidé."
     ]
    ],
    "mots": [
     [
      "Acompte",
      "Une somme payée d’avance."
     ],
     [
      "Compte en fidéicommis",
      "Un compte où l’argent des clients est gardé à part, pour les protéger si l’entreprise ferme."
     ],
     [
      "Sous protestation",
      "Une mention qui dit qu’on paie, mais qu’on conteste le montant."
     ]
    ]
   },
   "verifie": "2026-12-26",
   "sources": [
    "changement-adresse",
    "changement-adresse-details",
    "opc-demenagement",
    "opc-demenagement-frais",
    "aide-loyer-urgence",
    "tal-eviction"
   ]
  },
  {
   "id": "assurance-habitation",
   "nom": "Assurance habitation",
   "ligne": 0,
   "x": 160,
   "y": 215,
   "cote": "d",
   "motsCles": "assurance locataire feu dégât d’eau vol biens responsabilité civile franchise sinistre AMF",
   "question": "L’assurance du propriétaire protège-t-elle mes meubles ?",
   "definition": "En général, non : elle couvre l’immeuble. L’assurance habitation du locataire vise ses propres biens, et sa responsabilité s’il cause un dommage à quelqu’un d’autre.",
   "points": [
    "Après un sinistre, un propriétaire n’a pas l’obligation légale de reloger ses locataires.",
    "Un règlement d’immeuble peut exiger une assurance responsabilité. En 2019, le Tribunal administratif du logement a jugé une telle clause valable.",
    "L’aide du gouvernement après un sinistre est un dernier recours. Elle ne remplace pas une assurance."
   ],
   "reperes": {
    "preuves": "Le contrat d’assurance, des photos de ses biens et les factures importantes.",
    "delai": null,
    "contact": "Son assureur. Pour comprendre ses droits : l’Autorité des marchés financiers.",
    "cout": null
   },
   "complet": {
    "etapes": [
     "Faire le tour du logement et photographier ce qu’on possède.",
     "Demander ce qui est couvert, ce qui est exclu et combien il reste à payer soi-même.",
     "Relire le bail et le règlement de l’immeuble : une assurance y est peut-être exigée.",
     "Prévenir son assureur quand on déménage ou quand sa situation change.",
     "Après un sinistre, appeler d’abord son assureur, avant toute demande d’aide au gouvernement."
    ],
    "exemple": "Un feu parti de chez un voisin abîme deux logements. Dans le premier, la personne est assurée : son assureur l’indemnise, puis réclame à celui du voisin. Dans le second, sans assurance, il faut réclamer soi-même à l’assureur du voisin. Si le voisin n’est pas assuré non plus, aucun assureur ne prend le dossier en charge.",
    "confondre": [
     [
      "Assurance prêt hypothécaire",
      "Elle s’ajoute au prêt quand la mise de fonds est de moins de 20 %. Elle ne protège pas les meubles."
     ],
     [
      "Assurance de l’immeuble",
      "Celle du propriétaire ou du syndicat de copropriété. Elle ne remplace pas la sienne."
     ]
    ],
    "mots": [
     [
      "Franchise",
      "La part des dommages qu’on paie soi-même."
     ],
     [
      "Responsabilité civile",
      "L’obligation de réparer le tort causé à quelqu’un d’autre."
     ],
     [
      "Exclusion",
      "Ce que le contrat ne couvre pas."
     ]
    ]
   },
   "verifie": "2026-12-26",
   "sources": [
    "shq-sinistre",
    "aide-sinistre",
    "tal-bail-decisions",
    "canada-locataire",
    "amf-habitation"
   ]
  },
  {
   "id": "hausse-de-loyer",
   "nom": "Hausse de loyer",
   "ligne": 0,
   "x": 160,
   "y": 420,
   "cote": "g",
   "motsCles": "augmentation refuser tribunal pourcentage 3,1 % calcul avis propriétaire",
   "question": "Combien peut-on m’augmenter ?",
   "definition": "Le propriétaire est libre de demander la hausse qu’il juge juste et raisonnable. Le locataire peut la refuser. S’ils ne s’entendent pas, le propriétaire peut demander au Tribunal de fixer le loyer.",
   "points": [
    "La hausse s’annonce par un avis écrit. Pour un bail de 12 mois ou plus, il est donné entre 3 et 6 mois avant la fin du bail.",
    "En général, on peut refuser et garder son logement. Il y a des exceptions, comme certaines coopératives et certains immeubles de cinq ans ou moins.",
    "Pour calculer un loyer de 2026, le pourcentage de base du Tribunal est de 3,1 % si l’avis a été donné à compter du 1er janvier 2026. Des hausses de taxes ou de gros travaux peuvent s’ajouter. Le Tribunal publie le nouveau pourcentage chaque année, en janvier.",
    "Le Tribunal offre un outil de calcul en ligne pour aider les deux parties à s’entendre."
   ],
   "reperes": {
    "preuves": "L’avis, la date où vous l’avez reçu et une copie de votre réponse écrite.",
    "delai": "Un mois après avoir reçu l’avis pour refuser. Sans réponse, la hausse est considérée comme acceptée.",
    "contact": "Le Tribunal administratif du logement : 1 800 683-2245.",
    "cout": null
   },
   "complet": {
    "etapes": [
     "Noter la date où l’avis est reçu. Il doit être écrit, et indiquer la hausse et le délai d’un mois pour la refuser.",
     "Faire le calcul avec l’outil du Tribunal. Demander au propriétaire les chiffres utiles : taxes, assurances et gros travaux.",
     "Répondre par écrit dans le mois. Trois choix : accepter, refuser et rester, ou partir à la fin du bail.",
     "Après un refus, le propriétaire a un mois pour s’adresser au Tribunal. S’il ne le fait pas, le bail se renouvelle au même loyer.",
     "En attendant la décision, continuer de payer le loyer actuel. Les deux parties peuvent encore s’entendre, même devant le Tribunal."
    ],
    "schemas": [
     {
      "type": "tableau",
      "titre": "Quand l’avis doit-il arriver ?",
      "colonnes": [
       "Le bail",
       "L’avis du propriétaire"
      ],
      "lignes": [
       [
        "12 mois ou plus",
        "Entre 3 et 6 mois avant la fin"
       ],
       [
        "Moins de 12 mois",
        "Entre 1 et 2 mois avant la fin"
       ],
       [
        "Sans date de fin",
        "Entre 1 et 2 mois avant le changement"
       ],
       [
        "Une chambre",
        "Entre 10 et 20 jours avant la fin ou le changement"
       ]
      ]
     },
     {
      "type": "calcul",
      "titre": "Le Tribunal a tranché : combien payer ?",
      "sous": "Un exemple du Tribunal, pour un bail renouvelé le 1er juillet",
      "lignes": [
       [
        "800 $",
        "Loyer payé en attendant"
       ],
       [
        "820 $",
        "Loyer fixé par la décision du 8 septembre"
       ],
       [
        "4 × 20 $",
        "Différence pour juillet, août, septembre et octobre"
       ],
       [
        "80 $",
        "À payer le 9 octobre, en une fois"
       ]
      ]
     }
    ],
    "exemple": "En janvier 2026, Karim paie 1 000 $ et reçoit un avis de hausse de 60 $. Avec le pourcentage de base de 3,1 %, l’outil arrive à 31 $. Il n’y a pas eu de gros travaux et les taxes ont peu bougé. Karim refuse par écrit et propose 31 $. Le propriétaire accepte.",
    "confondre": [
     [
      "Refuser et payer moins à coup sûr",
      "Le Tribunal fait son propre calcul. Le loyer fixé peut dépasser la hausse demandée au départ."
     ],
     [
      "Le silence, selon l’avis",
      "Pour une hausse, ne pas répondre veut dire oui. Pour une reprise de logement, ne pas répondre veut dire non."
     ]
    ],
    "mots": [
     [
      "Pourcentage de base",
      "Le point de départ du calcul. Il suit la moyenne de l’inflation au Québec sur trois ans."
     ],
     [
      "Fixation de loyer",
      "La décision du Tribunal sur le montant du loyer."
     ],
     [
      "Dépenses d’immobilisation",
      "De gros travaux, comme un toit ou des fenêtres. Seuls les locataires qui en profitent en paient une part."
     ]
    ]
   },
   "verifie": "2026-12-27",
   "sources": [
    "tal-hausse",
    "tal-avis",
    "tal-pourcentages",
    "tal-reprise"
   ]
  },
  {
   "id": "colocation",
   "nom": "Colocation",
   "ligne": 0,
   "x": 160,
   "y": 560,
   "cote": "g",
   "motsCles": "coloc loyer appartement",
   "question": "Qui paie si un colocataire ne paie pas ?",
   "definition": "Louer à plusieurs avec un même bail. En principe, chaque colocataire répond seulement de sa part du loyer.",
   "points": [
    "Une clause de solidarité, si elle est écrite, peut rendre chacun responsable du loyer complet.",
    "Le propriétaire a droit au loyer au complet. Après trois semaines de retard, le bail peut être résilié pour tous."
   ],
   "reperes": {
    "preuves": "Le bail, l’entente écrite entre colocataires et la preuve de ce que chacun a payé.",
    "delai": "Pour partir à la fin d’un bail de 12 mois ou plus : prévenir le propriétaire entre 3 et 6 mois avant. Si un avis de hausse est arrivé : un mois pour répondre.",
    "contact": "Le Tribunal administratif du logement : 1 800 683-2245.",
    "cout": null
   },
   "complet": {
    "etapes": [
     "Décider qui signe le bail. Une personne qui habite là sans l’avoir signé n’a pas de contrat avec le propriétaire.",
     "Chercher une clause de solidarité dans le bail et en parler avant de signer.",
     "Écrire une entente entre colocataires : part du loyer, électricité, meubles, assurance, tâches et départ de l’un d’eux.",
     "Répondre chacun pour soi à un avis de hausse. Si une seule personne refuse, le propriétaire doit s’adresser au Tribunal pour faire fixer le loyer au complet.",
     "Avant de partir, prévenir le propriétaire et ses colocataires. À la fin du bail, la personne qui reste devient seule responsable du loyer."
    ],
    "schemas": [
     {
      "type": "tableau",
      "titre": "Un loyer de 600 $, à deux",
      "sous": "Un exemple du Tribunal",
      "colonnes": [
       "La situation",
       "Maximum par personne"
      ],
      "lignes": [
       [
        "Sans clause de solidarité",
        "300 $, sa part"
       ],
       [
        "Avec une clause de solidarité",
        "600 $, le loyer complet"
       ],
       [
        "Colocataires mariés",
        "600 $ : en principe, la solidarité est automatique"
       ]
      ]
     }
    ],
    "exemple": "Maya et Théo louent à deux, sans clause de solidarité. Théo ne paie plus. Maya ne doit que sa part. Mais après plus de trois semaines de retard, le propriétaire peut demander la fin du bail pour les deux. Maya paie donc la part de Théo pour garder le logement, puis la lui réclame.",
    "confondre": [
     [
      "Colocataire et occupant",
      "Le colocataire a un bail avec le propriétaire. L’occupant n’en a pas : ses droits viennent de son entente avec les locataires."
     ],
     [
      "Mésentente et fin du bail",
      "Ne plus s’entendre ne met pas fin au bail. Pour partir plus tôt, on peut chercher quelqu’un qui reprend sa part, avec l’accord du propriétaire et des colocataires."
     ]
    ],
    "mots": [
     [
      "Clause de solidarité",
      "Une phrase du bail qui permet de réclamer le loyer complet à une seule personne."
     ],
     [
      "Convention de colocation",
      "L’entente écrite entre les personnes qui partagent un logement."
     ]
    ]
   },
   "verifie": "2026-12-27",
   "sources": [
    "colocation",
    "tal-avis",
    "tal-cession"
   ]
  },
  {
   "id": "bail",
   "nom": "Bail",
   "ligne": 0,
   "x": 330,
   "y": 680,
   "cote": "h",
   "motsCles": "loyer locataire propriétaire dépôt appartement louer TAL",
   "question": "Que dois-je savoir avant de signer ?",
   "definition": "Le contrat qui fixe les engagements du propriétaire et du locataire. Le formulaire du Tribunal administratif du logement est obligatoire.",
   "points": [
    "Le propriétaire ne peut exiger d’avance que le premier paiement de loyer, et aucun dépôt de garantie.",
    "À la fin, le bail se renouvelle en général automatiquement.",
    "Céder son bail libère le locataire. Sous-louer, non : il reste responsable."
   ],
   "reperes": {
    "preuves": "Le bail signé, l’avis sur le loyer payé avant vous et les preuves de paiement. Le Tribunal conseille de garder ces preuves 3 ans.",
    "delai": "Pour contester un loyer plus haut que celui de l’avis : 10 jours après la signature. Si l’avis n’a pas été remis : deux mois après le début du bail.",
    "contact": "Le Tribunal administratif du logement : 1 800 683-2245.",
    "cout": "À la signature, un mois de loyer au maximum."
   },
   "complet": {
    "etapes": [
     "Demander le formulaire obligatoire. Si l’entente est verbale, le propriétaire doit remettre un document appelé « Écrit obligatoire » dans les 10 jours.",
     "Lire la section G. Elle indique le loyer le plus bas payé dans les 12 mois avant le début du bail.",
     "Lire la section F. Dans une coopérative ou un immeuble de cinq ans ou moins, elle peut limiter le droit de faire fixer le loyer par le Tribunal.",
     "Payer le premier mois, rien de plus. Le propriétaire ne peut exiger ni dépôt de garantie, ni dépôt pour les clés, ni chèques postdatés.",
     "S’entendre par écrit sur le jour, le lieu et la façon de payer. Demander un reçu.",
     "Pour partir avant la fin, chercher une entente écrite avec le propriétaire. Sinon, céder son bail ou sous-louer."
    ],
    "schemas": [
     {
      "type": "tableau",
      "titre": "Céder son bail ou sous-louer ?",
      "sous": "Dans les deux cas, on avise le propriétaire par écrit",
      "colonnes": [
       "La question",
       "Céder",
       "Sous-louer"
      ],
      "lignes": [
       [
        "Peut-on revenir ?",
        "Non",
        "Oui"
       ],
       [
        "Qui répond du loyer ?",
        "La personne qui reprend le bail",
        "Le locataire de départ"
       ],
       [
        "Quel prix demander ?",
        "Rien : la cession est gratuite",
        "Pas plus que son propre loyer, sauf pour des services ou des meubles"
       ],
       [
        "Le propriétaire ne répond pas en 15 jours ?",
        "Il est considéré comme d’accord",
        "Il est considéré comme d’accord"
       ]
      ]
     }
    ],
    "exemple": "Lina signe un bail à 1 150 $ par mois. La section G indique que le loyer le plus bas de la dernière année était de 900 $. Lina a 10 jours après la signature pour demander au Tribunal de fixer le loyer.",
    "confondre": [
     [
      "« Briser » son bail",
      "Un avis de trois mois ne suffit pas. Acheter une maison, se séparer ou changer d’emploi ne permet pas d’imposer la fin du bail. La loi prévoit quatre situations, comme l’attribution d’un HLM ou la violence conjugale."
     ],
     [
      "Fin du bail et départ",
      "Le bail se renouvelle tout seul. Pour partir, il faut prévenir le propriétaire dans les délais."
     ]
    ],
    "mots": [
     [
      "Locateur",
      "Le mot de la loi pour le propriétaire qui loue un logement."
     ],
     [
      "Reconduction",
      "Le renouvellement du bail."
     ],
     [
      "Cession de bail",
      "Donner son bail à une autre personne, qui prend sa place pour de bon."
     ]
    ]
   },
   "verifie": "2026-12-27",
   "sources": [
    "bail",
    "loyer",
    "depot-garantie",
    "tal-formulaire-bail",
    "tal-nouveau-locataire",
    "tal-cession",
    "tal-avis"
   ]
  },
  {
   "id": "chercher-un-logement",
   "nom": "Chercher un logement",
   "ligne": 0,
   "x": 460,
   "y": 680,
   "cote": "h",
   "motsCles": "appartement loyer louer trouver",
   "question": "Qui peut m’aider à chercher ?",
   "definition": "Le Service d’aide à la recherche de logement est gratuit. On le trouve auprès de certains offices d’habitation.",
   "points": [
    "Il est ouvert à tous, peu importe le revenu. Il aide à chercher un logement privé ou subventionné.",
    "Le 211 peut donner la liste des organismes de votre région qui aident à chercher.",
    "Le propriétaire peut vérifier votre identité et vos habitudes de paiement. Il ne peut pas exiger votre salaire ni le nom de votre employeur."
   ],
   "reperes": {
    "preuves": "Une lettre d’un ancien propriétaire, ou la preuve de paiements réguliers, comme un compte d’électricité.",
    "delai": null,
    "contact": "Le service d’aide de votre office d’habitation. Si c’est urgent et que vous l’avez déjà appelé : la Société d’habitation du Québec au 1 800 463-4315.",
    "cout": "Le service est gratuit."
   },
   "complet": {
    "etapes": [
     "Définir ses besoins : nombre de chambres, quartier, transport. Calculer un budget avec l’électricité, le chauffage et l’assurance.",
     "Créer des alertes sur les sites d’annonces. En parler autour de soi et repérer les affiches « à louer ».",
     "Appeler le service d’aide à la recherche. S’il n’y en a pas dans sa municipalité et qu’on risque de se retrouver sans logement, appeler l’office d’habitation de sa région.",
     "Préparer de quoi montrer qu’on paie bien : une lettre, un compte payé régulièrement ou une attestation de sa banque.",
     "Montrer une pièce d’identité si on la demande, sans la laisser copier ni photographier."
    ],
    "schemas": [
     {
      "type": "colonnes",
      "titre": "Ce que le propriétaire peut demander",
      "sous": "Avant la signature du bail",
      "colonnes": [
       {
        "titre": "Il peut",
        "lignes": [
         [
          "Voir une pièce d’identité",
          "Pour vérifier votre nom et votre adresse."
         ],
         [
          "Joindre vos anciens propriétaires",
          "Pour vos habitudes de paiement, avec votre accord."
         ],
         [
          "Faire une enquête de crédit",
          "Avec votre accord. Nom, adresse et date de naissance suffisent en général."
         ]
        ]
       },
       {
        "titre": "Il ne peut pas exiger",
        "lignes": [
         [
          "Une copie de vos cartes",
          "Ni les numéros du permis de conduire ou de l’assurance maladie."
         ],
         [
          "Votre emploi ou votre salaire",
          "Ni les coordonnées de votre employeur."
         ],
         [
          "Vos coordonnées bancaires",
          "Ni un spécimen de chèque."
         ]
        ]
       }
      ]
     }
    ],
    "exemple": "Sofia vient d’arriver au Québec et n’a pas de dossier de crédit ici. Un propriétaire veut photocopier son passeport. Elle le lui montre, mais refuse la copie. Elle propose plutôt une lettre de son ancien propriétaire.",
    "confondre": [
     [
      "Choisir et discriminer",
      "Un propriétaire peut vérifier si vous payez bien. Il ne peut pas vous refuser à cause de votre origine, de vos enfants ou de l’aide sociale."
     ],
     [
      "Aide à la recherche et logement subventionné",
      "Le service informe et oriente. Pour un loyer lié au revenu, il faut faire une demande de logement subventionné."
     ]
    ],
    "mots": [
     [
      "SARL",
      "Service d’aide à la recherche de logement. Il est offert par des offices d’habitation."
     ],
     [
      "Enquête de crédit",
      "Une vérification de votre façon de payer vos dettes, auprès d’un bureau de crédit."
     ],
     [
      "Spécimen de chèque",
      "Un chèque annulé qui montre les numéros de votre compte."
     ]
    ]
   },
   "verifie": "2026-12-27",
   "sources": [
    "aide-recherche",
    "recherche-logement",
    "tal-renseignements",
    "cdpdj-logement",
    "cdpdj-annonces"
   ]
  },
  {
   "id": "mise-de-fonds",
   "nom": "Mise de fonds",
   "ligne": 1,
   "x": 340,
   "y": 130,
   "cote": "b",
   "motsCles": "maison condo achat acheter comptant",
   "question": "Combien faut-il au départ ?",
   "definition": "La part du prix payée par l’acheteur lui-même. Le reste est emprunté.",
   "points": [
    "Au moins 5 % du prix jusqu’à 500 000 $.",
    "De 500 000 $ à 1,5 million : 5 % des premiers 500 000 $, puis 10 % du reste.",
    "À partir de 1,5 million : 20 %."
   ],
   "reperes": {
    "preuves": "La preuve que l’argent est disponible, pour la mise de fonds et pour les frais d’achat. Le prêteur la demande.",
    "delai": null,
    "contact": "Une banque, une caisse ou un courtier hypothécaire.",
    "cout": "En plus de la mise de fonds, prévoir de 1,5 % à 4 % du prix pour les frais d’achat."
   },
   "complet": {
    "etapes": [
     "Fixer un prix à ne pas dépasser, puis calculer la mise de fonds minimale.",
     "Ajouter les frais d’achat : inspection, notaire, ajustement des taxes, assurance titres.",
     "Regarder d’où vient l’argent : épargne, CELIAPP, ou REER avec le Régime d’accession à la propriété.",
     "Comparer deux scénarios : acheter maintenant avec moins de 20 %, ou attendre et éviter l’assurance prêt.",
     "Garder une réserve. Une fois propriétaire, les réparations sont à sa charge."
    ],
    "schemas": [
     {
      "type": "calcul",
      "titre": "Le minimum pour une maison de 600 000 $",
      "lignes": [
       [
        "25 000 $",
        "5 % des premiers 500 000 $"
       ],
       [
        "10 000 $",
        "10 % des 100 000 $ qui restent"
       ],
       [
        "35 000 $",
        "Mise de fonds minimale"
       ]
      ],
      "note": "Un prêteur peut demander plus, par exemple à une personne qui travaille à son compte ou dont le dossier de crédit est mauvais."
     },
     {
      "type": "colonnes",
      "titre": "Deux façons d’utiliser son épargne",
      "colonnes": [
       {
        "titre": "CELIAPP",
        "lignes": [
         [
          "Combien",
          "Jusqu’à 8 000 $ par an, 40 000 $ à vie."
         ],
         [
          "Rembourser ?",
          "Non."
         ]
        ]
       },
       {
        "titre": "REER, avec le RAP",
        "lignes": [
         [
          "Combien",
          "Jusqu’à 60 000 $."
         ],
         [
          "Rembourser ?",
          "Oui, au cours des années suivantes."
         ]
        ]
       }
      ],
      "note": "On peut combiner les deux pour la même maison, si on respecte les conditions de chacun."
     }
    ],
    "exemple": "Nadia veut acheter un condo de 350 000 $. Le minimum est de 17 500 $. Ses frais d’achat pourraient aller de 5 250 $ à 14 000 $. Avec 20 000 $ d’épargne, le minimum est couvert, mais pas tous les frais. Nadia attend quelques mois de plus.",
    "confondre": [
     [
      "Acompte",
      "Une somme parfois versée avec la promesse d’achat. Elle fait partie du prix, mais ce n’est pas toute la mise de fonds."
     ],
     [
      "Frais d’achat",
      "Ils s’ajoutent au prix. Ils ne réduisent pas le prêt."
     ]
    ],
    "mots": [
     [
      "Assurance prêt hypothécaire",
      "Elle protège le prêteur si l’emprunteur ne paie plus. C’est l’emprunteur qui la paie."
     ],
     [
      "RAP",
      "Le Régime d’accession à la propriété. Il permet de sortir de l’argent de son REER pour une première maison."
     ]
    ]
   },
   "verifie": "2026-12-27",
   "sources": [
    "mise-de-fonds",
    "acheter-maison",
    "rap",
    "celiapp",
    "credit-acces-propriete"
   ]
  },
  {
   "id": "hypotheque",
   "nom": "Hypothèque",
   "ligne": 1,
   "x": 495,
   "y": 130,
   "cote": "b",
   "motsCles": "maison condo prêt taux achat acheter",
   "question": "Fixe ou variable ?",
   "definition": "Le prêt qui finance l’achat d’une propriété.",
   "points": [
    "Un taux variable peut monter ou baisser pendant le terme. Un taux fixe reste le même.",
    "Avec une mise de fonds de moins de 20 %, il faut en général payer une assurance prêt hypothécaire.",
    "Les banques vérifient qu’on pourrait payer à un taux plus élevé que celui du contrat."
   ],
   "reperes": {
    "preuves": "Une pièce d’identité, une preuve d’emploi, la preuve de la mise de fonds, et la liste de ses biens et de ses dettes.",
    "delai": "Le prêteur sous réglementation fédérale envoie l’avis de renouvellement au moins 21 jours avant la fin du terme.",
    "contact": "Une banque, une caisse ou un courtier hypothécaire. Comparer plusieurs offres.",
    "cout": "Les intérêts, et une pénalité si on met fin au contrat avant la fin du terme. Elle peut atteindre des milliers de dollars."
   },
   "complet": {
    "etapes": [
     "Demander une préapprobation. Elle donne un montant maximal et peut garantir un taux de 60 à 130 jours, selon le prêteur. Le prêt n’est pas encore accordé.",
     "Comparer le taux, le terme, les pénalités et le droit de rembourser plus vite.",
     "Une fois la promesse d’achat acceptée, le prêteur étudie la propriété et le dossier, puis donne sa réponse.",
     "Le notaire prépare l’acte d’hypothèque et le fait inscrire au Registre foncier.",
     "Quelques mois avant la fin du terme, comparer de nouveau. Si on ne fait rien, le prêt peut se renouveler tout seul, sans que ce soit la meilleure offre."
    ],
    "schemas": [
     {
      "type": "colonnes",
      "titre": "Fixe ou variable ?",
      "colonnes": [
       {
        "titre": "Taux fixe",
        "lignes": [
         [
          "Pendant le terme",
          "Il ne change pas."
         ],
         [
          "Avantage",
          "On sait d’avance ce qu’on paie."
         ],
         [
          "Limite",
          "Il est en général plus élevé au départ."
         ]
        ]
       },
       {
        "titre": "Taux variable",
        "lignes": [
         [
          "Pendant le terme",
          "Il peut monter ou baisser."
         ],
         [
          "Avantage",
          "On profite d’une baisse."
         ],
         [
          "Limite",
          "Si le taux monte et que le paiement reste le même, la dette peut cesser de diminuer."
         ]
        ]
       }
      ]
     },
     {
      "type": "tableau",
      "titre": "Ce que le prêteur calcule",
      "colonnes": [
       "Mesure",
       "Ce qu’on compte",
       "Limite"
      ],
      "lignes": [
       [
        "Coût du logement",
        "Hypothèque, impôt foncier, chauffage et moitié des frais de condo",
        "39 % du revenu brut"
       ],
       [
        "Toutes les dettes",
        "Le coût du logement, plus les cartes, l’auto, les prêts étudiants et le reste",
        "44 % du revenu brut"
       ],
       [
        "Test de résistance",
        "Le taux négocié plus 2 %, ou 5,25 % : le plus élevé des deux",
        "Pouvoir payer à ce taux"
       ]
      ]
     },
     {
      "type": "calcul",
      "titre": "L’assurance prêt pour une maison de 400 000 $",
      "sous": "Avec 5 % de mise de fonds",
      "lignes": [
       [
        "380 000 $",
        "Prêt après une mise de fonds de 20 000 $"
       ],
       [
        "15 200 $",
        "Prime d’assurance"
       ],
       [
        "395 200 $",
        "Dette, si la prime est ajoutée au prêt"
       ]
      ],
      "note": "Au Québec, une taxe s’applique sur la prime. Elle ne peut pas être ajoutée au prêt : on la paie à part."
     }
    ],
    "exemple": "Karim et Sofia gagnent ensemble 7 500 $ par mois avant impôt. Leur coût de logement ne devrait pas dépasser 2 925 $, soit 39 %. Avec toutes leurs dettes, la limite est de 3 300 $, soit 44 %. Leur banque offre 4,5 %, mais elle fait le calcul à 6,5 %.",
    "confondre": [
     [
      "Terme",
      "La durée du contrat avec le prêteur : de quelques mois à 5 ans ou plus."
     ],
     [
      "Amortissement",
      "Le temps prévu pour tout rembourser. Avec moins de 20 % de mise de fonds, c’est 25 ans au maximum, ou 30 ans pour un premier achat ou une construction neuve."
     ]
    ],
    "mots": [
     [
      "Hypothèque fermée",
      "Le taux est en général plus bas, mais les remboursements supplémentaires sont limités."
     ],
     [
      "Hypothèque ouverte",
      "Le taux est en général plus élevé, mais on peut rembourser plus librement."
     ]
    ]
   },
   "verifie": "2026-12-27",
   "sources": [
    "choisir-hypotheque",
    "mise-de-fonds",
    "preparer-hypotheque",
    "preapprobation",
    "renouveler-hypotheque",
    "interet-hypotheque"
   ]
  },
  {
   "id": "inspection",
   "nom": "Inspection",
   "ligne": 1,
   "x": 645,
   "y": 130,
   "cote": "h",
   "motsCles": "maison inspecteur préachat certificat rbq registre fissure rapport défaut",
   "question": "À qui confier l’inspection avant l’achat ?",
   "definition": "À un inspecteur en bâtiments d’habitation, avant de passer chez le notaire. La Régie du bâtiment du Québec tient un registre de ceux qui sont certifiés.",
   "points": [
    "Le certificat sera obligatoire à compter du 1er octobre 2027. D’ici là, tous les inspecteurs n’en ont pas : on peut vérifier dans le registre.",
    "Un inspecteur certifié doit suivre la norme québécoise BNQ 3009-500. Les acheteurs peuvent aussi la consulter pour comprendre ce qu’une inspection couvre, et ses limites.",
    "Si le service reçu d’un inspecteur certifié ne convient pas, on peut porter plainte à la Régie.",
    "La loi n’oblige pas à prendre un inspecteur. Mais l’acheteur doit être prudent : le vendeur n’est en général pas responsable d’un défaut visible."
   ],
   "reperes": {
    "preuves": "Le rapport d’inspection. Il peut servir si un défaut apparaît après l’achat.",
    "delai": "Celui qui est écrit dans la promesse d’achat.",
    "contact": "La Régie du bâtiment du Québec.",
    "cout": null
   },
   "complet": {
    "etapes": [
     "Prévoir une clause d’inspection dans la promesse d’achat.",
     "Choisir un inspecteur et vérifier son certificat dans le registre de la Régie du bâtiment.",
     "Lire le contrat avant de signer. Il doit être écrit et peut nommer des parties qui ne seront pas inspectées.",
     "Être présent à la visite si possible. Poser des questions et prendre des notes.",
     "Lire le rapport en entier. S’il recommande un examen plus poussé, le faire faire avant d’acheter.",
     "Si le rapport révèle un problème sérieux, renégocier le prix ou retirer son offre, selon la clause."
    ],
    "schemas": [
     {
      "type": "colonnes",
      "titre": "Ce que l’inspection donne",
      "colonnes": [
       {
        "titre": "Elle permet",
        "lignes": [
         [
          "De voir",
          "L’inspecteur examine le bâtiment à l’œil."
         ],
         [
          "D’être averti",
          "Il signale ce qui pose problème ou mérite un examen plus poussé."
         ],
         [
          "De garder une trace",
          "Il écrit tout dans un rapport."
         ]
        ]
       },
       {
        "titre": "Elle ne permet pas",
        "lignes": [
         [
          "De voir dans les murs",
          "L’inspecteur ne perce pas de trous pour chercher de la moisissure."
         ],
         [
          "De tout garantir",
          "Un défaut caché peut lui échapper."
         ]
        ]
       }
      ]
     },
     {
      "type": "tableau",
      "titre": "Quel certificat pour quel bâtiment ?",
      "colonnes": [
       "Certificat",
       "Ce qu’on peut inspecter"
      ],
      "lignes": [
       [
        "Catégorie 1",
        "Une maison, un immeuble de six logements ou moins, ou l’intérieur d’un condo"
       ],
       [
        "Catégorie 2",
        "Tous les bâtiments d’habitation"
       ]
      ]
     }
    ],
    "exemple": "Le rapport signale une tache d’eau au sous-sol et conseille de faire vérifier le drain. Luc le fait examiner avant de passer chez le notaire. La réparation coûterait 12 000 $. Grâce à la clause d’inspection, Luc renégocie le prix avec le vendeur.",
    "confondre": [
     [
      "Évaluation",
      "L’évaluateur estime la valeur de la maison. L’inspecteur regarde son état."
     ],
     [
      "Vice caché",
      "Un défaut grave qu’un examen prudent ne pouvait pas révéler. L’inspection aide à voir le reste."
     ]
    ],
    "mots": [
     [
      "Vice apparent",
      "Un défaut qu’un acheteur prudent peut voir lors d’un examen simple."
     ],
     [
      "Clause d’inspection",
      "La phrase de la promesse d’achat qui permet de faire inspecter avant de s’engager pour de bon."
     ]
    ]
   },
   "verifie": "2026-12-27",
   "sources": [
    "rbq-inspection",
    "rbq-certificat",
    "bnq-norme",
    "educaloi-inspection"
   ]
  },
  {
   "id": "notaire",
   "nom": "Notaire",
   "ligne": 1,
   "x": 840,
   "y": 130,
   "cote": "h",
   "motsCles": "acte de vente achat maison signature registre foncier titres hypothèque quittance certificat de localisation",
   "question": "Que fait le notaire quand on achète ?",
   "definition": "Il conseille les parties, rédige et conserve le contrat de vente, puis fait généralement inscrire la vente et l’hypothèque au Registre foncier. C’est un officier public reconnu par l’État.",
   "points": [
    "L’hypothèque doit obligatoirement être faite par un notaire. Il conseille l’acheteur, le vendeur et le prêteur, sans prendre parti.",
    "Un certificat de localisation est nécessaire. Un arpenteur-géomètre le produit, et le vendeur le fournit généralement.",
    "L’argent de la vente passe par son compte en fidéicommis. Le notaire paie d’abord les dettes liées à la propriété, puis remet le reste au vendeur."
   ],
   "reperes": {
    "preuves": "La promesse d’achat, le certificat de localisation et une copie de l’acte signé.",
    "delai": null,
    "contact": "La Chambre des notaires du Québec.",
    "cout": "Non précisé dans les pages lues. Demandez un prix détaillé avant de choisir."
   },
   "complet": {
    "etapes": [
     "Choisir un notaire et demander ce que son prix comprend.",
     "Lui remettre la promesse d’achat, les papiers du prêt et les documents qu’il demande.",
     "Le notaire examine les titres : le vendeur est-il bien le propriétaire, et a-t-il le droit de vendre ?",
     "Lire les documents avant le rendez-vous et poser ses questions avant de signer.",
     "Le notaire fait inscrire la vente et l’hypothèque au Registre foncier. C’est la preuve publique qu’on est propriétaire."
    ],
    "exemple": "Un couple achète une maison. Avant la signature, le certificat de localisation montre que le cabanon dépasse chez le voisin. Le notaire explique ce que cela change. Le couple règle la question avec le vendeur avant de signer, et non après.",
    "confondre": [
     [
      "Inspecteur en bâtiments",
      "Il regarde l’état de la maison. Le notaire regarde les droits et les papiers."
     ],
     [
      "Arpenteur-géomètre",
      "Il décrit le terrain et les constructions dans le certificat de localisation."
     ]
    ],
    "mots": [
     [
      "Acte de vente",
      "Le contrat signé devant le notaire."
     ],
     [
      "Registre foncier",
      "Le registre public des droits sur les propriétés."
     ],
     [
      "Quittance",
      "Le document où le prêteur déclare que tout a été remboursé. Un notaire ou un avocat peut ensuite faire retirer l’hypothèque du registre."
     ]
    ]
   },
   "verifie": "2026-12-26",
   "sources": [
    "metier-notaire",
    "registre-foncier",
    "certificat-localisation",
    "fin-hypotheque",
    "educaloi-notaire"
   ]
  },
  {
   "id": "copropriete",
   "nom": "Copropriété",
   "ligne": 1,
   "x": 980,
   "y": 235,
   "cote": "g",
   "motsCles": "condo condominium syndicat charges communes frais fonds de prévoyance carnet entretien attestation toit",
   "question": "Que vérifier avant d’acheter un condo ?",
   "definition": "En copropriété divise, on possède son appartement et, avec les autres, les parties communes, comme la structure et les corridors. Ensemble, les copropriétaires forment un syndicat.",
   "points": [
    "Le fonds de prévoyance paie les réparations majeures des parties communes. Une étude recommande combien y verser.",
    "Le syndicat remet au vendeur une attestation sur l’état de la copropriété : l’argent du fonds, les travaux prévus d’ici dix ans, les litiges.",
    "De nouvelles règles s’appliquent à tous les syndicats depuis le 14 août 2025. Ils ont trois ans et un jour pour obtenir un carnet d’entretien et une première étude du fonds."
   ],
   "reperes": {
    "preuves": "L’attestation, les états financiers et la déclaration de copropriété.",
    "delai": "Le syndicat a 15 jours pour remettre l’attestation au vendeur qui la demande.",
    "contact": "Le vendeur, qui la demande au syndicat.",
    "cout": null
   },
   "complet": {
    "etapes": [
     "Demander l’attestation au vendeur, avant de décider.",
     "Comparer l’argent du fonds de prévoyance avec le montant recommandé par l’étude, si elle est faite.",
     "Regarder les charges des trois dernières années, le budget, les travaux à venir et les litiges.",
     "Lire la déclaration de copropriété. Elle fixe les règles de vie et le partage des dépenses.",
     "Pour un condo neuf, faire déposer l’acompte dans un compte en fidéicommis tenu par un membre d’un ordre autorisé, comme un notaire ou un avocat."
    ],
    "exemple": "Deux condos coûtent le même prix. Le premier demande 200 $ par mois, mais son fonds est presque vide et le toit est à refaire. Le second demande 320 $ par mois, et son fonds suit l’étude. Le premier semble moins cher. Pourtant, ses contributions devront augmenter : le syndicat a au plus dix ans pour remettre le fonds à niveau.",
    "confondre": [
     [
      "Coopérative",
      "On y est locataire et membre. En copropriété, on est propriétaire de son appartement."
     ],
     [
      "Copropriété indivise",
      "Un autre régime, avec ses propres précautions. Cette fiche parle seulement de la copropriété divise."
     ]
    ],
    "mots": [
     [
      "Syndicat de copropriété",
      "Le groupe formé par tous les copropriétaires. Rien à voir avec le travail."
     ],
     [
      "Charges communes",
      "Ce que chacun verse pour l’entretien et la gestion de l’immeuble."
     ],
     [
      "Carnet d’entretien",
      "La liste des travaux faits et à faire sur les 25 prochaines années."
     ]
    ]
   },
   "verifie": "2026-12-26",
   "sources": [
    "regles-copropriete",
    "guide-copropriete"
   ]
  },
  {
   "id": "taxes-municipales",
   "nom": "Taxes municipales",
   "ligne": 1,
   "x": 980,
   "y": 360,
   "cote": "g",
   "motsCles": "impôt foncier taxe de bienvenue droit de mutation taxe scolaire évaluation foncière compte de taxes rôle révision contester",
   "question": "Comment mon compte de taxes est-il calculé ?",
   "definition": "La ville multiplie la valeur de la propriété, inscrite au rôle d’évaluation, par son taux de taxe. Cet argent paie une grande partie des services municipaux.",
   "points": [
    "Le compte arrive avant le 1er mars. Le premier versement est dû dans les 30 jours après son envoi.",
    "Le rôle d’évaluation sert pendant trois ans. On peut demander une révision de la valeur, mais pas parce que les taxes sont trop élevées.",
    "À l’achat, il faut aussi payer une fois le droit de mutation, appelé « taxe de bienvenue ». Pour une première propriété, un crédit d’impôt peut en rembourser jusqu’à 5 875 $."
   ],
   "reperes": {
    "preuves": "L’avis d’évaluation, le compte de taxes et la preuve d’envoi de la demande de révision.",
    "delai": "Après un nouveau rôle, demander la révision avant le 1er mai, ou dans les 60 jours suivant l’envoi de l’avis. La date la plus tardive compte.",
    "contact": "Sa municipalité. Pour la taxe scolaire, le centre de services scolaire.",
    "cout": "Des frais peuvent s’appliquer à la demande de révision. La municipalité donne le montant."
   },
   "complet": {
    "etapes": [
     "Un évaluateur estime la valeur de chaque propriété selon les prix du marché 18 mois avant le début du nouveau rôle.",
     "Le nouveau rôle entre en vigueur un 1er janvier. Le propriétaire reçoit un avis d’évaluation au plus tard le 1er mars.",
     "La ville fixe ses taux, puis envoie le compte de taxes. Elle peut permettre plusieurs versements.",
     "Si la valeur semble fausse, comparer avec des propriétés semblables. Le rôle est public.",
     "Remplir le formulaire de révision, expliquer pourquoi la valeur est inexacte et joindre le paiement, s’il y en a un.",
     "L’évaluateur répond par écrit. Sans entente, on a 60 jours après l’envoi de sa réponse pour aller au Tribunal administratif du Québec."
    ],
    "schemas": [
     {
      "type": "calcul",
      "titre": "Un compte de taxes simple",
      "sous": "Taux inventé : 0,90 $ par 100 $ de valeur",
      "lignes": [
       [
        "300 000 $",
        "Valeur au rôle"
       ],
       [
        "3 000",
        "Nombre de tranches de 100 $"
       ],
       [
        "2 700 $",
        "Taxe foncière pour l’année"
       ]
      ],
      "note": "Le vrai compte peut aussi contenir des tarifs, par exemple pour l’eau ou les ordures."
     },
     {
      "type": "tableau",
      "titre": "Trois factures différentes",
      "colonnes": [
       "Facture",
       "À qui ?",
       "Quand ?"
      ],
      "lignes": [
       [
        "Taxes municipales",
        "La municipalité",
        "Chaque année"
       ],
       [
        "Taxe scolaire",
        "Le centre de services scolaire",
        "Chaque année. À partir de 300 $, on peut payer en deux versements"
       ],
       [
        "Taxe de bienvenue",
        "La municipalité",
        "Une fois, après l’achat"
       ]
      ]
     },
     {
      "type": "barres",
      "titre": "D’où vient l’argent des municipalités ?",
      "sous": "Principales sources, Québec, 2024",
      "lignes": [
       {
        "nom": "Taxes sur la valeur foncière",
        "valeur": 47.8,
        "affiche": "47,8 %"
       },
       {
        "nom": "Argent des gouvernements",
        "valeur": 23.5,
        "affiche": "23,5 %"
       },
       {
        "nom": "Vente de biens et services",
        "valeur": 10.2,
        "affiche": "10,2 %"
       },
       {
        "nom": "Tarifs",
        "valeur": 7,
        "affiche": "7,0 %"
       },
       {
        "nom": "Taxe de bienvenue",
        "valeur": 4.3,
        "affiche": "4,3 %"
       }
      ]
     },
     {
      "type": "calcul",
      "titre": "Le crédit pour la taxe de bienvenue",
      "sous": "Première propriété achetée à partir du 1er janvier 2026",
      "lignes": [
       [
        "5 000 $",
        "Remboursement complet des premiers 5 000 $"
       ],
       [
        "875 $",
        "25 % des 3 500 $ suivants"
       ],
       [
        "5 875 $",
        "Maximum"
       ]
      ],
      "note": "Le crédit diminue quand la valeur dépasse 750 000 $. Il tombe à zéro à 1 million."
     }
    ],
    "exemple": "La valeur de la maison de Rosa passe de 250 000 $ à 400 000 $ au nouveau rôle. L’avis compte un garage qui n’existe plus. Rosa envoie le formulaire avant le 1er mai, avec des photos. L’évaluateur corrige la valeur. Dire seulement « mes taxes sont trop chères » n’aurait pas suffi.",
    "confondre": [
     [
      "Valeur au rôle",
      "Elle sert à calculer les taxes. Elle reflète le marché à une date passée."
     ],
     [
      "Prix de vente",
      "Ce qu’un acheteur paie aujourd’hui. Il peut être plus haut ou plus bas."
     ]
    ],
    "mots": [
     [
      "Rôle d’évaluation",
      "La liste publique des propriétés d’une municipalité, avec leur valeur."
     ],
     [
      "Droit de mutation",
      "La taxe payée à la municipalité par le nouveau propriétaire. Certains transferts entre parents en sont exemptés."
     ]
    ]
   },
   "verifie": "2026-12-27",
   "sources": [
    "financement-taxes",
    "evaluation-propriete",
    "revision-fonciere",
    "fiscalite-municipale",
    "credit-acces-propriete",
    "credit-acces-explique"
   ]
  },
  {
   "id": "tribunal-du-logement",
   "nom": "Tribunal du logement",
   "ligne": 2,
   "x": 250,
   "y": 420,
   "cote": "d",
   "motsCles": "TAL régie du logement juge audience conciliation demande litige propriétaire locataire recours frais",
   "question": "À qui s’adresser quand on ne s’entend plus ?",
   "definition": "Au Tribunal administratif du logement. Il tranche les litiges entre propriétaires et locataires. On dépose une demande, puis les deux parties peuvent être entendues.",
   "points": [
    "La conciliation est gratuite et volontaire : on cherche un accord avec l’aide d’un conciliateur. Il faut d’abord avoir déposé une demande.",
    "Un risque pour la santé ou la sécurité rend la demande urgente. Il faut l’écrire clairement dans le formulaire.",
    "Les dossiers et les audiences sont publics, sauf si un juge en décide autrement."
   ],
   "reperes": {
    "preuves": "Le bail, les avis, les photos, les messages et la preuve d’envoi de la demande.",
    "delai": "45 jours après le dépôt pour prouver au Tribunal que la demande a été envoyée à l’autre partie, et pour remettre la liste des pièces.",
    "contact": "Le Tribunal administratif du logement : 1 800 683-2245.",
    "cout": "94 $ pour la plupart des demandes, depuis le 1er novembre 2026. Pour fixer ou réduire un loyer : 60 $, 72 $ ou 94 $ selon le loyer. Aucuns frais avec l’aide financière de dernier recours."
   },
   "complet": {
    "etapes": [
     "Remplir le formulaire du Tribunal, en ligne, au bureau ou par la poste. Bien décrire les raisons : la demande est classée selon ce qui y est écrit.",
     "Envoyer une copie à l’autre partie d’une façon qui laisse une preuve : courrier recommandé, messagerie ou huissier.",
     "Remettre au Tribunal la preuve d’envoi et la liste des pièces dans les 45 jours. Pour une fixation de loyer, la liste des pièces n’est pas demandée.",
     "Essayer la conciliation, si les deux parties le veulent. Un accord évite l’audience.",
     "Préparer ses preuves et se présenter. Le Tribunal peut décider même si une personne est absente. Il faut donc lui signaler tout changement d’adresse."
    ],
    "exemple": "En janvier, le chauffage de Noor ne marche plus, malgré plusieurs messages au propriétaire. Noor garde les messages, dépose une demande et explique le risque pour la santé de son bébé. La demande est classée urgente. Noor envoie une copie par courrier recommandé et garde le reçu.",
    "confondre": [
     [
      "Comité logement",
      "Il informe et défend les locataires. Il ne rend pas de décision."
     ],
     [
      "Conciliation",
      "La solution vient des deux parties. À l’audience, c’est le Tribunal qui décide."
     ]
    ],
    "mots": [
     [
      "Notification",
      "L’envoi officiel de la demande à l’autre partie, avec une preuve."
     ],
     [
      "Pièces",
      "Les documents et les photos qui appuient ce qu’on dit."
     ],
     [
      "Audience",
      "Le moment où le Tribunal entend les parties."
     ]
    ]
   },
   "verifie": "2026-12-26",
   "sources": [
    "tal-depot",
    "tal-frais",
    "tal-preparation",
    "tal-conciliation",
    "tal-role"
   ]
  },
  {
   "id": "reparations",
   "nom": "Réparations",
   "ligne": 2,
   "x": 290,
   "y": 300,
   "cote": "d",
   "motsCles": "propriétaire fuite dégât travaux",
   "question": "Qui doit réparer ?",
   "definition": "Le propriétaire fait toutes les réparations nécessaires, sauf celles qui reviennent au locataire.",
   "points": [
    "S’il néglige une réparation urgente et nécessaire, comme une fuite grave, le locataire peut la faire faire à certaines conditions.",
    "Le locataire prévient le propriétaire dès qu’il voit un bris important, urgent ou non. Il fait les petites réparations, comme changer une ampoule.",
    "En hiver, on reconnaît en général qu’il doit faire au moins 21 °C environ dans un logement."
   ],
   "reperes": {
    "preuves": "Les dates et les heures des appels, les messages, les photos et toutes les factures.",
    "delai": "Prévenir le plus vite possible. Dans une mise en demeure, 10 jours pour régler le problème est considéré comme raisonnable.",
    "contact": "Le propriétaire d’abord. Sans résultat, le Tribunal administratif du logement : 1 800 683-2245.",
    "cout": "Pour une réparation urgente, le propriétaire rembourse les dépenses raisonnables."
   },
   "complet": {
    "etapes": [
     "Prévenir le propriétaire tout de suite. Noter la date et l’heure, et prendre des photos.",
     "Si rien ne bouge, écrire. Dire le problème, depuis quand il dure, ce qu’on demande et pour quand.",
     "Envoyer ensuite une mise en demeure, avec une preuve de réception. Souvent, elle suffit à faire réagir.",
     "Si c’est urgent et que le propriétaire ne fait rien ou ne répond pas, appeler une personne qualifiée. On s’en tient à l’essentiel, au coût le plus bas possible.",
     "Remettre les factures au propriétaire. S’il refuse de rembourser, on peut retenir ce montant sur le loyer à venir.",
     "Si ce n’est pas urgent, demander au Tribunal d’ordonner les travaux ou de baisser le loyer."
    ],
    "schemas": [
     {
      "type": "colonnes",
      "titre": "Jusqu’où aller soi-même ?",
      "sous": "Seulement si le propriétaire ne fait rien ou reste introuvable",
      "colonnes": [
       {
        "titre": "Urgent et nécessaire",
        "lignes": [
         [
          "Une fuite grave",
          "Du toit ou de la tuyauterie."
         ],
         [
          "Une panne de chauffage",
          "En hiver."
         ],
         [
          "Un égout bloqué",
          "Ou un défaut électrique."
         ],
         [
          "Une serrure brisée",
          "Sur une porte d’accès au logement."
         ]
        ]
       },
       {
        "titre": "Trop loin",
        "lignes": [
         [
          "Refaire tout le toit",
          "On répare seulement là où l’eau entre."
         ],
         [
          "Changer toute la tuyauterie",
          "On arrête la fuite."
         ],
         [
          "Remplacer le chauffage central",
          "On le remet en marche."
         ]
        ]
       }
      ]
     },
     {
      "type": "tableau",
      "titre": "Quand le propriétaire veut entrer",
      "colonnes": [
       "La raison",
       "Avis au locataire"
      ],
      "lignes": [
       [
        "Une fuite importante ou un autre danger",
        "Aucun"
       ],
       [
        "Une vérification ou des travaux simples",
        "24 heures"
       ],
       [
        "De gros travaux, sans départ ou avec un départ d’une semaine au plus",
        "10 jours"
       ],
       [
        "De gros travaux, avec un départ de plus d’une semaine",
        "3 mois"
       ]
      ]
     }
    ],
    "exemple": "Un samedi de février, le chauffage de Léa tombe en panne. Léa appelle trois fois le propriétaire et note les heures. Sans réponse, elle fait venir un technicien, qui remet le chauffage en marche pour 240 $. Le propriétaire refuse de rembourser. Léa retient 240 $ sur le loyer suivant et garde la facture.",
    "confondre": [
     [
      "Retenir une dépense et cesser de payer",
      "On peut retenir le montant d’une réparation urgente déjà payée. Mais ne plus payer son loyer pour protester peut mener à la fin du bail."
     ],
     [
      "Réparation urgente et travaux majeurs",
      "La première règle un problème. Les seconds améliorent le logement, comme refaire la cuisine. Ils ne permettent pas d’augmenter le loyer avant la fin du bail."
     ]
    ],
    "mots": [
     [
      "Mise en demeure",
      "Une lettre officielle qui demande de régler un problème dans un délai précis. Elle ne force pas à aller au Tribunal."
     ],
     [
      "Travaux majeurs",
      "Des réparations ou des améliorations importantes, qui donnent plus de valeur au logement."
     ]
    ]
   },
   "verifie": "2026-12-27",
   "sources": [
    "obligations-locateur",
    "reparations",
    "tal-mise-en-demeure",
    "tal-chauffage",
    "tal-travaux",
    "tal-acces",
    "loyer",
    "educaloi-locataires"
   ]
  },
  {
   "id": "reprise-et-eviction",
   "nom": "Reprise et éviction",
   "ligne": 2,
   "x": 490,
   "y": 260,
   "cote": "b",
   "motsCles": "expulsion rénoviction moratoire indemnité déménagement 65 ans avis propriétaire",
   "question": "Mon propriétaire peut-il reprendre mon logement ?",
   "definition": "Oui, dans certains cas. Reprendre un logement, c’est vouloir s’y loger ou y loger certains proches. Évincer, c’est vouloir le subdiviser, l’agrandir ou en changer l’usage. Il faut un avis écrit dans les deux cas.",
   "points": [
    "Pour un bail de plus de 6 mois, l’avis est donné au moins 6 mois avant la fin du bail.",
    "Si le locataire refuse ou ne répond pas, le propriétaire doit s’adresser au Tribunal et prouver que son projet est réel.",
    "Les évictions pour subdiviser, agrandir ou changer l’usage d’un logement sont interdites jusqu’au 6 juin 2029, sauf exceptions prévues par la loi. L’interdiction pourrait finir plus tôt si, en décembre 2027 ou 2028, le taux officiel de logements libres atteint 3 % au Québec. Celui de 2026 ne compte pas.",
    "Quand une éviction est permise, la loi prévoit des frais raisonnables de déménagement et un mois de loyer par année de location, avec un minimum de 3 mois et un maximum de 24.",
    "Certains locataires de 65 ans ou plus ont une protection supplémentaire."
   ],
   "reperes": {
    "preuves": "L’avis, la date où vous l’avez reçu et une copie de votre réponse écrite.",
    "delai": "Un mois après avoir reçu l’avis pour répondre. Ne pas répondre compte comme un refus de partir.",
    "contact": "Le Tribunal administratif du logement : 1 800 683-2245.",
    "cout": null
   },
   "complet": {
    "etapes": [
     "Lire l’avis. Pour une reprise, il donne la date, le nom de la personne qui va habiter là et son lien avec le propriétaire.",
     "Vérifier la raison et la date où l’avis est arrivé. Un avis en retard ou incomplet peut être invalide.",
     "Répondre par écrit dans le mois : accepter ou refuser. Garder une copie.",
     "Après un refus ou un silence, le propriétaire a un mois pour s’adresser au Tribunal. S’il ne le fait pas, on reste.",
     "À l’audience, le propriétaire prouve que son projet est réel. Le locataire peut demander une date plus tardive et ses frais de déménagement."
    ],
    "schemas": [
     {
      "type": "tableau",
      "titre": "Reprise ou éviction ?",
      "colonnes": [
       "La question",
       "Reprise",
       "Éviction"
      ],
      "lignes": [
       [
        "Pour quoi faire ?",
        "Se loger, ou loger un parent, un enfant ou un proche à sa charge",
        "Subdiviser, agrandir ou changer l’usage du logement"
       ],
       [
        "Est-ce permis en ce moment ?",
        "Oui, à certaines conditions",
        "Non, sauf exceptions"
       ],
       [
        "Et si le locataire ne répond pas ?",
        "C’est un refus",
        "C’est un refus"
       ],
       [
        "Quelle compensation ?",
        "Le Tribunal peut accorder les frais de déménagement",
        "Les frais de déménagement, et de 3 à 24 mois de loyer"
       ]
      ]
     },
     {
      "type": "etapes",
      "titre": "Qui est protégé à partir de 65 ans ?",
      "sous": "Il faut remplir les trois conditions",
      "etapes": [
       [
        "Avoir 65 ans ou plus",
        "Soi-même, ou la personne avec qui on forme un couple."
       ],
       [
        "Habiter là depuis au moins 10 ans",
        "Dans ce même logement."
       ],
       [
        "Avoir un revenu modeste",
        "Au maximum 125 % du revenu qui donne droit à un HLM."
       ]
      ],
      "note": "La reprise reste possible dans certains cas, par exemple si la personne qui emménage a elle aussi 65 ans ou plus."
     }
    ],
    "exemple": "Au début de décembre, Ana reçoit un avis de reprise pour la fin de son bail, le 30 juin. Le fils du propriétaire veut habiter là. Ana a des doutes et refuse par écrit. Le propriétaire s’adresse au Tribunal, et son fils vient témoigner. Le Tribunal accepte la reprise, mais accorde à Ana ses frais de déménagement.",
    "confondre": [
     [
      "Vente de l’immeuble et départ",
      "Une promesse d’achat ne suffit pas. Seul le nouveau propriétaire, une fois la vente conclue, peut demander une reprise."
     ],
     [
      "Entente et obligation",
      "Un propriétaire peut proposer une entente pour mettre fin au bail. Elle est volontaire : on peut dire non."
     ],
     [
      "Reprendre et relouer",
      "Après une reprise, il faut l’autorisation du Tribunal pour relouer le logement. C’est le Tribunal qui fixe alors le loyer."
     ]
    ],
    "mots": [
     [
      "Maintien dans les lieux",
      "Le droit de rester dans son logement aussi longtemps qu’on respecte son bail."
     ],
     [
      "Mauvaise foi",
      "Donner une fausse raison, par exemple pour relouer plus cher. Le locataire peut réclamer de l’argent, même s’il avait accepté de partir."
     ],
     [
      "Moratoire",
      "Une interdiction temporaire. Ici, celle de certaines évictions."
     ]
    ]
   },
   "verifie": "2026-12-27",
   "sources": [
    "tal-reprise",
    "tal-eviction",
    "moratoire-evictions",
    "loi-evictions"
   ]
  },
  {
   "id": "salubrite",
   "nom": "Salubrité",
   "ligne": 2,
   "x": 645,
   "y": 260,
   "cote": "b",
   "motsCles": "moisissure humidité insalubre coquerelles",
   "question": "Mon logement peut-il me rendre malade ?",
   "definition": "Le propriétaire doit livrer un logement en bon état, habitable et propre, puis le maintenir habitable.",
   "points": [
    "Les moisissures naissent d’un excès d’eau ou d’humidité.",
    "Réparer et assécher en 24 à 48 heures aide à les éviter.",
    "Des coquerelles, des punaises, des souris ou un air vicié peuvent aussi rendre un logement insalubre."
   ],
   "reperes": {
    "preuves": "Des photos, un rapport d’inspection et une copie de l’avis envoyé au propriétaire.",
    "delai": "Si on doit quitter un logement dangereux : aviser le propriétaire avant de partir, ou dans les 10 jours après.",
    "contact": "Le propriétaire d’abord, puis le service d’inspection de votre municipalité. Pour des symptômes : Info-Santé, 811.",
    "cout": null
   },
   "complet": {
    "etapes": [
     "Repérer les signes : taches vertes ou noires, odeur de moisi, cernes au plafond, insectes ou souris. Prendre des photos.",
     "Prévenir le propriétaire par écrit, sans attendre.",
     "Nettoyer une petite tache avec un chiffon et un nettoyant tout usage. Porter des gants, un masque et des lunettes.",
     "Pour plus de 1 m², ou si la tache revient, il faut une entreprise spécialisée. La cause doit être trouvée et réparée.",
     "Si le propriétaire ne fait rien, appeler le service d’inspection de sa municipalité.",
     "Au besoin, demander au Tribunal des travaux, une baisse de loyer ou la fin du bail. Si des documents montrent clairement le danger, l’audience a lieu dans les 10 jours ouvrables."
    ],
    "schemas": [
     {
      "type": "tableau",
      "titre": "En mauvais état ou dangereux ?",
      "colonnes": [
       "La question",
       "Mauvais état",
       "Impropre à l’habitation"
      ],
      "lignes": [
       [
        "Qu’est-ce que ça veut dire ?",
        "Il y a des problèmes, mais on peut y vivre",
        "La santé ou la sécurité est menacée sérieusement"
       ],
       [
        "Un exemple",
        "Des coquerelles",
        "Une infiltration d’eau importante"
       ],
       [
        "Peut-on partir tout de suite ?",
        "Non",
        "Oui, en avisant le propriétaire"
       ],
       [
        "Et le loyer ?",
        "On le paie. Le Tribunal peut le baisser",
        "On ne le paie pas tant que le logement reste ainsi, si on n’a pas causé le problème"
       ]
      ],
      "note": "Le propriétaire peut contester un départ. Avant de quitter, on prend des photos et on demande conseil."
     }
    ],
    "exemple": "Une tache noire revient sur le mur de la chambre de Sam, malgré deux nettoyages. Sam envoie des photos au propriétaire et n’a pas de réponse. L’inspection de la ville trouve une fuite. Avec le rapport, Sam demande au Tribunal d’ordonner les travaux et de baisser le loyer.",
    "confondre": [
     [
      "Nettoyer et régler le problème",
      "Si l’eau entre encore, la moisissure revient. On corrige d’abord la cause."
     ],
     [
      "Nettoyant et eau de Javel",
      "L’eau de Javel n’est pas nécessaire sur un mur ou une fenêtre. Un nettoyant tout usage suffit."
     ],
     [
      "Partir et partir sans avis",
      "Sans avis au propriétaire, on doit continuer de payer le loyer."
     ]
    ],
    "mots": [
     [
      "Impropre à l’habitation",
      "Se dit d’un logement qui menace sérieusement la santé ou la sécurité."
     ],
     [
      "Insalubre",
      "Se dit d’un logement en mauvais état, à cause de moisissures, d’humidité ou de vermine."
     ]
    ]
   },
   "verifie": "2026-12-27",
   "sources": [
    "obligations-locateur",
    "moisissures",
    "moisissures-maison",
    "tal-insalubrite",
    "educaloi-locataires"
   ]
  },
  {
   "id": "comites-logement",
   "nom": "Comités logement",
   "ligne": 2,
   "x": 780,
   "y": 510,
   "cote": "g",
   "motsCles": "association de locataires défense droits organisme communautaire 211 aide",
   "question": "Qui défend les locataires près de chez moi ?",
   "definition": "Des organismes communautaires qui défendent les droits des locataires. Selon l’endroit, on dit « comité logement » ou « association de locataires ».",
   "points": [
    "Il y en a une cinquantaine au Québec. Ils peuvent aider gratuitement.",
    "Certains couvrent un quartier, d’autres une région, comme l’Association des locataires de l’Abitibi-Témiscamingue.",
    "Un comité ne tranche pas un litige : c’est le rôle du Tribunal administratif du logement."
   ],
   "reperes": {
    "preuves": "Le bail, les avis reçus, les photos et les messages.",
    "delai": null,
    "contact": "Le Regroupement des comités logement, au 1 866 521-7114, pour trouver celui de sa région. Ou le 211.",
    "cout": "Leur aide peut être gratuite."
   },
   "complet": {
    "etapes": [
     "Trouver le comité de son quartier ou de sa région, avec le Regroupement ou le 211.",
     "Rassembler son bail, les avis reçus, les photos et les messages.",
     "Expliquer le problème, depuis quand il dure et ce qu’on voudrait.",
     "Demander de l’aide pour comprendre une clause du bail ou pour préparer une demande au Tribunal.",
     "Surveiller le calendrier. Pour une hausse de loyer ou une reprise, on a un mois pour répondre."
    ],
    "schemas": [
     {
      "type": "tableau",
      "titre": "À qui s’adresser ?",
      "colonnes": [
       "Le besoin",
       "Où aller"
      ],
      "lignes": [
       [
        "Connaître ses droits de locataire",
        "Un comité logement"
       ],
       [
        "Faire trancher un conflit",
        "Le Tribunal administratif du logement, 1 800 683-2245"
       ],
       [
        "Trouver un logement",
        "Le service d’aide à la recherche de logement"
       ],
       [
        "Un refus à cause de ce qu’on est",
        "La Commission des droits de la personne, 1 800 361-6477"
       ],
       [
        "Une question de droit, en personne",
        "Un centre de justice de proximité"
       ]
      ]
     }
    ],
    "exemple": "Le bail de Nadia demande un dépôt pour les clés. Nadia apporte le document au comité logement de son quartier. On lui explique que le propriétaire ne peut pas exiger ce dépôt. Nadia lui écrit pour ravoir son argent.",
    "confondre": [
     [
      "Comité logement et avocat",
      "Le comité informe et accompagne. Pour un conseil juridique sur son cas, on consulte un avocat."
     ],
     [
      "Comité logement et aide à la recherche",
      "Le comité défend des droits. Le service d’un office d’habitation aide à trouver un logement."
     ]
    ],
    "mots": [
     [
      "RCLALQ",
      "Le regroupement des comités logement et des associations de locataires du Québec."
     ],
     [
      "Centre de justice de proximité",
      "Un endroit qui donne de l’information juridique gratuite, en personne, dans plusieurs régions."
     ]
    ]
   },
   "verifie": "2026-12-27",
   "sources": [
    "comites-abitibi",
    "comites-montreal",
    "recherche-logement",
    "educaloi-locataires",
    "educaloi-services",
    "tal-avis",
    "tal-reprise",
    "cdpdj-logement"
   ]
  },
  {
   "id": "hlm",
   "nom": "HLM",
   "ligne": 3,
   "x": 170,
   "y": 810,
   "cote": "b",
   "motsCles": "loyer modique subventionné office habitation 25 % faible revenu demande liste attente",
   "verifie": "2026-12-26",
   "question": "Combien paie-t-on, et comment en demander un ?",
   "definition": "Des logements à loyer modique pour des ménages à faible revenu. Le loyer correspond à 25 % du revenu total du ménage, chauffage compris.",
   "points": [
    "Le revenu qui compte est celui de l’année avant le nouveau bail.",
    "Des frais peuvent s’ajouter, par exemple pour l’électricité, le stationnement ou un climatiseur.",
    "Une personne victime de violence conjugale, ou dont le logement a été détruit par un sinistre, peut être placée en priorité sur la liste."
   ],
   "reperes": {
    "preuves": "Une copie de la demande et de chaque réponse reçue.",
    "delai": "L’office d’habitation renseigne sur l’attente et sur les étapes.",
    "contact": "L’office d’habitation du secteur où l’on veut vivre.",
    "cout": null
   },
   "complet": {
    "etapes": [
     "Trouver le bon office d’habitation. C’est celui qui gère les logements de la municipalité où l’on veut vivre. Dans le Grand Montréal, n’importe quel office du territoire peut recevoir la demande.",
     "Demander le formulaire et la liste des documents à fournir. Plusieurs offices offrent la demande en ligne.",
     "Vérifier les critères : un faible revenu, la citoyenneté canadienne ou la résidence permanente, vivre au Québec, et pouvoir répondre à ses besoins essentiels, seul ou avec de l’aide. Il faut aussi avoir habité au moins 12 des 24 derniers mois au Québec, ou sur le territoire de l’office si son règlement le prévoit. D’autres critères peuvent s’appliquer.",
     "Regarder la liste des HLM vacants. Pour ces logements, un revenu au-dessus du maximum peut être accepté, de façon exceptionnelle. Les revenus les plus bas passent en premier."
    ],
    "exemple": "Un ménage a gagné 24 000 $ l’année avant son bail. Le quart, c’est 6 000 $ par année, donc 500 $ par mois, chauffage compris. Si l’électricité n’est pas incluse, elle s’ajoute.",
    "confondre": [
     [
      "Coopérative",
      "On y est locataire et membre : on vote sur la vie de l’immeuble."
     ],
     [
      "Supplément au loyer",
      "La même part du revenu, 25 %, mais dans un logement privé, une coopérative ou un organisme sans but lucratif."
     ],
     [
      "Allocation-logement",
      "Un montant qui aide à payer un loyer. Ce n’est pas un logement."
     ]
    ],
    "mots": [
     [
      "Office d’habitation",
      "L’organisme qui gère les HLM d’un secteur et qui reçoit les demandes."
     ],
     [
      "Logement subventionné",
      "Un logement dont une partie du coût est payée par un programme. Il en existe deux types : le HLM et le supplément au loyer."
     ]
    ]
   },
   "sources": [
    "hlm-programme",
    "logement-subventionne"
   ]
  },
  {
   "id": "cooperatives",
   "nom": "Coopératives",
   "ligne": 3,
   "x": 330,
   "y": 810,
   "cote": "b",
   "motsCles": "coop membre assemblée vote parts locataire administrateur bail",
   "question": "Peut-on être locataire et décider avec les autres ?",
   "definition": "Un immeuble qui appartient à une coopérative. Ses membres y louent leur logement et participent aux décisions. En assemblée, chaque membre a un vote.",
   "points": [
    "L’immeuble appartient à la coopérative, pas aux membres. Un membre possède des parts, pas son logement.",
    "La coopérative et le membre sont liés par un bail, comme un propriétaire et son locataire.",
    "La Loi sur les coopératives a changé le 24 février 2026. Québec.ca avertit que ses pages ne reflètent peut-être pas encore ces changements."
   ],
   "reperes": {
    "preuves": "Le bail, le règlement de la coopérative et les avis reçus.",
    "delai": "Un mois pour répondre à un avis de modification du bail. Ne pas répondre, c’est accepter.",
    "contact": "La coopérative. Pour le bail : le Tribunal administratif du logement, 1 800 683-2245.",
    "cout": null
   },
   "complet": {
    "etapes": [
     "Trouver des coopératives dans le Répertoire des organismes, sur Québec.ca, et demander à chacune comment devenir membre.",
     "Lire le bail avant de signer, surtout la section F. Si la case « membre » est cochée, ni la coopérative ni le locataire ne peut demander au Tribunal de fixer le loyer.",
     "Participer à l’assemblée générale. On y choisit les grandes orientations et on y élit le conseil d’administration. Tout membre peut se porter candidat.",
     "Répondre aux avis. Si la case est cochée, le membre qui refuse une hausse doit quitter le logement à la fin du bail. Le Tribunal peut quand même trancher d’autres demandes, comme une diminution de loyer.",
     "Ne pas partir trop vite si on cesse d’être membre. En 2021, le Tribunal a conclu qu’un bail ne prend pas fin pour cette seule raison. Chaque cas reste différent."
    ],
    "exemple": "Camille est membre d’une coopérative, et la case « membre » est cochée dans son bail. Un avis annonce une hausse. Camille a un mois pour répondre, et refuser voudrait dire partir à la fin du bail. Camille demande donc des explications au conseil avant de répondre.",
    "confondre": [
     [
      "HLM",
      "Le loyer y est fixé selon le revenu. Un logement de coopérative peut aussi être subventionné, grâce au supplément au loyer."
     ],
     [
      "Copropriété",
      "On y est propriétaire de son appartement. En coopérative, on en est locataire."
     ]
    ],
    "mots": [
     [
      "Part sociale",
      "Un titre émis par la coopérative pour former son capital."
     ],
     [
      "Assemblée générale",
      "La réunion des membres. Elle fixe les grandes orientations, mais ne peut pas refaire chaque décision du conseil."
     ],
     [
      "Conseil d’administration",
      "Les personnes élues par les membres pour administrer la coopérative."
     ]
    ]
   },
   "verifie": "2026-12-26",
   "sources": [
    "coop-roles",
    "coop-propriete",
    "tal-coop",
    "tal-coop-decisions",
    "logement-subventionne"
   ]
  },
  {
   "id": "supplement-au-loyer",
   "nom": "Supplément au loyer",
   "ligne": 3,
   "x": 500,
   "y": 810,
   "cote": "h",
   "motsCles": "PSL PSLQ subventionné coopérative privé 25 %",
   "question": "Peut-on payer moins ailleurs qu’en HLM ?",
   "definition": "Un programme qui permet à des ménages à faible revenu d’habiter un logement privé, une coopérative ou un organisme sans but lucratif, avec un loyer semblable à celui d’un HLM.",
   "points": [
    "Le loyer correspond à 25 % du revenu total. Selon les services compris dans le bail, des frais peuvent s’ajouter.",
    "Le programme paie la différence entre cette part et le loyer convenu avec le propriétaire.",
    "Un volet vise des situations critiques, comme se retrouver sans logement ou vivre de la violence familiale ou conjugale."
   ],
   "reperes": {
    "preuves": "Une copie de la demande et de chaque réponse reçue.",
    "delai": null,
    "contact": "L’office d’habitation de sa région. On peut aussi demander à une coopérative ou à un organisme sans but lucratif.",
    "cout": "25 % du revenu total, plus certains frais selon le bail."
   },
   "complet": {
    "etapes": [
     "Appeler l’office d’habitation. Dans la région de Montréal, on peut s’adresser à n’importe quel office du territoire.",
     "Demander la liste des papiers à fournir et les délais.",
     "Remplir la demande. Plusieurs offices l’acceptent en ligne.",
     "Expliquer toute situation critique : perte de logement, violence, itinérance, sortie d’un centre jeunesse.",
     "L’office vérifie si le ménage est admissible.",
     "Si un logement est accordé, le programme paie la différence au propriétaire."
    ],
    "schemas": [
     {
      "type": "calcul",
      "titre": "Qui paie quoi ?",
      "sous": "Exemple inventé : 24 000 $ de revenu par an",
      "lignes": [
       [
        "1 100 $",
        "Loyer convenu avec le propriétaire"
       ],
       [
        "500 $",
        "Part du ménage : 25 % de 2 000 $ par mois"
       ],
       [
        "600 $",
        "Part payée par le programme"
       ]
      ],
      "note": "On regarde le revenu de l’année civile avant le début du bail."
     },
     {
      "type": "colonnes",
      "titre": "Deux portes d’entrée",
      "colonnes": [
       {
        "titre": "Volet régulier",
        "lignes": [
         [
          "Pour qui ?",
          "Les ménages à faible revenu qui respectent toutes les règles d’attribution des HLM."
         ]
        ]
       },
       {
        "titre": "Besoins exceptionnels",
        "lignes": [
         [
          "Pour qui ?",
          "Les ménages à faible revenu dans une situation critique, qui ne peuvent pas répondre à ces règles rapidement."
         ]
        ]
       }
      ]
     }
    ],
    "exemple": "Après une éviction, Maya et sa fille n’ont plus de logement. Maya appelle l’office d’habitation et explique la situation. L’office vérifie son dossier pour le volet des besoins exceptionnels. En attendant, il aide Maya à chercher.",
    "confondre": [
     [
      "HLM",
      "L’immeuble appartient au réseau public. Avec le supplément, le logement est privé, coopératif ou communautaire."
     ],
     [
      "Allocation-logement",
      "Une somme versée au ménage, qui reste dans son logement. Le supplément est lié à un logement précis."
     ]
    ],
    "mots": [
     [
      "Office d’habitation",
      "L’organisme local qui gère des logements subventionnés et reçoit les demandes."
     ],
     [
      "OSBL d’habitation",
      "Un organisme sans but lucratif qui loue des logements."
     ]
    ]
   },
   "verifie": "2026-12-27",
   "sources": [
    "supplement-loyer",
    "logement-subventionne",
    "aide-recherche-logement"
   ]
  },
  {
   "id": "allocation-logement",
   "nom": "Allocation-logement",
   "ligne": 3,
   "x": 680,
   "y": 810,
   "cote": "b",
   "motsCles": "aide loyer faible revenu 170 $ revenu québec 50 ans famille enfants fraude texto",
   "verifie": "2026-12-26",
   "question": "Mon loyer prend trop de place. Quelle aide ?",
   "definition": "Une aide financière pour des ménages à faible revenu dont le loyer prend une part trop importante du budget. Elle peut aller jusqu’à 170 $ par mois.",
   "points": [
    "Elle vise les personnes seules de 50 ans ou plus, les couples dont au moins une personne a 50 ans ou plus, et les familles avec au moins un enfant à charge.",
    "Revenu Québec reçoit les demandes et suit les dossiers.",
    "Un texto annonce un dépôt de la Société d’habitation du Québec ? C’est une fraude. Elle n’écrit jamais par texto au sujet de ce programme."
   ],
   "reperes": {
    "preuves": "Le bail, les preuves de paiement du loyer et les lettres reçues.",
    "delai": null,
    "contact": "Revenu Québec : 1 855 291-6467 sans frais, 418 266-1016 à Québec, 514 940-1481 à Montréal.",
    "cout": null
   },
   "complet": {
    "etapes": [
     "Regarder si on fait partie d’un des groupes visés : 50 ans ou plus, ou famille avec un enfant à charge.",
     "Vérifier les critères et trouver le formulaire sur le site de Revenu Québec, ou par téléphone.",
     "Suivre son dossier au même endroit."
    ],
    "exemple": "Un parent seul vit avec un enfant à charge dans un logement privé. Son revenu est faible et le loyer prend une grande part du budget. Ce parent fait partie des groupes visés et peut faire une demande. Au maximum, 170 $ par mois donnent 2 040 $ sur douze mois. Le montant accordé peut être plus bas.",
    "confondre": [
     [
      "HLM et supplément au loyer",
      "Le loyer lui-même est ramené à 25 % du revenu. Ici, on reçoit un montant pour aider à payer."
     ],
     [
      "Aide d’urgence",
      "Sans logement trouvé avant un déménagement ? La municipalité ou le service d’aide à la recherche de logement peut informer sur une aide pour l’hébergement temporaire, le déménagement et l’entreposage."
     ]
    ],
    "mots": [
     [
      "Admissible",
      "Qui répond aux critères d’un programme. Seul Revenu Québec peut le confirmer ici."
     ],
     [
      "Société d’habitation du Québec",
      "L’organisme public qui finance ce programme avec la Société canadienne d’hypothèques et de logement."
     ]
    ]
   },
   "sources": [
    "allocation-logement",
    "aide-loyer-urgence"
   ]
  },
  {
   "id": "itinerance",
   "nom": "Itinérance",
   "ligne": 3,
   "x": 860,
   "y": 810,
   "cote": "b",
   "motsCles": "sans-abri refuge",
   "question": "Que fait l’État ?",
   "definition": "Un plan d’action réunit 23 ministères et organismes pour prévenir l’itinérance et accompagner les personnes vers un logement stable.",
   "points": [
    "Il combine un logement abordable, des services d’accompagnement et des soins adaptés.",
    "Dans la nuit du 15 avril 2025, on a estimé à 12 077 le nombre de personnes en situation d’itinérance visible au Québec.",
    "Un ménage sans logement, ou qui risque de le perdre, peut demander de l’aide à son office d’habitation."
   ],
   "reperes": {
    "preuves": "L’avis d’éviction, le bail et les messages du propriétaire, si on risque de perdre son logement.",
    "delai": "Appeler dès qu’on sait qu’on pourrait perdre son logement.",
    "contact": "Info-Social, au 811 : gratuit, jour et nuit. Pour chercher un logement, l’office d’habitation. En danger immédiat : 911.",
    "cout": "L’appel au 811 est gratuit."
   },
   "complet": {
    "etapes": [
     "Prévenir : aider avant la perte du logement, et préparer la sortie d’un hôpital, d’un centre jeunesse ou d’une prison.",
     "Accueillir : offrir un lit, des repas et une écoute dans une ressource temporaire.",
     "Accompagner : aider pour la santé, les papiers, le revenu et l’emploi.",
     "Loger : trouver un logement abordable et sûr, avec un suivi au besoin."
    ],
    "schemas": [
     {
      "type": "barres",
      "titre": "Où étaient ces personnes ?",
      "sous": "Itinérance visible, nuit du 15 avril 2025",
      "lignes": [
       {
        "nom": "Ressources temporaires",
        "valeur": 9518,
        "affiche": "9 518"
       },
       {
        "nom": "Dehors, hors campement",
        "valeur": 1476,
        "affiche": "1 476"
       },
       {
        "nom": "Lieux de détention",
        "valeur": 426,
        "affiche": "426"
       },
       {
        "nom": "Campements",
        "valeur": 411,
        "affiche": "411"
       },
       {
        "nom": "Hôpitaux",
        "valeur": 246,
        "affiche": "246"
       }
      ],
      "note": "Résultats préliminaires. C’est une seule nuit : le nombre de personnes touchées dans une année est plus élevé."
     },
     {
      "type": "colonnes",
      "titre": "Visible ou cachée ?",
      "colonnes": [
       {
        "titre": "Itinérance visible",
        "lignes": [
         [
          "Où ?",
          "Dehors, dans un véhicule, dans un refuge ou dans une institution."
         ]
        ]
       },
       {
        "titre": "Itinérance cachée",
        "lignes": [
         [
          "Où ?",
          "Chez des proches, à l’hôtel ou dans une maison de chambres, sans logement stable."
         ]
        ]
       }
      ]
     }
    ],
    "exemple": "Alex dort chez des amis depuis deux mois et ne peut plus rester. Alex appelle le 811 et choisit Info-Social. La personne au bout du fil écoute, puis donne le nom d’une ressource proche. L’office d’habitation aide ensuite Alex à chercher un logement.",
    "confondre": [
     [
      "Refuge",
      "Un lit pour une nuit ou une courte période. Ce n’est pas un logement."
     ],
     [
      "Pauvreté",
      "Elle augmente le risque, mais l’itinérance a souvent plusieurs causes à la fois."
     ]
    ],
    "mots": [
     [
      "Dénombrement",
      "Un comptage fait partout la même nuit, pour estimer combien de personnes sont touchées."
     ],
     [
      "Plan d’action 2021-2026",
      "Le plan du gouvernement en itinérance. Ses mesures ont été prolongées d’un an."
     ]
    ]
   },
   "verifie": "2026-12-27",
   "sources": [
    "itinerance",
    "itinerance-prolongation",
    "denombrement-2025",
    "aide-recherche-logement",
    "info-social"
   ]
  },
  {
   "id": "habitation-des-aines",
   "nom": "Habitation des aînés",
   "ligne": 3,
   "x": 1275,
   "y": 810,
   "cote": "b",
   "motsCles": "résidence RPA personnes âgées parent",
   "question": "Qu’est-ce qu’une résidence privée pour aînés ?",
   "definition": "Un immeuble locatif destiné surtout aux 65 ans et plus, avec des services comme les repas, l’entretien ou les soins infirmiers.",
   "points": [
    "La résidence doit détenir un certificat de conformité.",
    "Un registre public permet de vérifier si elle est certifiée.",
    "On y signe un vrai bail. Les services, comme les repas et les soins, sont écrits dans une annexe avec leur prix."
   ],
   "reperes": {
    "preuves": "Le bail et son annexe, avec le prix de chaque service.",
    "delai": "Pour partir à cause de sa santé : 2 mois d’avis si le bail dure 12 mois ou plus, 1 mois s’il est plus court.",
    "contact": "Pour le bail, le Tribunal administratif du logement : 1 800 683-2245. Pour la qualité des services, le Commissaire aux plaintes.",
    "cout": "Le loyer, plus les services choisis. L’aide pour porter plainte est gratuite."
   },
   "complet": {
    "etapes": [
     "Faire la liste des besoins : repas, médicaments, aide pour le bain, soins infirmiers.",
     "Vérifier dans le registre public que la résidence est certifiée.",
     "Visiter, poser des questions et demander le prix de chaque service.",
     "Mettre fin à son bail actuel dans les règles, avant de signer le nouveau.",
     "Signer le bail obligatoire du Tribunal, avec l’annexe des services.",
     "Si on reçoit un avis de hausse, on a un mois pour répondre. Sans réponse, la hausse est acceptée."
    ],
    "schemas": [
     {
      "type": "tableau",
      "titre": "Les délais selon le bail",
      "colonnes": [
       "Durée du bail",
       "Le locataire part pour sa santé",
       "Le propriétaire annonce une hausse"
      ],
      "lignes": [
       [
        "12 mois ou plus",
        "2 mois avant",
        "De 3 à 6 mois avant la fin"
       ],
       [
        "Moins de 12 mois",
        "1 mois avant",
        "De 1 à 2 mois avant la fin"
       ],
       [
        "Durée indéterminée",
        "1 mois avant",
        "De 1 à 2 mois avant la hausse"
       ]
      ],
      "note": "Pour partir, il faut un avis écrit et des preuves, dont l’attestation d’admission à la résidence."
     },
     {
      "type": "colonnes",
      "titre": "Si ça va mal",
      "colonnes": [
       {
        "titre": "La résidence ferme",
        "lignes": [
         [
          "Préavis",
          "Elle doit avertir au moins six mois d’avance."
         ],
         [
          "Aide",
          "L’établissement de santé de la région aide à trouver une autre résidence."
         ]
        ]
       },
       {
        "titre": "Un service ne va pas",
        "lignes": [
         [
          "Plainte",
          "On peut s’adresser au Commissaire aux plaintes et à la qualité des services."
         ],
         [
          "Aide",
          "Un centre d’assistance aide à écrire la plainte, gratuitement."
         ]
        ]
       }
      ]
     }
    ],
    "exemple": "Denise, 82 ans, a besoin d’aide pour ses médicaments. Son bail d’appartement dure 12 mois. Denise envoie un avis écrit deux mois avant de partir, avec l’attestation de la résidence et un certificat du CLSC. Dans le nouveau bail, l’annexe indique le prix de l’aide pour les médicaments.",
    "confondre": [
     [
      "CHSLD",
      "Un établissement pour les personnes qui ont besoin de soins et de surveillance. Le Tribunal du logement ne s’en occupe pas."
     ],
     [
      "Ressource intermédiaire",
      "Un milieu de vie lié par contrat au réseau de la santé. Ses règles sont différentes."
     ]
    ],
    "mots": [
     [
      "Certificat de conformité",
      "La preuve que la résidence respecte les règles de santé et de sécurité."
     ],
     [
      "Annexe au bail",
      "Le document qui décrit chaque service et son prix."
     ]
    ]
   },
   "verifie": "2026-12-27",
   "sources": [
    "rpa",
    "tal-rpa"
   ]
  },
  {
   "id": "urbanisme-et-zonage",
   "nom": "Urbanisme et zonage",
   "ligne": 4,
   "x": 1070,
   "y": 470,
   "cote": "d",
   "motsCles": "règlement municipal plan zone dérogation mineure référendum voisin bigénération logement accessoire droits acquis",
   "question": "Qui décide de ce qu’on peut construire sur un terrain ?",
   "definition": "La municipalité. Son plan d’urbanisme dit comment la ville doit évoluer. Son règlement de zonage divise le territoire en zones et dit ce qui est permis dans chacune.",
   "points": [
    "Le zonage peut fixer l’usage, la hauteur, la densité, la distance avec les voisins et le stationnement.",
    "Si un projet s’écarte un peu de la règle, on peut demander une dérogation mineure. Le conseil municipal décide.",
    "Les gens du secteur peuvent demander un référendum sur certains changements de zonage."
   ],
   "reperes": {
    "preuves": "La grille de zonage de son terrain, le certificat de localisation et les réponses écrites de la ville.",
    "delai": "Pour demander un référendum : la demande doit arriver au plus tard 8 jours après la publication de l’avis public.",
    "contact": "Le service d’urbanisme de sa municipalité.",
    "cout": null
   },
   "complet": {
    "etapes": [
     "Trouver la zone de son terrain sur le plan de zonage de la municipalité.",
     "Lire la grille de cette zone : usages permis, hauteur, distances à respecter.",
     "Appeler le service d’urbanisme pour confirmer, avant d’acheter ou de dessiner des plans.",
     "Si le projet dépasse un peu la norme, demander une dérogation mineure.",
     "Si la ville veut changer le zonage, lire l’avis public et aller à l’assemblée pour poser ses questions."
    ],
    "schemas": [
     {
      "type": "etapes",
      "titre": "Du grand plan au permis",
      "etapes": [
       [
        "Le schéma de la MRC",
        "Les grandes orientations pour toute la région."
       ],
       [
        "Le plan d’urbanisme",
        "La vision de la municipalité, en accord avec le schéma."
       ],
       [
        "Le règlement de zonage",
        "Les règles précises, zone par zone."
       ],
       [
        "Le permis",
        "La vérification qu’un projet respecte ces règles."
       ]
      ]
     },
     {
      "type": "colonnes",
      "titre": "La dérogation mineure",
      "colonnes": [
       {
        "titre": "Elle peut être accordée si",
        "lignes": [
         [
          "Pour soi",
          "Appliquer la règle causerait un tort sérieux."
         ],
         [
          "Pour les voisins",
          "Ils peuvent continuer de profiter de leur propriété."
         ]
        ]
       },
       {
        "titre": "Elle ne sert pas à",
        "lignes": [
         [
          "Changer l’usage",
          "Par exemple, ouvrir un commerce là où il est interdit."
         ],
         [
          "Effacer une faute",
          "Des travaux faits sans permis ne peuvent pas être régularisés ainsi."
         ]
        ]
       }
      ],
      "note": "Un avis public paraît au moins 15 jours avant la décision du conseil."
     }
    ],
    "exemple": "Lina veut agrandir sa cuisine. Le mur serait 20 cm trop près du terrain voisin. Lina demande une dérogation mineure avant les travaux. L’avis est publié, personne ne s’y oppose, et le conseil accepte.",
    "confondre": [
     [
      "Plan d’urbanisme",
      "Il donne la vision. Il guide les règlements."
     ],
     [
      "Zonage",
      "Il fixe les règles à respecter pour chaque terrain."
     ]
    ],
    "mots": [
     [
      "Droits acquis",
      "Le droit de garder un bâtiment ou un usage qui était permis avant un changement de règle."
     ],
     [
      "Logement accessoire",
      "Un logement indépendant ajouté à une maison. Jusqu’au 20 août 2029, il est en général permis dans une maison unifamiliale isolée, sauf si la municipalité a choisi de s’exclure."
     ]
    ]
   },
   "verifie": "2026-12-27",
   "sources": [
    "zonage",
    "plan-urbanisme",
    "derogation-mineure",
    "referendum-urbanisme",
    "logement-accessoire"
   ]
  },
  {
   "id": "promoteurs",
   "nom": "Promoteurs",
   "ligne": 4,
   "x": 1070,
   "y": 235,
   "cote": "d",
   "motsCles": "condo neuf maison neuve sur plan constructeur garantie gcr acompte contrat préliminaire dédit",
   "question": "Que vérifier avant d’acheter une propriété neuve ?",
   "definition": "Un promoteur lance un projet immobilier, puis vend ou loue les logements. Parfois, il les construit aussi. Avant de signer, on vérifie l’entreprise, la garantie et le contrat.",
   "points": [
    "L’entreprise qui construit doit avoir une licence d’entrepreneur général de la Régie du bâtiment.",
    "Le Plan de garantie couvre toutes les maisons neuves et plusieurs condos, si l’entrepreneur est accrédité. Il protège un acompte jusqu’à 50 000 $.",
    "Pour un condo acheté sur plan afin de l’habiter, on a au moins 10 jours pour changer d’idée après avoir reçu la note d’information."
   ],
   "reperes": {
    "preuves": "Le contrat préliminaire, le contrat de garantie, la note d’information et la preuve de l’acompte.",
    "delai": "Au moins 10 jours pour se retirer, à partir de la réception de la note d’information.",
    "contact": "Garantie de construction résidentielle (GCR) pour le Plan de garantie. La Régie du bâtiment pour la licence.",
    "cout": "Si on se retire à temps, le promoteur peut demander au plus 0,5 % du prix."
   },
   "complet": {
    "etapes": [
     "Vérifier la licence dans le registre de la Régie du bâtiment.",
     "Chercher l’entreprise dans le répertoire de GCR : est-elle accréditée, et le projet est-il enregistré ?",
     "Demander des références et regarder d’autres immeubles du même constructeur.",
     "Lire le contrat : prix, taxes comprises ou non, date de livraison, protection de l’acompte.",
     "Lire la note d’information : plans, budget, frais de condo, règles de l’immeuble.",
     "Déclarer tout défaut rapidement. La garantie a des délais."
    ],
    "schemas": [
     {
      "type": "tableau",
      "titre": "Est-ce couvert par le Plan de garantie ?",
      "colonnes": [
       "Bâtiment neuf",
       "Couvert ?"
      ],
      "lignes": [
       [
        "Maison unifamiliale",
        "Oui"
       ],
       [
        "Du duplex au quintuplex, sans copropriété",
        "Oui"
       ],
       [
        "Condo, au plus 4 logements l’un sur l’autre",
        "Oui"
       ],
       [
        "Condo dans une tour plus haute",
        "Non. Demander s’il y a un plan privé"
       ]
      ],
      "note": "L’entrepreneur doit être accrédité par GCR. La protection est alors automatique."
     },
     {
      "type": "calcul",
      "titre": "Changer d’idée pour un condo de 400 000 $",
      "lignes": [
       [
        "400 000 $",
        "Prix du condo"
       ],
       [
        "0,5 %",
        "Indemnité maximale"
       ],
       [
        "2 000 $",
        "Ce que le promoteur peut demander, au plus"
       ]
      ],
      "note": "Seulement si l’on respecte le délai du contrat."
     }
    ],
    "exemple": "Inès aime un condo sur plan. Avant de signer, Inès cherche l’entreprise dans le répertoire de GCR : elle est accréditée, mais le projet n’est pas enregistré. Inès demande pourquoi et attend une réponse écrite avant de verser l’acompte.",
    "confondre": [
     [
      "Contrat préliminaire",
      "Le contrat pour acheter une propriété neuve afin de l’habiter. Il donne un délai pour changer d’idée."
     ],
     [
      "Promesse d’achat",
      "L’offre habituelle pour une propriété existante. Elle engage dès qu’elle est acceptée."
     ]
    ],
    "mots": [
     [
      "Note d’information",
      "Le document qui décrit le projet : plans, budget, règles, noms des entreprises."
     ],
     [
      "Dédit",
      "Le droit de se retirer du contrat dans un délai précis."
     ]
    ]
   },
   "verifie": "2026-12-27",
   "sources": [
    "rbq-neuf",
    "rbq-garantie",
    "educaloi-condo-plan",
    "regles-copropriete"
   ]
  },
  {
   "id": "permis",
   "nom": "Permis",
   "ligne": 4,
   "x": 1220,
   "y": 130,
   "cote": "b",
   "motsCles": "permis de construire rénovation certificat autorisation municipalité cabanon clôture agrandissement démolition",
   "question": "Faut-il un permis avant de faire des travaux ?",
   "definition": "Souvent, oui. Chaque municipalité a ses règles. Il faut donc appeler avant de construire, d’agrandir, de transformer ou de démolir.",
   "points": [
    "Le permis sert à vérifier que le projet respecte les règles, avant le début des travaux.",
    "Certains petits projets, comme un petit cabanon, peuvent être exemptés. Les règles d’urbanisme s’appliquent quand même.",
    "Si la demande est complète, conforme et payée, la municipalité délivre le permis, sauf si une condition spéciale s’applique."
   ],
   "reperes": {
    "preuves": "Les plans, les photos, la demande et le permis reçu.",
    "delai": null,
    "contact": "Le service d’urbanisme ou d’inspection de sa municipalité.",
    "cout": "Le tarif varie selon la municipalité et le type de projet."
   },
   "complet": {
    "etapes": [
     "Décrire le projet et appeler la municipalité. Demander quel permis il faut et quels documents fournir.",
     "Vérifier le zonage. Un projet non conforme sera refusé, même s’il est bien construit.",
     "Préparer les documents : plan d’implantation, plans de construction, photos, formulaire.",
     "Avec un entrepreneur, écrire dans le contrat qui demande le permis.",
     "Payer les frais et attendre le permis avant de commencer.",
     "Suivre les plans acceptés. La ville peut venir vérifier."
    ],
    "schemas": [
     {
      "type": "tableau",
      "titre": "Quel permis pour quel projet ?",
      "colonnes": [
       "Document",
       "Pour quoi ?"
      ],
      "lignes": [
       [
        "Permis de construction",
        "Construire, transformer ou agrandir un bâtiment"
       ],
       [
        "Certificat d’autorisation",
        "Démolir, déplacer ou réparer, changer l’usage, poser une clôture, abattre un arbre"
       ],
       [
        "Permis de lotissement",
        "Diviser un terrain ou en changer les limites"
       ],
       [
        "Certificat d’occupation",
        "Occuper un bâtiment neuf, modifié, ou dont l’usage a changé"
       ]
      ],
      "note": "La municipalité choisit les projets qui demandent un permis ou un certificat."
     }
    ],
    "exemple": "Hugo veut construire une terrasse. Elle semble trop petite pour un permis. Hugo appelle quand même la ville. On lui répond qu’il en faut un, et que la terrasse doit être plus loin du terrain voisin. Hugo change son plan avant d’acheter le bois.",
    "confondre": [
     [
      "Permis",
      "La municipalité autorise un projet."
     ],
     [
      "Licence",
      "La Régie du bâtiment autorise une entreprise à faire des travaux."
     ]
    ],
    "mots": [
     [
      "Plan d’implantation",
      "Le dessin qui montre où le bâtiment sera placé sur le terrain."
     ],
     [
      "Lotissement",
      "La division d’un terrain en lots."
     ]
    ]
   },
   "verifie": "2026-12-27",
   "sources": [
    "permis-certificats",
    "rbq-soi-meme",
    "rbq-contrat",
    "derogation-mineure"
   ]
  },
  {
   "id": "construction",
   "nom": "Construction",
   "ligne": 4,
   "x": 1560,
   "y": 330,
   "cote": "g",
   "motsCles": "chantier charpentier métier entrepreneur licence rbq rénovation soumission contrat",
   "question": "Quels métiers bâtissent les logements ?",
   "definition": "Plusieurs corps de métier se partagent un chantier. Le charpentier-menuisier peut se former par un diplôme d’études professionnelles (DEP).",
   "points": [
    "En charpenterie-menuiserie, le salaire horaire médian est de 38 $ (moyenne de 2023 à 2025).",
    "Une entreprise qui fait des travaux chez vous doit avoir une licence de la Régie du bâtiment. Le registre est public.",
    "Certains travaux demandent toujours une licence : l’électricité, le gaz et les équipements pétroliers."
   ],
   "reperes": {
    "preuves": "Le contrat écrit, le numéro de licence, les factures, les photos et tous les messages.",
    "delai": "Si un vendeur itinérant vous a fait signer, on peut annuler dans les 10 jours suivant la réception de sa copie du contrat.",
    "contact": "La Régie du bâtiment du Québec : 1 800 361-0761.",
    "cout": "Demander au moins trois soumissions. Verser le plus petit acompte possible avant les travaux."
   },
   "complet": {
    "etapes": [
     "Décrire les travaux par écrit, puis demander des soumissions à au moins trois entrepreneurs.",
     "Vérifier la licence dans le registre de la Régie : est-elle valide, et couvre-t-elle ce type de travaux ?",
     "Regarder les réclamations et demander des références à d’anciens clients.",
     "Décider qui demande le permis à la municipalité, s’il en faut un.",
     "Signer un contrat écrit et détaillé : travaux, dates, prix total et paiements.",
     "En cas de problème, essayer de s’entendre, puis envoyer une mise en demeure. Ensuite, on peut aller devant un tribunal et réclamer au cautionnement."
    ],
    "schemas": [
     {
      "type": "tableau",
      "titre": "Puis-je faire les travaux moi-même ?",
      "colonnes": [
       "Où ?",
       "Sans licence",
       "Avec un entrepreneur licencié"
      ],
      "lignes": [
       [
        "Ma maison unifamiliale",
        "Construire et rénover",
        "Électricité, gaz, équipements pétroliers"
       ],
       [
        "Mon condo, à l’intérieur",
        "Peinture, planchers, armoires, et réparations de moins de 20 000 $",
        "Électricité, gaz, équipements pétroliers"
       ],
       [
        "Parties communes du condo",
        "Rien",
        "Tous les travaux"
       ]
      ],
      "note": "Sans licence ne veut pas dire sans permis. Avant de commencer, appeler la municipalité et son assureur."
     },
     {
      "type": "colonnes",
      "titre": "La garantie de la licence",
      "sous": "Un montant partagé entre tous les clients qui réclament",
      "colonnes": [
       {
        "titre": "Entrepreneur général",
        "lignes": [
         [
          "Montant",
          "40 000 $"
         ]
        ]
       },
       {
        "titre": "Entrepreneur spécialisé",
        "lignes": [
         [
          "Montant",
          "20 000 $"
         ]
        ]
       }
      ],
      "note": "Elle couvre par exemple un acompte perdu, des travaux non terminés, ou des défauts découverts dans l’année après la fin des travaux."
     }
    ],
    "exemple": "Paul veut refaire sa toiture. Une soumission est bien moins chère que les deux autres. Dans le registre, Paul voit que la licence n’est plus valide. Paul choisit une autre entreprise, avec une licence valide et un contrat détaillé.",
    "confondre": [
     [
      "Licence",
      "Le droit de l’entreprise de faire des travaux. Elle vient de la Régie du bâtiment."
     ],
     [
      "Permis",
      "L’autorisation pour un projet précis. Il vient de la municipalité."
     ]
    ],
    "mots": [
     [
      "Cautionnement",
      "Une garantie financière que l’entrepreneur doit avoir. Elle peut dédommager ses clients."
     ],
     [
      "Soumission",
      "Une offre écrite, avec le prix et la description des travaux."
     ]
    ]
   },
   "verifie": "2026-12-27",
   "sources": [
    "charpentier",
    "rbq-choisir",
    "rbq-contrat",
    "rbq-soi-meme",
    "rbq-reclamation",
    "rbq-recours"
   ]
  },
  {
   "id": "efficacite-energetique",
   "nom": "Efficacité énergétique",
   "ligne": 4,
   "x": 1450,
   "y": 680,
   "cote": "b",
   "motsCles": "rénoclimat thermopompe isolation chauffage facture fenêtres subvention logisvert courant d’air",
   "question": "Par où commencer pour réduire la facture de chauffage ?",
   "definition": "Par repérer où la maison perd sa chaleur, avec une évaluation énergétique. Le programme Rénoclimat aide ensuite à payer certains travaux, comme l’isolation et les fenêtres. Ses règles ont changé le 1er octobre 2026.",
   "points": [
    "L’évaluation avant travaux est maintenant recommandée, mais elle n’est plus obligatoire. Rénoclimat peut en rembourser jusqu’à 500 $.",
    "Les travaux doivent être faits à partir du 1er octobre 2026, par un entrepreneur qui a la bonne licence. Les travaux faits soi-même ne comptent pas.",
    "La liste de Rénoclimat ne comprend pas les thermopompes. Pour elles, l’aide vient du programme LogisVert d’Hydro-Québec."
   ],
   "reperes": {
    "preuves": "La facture détaillée, l’attestation signée par l’entrepreneur, le rôle d’évaluation et les autocollants des fenêtres.",
    "delai": "Demander l’aide au plus tard 12 mois après la fin des travaux. Dossier commencé avant octobre 2026 : l’évaluation après travaux doit être faite d’ici le 31 mars 2027.",
    "contact": "Le service à la clientèle de Rénoclimat : 1 866 266-0008.",
    "cout": "On paie d’abord les travaux. L’aide arrive ensuite."
   },
   "complet": {
    "etapes": [
     "Chercher les signes : courants d’air, planchers froids, glaçons au bord du toit, grosses factures.",
     "Faire évaluer la maison, si possible. Le rapport dit quels travaux sont les plus utiles.",
     "Choisir un entrepreneur et vérifier sa licence.",
     "Garder toutes les factures. Faire remplir et signer l’attestation par l’entrepreneur.",
     "Demander à être averti de l’ouverture du portail Rénoclimat. En décembre 2026, il est encore en préparation.",
     "Quand il sera ouvert, y envoyer la demande et les documents, au plus tard 12 mois après la fin des travaux."
    ],
    "schemas": [
     {
      "type": "tableau",
      "titre": "L’aide maximale de Rénoclimat",
      "colonnes": [
       "Travaux",
       "Maison",
       "Duplex, triplex, immeuble"
      ],
      "lignes": [
       [
        "Isolation du toit",
        "2 000 $",
        "5 000 $"
       ],
       [
        "Isolation des murs extérieurs",
        "7 000 $",
        "11 000 $"
       ],
       [
        "Isolation des fondations",
        "2 500 $",
        "3 500 $"
       ],
       [
        "Fenêtres : 300 $ chacune",
        "4 500 $",
        "6 000 $"
       ]
      ],
      "note": "On ne peut pas additionner cette aide à celle d’autres programmes du Québec ou du Canada."
     },
     {
      "type": "colonnes",
      "titre": "Quel programme pour quel besoin ?",
      "colonnes": [
       {
        "titre": "Isoler, changer les fenêtres",
        "lignes": [
         [
          "Rénoclimat",
          "Pour les propriétaires."
         ]
        ]
       },
       {
        "titre": "Installer une thermopompe",
        "lignes": [
         [
          "LogisVert",
          "D’Hydro-Québec. Un volet gratuit vise 20 000 ménages à revenu modeste."
         ]
        ]
       },
       {
        "titre": "Petits travaux gratuits",
        "lignes": [
         [
          "Éconologis",
          "Pour les propriétaires et les locataires à revenu modeste, d’octobre à mars. Les inscriptions sont closes pour l’hiver 2026-2027."
         ]
        ]
       }
      ]
     }
    ],
    "exemple": "La maison d’Ana est froide en hiver. Une évaluation montre que la chaleur sort par le toit. Ana engage un entrepreneur licencié, garde la facture et fait signer l’attestation. Dès que le portail ouvre, Ana envoie sa demande.",
    "confondre": [
     [
      "Isolation",
      "Elle ralentit la perte de chaleur par le toit, les murs et les fondations."
     ],
     [
      "Étanchéité",
      "Elle bouche les fuites d’air, par exemple autour des fenêtres et des portes."
     ]
    ],
    "mots": [
     [
      "Test d’infiltrométrie",
      "Un test qui mesure les fuites d’air d’une maison."
     ],
     [
      "Attestation de conformité",
      "Le formulaire signé par l’entrepreneur, qui décrit les travaux faits."
     ]
    ]
   },
   "verifie": "2026-12-27",
   "sources": [
    "renoclimat-evaluation",
    "renoclimat-nouveau",
    "renoclimat-guide",
    "aides-ecoenergetiques",
    "econologis",
    "logisvert-modeste"
   ]
  },
  {
   "id": "renover-et-adapter",
   "nom": "Rénover et adapter",
   "ligne": 4,
   "x": 1275,
   "y": 680,
   "cote": "h",
   "motsCles": "handicap rénovation subvention PAD salle de bain rampe rénorégion ergothérapeute",
   "question": "Peut-on être aidé pour adapter son domicile ?",
   "definition": "Le Programme d’adaptation de domicile aide à payer des travaux pour qu’une personne handicapée puisse rester chez elle.",
   "points": [
    "Une option comprend l’accompagnement d’un ergothérapeute.",
    "Une autre permet de choisir des travaux dans une liste établie.",
    "En milieu rural, le programme RénoRégion peut aider un propriétaire à faible revenu à corriger un défaut majeur de sa maison."
   ],
   "reperes": {
    "preuves": "Une preuve de l’incapacité, les soumissions et l’autorisation écrite des travaux.",
    "delai": "Option 1 et RénoRégion : attendre l’autorisation avant de commencer. Sinon, il n’y a pas d’aide.",
    "contact": "Pour l’adaptation, appeler le 1 800 463-4315, option 1. Pour RénoRégion, la MRC ou la municipalité.",
    "cout": "Le propriétaire paie ce qui dépasse la subvention."
   },
   "complet": {
    "etapes": [
     "Noter ce qui est difficile : entrer, se laver, monter l’escalier, cuisiner.",
     "Choisir une option : avec un ergothérapeute, ou en choisissant soi-même dans la liste.",
     "Faire la demande en ligne. Un formulaire papier existe sur demande.",
     "Avec l’option 1, un ergothérapeute évalue les besoins et un inspecteur prépare les plans.",
     "Attendre l’autorisation, puis faire faire les travaux. L’aide est versée au propriétaire."
    ],
    "schemas": [
     {
      "type": "tableau",
      "titre": "Les deux options pour adapter",
      "colonnes": [
       "",
       "Option 1 : accompagné",
       "Option 2 : on choisit"
      ],
      "lignes": [
       [
        "Aide maximale",
        "50 000 $ pour la première personne, 10 000 $ pour chaque autre",
        "12 000 $ pour l’accès extérieur et 12 000 $ pour l’intérieur"
       ],
       [
        "Travaux",
        "Selon les recommandations de l’ergothérapeute",
        "Dans une liste établie"
       ],
       [
        "Attente",
        "Souvent plusieurs mois",
        "En général, quelques semaines pour l’analyse"
       ]
      ]
     },
     {
      "type": "colonnes",
      "titre": "RénoRégion en bref",
      "colonnes": [
       {
        "titre": "Pour qui ?",
        "lignes": [
         [
          "La maison",
          "Habitée par son propriétaire, surtout dans une municipalité de moins de 15 000 habitants."
         ],
         [
          "Le revenu",
          "Faible, selon la région et la taille du ménage."
         ]
        ]
       },
       {
        "titre": "Pour quoi ?",
        "lignes": [
         [
          "Les travaux",
          "Au moins 3 500 $ pour un défaut majeur : toit, structure, plomberie, chauffage."
         ],
         [
          "L’aide",
          "Jusqu’à 20 000 $, ou 25 000 $ pour les revenus les plus bas."
         ]
        ]
       }
      ],
      "note": "La valeur du bâtiment a aussi un maximum. La MRC le donne."
     }
    ],
    "exemple": "Depuis un accident, Marc utilise un fauteuil roulant. La porte est trop étroite et le bain n’est plus utilisable. Une ergothérapeute recommande une rampe, une porte plus large et une douche sans seuil. La famille attend l’autorisation avant de commencer.",
    "confondre": [
     [
      "Adapter",
      "Rendre le logement utilisable pour une personne handicapée."
     ],
     [
      "Rénover",
      "Réparer ou améliorer. Le programme d’adaptation ne paie pas les rénovations ordinaires."
     ]
    ],
    "mots": [
     [
      "Ergothérapeute",
      "Une personne spécialisée qui aide à garder son autonomie dans la vie de tous les jours."
     ],
     [
      "Douche sans seuil",
      "Une douche sans marche, où l’on peut entrer en fauteuil roulant."
     ]
    ]
   },
   "verifie": "2026-12-27",
   "sources": [
    "adaptation",
    "pad-1",
    "pad-2",
    "renoregion"
   ]
  },
  {
   "id": "penurie-de-logements",
   "nom": "Pénurie de logements",
   "ligne": 5,
   "x": 600,
   "y": 680,
   "cote": "b",
   "motsCles": "crise du logement taux d’inoccupation logements libres rareté construction 2026 schl",
   "question": "Manque-t-il encore de logements ?",
   "definition": "Il y a pénurie quand trop peu de logements sont libres pour les gens qui en cherchent. En 2026, la situation s’est améliorée dans plusieurs villes. Mais les logements les moins chers restent rares.",
   "points": [
    "Au Québec, 4,4 % des logements à louer sont libres à l’automne 2026. C’était 1,3 % en 2023. Ces chiffres viennent des villes de 10 000 habitants et plus.",
    "La situation varie : 6,5 % dans la région de Gatineau, 5 % dans celle de Montréal et 2,8 % dans celle de Québec.",
    "Les logements libres sont surtout chers. Parmi les moins chers, seulement 2 % sont libres."
   ],
   "complet": {
    "etapes": [
     "Peu de logements sont libres. Les gens qui cherchent sont nombreux pour chaque logement.",
     "Les loyers montent, surtout quand un logement change de locataire.",
     "Les gens restent chez eux, même si leur logement ne leur convient plus.",
     "On construit davantage, mais bâtir prend du temps : les immeubles finis en 2026 ont été lancés quand la demande était plus forte.",
     "Quand les logements neufs arrivent et que la population augmente moins vite, le choix revient peu à peu."
    ],
    "schemas": [
     {
      "type": "barres",
      "titre": "Combien de logements sont libres ?",
      "sous": "Part des logements à louer au Québec, en octobre",
      "lignes": [
       {
        "nom": "2023",
        "valeur": 1.3,
        "affiche": "1,3 %"
       },
       {
        "nom": "2024",
        "valeur": 1.8,
        "affiche": "1,8 %"
       },
       {
        "nom": "2025",
        "valeur": 2.7,
        "affiche": "2,7 %"
       },
       {
        "nom": "2026",
        "valeur": 4.4,
        "affiche": "4,4 %"
       }
      ]
     },
     {
      "type": "barres",
      "titre": "Libres, mais à quel prix ?",
      "sous": "Québec, octobre 2026. Les logements sont classés en quatre groupes, du moins cher au plus cher.",
      "lignes": [
       {
        "nom": "Les moins chers",
        "valeur": 2,
        "affiche": "2,0 %"
       },
       {
        "nom": "Un peu plus chers",
        "valeur": 3.3,
        "affiche": "3,3 %"
       },
       {
        "nom": "Encore plus chers",
        "valeur": 4.4,
        "affiche": "4,4 %"
       },
       {
        "nom": "Les plus chers",
        "valeur": 7.2,
        "affiche": "7,2 %"
       }
      ],
      "note": "Chaque barre montre la part des logements libres dans ce groupe."
     },
     {
      "type": "colonnes",
      "titre": "Pourquoi ça change en 2026 ?",
      "colonnes": [
       {
        "titre": "Plus de logements",
        "lignes": [
         [
          "Construction",
          "Beaucoup d’immeubles commencés il y a quelques années sont maintenant terminés."
         ]
        ]
       },
       {
        "titre": "Moins de demande",
        "lignes": [
         [
          "Population",
          "Elle augmente moins vite. Il y a moins de nouveaux étudiants et travailleurs venus d’autres pays."
         ]
        ]
       }
      ]
     }
    ],
    "exemple": "Sam cherche un logement à Gatineau. Les annonces sont nombreuses à 2 000 $ par mois. Mais à 900 $, Sam trouve une seule annonce, et vingt personnes ont déjà écrit. Il y a plus de logements libres, mais pas pour le budget de Sam.",
    "confondre": [
     [
      "Abordabilité",
      "La pénurie parle du nombre de logements libres. L’abordabilité parle de leur prix."
     ],
     [
      "Logement vide",
      "Un logement vide n’est pas toujours à louer. Il peut être en travaux ou servir de chalet."
     ]
    ],
    "mots": [
     [
      "Taux d’inoccupation",
      "La part des logements à louer qui sont libres. S’il est de 3 %, 3 logements sur 100 sont libres."
     ],
     [
      "Marché équilibré",
      "Un marché où ni les locataires ni les propriétaires n’ont un grand avantage."
     ]
    ]
   },
   "verifie": "2026-12-27",
   "sources": [
    "schl-marche-locatif",
    "schl-inoccupation",
    "schl-inoccupation-loyers",
    "moratoire-evictions",
    "schl-filtrage",
    "projets-derogatoires",
    "aide-recherche-logement"
   ]
  },
  {
   "id": "financiarisation",
   "nom": "Financiarisation",
   "ligne": 5,
   "x": 745,
   "y": 680,
   "cote": "h",
   "motsCles": "investisseurs fonds fpi fiducie placement immobilier rendement spéculation propriétaire immeuble vendu",
   "question": "Que se passe-t-il quand le logement devient un placement ?",
   "definition": "On parle de financiarisation quand le logement est vu surtout comme un placement qui doit rapporter de l’argent. Certains investisseurs sont de grandes entreprises, qui possèdent beaucoup d’immeubles.",
   "points": [
    "Le sujet est discuté. Pour certains, la recherche de profits rend le logement moins accessible. L’effet sur les loyers est encore étudié.",
    "À Montréal, la Société canadienne d’hypothèques et de logement a trouvé des loyers 25 % plus élevés dans les immeubles de fiducies de placement. La différence disparaît en grande partie quand on compare des immeubles semblables, dans les mêmes quartiers.",
    "Les droits du locataire sont les mêmes, que l’immeuble appartienne à une personne ou à un grand fonds."
   ],
   "complet": {
    "etapes": [
     "Des investisseurs mettent leur argent ensemble, par exemple dans une fiducie de placement.",
     "La fiducie achète des immeubles à logements, souvent dans des quartiers bien situés.",
     "Les loyers rapportent un revenu, qui est partagé entre les investisseurs.",
     "Pour rapporter plus, le propriétaire peut chercher à augmenter les loyers ou à revendre plus cher.",
     "Pour les locataires, la loi ne change pas : avis écrit pour une hausse, droit de refuser, recours au Tribunal."
    ],
    "schemas": [
     {
      "type": "chemins",
      "titre": "Où va l’argent du loyer ?",
      "depart": [
       "Le locataire",
       "Il paie son loyer."
      ],
      "voies": [
       [
        "Petit propriétaire",
        "Il paie les frais de l’immeuble et garde le reste."
       ],
       [
        "Fiducie de placement",
        "Elle paie les frais de l’immeuble et partage le reste entre ses investisseurs."
       ]
      ],
      "arrivee": [
       "Les mêmes règles",
       "Le bail et la loi s’appliquent dans les deux cas."
      ]
     },
     {
      "type": "colonnes",
      "titre": "Ce que dit l’étude sur les fiducies",
      "sous": "Montréal, Toronto et Vancouver",
      "colonnes": [
       {
        "titre": "Leur place",
        "lignes": [
         [
          "Immeubles locatifs",
          "De 6 à 12 % selon les années et la ville."
         ]
        ]
       },
       {
        "titre": "Leur effet",
        "lignes": [
         [
          "Loyers",
          "Semblables à ceux d’autres propriétaires du même genre, dans le même secteur."
         ],
         [
          "Quartiers",
          "Acheter dans des quartiers en transformation joue un plus grand rôle dans la hausse."
         ]
        ]
       }
      ]
     }
    ],
    "exemple": "L’immeuble de Louise est vendu à une grande entreprise. On lui dit que son loyer montera le mois prochain. Louise vérifie : son bail dure encore huit mois. Le nouveau propriétaire doit attendre le renouvellement et envoyer un avis dans les délais. Louise pourra refuser la hausse et rester.",
    "confondre": [
     [
      "Investisseur",
      "Toute personne qui achète pour louer ou revendre, même un seul duplex."
     ],
     [
      "Financiarisation",
      "Un mouvement plus large : le logement est traité comme un produit financier."
     ]
    ],
    "mots": [
     [
      "Fiducie de placement immobilier",
      "Une entreprise qui possède des immeubles et partage les revenus entre ses investisseurs. On dit aussi FPI."
     ],
     [
      "Rendement",
      "Ce qu’un placement rapporte, par rapport à la somme investie."
     ]
    ]
   },
   "verifie": "2026-12-27",
   "sources": [
    "schl-financiarisation",
    "schl-fpi",
    "tal-acquerir"
   ]
  },
  {
   "id": "abordabilite",
   "nom": "Abordabilité",
   "ligne": 5,
   "x": 860,
   "y": 680,
   "cote": "sd",
   "motsCles": "logement abordable 30 % revenu loyer trop cher coût besoins impérieux",
   "question": "Quand un logement est-il trop cher ?",
   "definition": "Un logement est dit abordable si le ménage consacre moins de 30 % de son revenu, avant impôt, à ses frais de logement. Le même loyer peut donc être abordable pour une personne, et pas pour une autre.",
   "points": [
    "Déménager coûte souvent plus cher que rester. Dans la région de Montréal, un logement de deux chambres se loue en moyenne 1 590 $ à un nouveau locataire, contre 1 332 $ si le locataire n’a pas changé.",
    "Au Québec, les loyers ont augmenté de 7,3 % en moyenne en 2025. En 2026, la hausse ralentit : 3,4 % dans la région de Montréal, pour un logement de deux chambres.",
    "Dans la région de Montréal, seulement 12 % des logements à louer sont abordables pour les ménages les plus pauvres, soit un ménage sur cinq."
   ],
   "complet": {
    "etapes": [
     "Noter le revenu total du ménage par mois, avant impôt.",
     "Additionner les frais de logement : le loyer et, s’ils ne sont pas compris, le chauffage et l’électricité.",
     "Diviser les frais par le revenu, puis multiplier par 100.",
     "Si le résultat est de 30 % ou plus, le logement pèse lourd dans le budget.",
     "Vérifier alors les aides : l’allocation-logement, le supplément au loyer, un HLM ou une coopérative."
    ],
    "schemas": [
     {
      "type": "calcul",
      "titre": "Mon logement est-il abordable ?",
      "sous": "Exemple inventé, par mois",
      "lignes": [
       [
        "4 000 $",
        "Revenu du ménage, avant impôt"
       ],
       [
        "1 500 $",
        "Loyer, chauffage et électricité"
       ],
       [
        "37,5 %",
        "Part du revenu qui va au logement"
       ]
      ],
      "note": "C’est plus que 30 %. Pour ce revenu, il faudrait payer moins de 1 200 $."
     },
     {
      "type": "barres",
      "titre": "Rester ou déménager à Montréal",
      "sous": "Loyer moyen, deux chambres, automne 2026",
      "lignes": [
       {
        "nom": "Nouveau locataire",
        "valeur": 1590,
        "affiche": "1 590 $"
       },
       {
        "nom": "Locataire en place",
        "valeur": 1332,
        "affiche": "1 332 $"
       }
      ]
     }
    ],
    "exemple": "Rosa et Karim paient le même loyer : 1 100 $, tout compris. Rosa gagne 5 000 $ par mois. Son logement prend 22 % de son revenu. Karim gagne 2 750 $. Le sien en prend 40 %. Le logement est abordable pour Rosa, mais pas pour Karim.",
    "confondre": [
     [
      "Logement abordable",
      "On compare le coût du logement avec le revenu du ménage."
     ],
     [
      "Logement à loyer modique",
      "Un logement subventionné, comme un HLM. Le loyer est calculé selon le revenu."
     ]
    ],
    "mots": [
     [
      "Besoins impérieux",
      "La situation d’un ménage dont le logement est trop cher, trop petit ou en mauvais état, et qui devrait payer au moins 30 % de son revenu pour trouver mieux près de chez lui."
     ],
     [
      "Filtrage",
      "Quand des ménages plus riches partent vers du neuf, leurs anciens logements peuvent se libérer pour d’autres. L’effet prend du temps."
     ]
    ]
   },
   "verifie": "2026-12-27",
   "sources": [
    "logement-abordable",
    "besoins-imperieux",
    "schl-marche-locatif",
    "moratoire-evictions",
    "schl-filtrage"
   ]
  },
  {
   "id": "location-a-court-terme",
   "nom": "Location à court terme",
   "ligne": 5,
   "x": 945,
   "y": 635,
   "cote": "d",
   "motsCles": "Airbnb Vrbo touristes hébergement touristique citq numéro d’enregistrement résidence principale amende chalet",
   "question": "Peut-on louer son logement à des touristes ?",
   "definition": "Oui, mais il faut d’abord l’enregistrer. La règle vise toute location à des touristes, contre de l’argent, pour 31 jours ou moins. Cela comprend une chambre, un condo ou un chalet.",
   "points": [
    "Le numéro d’enregistrement doit être visible sur chaque annonce. Le certificat doit aussi être affiché à l’entrée principale.",
    "Un locataire a besoin de l’autorisation de son propriétaire. Dans un condo, il faut celle du syndicat.",
    "Ces locations peuvent déranger les voisins et réduire le nombre de logements disponibles. La municipalité peut limiter les endroits où elles sont permises."
   ],
   "reperes": {
    "preuves": "Le certificat d’enregistrement, la preuve d’assurance, l’autorisation écrite et le document de la municipalité.",
    "delai": "S’enregistrer avant de louer. L’enregistrement se renouvelle chaque année.",
    "contact": "La municipalité d’abord. Ensuite, la Corporation de l’industrie touristique du Québec (CITQ).",
    "cout": "En 2026 : 54 $ pour une résidence principale, 156 $ pour un établissement général."
   },
   "complet": {
    "etapes": [
     "Demander à la municipalité si c’est permis à cette adresse, et obtenir son document officiel.",
     "Obtenir l’autorisation du propriétaire ou du syndicat de condo, s’il y a lieu.",
     "Prendre une assurance responsabilité civile d’au moins 2 millions de dollars.",
     "Prendre des photos et préparer les preuves de résidence, si on loue sa résidence principale.",
     "Envoyer la demande d’enregistrement et payer les droits.",
     "Mettre le numéro sur chaque annonce, et déclarer les revenus."
    ],
    "schemas": [
     {
      "type": "colonnes",
      "titre": "Deux façons de louer",
      "colonnes": [
       {
        "titre": "Ma résidence principale",
        "lignes": [
         [
          "Où ?",
          "Là où je vis d’habitude."
         ],
         [
          "Comment ?",
          "À une personne ou à un seul groupe à la fois, sans servir de repas."
         ],
         [
          "La ville",
          "Elle ne peut l’interdire qu’en suivant une procédure spéciale, avec registre et possibilité de référendum."
         ]
        ]
       },
       {
        "titre": "Un autre logement",
        "lignes": [
         [
          "Où ?",
          "Un chalet, un condo ou un appartement où je ne vis pas."
         ],
         [
          "Comment ?",
          "Dans la catégorie d’hébergement touristique général."
         ],
         [
          "La ville",
          "Elle peut l’interdire dans certaines zones ou en limiter le nombre."
         ]
        ]
       }
      ]
     },
     {
      "type": "tableau",
      "titre": "Les amendes pour une personne",
      "colonnes": [
       "Faute",
       "Amende"
      ],
      "lignes": [
       [
        "Louer sans enregistrement",
        "De 2 500 $ à 25 000 $"
       ],
       [
        "Mettre un faux numéro",
        "De 2 500 $ à 25 000 $"
       ],
       [
        "Oublier le numéro sur une annonce",
        "De 1 000 $ à 10 000 $"
       ],
       [
        "Ne pas avoir l’assurance exigée",
        "De 1 000 $ à 10 000 $"
       ]
      ],
      "note": "Pour une entreprise, les montants sont doublés."
     }
    ],
    "exemple": "Noémie est locataire et part deux semaines en été. Noémie veut louer son logement à des touristes. Son propriétaire accepte et signe le formulaire. La ville confirme que c’est permis. Noémie reçoit son numéro, puis publie son annonce.",
    "confondre": [
     [
      "Sous-location",
      "Un locataire loue son logement à quelqu’un qui y habitera, pour une période de son bail. Ce n’est pas une location à des touristes."
     ],
     [
      "Location meublée de plus de 31 jours",
      "Elle n’est pas visée par l’enregistrement touristique."
     ]
    ],
    "mots": [
     [
      "Numéro d’enregistrement",
      "Un numéro de six chiffres. Il montre que la location est enregistrée."
     ],
     [
      "Établissement de résidence principale",
      "La catégorie pour louer à des touristes le logement où l’on vit d’habitude."
     ]
    ]
   },
   "verifie": "2026-12-27",
   "sources": [
    "tourisme-enregistrement",
    "tourisme-affichage",
    "tourisme-amendes",
    "tourisme-municipalites"
   ]
  },
  {
   "id": "climat-et-inondations",
   "nom": "Climat et inondations",
   "ligne": 5,
   "x": 980,
   "y": 553,
   "cote": "d",
   "motsCles": "zone inondable inondation crue rivière sous-sol assurance carte sinistre changements climatiques",
   "question": "Ma maison est-elle en zone inondable ?",
   "definition": "On peut le vérifier avec une adresse, sur la carte interactive du gouvernement. Avec les changements climatiques, le Québec a revu ses règles. Les nouvelles sont en vigueur depuis le 1er mars 2026.",
   "points": [
    "De nouvelles cartes sont publiées peu à peu. Elles classent le risque en quatre niveaux : faible, modéré, élevé et très élevé.",
    "On peut garder, entretenir et réparer une maison déjà en zone inondable. Pour de gros travaux, comme refaire les fondations, il y a des exigences.",
    "L’assurance habitation de base ne couvre généralement pas les inondations. Il faut le vérifier avec son assureur."
   ],
   "reperes": {
    "preuves": "Des photos ou des vidéos des dommages, les factures et la réponse écrite de l’assureur.",
    "delai": "Nettoyer et assécher dans les 24 à 48 heures. Pour l’aide financière, la date limite dépend du sinistre.",
    "contact": "Sa municipalité et son assureur. En danger : 911. Si l’eau envahit le sous-sol, Hydro-Québec : 1 800 790-2424.",
    "cout": null
   },
   "complet": {
    "etapes": [
     "Avant d’acheter ou de louer, chercher l’adresse sur la carte interactive. Si la carte est ancienne, confirmer avec la municipalité.",
     "Demander à l’assureur ce qui est couvert : débordement, refoulement d’égout, infiltration.",
     "S’abonner aux alertes de sa municipalité et préparer une trousse d’urgence.",
     "Si l’eau menace, monter ses biens à l’étage. Si le sous-sol est déjà envahi, ne toucher à rien et appeler Hydro-Québec.",
     "Après, s’identifier comme personne sinistrée auprès de la municipalité et appeler son assureur.",
     "Si l’assurance ne suffit pas, demander l’aide financière du gouvernement. Les locataires y ont droit aussi."
    ],
    "schemas": [
     {
      "type": "tableau",
      "titre": "Peut-on y bâtir une nouvelle maison ?",
      "colonnes": [
       "Niveau de risque",
       "Nouvelle maison"
      ],
      "lignes": [
       [
        "Très élevé",
        "Interdite"
       ],
       [
        "Élevé",
        "Interdite"
       ],
       [
        "Modéré",
        "Interdite"
       ],
       [
        "Faible",
        "Possible, à certaines conditions"
       ]
      ],
      "note": "Avec les anciennes cartes : c’est interdit en zone de grand courant, et possible à certaines conditions en zone de faible courant."
     },
     {
      "type": "colonnes",
      "titre": "Protéger sa maison",
      "sous": "L’aide maximale de Rénoclimat pour les propriétaires",
      "colonnes": [
       {
        "titre": "Empêcher l’eau d’entrer",
        "lignes": [
         [
          "Clapet antiretour",
          "Il empêche l’eau d’égout de remonter. Jusqu’à 700 $."
         ],
         [
          "Batardeau",
          "Une barrière devant une porte. Jusqu’à 800 $."
         ]
        ]
       },
       {
        "titre": "Évacuer l’eau",
        "lignes": [
         [
          "Pompe",
          "Jusqu’à 1 000 $."
         ]
        ]
       }
      ],
      "note": "Des conditions s’appliquent. En décembre 2026, le portail pour demander cette aide n’est pas encore ouvert."
     }
    ],
    "exemple": "Yan veut acheter une maison près d’une rivière. La carte indique un risque élevé. Yan appelle la ville pour savoir quels travaux sont permis, puis son assureur pour connaître le prix d’une protection contre les inondations. Yan décide ensuite, en connaissant le risque.",
    "confondre": [
     [
      "Refoulement d’égout",
      "L’eau remonte par les tuyaux. Elle demande souvent une protection à part dans l’assurance."
     ],
     [
      "Débordement",
      "L’eau d’une rivière ou d’un lac sort de son lit et atteint les maisons."
     ]
    ],
    "mots": [
     [
      "Zone inondable",
      "Un endroit qui peut être couvert d’eau quand un lac ou une rivière déborde."
     ],
     [
      "Embâcle",
      "Un amas de glace qui bloque une rivière et peut la faire déborder."
     ]
    ]
   },
   "verifie": "2026-12-27",
   "sources": [
    "zones-inondables",
    "zones-inondables-cartes",
    "zones-inondables-verifier",
    "zones-inondables-travaux",
    "inondation-preparer",
    "inondation-apres",
    "inondation-aide",
    "renoclimat-guide"
   ]
  },
  {
   "id": "densite",
   "nom": "Densité",
   "ligne": 5,
   "x": 980,
   "y": 470,
   "cote": "g",
   "motsCles": "densification logements par hectare hauteur étages quartier immeuble étalement voisinage",
   "question": "Pourquoi construire plus de logements au même endroit ?",
   "definition": "La densité dit combien de logements il y a sur un terrain ou dans un quartier. On la mesure souvent en logements par hectare. Un hectare est un carré de 100 mètres de côté.",
   "points": [
    "Ajouter des logements en ville permet de mieux utiliser les rues, les égouts et les autobus qui existent déjà.",
    "Les commerces et les services sont plus proches. On peut plus souvent marcher, rouler à vélo ou prendre l’autobus.",
    "Dense ne veut pas toujours dire haut. On peut ajouter un petit logement dans une maison ou au fond d’une cour."
   ],
   "complet": {
    "etapes": [
     "La région fixe ses cibles dans un plan qui couvre plusieurs municipalités.",
     "La municipalité inscrit des densités minimales dans son plan d’urbanisme.",
     "Le zonage donne les règles de chaque secteur : nombre de logements, hauteur, espace occupé sur le terrain.",
     "Pour un projet d’au moins trois logements, le conseil municipal peut accepter une exception à ses règles. Il doit d’abord consulter la population.",
     "Les gens du quartier peuvent poser leurs questions : hauteur, soleil, arbres, stationnement."
    ],
    "schemas": [
     {
      "type": "calcul",
      "titre": "Calculer la densité",
      "sous": "Exemple inventé",
      "lignes": [
       [
        "60",
        "Logements dans le secteur"
       ],
       [
        "3 hectares",
        "Terrain réservé aux habitations"
       ],
       [
        "20",
        "Logements par hectare"
       ]
      ],
      "note": "Dans le guide du gouvernement, un secteur de 10 à 35 logements par hectare est un exemple de moyenne densité."
     },
     {
      "type": "colonnes",
      "titre": "Ce qu’il faut mettre en balance",
      "colonnes": [
       {
        "titre": "Ce qu’on peut gagner",
        "lignes": [
         [
          "Le choix",
          "Plus de logements près des services."
         ],
         [
          "Les coûts",
          "Des rues et des tuyaux mieux utilisés, et moins de frais de transport."
         ],
         [
          "La nature",
          "Moins besoin de bâtir sur de nouveaux terrains."
         ]
        ]
       },
       {
        "titre": "Ce qu’il faut surveiller",
        "lignes": [
         [
          "La lumière",
          "Un immeuble plus haut peut réduire le soleil chez les voisins."
         ],
         [
          "L’espace",
          "Il y a moins de distance entre les bâtiments."
         ],
         [
          "Le style",
          "Le nouveau bâtiment doit bien s’intégrer au quartier."
         ]
        ]
       }
      ]
     }
    ],
    "exemple": "Dans la rue de Béa, il y a dix maisons. Trois propriétaires ajoutent un petit logement : un au sous-sol, deux au fond de la cour. La rue compte maintenant treize logements. Elle a presque le même aspect qu’avant.",
    "confondre": [
     [
      "Densité",
      "Le nombre de logements sur une surface donnée."
     ],
     [
      "Surpeuplement",
      "Trop de personnes dans un même logement. Un quartier dense peut avoir de grands logements confortables."
     ]
    ],
    "mots": [
     [
      "Densification douce",
      "Ajouter peu à peu des logements dans un quartier déjà bâti, en gardant son caractère."
     ],
     [
      "Densité nette",
      "Le calcul qui compte seulement les terrains d’habitation, sans les rues ni les parcs."
     ]
    ]
   },
   "verifie": "2026-12-27",
   "sources": [
    "densite-sol",
    "pourquoi-densifier",
    "projets-derogatoires"
   ]
  }
 ],
 "liens": [
  [
   "chercher-un-logement",
   "bail",
   "Avant l’entrée, le propriétaire ne peut exiger que le premier loyer, sans dépôt de garantie."
  ],
  [
   "bail",
   "colocation",
   "Avec un même bail à plusieurs, on répond en principe de sa seule part."
  ],
  [
   "bail",
   "tribunal-du-logement",
   "Le formulaire de bail du Tribunal est obligatoire."
  ],
  [
   "hausse-de-loyer",
   "tribunal-du-logement",
   "Sans entente sur la hausse, le propriétaire peut demander au Tribunal de fixer le loyer.",
   1
  ],
  [
   "salubrite",
   "reparations",
   "Le logement doit être livré en bon état, puis entretenu par des réparations."
  ],
  [
   "reparations",
   "tribunal-du-logement",
   "Un risque pour la santé ou la sécurité rend la demande au Tribunal urgente."
  ],
  [
   "reprise-et-eviction",
   "tribunal-du-logement",
   "Si le locataire refuse une reprise, c’est au propriétaire de s’adresser au Tribunal."
  ],
  [
   "comites-logement",
   "tribunal-du-logement",
   "Le comité informe et défend les locataires. Le Tribunal tranche."
  ],
  [
   "demenager",
   "assurance-habitation",
   "On prévient son assureur quand on change d’adresse."
  ],
  [
   "hlm",
   "supplement-au-loyer",
   "Dans les deux cas, le loyer correspond à 25 % du revenu du ménage."
  ],
  [
   "cooperatives",
   "supplement-au-loyer",
   "Le supplément au loyer peut servir dans une coopérative."
  ],
  [
   "cooperatives",
   "bail",
   "La coopérative et le membre sont liés par un bail, comme tout locataire.",
   1
  ],
  [
   "itinerance",
   "supplement-au-loyer",
   "Un volet du programme vise les personnes qui se retrouvent sans logement."
  ],
  [
   "habitation-des-aines",
   "renover-et-adapter",
   "Adapter son domicile, ou choisir un immeuble avec des services : deux façons de vieillir.",
   1
  ],
  [
   "mise-de-fonds",
   "hypotheque",
   "Avec moins de 20 % de mise de fonds, il faut en général une assurance prêt hypothécaire."
  ],
  [
   "inspection",
   "notaire",
   "L’inspection se fait avant de passer chez le notaire."
  ],
  [
   "hypotheque",
   "notaire",
   "L’hypothèque doit être faite par un notaire."
  ],
  [
   "notaire",
   "copropriete",
   "L’acompte d’un condo neuf peut être gardé dans le compte en fidéicommis d’un notaire."
  ],
  [
   "abordabilite",
   "hausse-de-loyer",
   "Une hausse de loyer peut rendre un logement trop cher. On peut la refuser et garder son logement."
  ],
  [
   "penurie-de-logements",
   "chercher-un-logement",
   "Moins il y a de logements libres, plus la recherche est longue.",
   1
  ],
  [
   "hlm",
   "demenager",
   "Quand on obtient un HLM, on peut mettre fin à son bail en cours."
  ],
  [
   "urbanisme-et-zonage",
   "densite",
   "Les règles d’urbanisme encadrent ce qu’on peut construire, et où.",
   1
  ],
  [
   "promoteurs",
   "copropriete",
   "Avant d’acheter un condo neuf d’un promoteur, on vérifie où l’acompte sera gardé.",
   1
  ],
  [
   "reprise-et-eviction",
   "financiarisation",
   "Quand un immeuble est vendu à un investisseur, les règles sur la reprise et l’éviction s’appliquent toujours."
  ],
  [
   "inspection",
   "construction",
   "L’inspecteur signale les défauts. Pour les réparer, on vérifie la licence de l’entrepreneur à la Régie du bâtiment."
  ],
  [
   "itinerance",
   "abordabilite",
   "Le plan d’action contre l’itinérance combine un logement abordable, de l’accompagnement et des soins.",
   1
  ],
  [
   "allocation-logement",
   "bail",
   "Le bail et les preuves de paiement du loyer sont à garder pour son dossier."
  ],
  [
   "inspection",
   "salubrite",
   "Avant d’acheter ou de louer, l’état du bâtiment se regarde de près.",
   1
  ],
  [
   "bail",
   "hausse-de-loyer",
   "Le bail se renouvelle tout seul. Le propriétaire peut alors proposer un nouveau loyer, par écrit."
  ],
  [
   "bail",
   "demenager",
   "Le bail se renouvelle tout seul. Pour partir, il faut prévenir le propriétaire dans les délais."
  ],
  [
   "colocation",
   "hausse-de-loyer",
   "Chaque colocataire peut refuser une hausse, même si les autres l’acceptent."
  ],
  [
   "chercher-un-logement",
   "hlm",
   "Le service d’aide à la recherche explique aussi comment demander un logement subventionné."
  ],
  [
   "comites-logement",
   "bail",
   "Un comité logement peut aider à savoir si une clause du bail est permise."
  ],
  [
   "salubrite",
   "tribunal-du-logement",
   "Le Tribunal peut ordonner des travaux, baisser le loyer ou mettre fin au bail."
  ],
  [
   "reparations",
   "hausse-de-loyer",
   "De gros travaux peuvent faire monter le loyer, mais seulement au renouvellement du bail."
  ],
  [
   "reprise-et-eviction",
   "habitation-des-aines",
   "Certains locataires de 65 ans ou plus sont protégés contre la reprise et l’éviction."
  ],
  [
   "reprise-et-eviction",
   "demenager",
   "Quand une éviction est permise, le propriétaire paie des frais raisonnables de déménagement."
  ],
  [
   "mise-de-fonds",
   "taxes-municipales",
   "La taxe de bienvenue ne fait pas partie de la mise de fonds. Il faut garder de l’argent pour la payer après l’achat."
  ],
  [
   "hypotheque",
   "taxes-municipales",
   "Le prêteur compte l’impôt foncier dans le coût du logement avant de dire oui."
  ],
  [
   "permis",
   "urbanisme-et-zonage",
   "Le zonage fixe les règles. Le permis vérifie que le projet les respecte."
  ],
  [
   "permis",
   "construction",
   "Avant les travaux, on décide qui demande le permis : le propriétaire ou l’entrepreneur."
  ],
  [
   "permis",
   "renover-et-adapter",
   "Agrandir une porte ou ajouter une rampe peut demander un permis. On appelle la municipalité avant."
  ],
  [
   "promoteurs",
   "construction",
   "Pour bâtir du neuf, il faut une licence d’entrepreneur général."
  ],
  [
   "efficacite-energetique",
   "construction",
   "Pour recevoir l’aide de Rénoclimat, il faut un entrepreneur qui a la bonne licence."
  ],
  [
   "efficacite-energetique",
   "renover-et-adapter",
   "Isoler, réparer, adapter : chaque type de travaux a son propre programme d’aide."
  ],
  [
   "penurie-de-logements",
   "abordabilite",
   "Il y a plus de logements libres en 2026, mais les moins chers restent rares."
  ],
  [
   "penurie-de-logements",
   "location-a-court-terme",
   "Un logement loué à des touristes n’est plus offert aux gens qui cherchent où vivre."
  ],
  [
   "penurie-de-logements",
   "densite",
   "Bâtir plus de logements dans les quartiers existants est une façon de répondre au manque."
  ],
  [
   "penurie-de-logements",
   "reprise-et-eviction",
   "Parce que les logements abordables sont rares, la loi interdit certaines évictions jusqu’en 2029."
  ],
  [
   "financiarisation",
   "abordabilite",
   "Des chercheurs étudient l’effet des grands investisseurs sur le prix des loyers."
  ],
  [
   "climat-et-inondations",
   "assurance-habitation",
   "L’assurance de base ne couvre généralement pas les inondations. On vérifie avec son assureur."
  ],
  [
   "climat-et-inondations",
   "permis",
   "En zone inondable, on parle à la municipalité avant de faire des travaux."
  ],
  [
   "climat-et-inondations",
   "efficacite-energetique",
   "Rénoclimat aide aussi à protéger une maison contre l’eau."
  ]
 ]
};
