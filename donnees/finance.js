(window.RESEAU ??= {}).finance = {
 "nom": "Finance",
 "statut": "en-ligne",
 "resume": "Budget, crédit, impôts, budget de l’État.",
 "lignes": [
  {
   "nom": "Finances personnelles",
   "couleur": "#239B78",
   "trace": [
    [
     420,
     230
    ],
    [
     420,
     850
    ],
    [
     360,
     910
    ],
    [
     240,
     910
    ]
   ],
   "encre": "#1A755B",
   "borne": [
    420,
    172
   ],
   "question": "Comment gérer mon argent au quotidien et pour plus tard ?",
   "resume": "Les finances personnelles couvrent toutes les décisions d’un ménage : gagner, dépenser, emprunter, se protéger, épargner et transmettre. Tout part de l’écart entre ce qui entre et ce qui sort chaque mois."
  },
  {
   "nom": "Système financier",
   "couleur": "#4386D5",
   "trace": [
    [
     215,
     600
    ],
    [
     300,
     600
    ],
    [
     380,
     520
    ],
    [
     1440,
     520
    ],
    [
     1510,
     450
    ],
    [
     1510,
     385
    ]
   ],
   "encre": "#3469A8",
   "borne": [
    215,
    674
   ],
   "question": "Qui fait circuler l’argent et qui surveille ?",
   "resume": "Le système financier relie ceux qui ont de l’argent disponible à ceux qui en ont besoin. Il fixe aussi des prix, déplace les paiements et répartit les risques. Des règles existent parce que la confiance peut disparaître très vite."
  },
  {
   "nom": "Placements et trading",
   "couleur": "#9569CC",
   "trace": [
    [
     485,
     340
    ],
    [
     795,
     340
    ],
    [
     915,
     220
    ],
    [
     1135,
     220
    ]
   ],
   "encre": "#7B57A9",
   "borne": [
    485,
    276
   ],
   "question": "Comment faire fructifier un capital en maîtrisant le risque ?",
   "resume": "Investir, c’est accepter une incertitude aujourd’hui en échange d’un rendement espéré demain. L’investisseur vise des années et la croissance de l’économie. Le trader vise des écarts de prix à court terme."
  },
  {
   "nom": "Finance d’entreprise",
   "couleur": "#D49340",
   "trace": [
    [
     150,
     770
    ],
    [
     150,
     230
    ],
    [
     290,
     90
    ],
    [
     1135,
     90
    ]
   ],
   "encre": "#895F29",
   "borne": [
    150,
    840
   ],
   "question": "Comment une entreprise finance-t-elle ses projets et crée-t-elle de la valeur ?",
   "resume": "La finance d’entreprise répond à trois questions : dans quoi investir, avec quel argent, et que faire des profits. Une entreprise crée de la valeur quand ses projets rapportent plus que le coût de l’argent utilisé."
  },
  {
   "nom": "Finances publiques",
   "couleur": "#D76770",
   "trace": [
    [
     485,
     890
    ],
    [
     1270,
     890
    ],
    [
     1340,
     820
    ],
    [
     1340,
     590
    ]
   ],
   "encre": "#A34E55",
   "borne": [
    620,
    950
   ],
   "question": "D’où vient l’argent des gouvernements et où va-t-il ?",
   "resume": "Les finances publiques décrivent comment l’État perçoit de l’argent, le dépense, le redistribue et emprunte. À Montréal, vous contribuez à trois paliers en même temps : fédéral, provincial et municipal."
  },
  {
   "nom": "Domaines spécialisés",
   "couleur": "#329CA6",
   "trace": [
    [
     1200,
     90
    ],
    [
     1200,
     690
    ],
    [
     1130,
     760
    ],
    [
     980,
     760
    ]
   ],
   "encre": "#247179",
   "borne": [
    1200,
    32
   ],
   "question": "Quelles expertises repoussent les limites de la finance ?",
   "resume": "Ces domaines approfondissent un angle précis : les pays, les mathématiques, la psychologie, la technologie, la durabilité ou la théorie. Ils expliquent souvent pourquoi les cinq premières lignes fonctionnent comme elles le font."
  }
 ],
 "stations": [
  {
   "id": "budget",
   "nom": "Budget",
   "ligne": 0,
   "x": 420,
   "y": 230,
   "cote": "d",
   "question": "Où va votre argent chaque mois ?",
   "definition": "Le plan qui donne une destination à chaque dollar avant qu’il soit dépensé.",
   "motsCles": "Paie, loyer, dépenses, fin de mois, arriver, manquer d’argent, compte bancaire, frais bancaires, couple, revenu irrégulier, valeur nette, ACEF",
   "origine": "Exemples de calcul simplifiés et arrondis, faits pour cette fiche.",
   "points": [
    "Notez toutes vos dépenses pendant un mois, même les petites.",
    "Payez d’abord le toit, la nourriture, les médicaments et le transport pour travailler.",
    "Mettez un peu de côté le jour de la paie, pas à la fin du mois.",
    "Il manque de l’argent chaque mois ? Demandez de l’aide avant d’emprunter."
   ],
   "reperes": {
    "preuves": "Les talons de paie, les factures et les relevés de compte des derniers mois.",
    "delai": "Un ou deux mois pour bien voir ses dépenses. Ensuite, une vérification par mois.",
    "contact": "Une ACEF, pour faire son budget avec quelqu’un.",
    "cout": "Un compte à frais modiques coûte 4 $ par mois au maximum."
   },
   "sources": [
    "budget-faire",
    "budget-urgence",
    "budget-frais-modiques",
    "budget-dettes",
    "opc-consultation-budgetaire",
    "numeros-211-811-911",
    "aide-alimentaire"
   ],
   "verifie": "2026-12-27"
  },
  {
   "id": "epargne",
   "nom": "Épargne",
   "ligne": 0,
   "x": 420,
   "y": 340,
   "cote": "g",
   "question": "Combien mettre de côté, et pour quand ?",
   "definition": "L’argent mis de côté, classé selon le moment où vous en aurez besoin.",
   "motsCles": "Fonds d’urgence, économies, mettre de côté, CELI, REER, CELIAPP, REEE, intérêt composé, assurance-dépôts, placement, compte épargne",
   "origine": "Exemples de calcul simplifiés et arrondis, faits pour cette fiche.",
   "points": [
    "Commencez par un fonds d’urgence, même avec 5 $ par semaine.",
    "Une dette à taux élevé ? Remboursez-la avant de placer de l’argent.",
    "Choisissez le compte selon le but : urgence, maison, études ou retraite.",
    "Vérifiez vos droits de cotisation avant de déposer."
   ],
   "reperes": {
    "preuves": "Les relevés de vos comptes et vos avis de cotisation.",
    "delai": "REER : le 1er mars 2027 pour l’année 2026. CELI : de nouveaux droits le 1er janvier.",
    "contact": "Votre institution financière, ou l’Agence du revenu du Canada pour vos droits.",
    "cout": "Trop cotiser coûte 1 % par mois sur l’excédent."
   },
   "sources": [
    "budget-urgence",
    "epargne-objectifs",
    "assurance-depots",
    "plafonds-regimes",
    "celi-excedent",
    "celi-retrait",
    "celi-droits",
    "reer-dates",
    "reer-excedent",
    "reer-retenue",
    "celiapp-ouvrir",
    "celiapp-cotiser",
    "celiapp-retrait",
    "reee-subvention",
    "reee-bon",
    "reee-cotisations",
    "opc-consultation-budgetaire"
   ],
   "verifie": "2026-12-27"
  },
  {
   "id": "credit",
   "nom": "Crédit",
   "ligne": 0,
   "x": 420,
   "y": 455,
   "cote": "g",
   "question": "Que coûte vraiment l’argent emprunté ?",
   "definition": "Utiliser aujourd’hui l’argent de demain, contre des intérêts.",
   "motsCles": "Hypothèque, carte de crédit, marge de crédit, prêt auto, prêt personnel, prêt sur salaire, prêt étudiant, cote de crédit, dossier de crédit, Equifax, TransUnion, intérêts, paiement minimum, avance d’argent, endettement",
   "origine": "Exemples de calcul simplifiés et arrondis, faits pour cette fiche.",
   "points": [
    "Le coût dépend de deux choses : le taux et la durée. Plus vous remboursez vite, moins vous payez.",
    "Une carte : payez tout le relevé à temps, et les achats ne coûtent aucun intérêt.",
    "Un prêt : avant de signer, regardez le total à rembourser, pas seulement le paiement par mois.",
    "Un paiement va vous échapper ? Appelez le prêteur avant la date."
   ],
   "reperes": {
    "preuves": "Le contrat, les relevés et les preuves de paiement.",
    "delai": "Au moins 21 jours pour payer un relevé de carte sans intérêt. Une erreur sur le relevé : habituellement un mois pour écrire.",
    "contact": "D’abord votre banque, votre caisse ou votre prêteur. Pour le budget et les dettes, une ACEF.",
    "cout": "Aucun intérêt sur une carte payée au complet. Ailleurs, le taux, les frais et la durée font le prix."
   },
   "verifie": "2026-12-27",
   "sources": [
    "carte-fonctionnement",
    "carte-choisir",
    "carte-regler",
    "opc-carte-conseils",
    "opc-carte-paiement",
    "opc-carte-frais",
    "opc-carte-releve",
    "opc-carte-modification",
    "opc-plan-financement",
    "marge-credit",
    "pret-personnel",
    "pret-auto-risques",
    "pret-salaire",
    "opc-pret-conseils",
    "opc-pret-remboursement",
    "opc-pret-annulation",
    "opc-pret-courtier",
    "opc-cout-eleve",
    "opc-reglement-dettes",
    "cote-ameliorer",
    "dossier-credit",
    "dossier-commander",
    "dossier-duree",
    "dossier-credit-erreurs",
    "dettes-rembourser",
    "dettes-consolidation",
    "opc-consultation-budgetaire"
   ]
  },
  {
   "id": "perte-de-revenu",
   "nom": "Perte de revenu",
   "ligne": 0,
   "x": 420,
   "y": 600,
   "cote": "d",
   "question": "Je n’ai plus de paie : que faire en premier ?",
   "definition": "La paie s’arrête : mise à pied, congédiement, fin de contrat ou maladie. Des aides existent, mais on peut en perdre une partie si on attend.",
   "motsCles": "Chômage, assurance-emploi, aide sociale, solidarité sociale, mise à pied, congédiement, licenciement, démission, perte d’emploi, relevé d’emploi, banque alimentaire, 211, recherche d’emploi, maladie, Services Québec",
   "origine": "Exemples de calcul simplifiés et arrondis, faits pour cette fiche.",
   "points": [
    "Demandez l’assurance-emploi tout de suite, même sans votre relevé d’emploi.",
    "Pas admissible, ou trop peu pour vivre ? Demandez l’aide sociale à Services Québec.",
    "Plus rien à manger ? Le 211 peut vous diriger vers une banque alimentaire.",
    "Un paiement va vous échapper ? Appelez le prêteur avant la date."
   ],
   "reperes": {
    "preuves": "Le relevé d’emploi, les talons de paie, la lettre de fin d’emploi et vos dates de travail.",
    "delai": "Assurance-emploi : au plus tard 4 semaines après le dernier jour de travail. Contester une décision : 30 jours.",
    "contact": "Assurance-emploi : 1 800 808‑6352. Aide sociale : 1 877 767‑8773. Aide alimentaire : 211.",
    "cout": "Faire réviser une décision de l’assurance-emploi est gratuit."
   },
   "verifie": "2026-12-27",
   "sources": [
    "ae-reguliere",
    "ae-admissible",
    "ae-montant",
    "ae-demande",
    "ae-apres",
    "ae-pendant",
    "ae-mesures",
    "ae-depart",
    "ae-inconduite",
    "ae-revision",
    "ae-maladie",
    "ae-maladie-admissible",
    "ae-coordonnees",
    "educaloi-assurance-emploi",
    "educaloi-fin-emploi",
    "aide-sociale-demande",
    "aide-sociale-montants",
    "aide-sociale-calcul",
    "aide-sociale-programme",
    "aide-sociale-droits",
    "aide-sociale-revision",
    "aide-emploi-services",
    "aide-emploi-demande",
    "numeros-211-811-911",
    "aide-alimentaire",
    "opc-consultation-budgetaire"
   ]
  },
  {
   "id": "protection",
   "nom": "Protection",
   "ligne": 0,
   "x": 420,
   "y": 680,
   "cote": "d",
   "question": "Pourquoi payer pour un malheur qui n’arrivera peut-être pas ?",
   "definition": "Payer une petite somme connue pour éviter une grosse perte imprévue.",
   "motsCles": "Assurance vie, invalidité, habitation, auto",
   "origine": "Exemples de calcul simplifiés et arrondis, faits pour cette fiche.",
   "verifie": "2026-12-27",
   "sources": [
    "assurance-fonctionnement",
    "assurance-invalidite",
    "assurance-vie",
    "saaq-police"
   ]
  },
  {
   "id": "impots",
   "nom": "Impôts",
   "ligne": 0,
   "x": 420,
   "y": 820,
   "cote": "g",
   "question": "Quelle part du prochain dollar gagné va à l’impôt ?",
   "definition": "Comprendre ce qui est imposé, et à quel moment.",
   "motsCles": "Déclaration de revenus, rapport d’impôt, Revenu Québec, ARC, remboursement, crédit, solidarité, déductions, gains en capital, bénévoles, clinique d’impôt, avis de cotisation, retard, dette d’impôt",
   "origine": "Exemples de calcul simplifiés et arrondis, faits pour cette fiche.",
   "points": [
    "Faites vos deux déclarations chaque année, même sans revenu.",
    "En retard ou incapable de payer ? Envoyez-les quand même, à temps.",
    "Revenu modeste et situation simple ? Des bénévoles peuvent vous aider.",
    "Un message menaçant qui réclame des cartes-cadeaux est une fraude."
   ],
   "reperes": {
    "preuves": "Vos feuillets, vos reçus et vos avis de cotisation, pendant 6 ans.",
    "delai": "En général, le 30 avril pour envoyer sa déclaration fédérale et payer.",
    "contact": "L’Agence du revenu du Canada pour le fédéral, Revenu Québec pour le Québec.",
    "cout": "Retard au fédéral, si vous devez de l’impôt : 5 % de la somme, plus 1 % par mois."
   },
   "sources": [
    "impots-tranches",
    "impots-parametres-quebec",
    "impots-production",
    "impots-penalite",
    "impots-conserver",
    "impots-prestations",
    "impots-indexation",
    "impots-ace",
    "impots-ace-versements",
    "impots-benevoles",
    "impots-entente",
    "impots-opposition",
    "impots-fraude"
   ],
   "verifie": "2026-12-27"
  },
  {
   "id": "retraite",
   "nom": "Retraite et succession",
   "ligne": 0,
   "x": 240,
   "y": 910,
   "cote": "b",
   "question": "Qu’est-ce qui remplace le salaire quand il s’arrête ?",
   "definition": "Remplacer le salaire, puis transmettre ce qui reste.",
   "motsCles": "RRQ, PSV, régime d’employeur, testament",
   "origine": "Exemples de calcul simplifiés et arrondis, faits pour cette fiche.",
   "verifie": "2026-12-27",
   "sources": [
    "rrq-calcul",
    "rrq-age",
    "sv-quand",
    "testament-formes",
    "succession-sans-testament"
   ]
  },
  {
   "id": "marches",
   "nom": "Marchés",
   "ligne": 1,
   "x": 215,
   "y": 600,
   "cote": "b",
   "question": "À qui va l’argent quand vous achetez une action ?",
   "definition": "Les lieux, surtout électroniques, où les prix se forment.",
   "motsCles": "Monétaire, actions, obligations, devises, dérivés",
   "origine": "Exemples de calcul simplifiés et arrondis, faits pour cette fiche.",
   "verifie": "2026-12-27",
   "sources": [
    "placement-glossaire"
   ]
  },
  {
   "id": "institutions",
   "nom": "Institutions",
   "ligne": 1,
   "x": 485,
   "y": 520,
   "cote": "bd",
   "question": "Que fait la banque avec votre dépôt ?",
   "definition": "Les organisations qui collectent, prêtent, assurent et investissent.",
   "motsCles": "Banques, coopératives, assureurs, caisses de retraite",
   "origine": "Exemples de calcul simplifiés et arrondis, faits pour cette fiche.",
   "verifie": "2026-12-27",
   "sources": [
    "placement-glossaire",
    "rrq-rendement"
   ]
  },
  {
   "id": "instruments",
   "nom": "Instruments",
   "ligne": 1,
   "x": 810,
   "y": 520,
   "cote": "h",
   "question": "Sous quelles formes l’argent et le risque voyagent-ils ?",
   "definition": "Les contrats qui transportent l’argent et le risque.",
   "motsCles": "Dépôts, prêts, titres, options, contrats à terme",
   "origine": "Exemples de calcul simplifiés et arrondis, faits pour cette fiche.",
   "verifie": "2026-12-27",
   "sources": [
    "mx-glossaire",
    "placement-glossaire"
   ]
  },
  {
   "id": "services",
   "nom": "Services",
   "ligne": 1,
   "x": 1135,
   "y": 520,
   "cote": "b",
   "question": "Que se passe-t-il entre l’achat d’un titre et sa livraison ?",
   "definition": "La tuyauterie qui fait fonctionner le reste.",
   "motsCles": "Paiements, courtage, garde de titres, compensation",
   "origine": "Exemples de calcul simplifiés et arrondis, faits pour cette fiche.",
   "verifie": "2026-12-27",
   "sources": [
    "reglement-t1",
    "placement-glossaire"
   ]
  },
  {
   "id": "politique-monetaire",
   "nom": "Politique monétaire",
   "ligne": 1,
   "x": 1340,
   "y": 520,
   "cote": "h",
   "question": "Comment une seule décision change-t-elle le prix de tous les prêts ?",
   "definition": "L’action de la banque centrale sur le coût de l’argent.",
   "motsCles": "Banque du Canada : taux directeur, inflation",
   "origine": "Exemples de calcul simplifiés et arrondis, faits pour cette fiche.",
   "verifie": "2026-12-27",
   "sources": [
    "bc-taux-explique",
    "bc-decision-dec-2026",
    "bc-cadre",
    "bc-assouplissement",
    "bc-politiques",
    "bdc-preferentiel",
    "placement-prix-obligations"
   ]
  },
  {
   "id": "surveillance",
   "nom": "Surveillance",
   "ligne": 1,
   "x": 1510,
   "y": 385,
   "cote": "h",
   "question": "Qui empêche une faillite de se propager ?",
   "definition": "Prévenir les faillites, les abus et la panique.",
   "motsCles": "AMF (secteur financier québécois), BSIF (banques), OCRI (courtiers)",
   "origine": "Exemples de calcul simplifiés et arrondis, faits pour cette fiche.",
   "verifie": "2026-12-27",
   "sources": [
    "sadc-protege",
    "assurance-depots",
    "amf-depots",
    "bsif-propos",
    "ocri-propos"
   ]
  },
  {
   "id": "actifs",
   "nom": "Catégories d’actifs",
   "ligne": 2,
   "x": 485,
   "y": 340,
   "cote": "bd",
   "question": "Que peut-on acheter avec son épargne ?",
   "definition": "Les grandes familles de placements, avec des risques différents.",
   "motsCles": "Actions, obligations, FNB, immobilier, matières premières, cryptoactifs",
   "origine": "Exemples de calcul simplifiés et arrondis, faits pour cette fiche.",
   "verifie": "2026-12-27",
   "sources": [
    "placement-glossaire",
    "placement-fnb",
    "placement-obligations",
    "placement-crypto"
   ]
  },
  {
   "id": "analyse",
   "nom": "Analyse",
   "ligne": 2,
   "x": 640,
   "y": 340,
   "cote": "h",
   "question": "Comment savoir si une action est chère ?",
   "definition": "Trois façons d’évaluer un titre avant d’acheter.",
   "motsCles": "Fondamentale, technique, quantitative",
   "origine": "Exemples de calcul simplifiés et arrondis, faits pour cette fiche.",
   "verifie": "2026-12-27",
   "sources": [
    "placement-evaluer",
    "placement-glossaire"
   ]
  },
  {
   "id": "portefeuille",
   "nom": "Portefeuille",
   "ligne": 2,
   "x": 785,
   "y": 340,
   "cote": "b",
   "question": "Pourquoi ne pas tout miser sur le meilleur titre ?",
   "definition": "L’ensemble compte plus que chaque titre pris seul.",
   "motsCles": "Répartition, diversification, rééquilibrage",
   "origine": "Exemples de calcul simplifiés et arrondis, faits pour cette fiche.",
   "verifie": "2026-12-27",
   "sources": [
    "placement-diversification",
    "placement-reequilibrage",
    "placement-glossaire"
   ]
  },
  {
   "id": "strategies",
   "nom": "Stratégies",
   "ligne": 2,
   "x": 860,
   "y": 275,
   "cote": "d",
   "question": "Suivre le marché, ou tenter de le battre ?",
   "definition": "La logique qui guide le choix des titres.",
   "motsCles": "Indicielle, valeur, croissance, revenu",
   "origine": "Exemples de calcul simplifiés et arrondis, faits pour cette fiche.",
   "verifie": "2026-12-27",
   "sources": [
    "placement-glossaire",
    "placement-frais"
   ]
  },
  {
   "id": "trading",
   "nom": "Styles de trading",
   "ligne": 2,
   "x": 985,
   "y": 220,
   "cote": "b",
   "question": "Que se passe-t-il quand vous passez un ordre ?",
   "definition": "Même marché, mais des horizons très différents.",
   "motsCles": "Intrajournalier, swing, position, algorithmique",
   "origine": "Exemples de calcul simplifiés et arrondis, faits pour cette fiche.",
   "verifie": "2026-12-27",
   "sources": [
    "placement-actions",
    "bdc-decouvert",
    "ocri-ordres"
   ]
  },
  {
   "id": "risque",
   "nom": "Gestion du risque",
   "ligne": 2,
   "x": 1135,
   "y": 220,
   "cote": "hg",
   "question": "Combien êtes-vous prêt à perdre ?",
   "definition": "Décider combien vous pouvez perdre avant de penser au gain.",
   "motsCles": "Volatilité, perte maximale, taille de position",
   "origine": "Exemples de calcul simplifiés et arrondis, faits pour cette fiche.",
   "verifie": "2026-12-27",
   "sources": [
    "placement-volatilite",
    "placement-risque",
    "amf-fraude"
   ]
  },
  {
   "id": "choix-investissement",
   "nom": "Choix d’investissement",
   "ligne": 3,
   "x": 150,
   "y": 770,
   "cote": "b",
   "question": "Comment savoir si un projet vaut sa mise ?",
   "definition": "Décider quels projets méritent l’argent de l’entreprise.",
   "motsCles": "VAN, TRI, délai de récupération",
   "origine": "Exemples de calcul simplifiés et arrondis, faits pour cette fiche.",
   "verifie": "2026-12-27",
   "sources": [
    "bdc-van",
    "bdc-tri"
   ]
  },
  {
   "id": "structure-capital",
   "nom": "Structure du capital",
   "ligne": 3,
   "x": 150,
   "y": 600,
   "cote": "h",
   "question": "Emprunter ou partager la propriété ?",
   "definition": "Doser l’argent prêté et l’argent des propriétaires.",
   "motsCles": "Actions, dette, capital de risque, coût du capital",
   "origine": "Exemples de calcul simplifiés et arrondis, faits pour cette fiche.",
   "verifie": "2026-12-27",
   "sources": [
    "bdc-cmpc",
    "bdc-levier",
    "bdc-capital-risque",
    "impot-societes",
    "impot-societes-quebec"
   ]
  },
  {
   "id": "fonds-roulement",
   "nom": "Fonds de roulement",
   "ligne": 3,
   "x": 150,
   "y": 400,
   "cote": "d",
   "question": "Pourquoi une entreprise rentable peut-elle manquer d’argent ?",
   "definition": "L’argent qui fait tourner les activités au jour le jour.",
   "motsCles": "Encaisse, stocks, comptes clients et fournisseurs",
   "origine": "Exemples de calcul simplifiés et arrondis, faits pour cette fiche.",
   "verifie": "2026-12-27",
   "sources": [
    "bdc-roulement",
    "bdc-stocks",
    "bdc-fournisseurs"
   ]
  },
  {
   "id": "partage-profits",
   "nom": "Partage des profits",
   "ligne": 3,
   "x": 420,
   "y": 90,
   "cote": "h",
   "question": "Garder les profits ou les verser aux actionnaires ?",
   "definition": "Garder l’argent dans l’entreprise ou le remettre aux actionnaires.",
   "motsCles": "Dividendes, rachat d’actions, réinvestissement",
   "origine": "Exemples de calcul simplifiés et arrondis, faits pour cette fiche.",
   "verifie": "2026-12-27",
   "sources": [
    "bdc-dividendes",
    "bdc-distribution"
   ]
  },
  {
   "id": "evaluation",
   "nom": "Évaluation et transactions",
   "ligne": 3,
   "x": 760,
   "y": 90,
   "cote": "h",
   "question": "Combien vaut une entreprise ?",
   "definition": "Estimer combien vaut une entreprise, puis l’acheter, la vendre ou la fusionner.",
   "motsCles": "Flux actualisés, multiples, fusions, acquisitions",
   "origine": "Exemples de calcul simplifiés et arrondis, faits pour cette fiche.",
   "verifie": "2026-12-27",
   "sources": [
    "bdc-acheter",
    "bdc-valeur",
    "bdc-pape",
    "bdc-emprunt"
   ]
  },
  {
   "id": "tresorerie",
   "nom": "Trésorerie et contrôle",
   "ligne": 3,
   "x": 1135,
   "y": 90,
   "cote": "hg",
   "question": "L’argent sera-t-il là au bon moment ?",
   "definition": "S’assurer que l’argent est là au bon moment, et que les chiffres sont fiables.",
   "motsCles": "Prévisions, liquidité, couverture de change",
   "origine": "Exemples de calcul simplifiés et arrondis, faits pour cette fiche.",
   "verifie": "2026-12-27",
   "sources": [
    "bdc-flux",
    "bdc-change",
    "bdc-gouvernance"
   ]
  },
  {
   "id": "revenus-publics",
   "nom": "Revenus de l’État",
   "ligne": 4,
   "x": 485,
   "y": 890,
   "cote": "b",
   "question": "D’où vient l’argent des gouvernements ?",
   "definition": "Tout ce que les gouvernements perçoivent.",
   "motsCles": "Impôts, TPS, TVQ, taxes foncières, tarifs",
   "origine": "Prévisions du gouvernement, mise à jour de décembre 2026. Montants arrondis.",
   "verifie": "2026-12-27",
   "sources": [
    "quebec-point-2026",
    "fiscalite-municipale",
    "taxes-calcul",
    "impots-tranches"
   ]
  },
  {
   "id": "depenses-publiques",
   "nom": "Dépenses de l’État",
   "ligne": 4,
   "x": 680,
   "y": 890,
   "cote": "h",
   "question": "Que paie-t-on avec nos impôts ?",
   "definition": "Ce que les gouvernements paient, année après année.",
   "motsCles": "Santé, éducation, transport, infrastructures",
   "origine": "Prévisions du gouvernement, mise à jour de décembre 2026. Montants arrondis.",
   "verifie": "2026-12-27",
   "sources": [
    "quebec-point-2026"
   ]
  },
  {
   "id": "transferts",
   "nom": "Transferts",
   "ligne": 4,
   "x": 870,
   "y": 890,
   "cote": "b",
   "question": "Pourquoi un gouvernement en paie-t-il un autre ?",
   "definition": "L’argent qui passe d’un gouvernement à l’autre, ou de l’État aux ménages.",
   "motsCles": "Péréquation, allocations familiales, subventions",
   "origine": "Exemples de calcul simplifiés et arrondis, faits pour cette fiche.",
   "verifie": "2026-12-27",
   "sources": [
    "perequation",
    "transferts-federaux"
   ]
  },
  {
   "id": "budget-public",
   "nom": "Budget de l’État",
   "ligne": 4,
   "x": 1080,
   "y": 890,
   "cote": "h",
   "question": "Que se passe-t-il quand l’État dépense plus qu’il ne reçoit ?",
   "definition": "Le plan annuel de revenus et de dépenses, débattu puis voté.",
   "motsCles": "Surplus, équilibre, déficit, vérification",
   "origine": "Prévisions du gouvernement, mise à jour de décembre 2026. Montants arrondis.",
   "verifie": "2026-12-27",
   "sources": [
    "quebec-point-2026",
    "montreal-budget-2027",
    "montreal-budget-comprendre"
   ]
  },
  {
   "id": "dette-publique",
   "nom": "Dette publique",
   "ligne": 4,
   "x": 1340,
   "y": 740,
   "cote": "g",
   "question": "À qui l’État emprunte-t-il ?",
   "definition": "L’accumulation des emprunts passés.",
   "motsCles": "Obligations, bons du Trésor, cote de crédit",
   "origine": "Prévisions du gouvernement, mise à jour de décembre 2026. Montants arrondis.",
   "verifie": "2026-12-27",
   "sources": [
    "quebec-point-2026",
    "placement-glossaire"
   ]
  },
  {
   "id": "politique-budgetaire",
   "nom": "Politique budgétaire",
   "ligne": 4,
   "x": 1340,
   "y": 590,
   "cote": "d",
   "question": "Dépenser plus peut-il relancer l’économie ?",
   "definition": "Se servir des dépenses et des impôts pour influencer l’économie.",
   "motsCles": "Relance ou restriction selon l’économie",
   "origine": "Exemples de calcul simplifiés et arrondis, faits pour cette fiche.",
   "verifie": "2026-12-27",
   "sources": [
    "bc-politiques"
   ]
  },
  {
   "id": "finance-internationale",
   "nom": "Finance internationale",
   "ligne": 5,
   "x": 1200,
   "y": 90,
   "cote": "d",
   "question": "Que devient un gain quand il traverse une frontière ?",
   "definition": "Ce qui change quand l’argent traverse une frontière.",
   "motsCles": "Taux de change, commerce, risque pays",
   "origine": "Exemples de calcul simplifiés et arrondis, faits pour cette fiche.",
   "verifie": "2026-12-27",
   "sources": [
    "balance-paiements",
    "parite-achat",
    "placement-glossaire"
   ]
  },
  {
   "id": "finance-quantitative",
   "nom": "Finance quantitative",
   "ligne": 5,
   "x": 1200,
   "y": 220,
   "cote": "d",
   "question": "Peut-on mettre l’incertitude en équation ?",
   "definition": "Transformer l’incertitude en modèles et en calculs.",
   "motsCles": "Black-Scholes, Monte-Carlo, apprentissage automatique",
   "origine": "Exemples de calcul simplifiés et arrondis, faits pour cette fiche.",
   "verifie": "2026-12-27",
   "sources": [
    "mx-glossaire",
    "bsif-var"
   ]
  },
  {
   "id": "finance-comportementale",
   "nom": "Finance comportementale",
   "ligne": 5,
   "x": 1200,
   "y": 330,
   "cote": "d",
   "question": "Pourquoi des gens intelligents prennent-ils de mauvaises décisions d’argent ?",
   "definition": "Pourquoi des gens intelligents prennent de mauvaises décisions d’argent.",
   "motsCles": "Biais, aversion aux pertes, effet de troupeau",
   "origine": "Exemples de calcul simplifiés et arrondis, faits pour cette fiche.",
   "verifie": "2026-12-27",
   "sources": [
    "placement-pertes",
    "placement-ancrage"
   ]
  },
  {
   "id": "fintech",
   "nom": "Fintech",
   "ligne": 5,
   "x": 1200,
   "y": 455,
   "cote": "d",
   "question": "Qu’est-ce que la technologie change aux services financiers ?",
   "definition": "La technologie qui refait les services financiers.",
   "motsCles": "Paiements numériques, robots-conseillers, chaîne de blocs",
   "origine": "Exemples de calcul simplifiés et arrondis, faits pour cette fiche.",
   "verifie": "2026-12-27",
   "sources": [
    "placement-robots",
    "placement-crypto",
    "bancaire-ouvert"
   ]
  },
  {
   "id": "finance-durable",
   "nom": "Finance durable",
   "ligne": 5,
   "x": 1200,
   "y": 640,
   "cote": "g",
   "question": "Peut-on mesurer l’impact d’un placement ?",
   "definition": "Intégrer l’environnement et la société aux décisions financières.",
   "motsCles": "ESG, obligations vertes, microfinance",
   "origine": "Exemples de calcul simplifiés et arrondis, faits pour cette fiche.",
   "verifie": "2026-12-27",
   "sources": [
    "placement-esg",
    "placement-ecoblanchiment",
    "obligations-vertes",
    "issb-montreal"
   ]
  },
  {
   "id": "theorie-financiere",
   "nom": "Théorie financière",
   "ligne": 5,
   "x": 980,
   "y": 760,
   "cote": "h",
   "question": "Pourquoi un dollar aujourd’hui vaut-il plus qu’un dollar demain ?",
   "definition": "Les idées de base derrière tous les calculs.",
   "motsCles": "Valeur temporelle, risque et rendement, MEDAF",
   "origine": "Exemples de calcul simplifiés et arrondis, faits pour cette fiche.",
   "verifie": "2026-12-27",
   "sources": [
    "placement-glossaire",
    "placement-risque",
    "bdc-van"
   ]
  }
 ],
 "liens": [
  [
   "epargne",
   "institutions",
   "Votre épargne déposée à la banque devient un prêt pour quelqu’un d’autre."
  ],
  [
   "epargne",
   "surveillance",
   "L’assurance-dépôts protège l’épargne admissible jusqu’à 100 000 $ par catégorie."
  ],
  [
   "credit",
   "institutions",
   "Banques et coopératives accordent prêts, marges et hypothèques.",
   1
  ],
  [
   "credit",
   "politique-monetaire",
   "Quand le taux directeur bouge, les taux variables suivent."
  ],
  [
   "protection",
   "institutions",
   "Les assureurs regroupent les primes de tous pour payer les sinistres de quelques-uns."
  ],
  [
   "budget",
   "services",
   "Paie, loyer, épicerie : chaque paiement passe d’une institution à l’autre."
  ],
  [
   "retraite",
   "institutions",
   "Les caisses de retraite investissent pour payer les rentes futures."
  ],
  [
   "epargne",
   "actifs",
   "Au-delà de 10 ans, l’épargne peut devenir des actions ou des obligations.",
   1
  ],
  [
   "epargne",
   "portefeuille",
   "L’horizon de votre épargne guide le partage entre actions et obligations."
  ],
  [
   "epargne",
   "strategies",
   "Investir une petite somme chaque mois : l’épargne devient une stratégie."
  ],
  [
   "retraite",
   "portefeuille",
   "Plus la retraite approche, moins le portefeuille a le temps d’absorber une baisse."
  ],
  [
   "impots",
   "actifs",
   "Hors CELI et REER, vendre un placement avec profit crée un gain en capital à déclarer."
  ],
  [
   "protection",
   "risque",
   "S’assurer ou limiter une position : dans les deux cas, on borne la perte possible."
  ],
  [
   "credit",
   "structure-capital",
   "Ménage ou entreprise, même question : combien emprunter sans se fragiliser ?"
  ],
  [
   "budget",
   "tresorerie",
   "Prévoir les entrées et les sorties : le budget d’un ménage, la trésorerie d’une entreprise."
  ],
  [
   "epargne",
   "fonds-roulement",
   "Le fonds d’urgence est au ménage ce que l’encaisse est à l’entreprise."
  ],
  [
   "impots",
   "revenus-publics",
   "L’impôt des particuliers est la première source de revenus du Québec.",
   1
  ],
  [
   "impots",
   "depenses-publiques",
   "Santé, éducation, transports : voilà où vont vos impôts."
  ],
  [
   "impots",
   "politique-budgetaire",
   "Baisser ou hausser les impôts est un outil de relance ou de restriction."
  ],
  [
   "retraite",
   "transferts",
   "La PSV est une pension versée par le gouvernement fédéral."
  ],
  [
   "budget",
   "revenus-publics",
   "La TPS et la TVQ s’ajoutent à la plupart de vos achats."
  ],
  [
   "budget",
   "transferts",
   "L’Allocation famille et le crédit pour la solidarité s’ajoutent au revenu du ménage."
  ],
  [
   "epargne",
   "transferts",
   "Ottawa et Québec ajoutent des subventions à l’argent versé dans un REEE."
  ],
  [
   "budget",
   "budget-public",
   "Même logique de revenus et de dépenses, à une tout autre échelle."
  ],
  [
   "credit",
   "dette-publique",
   "Les gouvernements aussi ont une cote de crédit, qui influence leurs taux."
  ],
  [
   "protection",
   "politique-budgetaire",
   "L’assurance-emploi protège le ménage et stabilise l’économie."
  ],
  [
   "epargne",
   "theorie-financiere",
   "L’intérêt composé, c’est la valeur temporelle de l’argent vue de votre compte."
  ],
  [
   "protection",
   "finance-quantitative",
   "Une prime se calcule à partir de la probabilité d’un sinistre."
  ],
  [
   "marches",
   "actifs",
   "Actions, obligations et FNB changent de mains sur les marchés."
  ],
  [
   "marches",
   "analyse",
   "Les prix et les volumes du marché nourrissent l’analyse technique."
  ],
  [
   "instruments",
   "trading",
   "Options et contrats à terme permettent de miser sur un prix sans détenir l’actif."
  ],
  [
   "services",
   "trading",
   "Votre ordre passe par un courtier, puis par la compensation."
  ],
  [
   "politique-monetaire",
   "actifs",
   "Quand les taux montent, le prix des obligations baisse."
  ],
  [
   "surveillance",
   "risque",
   "Les banques gardent un coussin de capital ; l’investisseur limite la taille de ses positions."
  ],
  [
   "marches",
   "evaluation",
   "Avec un PAPE, l’entreprise vend ses actions au public pour la première fois."
  ],
  [
   "marches",
   "structure-capital",
   "Actions ou obligations : l’entreprise choisit ce qu’elle émet sur le marché.",
   1
  ],
  [
   "institutions",
   "fonds-roulement",
   "Une marge de crédit bancaire couvre l’attente entre les dépenses et les encaissements."
  ],
  [
   "services",
   "fonds-roulement",
   "Plus un paiement arrive vite, plus le cycle de conversion raccourcit."
  ],
  [
   "instruments",
   "tresorerie",
   "Un contrat à terme fixe d’avance un taux de change ou un prix."
  ],
  [
   "politique-monetaire",
   "choix-investissement",
   "Un taux plus haut augmente le rendement exigé, et des projets cessent d’être rentables."
  ],
  [
   "politique-monetaire",
   "politique-budgetaire",
   "Deux leviers sur l’économie : les taux d’un côté, les impôts et les dépenses de l’autre.",
   1
  ],
  [
   "politique-monetaire",
   "depenses-publiques",
   "Des taux plus élevés alourdissent peu à peu le service de la dette."
  ],
  [
   "marches",
   "dette-publique",
   "L’État emprunte en vendant des obligations et des bons du Trésor."
  ],
  [
   "surveillance",
   "budget-public",
   "Le vérificateur général surveille l’État ; l’AMF et le BSIF surveillent la finance."
  ],
  [
   "services",
   "fintech",
   "Paiements, courtage, conformité : la fintech refait ces services.",
   1
  ],
  [
   "surveillance",
   "fintech",
   "La regtech automatise la conformité et la détection de fraude."
  ],
  [
   "instruments",
   "finance-quantitative",
   "Black-Scholes sert à estimer le prix d’une option."
  ],
  [
   "marches",
   "finance-internationale",
   "Le marché des changes fixe le prix des devises."
  ],
  [
   "politique-monetaire",
   "finance-internationale",
   "Un écart de taux entre deux pays influence la valeur de leurs devises."
  ],
  [
   "surveillance",
   "finance-comportementale",
   "Une ruée bancaire est un effet de troupeau."
  ],
  [
   "actifs",
   "partage-profits",
   "Les dividendes que reçoit l’investisseur sont des profits distribués par l’entreprise."
  ],
  [
   "actifs",
   "structure-capital",
   "L’obligation que vous détenez est la dette d’une entreprise."
  ],
  [
   "analyse",
   "evaluation",
   "Investisseur ou acheteur : tous deux estiment ce que vaut l’entreprise."
  ],
  [
   "strategies",
   "partage-profits",
   "La stratégie de revenu cherche des entreprises qui versent des dividendes réguliers."
  ],
  [
   "actifs",
   "dette-publique",
   "Une obligation d’État est un prêt que vous faites au gouvernement."
  ],
  [
   "portefeuille",
   "theorie-financiere",
   "Diversifier, c’est chercher moins de risque pour un même rendement espéré."
  ],
  [
   "analyse",
   "theorie-financiere",
   "Si les prix reflètent déjà l’information connue, battre le marché devient difficile."
  ],
  [
   "analyse",
   "finance-quantitative",
   "L’analyse quantitative teste ses règles sur des données."
  ],
  [
   "risque",
   "finance-quantitative",
   "La valeur à risque chiffre la perte possible d’un portefeuille.",
   1
  ],
  [
   "trading",
   "finance-comportementale",
   "Fixer un ordre stop d’avance aide à ne pas s’accrocher à un titre perdant."
  ],
  [
   "strategies",
   "finance-comportementale",
   "Investir à intervalles fixes aide à mettre les émotions de côté."
  ],
  [
   "portefeuille",
   "fintech",
   "Un robot-conseiller répartit et rééquilibre le portefeuille automatiquement."
  ],
  [
   "portefeuille",
   "finance-internationale",
   "Un placement à l’étranger dépend aussi du taux de change."
  ],
  [
   "strategies",
   "finance-durable",
   "Les critères ESG peuvent guider le choix des titres."
  ],
  [
   "partage-profits",
   "revenus-publics",
   "Avant d’être partagés, les profits sont imposés."
  ],
  [
   "choix-investissement",
   "depenses-publiques",
   "Une usine ou un hôpital : on paie aujourd’hui pour des décennies d’usage."
  ],
  [
   "transferts",
   "choix-investissement",
   "Une subvention peut rendre un projet rentable."
  ],
  [
   "tresorerie",
   "budget-public",
   "Audit d’un côté, vérificateur général de l’autre : l’argent privé et l’argent public sont contrôlés."
  ],
  [
   "choix-investissement",
   "theorie-financiere",
   "La VAN ramène chaque dollar futur à sa valeur d’aujourd’hui."
  ],
  [
   "choix-investissement",
   "finance-quantitative",
   "Monte-Carlo pousse plus loin l’analyse de sensibilité."
  ],
  [
   "evaluation",
   "theorie-financiere",
   "Actualiser des flux, c’est appliquer la valeur temporelle de l’argent."
  ],
  [
   "structure-capital",
   "theorie-financiere",
   "Le MEDAF sert à estimer le rendement exigé par les actionnaires."
  ],
  [
   "tresorerie",
   "finance-internationale",
   "Vendre en dollars américains oblige à gérer le taux de change.",
   1
  ],
  [
   "tresorerie",
   "finance-durable",
   "Gouvernance : le G d’ESG se joue au conseil d’administration."
  ],
  [
   "dette-publique",
   "finance-internationale",
   "Le risque pays inclut le défaut d’un gouvernement."
  ],
  [
   "dette-publique",
   "finance-durable",
   "Les gouvernements émettent aussi des obligations vertes."
  ],
  [
   "budget",
   "perte-de-revenu",
   "Quand la paie s’arrête, le budget garde seulement l’essentiel."
  ],
  [
   "epargne",
   "perte-de-revenu",
   "Le fonds d’urgence paie les premières semaines, avant les aides."
  ],
  [
   "perte-de-revenu",
   "protection",
   "Une assurance invalidité remplace une partie de la paie en cas de maladie."
  ],
  [
   "perte-de-revenu",
   "transferts",
   "L’assurance-emploi et l’aide sociale sont des transferts de l’État aux ménages."
  ]
 ]
};
