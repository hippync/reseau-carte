(window.RESEAU ??= {}).finance = {
 "nom": "Finance",
 "statut": "en-ligne",
 "adresse": "https://hippync.github.io/carte-finance/",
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
   ]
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
   ]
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
   ]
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
   ]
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
   ]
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
   ]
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
   "motsCles": "Paie, loyer, dépenses, valeur nette",
   "origine": "Sources : ARC, Retraite Québec, CFFP (Université de Sherbrooke), EDSC. Exemples de calcul simplifiés. Décembre 2026."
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
   "motsCles": "Fonds d’urgence, CELI, REER, CELIAPP, REEE",
   "origine": "Sources : ARC, Retraite Québec, CFFP (Université de Sherbrooke), EDSC. Exemples de calcul simplifiés. Décembre 2026."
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
   "motsCles": "Hypothèque, carte, marge, prêt étudiant, cote de crédit",
   "origine": "Sources : ARC, Retraite Québec, CFFP (Université de Sherbrooke), EDSC. Exemples de calcul simplifiés. Décembre 2026."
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
   "origine": "Sources : ARC, Retraite Québec, CFFP (Université de Sherbrooke), EDSC. Exemples de calcul simplifiés. Décembre 2026."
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
   "motsCles": "Déductions, crédits, gains en capital",
   "origine": "Sources : ARC, Retraite Québec, CFFP (Université de Sherbrooke), EDSC. Exemples de calcul simplifiés. Décembre 2026."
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
   "origine": "Sources : ARC, Retraite Québec, CFFP (Université de Sherbrooke), EDSC. Exemples de calcul simplifiés. Décembre 2026."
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
   "origine": "Sources : Banque du Canada, AMF, BSIF, SADC. Taux en vigueur en décembre 2026. Décembre 2026."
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
   "origine": "Sources : Banque du Canada, AMF, BSIF, SADC. Taux en vigueur en décembre 2026. Décembre 2026."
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
   "origine": "Sources : Banque du Canada, AMF, BSIF, SADC. Taux en vigueur en décembre 2026. Décembre 2026."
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
   "origine": "Sources : Banque du Canada, AMF, BSIF, SADC. Taux en vigueur en décembre 2026. Décembre 2026."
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
   "origine": "Sources : Banque du Canada, AMF, BSIF, SADC. Taux en vigueur en décembre 2026. Décembre 2026."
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
   "origine": "Sources : Banque du Canada, AMF, BSIF, SADC. Taux en vigueur en décembre 2026. Décembre 2026."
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
   "origine": "Exemples fictifs à but éducatif. Les rendements passés ne garantissent pas les rendements futurs. Décembre 2026."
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
   "origine": "Exemples fictifs à but éducatif. Les rendements passés ne garantissent pas les rendements futurs. Décembre 2026."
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
   "origine": "Exemples fictifs à but éducatif. Les rendements passés ne garantissent pas les rendements futurs. Décembre 2026."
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
   "origine": "Exemples fictifs à but éducatif. Les rendements passés ne garantissent pas les rendements futurs. Décembre 2026."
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
   "origine": "Exemples fictifs à but éducatif. Les rendements passés ne garantissent pas les rendements futurs. Décembre 2026."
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
   "origine": "Exemples fictifs à but éducatif. Les rendements passés ne garantissent pas les rendements futurs. Décembre 2026."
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
   "origine": "Source du taux d’impôt : KPMG, budget du Québec 2026. Les autres chiffres sont des exemples fictifs. Décembre 2026."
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
   "origine": "Source du taux d’impôt : KPMG, budget du Québec 2026. Les autres chiffres sont des exemples fictifs. Décembre 2026."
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
   "origine": "Source du taux d’impôt : KPMG, budget du Québec 2026. Les autres chiffres sont des exemples fictifs. Décembre 2026."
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
   "origine": "Source du taux d’impôt : KPMG, budget du Québec 2026. Les autres chiffres sont des exemples fictifs. Décembre 2026."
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
   "origine": "Source du taux d’impôt : KPMG, budget du Québec 2026. Les autres chiffres sont des exemples fictifs. Décembre 2026."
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
   "origine": "Source du taux d’impôt : KPMG, budget du Québec 2026. Les autres chiffres sont des exemples fictifs. Décembre 2026."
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
   "origine": "Sources : ministère des Finances du Québec, rapport du 1er trimestre 2026-2027 (prévisions non auditées) ; Ville de Montréal ; La Presse et Le Devoir pour la part des taxes, novembre 2026. Décembre 2026."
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
   "origine": "Sources : ministère des Finances du Québec, rapport du 1er trimestre 2026-2027 (prévisions non auditées) ; Ville de Montréal ; La Presse et Le Devoir pour la part des taxes, novembre 2026. Décembre 2026."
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
   "origine": "Sources : ministère des Finances du Québec, rapport du 1er trimestre 2026-2027 (prévisions non auditées) ; Ville de Montréal ; La Presse et Le Devoir pour la part des taxes, novembre 2026. Décembre 2026."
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
   "origine": "Sources : ministère des Finances du Québec, rapport du 1er trimestre 2026-2027 (prévisions non auditées) ; Ville de Montréal ; La Presse et Le Devoir pour la part des taxes, novembre 2026. Décembre 2026."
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
   "origine": "Sources : ministère des Finances du Québec, rapport du 1er trimestre 2026-2027 (prévisions non auditées) ; Ville de Montréal ; La Presse et Le Devoir pour la part des taxes, novembre 2026. Décembre 2026."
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
   "origine": "Sources : ministère des Finances du Québec, rapport du 1er trimestre 2026-2027 (prévisions non auditées) ; Ville de Montréal ; La Presse et Le Devoir pour la part des taxes, novembre 2026. Décembre 2026."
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
   "origine": "Exemples de calcul fictifs. Source ISSB : IFRS Foundation et ministère des Finances du Canada. Décembre 2026."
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
   "origine": "Exemples de calcul fictifs. Source ISSB : IFRS Foundation et ministère des Finances du Canada. Décembre 2026."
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
   "origine": "Exemples de calcul fictifs. Source ISSB : IFRS Foundation et ministère des Finances du Canada. Décembre 2026."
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
   "origine": "Exemples de calcul fictifs. Source ISSB : IFRS Foundation et ministère des Finances du Canada. Décembre 2026."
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
   "origine": "Exemples de calcul fictifs. Source ISSB : IFRS Foundation et ministère des Finances du Canada. Décembre 2026."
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
   "origine": "Exemples de calcul fictifs. Source ISSB : IFRS Foundation et ministère des Finances du Canada. Décembre 2026."
  }
 ],
 "liens": [
  [
   "epargne",
   "institutions"
  ],
  [
   "epargne",
   "surveillance"
  ],
  [
   "credit",
   "institutions"
  ],
  [
   "credit",
   "politique-monetaire"
  ],
  [
   "protection",
   "institutions"
  ],
  [
   "budget",
   "services"
  ],
  [
   "retraite",
   "institutions"
  ],
  [
   "epargne",
   "actifs"
  ],
  [
   "epargne",
   "portefeuille"
  ],
  [
   "epargne",
   "strategies"
  ],
  [
   "retraite",
   "portefeuille"
  ],
  [
   "impots",
   "actifs"
  ],
  [
   "protection",
   "risque"
  ],
  [
   "credit",
   "structure-capital"
  ],
  [
   "budget",
   "tresorerie"
  ],
  [
   "epargne",
   "fonds-roulement"
  ],
  [
   "impots",
   "revenus-publics"
  ],
  [
   "impots",
   "depenses-publiques"
  ],
  [
   "impots",
   "politique-budgetaire"
  ],
  [
   "retraite",
   "transferts"
  ],
  [
   "budget",
   "revenus-publics"
  ],
  [
   "budget",
   "transferts"
  ],
  [
   "epargne",
   "transferts"
  ],
  [
   "budget",
   "budget-public"
  ],
  [
   "credit",
   "dette-publique"
  ],
  [
   "protection",
   "politique-budgetaire"
  ],
  [
   "epargne",
   "theorie-financiere"
  ],
  [
   "protection",
   "finance-quantitative"
  ],
  [
   "marches",
   "actifs"
  ],
  [
   "marches",
   "analyse"
  ],
  [
   "instruments",
   "trading"
  ],
  [
   "services",
   "trading"
  ],
  [
   "politique-monetaire",
   "actifs"
  ],
  [
   "surveillance",
   "risque"
  ],
  [
   "marches",
   "evaluation"
  ],
  [
   "marches",
   "structure-capital"
  ],
  [
   "institutions",
   "fonds-roulement"
  ],
  [
   "services",
   "fonds-roulement"
  ],
  [
   "instruments",
   "tresorerie"
  ],
  [
   "politique-monetaire",
   "choix-investissement"
  ],
  [
   "politique-monetaire",
   "politique-budgetaire"
  ],
  [
   "politique-monetaire",
   "depenses-publiques"
  ],
  [
   "marches",
   "dette-publique"
  ],
  [
   "surveillance",
   "budget-public"
  ],
  [
   "services",
   "fintech"
  ],
  [
   "surveillance",
   "fintech"
  ],
  [
   "instruments",
   "finance-quantitative"
  ],
  [
   "marches",
   "finance-internationale"
  ],
  [
   "politique-monetaire",
   "finance-internationale"
  ],
  [
   "surveillance",
   "finance-comportementale"
  ],
  [
   "actifs",
   "partage-profits"
  ],
  [
   "actifs",
   "structure-capital"
  ],
  [
   "analyse",
   "evaluation"
  ],
  [
   "strategies",
   "partage-profits"
  ],
  [
   "actifs",
   "dette-publique"
  ],
  [
   "portefeuille",
   "theorie-financiere"
  ],
  [
   "analyse",
   "theorie-financiere"
  ],
  [
   "analyse",
   "finance-quantitative"
  ],
  [
   "risque",
   "finance-quantitative"
  ],
  [
   "trading",
   "finance-comportementale"
  ],
  [
   "strategies",
   "finance-comportementale"
  ],
  [
   "portefeuille",
   "fintech"
  ],
  [
   "portefeuille",
   "finance-internationale"
  ],
  [
   "strategies",
   "finance-durable"
  ],
  [
   "partage-profits",
   "revenus-publics"
  ],
  [
   "choix-investissement",
   "depenses-publiques"
  ],
  [
   "transferts",
   "choix-investissement"
  ],
  [
   "tresorerie",
   "budget-public"
  ],
  [
   "choix-investissement",
   "theorie-financiere"
  ],
  [
   "choix-investissement",
   "finance-quantitative"
  ],
  [
   "evaluation",
   "theorie-financiere"
  ],
  [
   "structure-capital",
   "theorie-financiere"
  ],
  [
   "tresorerie",
   "finance-internationale"
  ],
  [
   "tresorerie",
   "finance-durable"
  ],
  [
   "dette-publique",
   "finance-internationale"
  ],
  [
   "dette-publique",
   "finance-durable"
  ]
 ]
};
