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
     140,
     130
    ],
    [
     140,
     640
    ],
    [
     220,
     720
    ],
    [
     430,
     720
    ]
   ]
  },
  {
   "nom": "Acheter et posséder",
   "couleur": "#C92A2A",
   "trace": [
    [
     330,
     110
    ],
    [
     900,
     110
    ],
    [
     1000,
     210
    ],
    [
     1000,
     390
    ]
   ]
  },
  {
   "nom": "Droits et recours",
   "couleur": "#1971C2",
   "trace": [
    [
     330,
     590
    ],
    [
     330,
     390
    ],
    [
     430,
     290
    ],
    [
     860,
     290
    ]
   ]
  },
  {
   "nom": "Logement social et aide",
   "couleur": "#6741D9",
   "trace": [
    [
     580,
     880
    ],
    [
     580,
     590
    ],
    [
     670,
     500
    ],
    [
     1190,
     500
    ]
   ]
  },
  {
   "nom": "Construire et aménager",
   "couleur": "#2F7A33",
   "trace": [
    [
     1170,
     110
    ],
    [
     1470,
     110
    ],
    [
     1560,
     200
    ],
    [
     1560,
     680
    ]
   ]
  },
  {
   "nom": "Grands enjeux",
   "couleur": "#364A5E",
   "trace": [
    [
     770,
     880
    ],
    [
     1260,
     880
    ],
    [
     1370,
     770
    ],
    [
     1370,
     290
    ]
   ]
  }
 ],
 "stations": [
  {
   "id": "chercher-un-logement",
   "nom": "Chercher un logement",
   "ligne": 0,
   "x": 140,
   "y": 130,
   "cote": "d",
   "motsCles": "appartement loyer louer trouver",
   "question": "Qui peut m’aider à chercher ?",
   "definition": "Le Service d’aide à la recherche de logement est gratuit. On le trouve auprès de certains offices d’habitation.",
   "points": [
    "On peut aussi y apprendre comment demander un logement subventionné ou adapté."
   ],
   "verifie": "2026-12-26",
   "sources": [
    "aide-recherche"
   ]
  },
  {
   "id": "bail",
   "nom": "Bail",
   "ligne": 0,
   "x": 140,
   "y": 297,
   "cote": "d",
   "motsCles": "loyer locataire propriétaire dépôt appartement louer TAL",
   "question": "Que dois-je savoir avant de signer ?",
   "definition": "Le contrat qui fixe les engagements du propriétaire et du locataire. Le formulaire du Tribunal administratif du logement est obligatoire.",
   "points": [
    "Le propriétaire ne peut exiger d’avance que le premier paiement de loyer, et aucun dépôt de garantie.",
    "À la fin, le bail se renouvelle en général automatiquement.",
    "Céder son bail libère le locataire. Sous-louer, non : il reste responsable."
   ],
   "verifie": "2026-12-26",
   "sources": [
    "bail",
    "loyer",
    "depot-garantie"
   ]
  },
  {
   "id": "colocation",
   "nom": "Colocation",
   "ligne": 0,
   "x": 140,
   "y": 463,
   "cote": "d",
   "motsCles": "coloc loyer appartement",
   "question": "Qui paie si un colocataire ne paie pas ?",
   "definition": "Louer à plusieurs avec un même bail. En principe, chaque colocataire répond seulement de sa part du loyer.",
   "points": [
    "Une clause de solidarité, si elle est écrite, peut rendre chacun responsable du loyer complet.",
    "Le propriétaire a droit au loyer au complet. Après trois semaines de retard, le bail peut être résilié pour tous."
   ],
   "verifie": "2026-12-26",
   "sources": [
    "colocation"
   ]
  },
  {
   "id": "hausse-de-loyer",
   "nom": "Hausse de loyer",
   "ligne": 0,
   "x": 140,
   "y": 630,
   "cote": "d",
   "motsCles": "augmentation refuser tribunal pourcentage 3,1 % calcul avis propriétaire",
   "question": "Combien peut-on m’augmenter ?",
   "definition": "Le propriétaire est libre de demander la hausse qu’il juge juste et raisonnable. Le locataire peut la refuser. S’ils ne s’entendent pas, le propriétaire peut demander au Tribunal de fixer le loyer.",
   "points": [
    "La hausse s’annonce par un avis écrit. Pour un bail de 12 mois ou plus, il est donné entre 3 et 6 mois avant la fin du bail.",
    "En général, on peut refuser et garder son logement. Il y a des exceptions, comme certaines coopératives et certains immeubles de cinq ans ou moins.",
    "Pour calculer un loyer de 2026, le pourcentage de base du Tribunal est de 3,1 % si l’avis a été donné à compter du 1er janvier 2026. Des hausses de taxes ou de gros travaux peuvent s’ajouter. Ce pourcentage change chaque année.",
    "Le Tribunal offre un outil de calcul en ligne pour aider les deux parties à s’entendre."
   ],
   "reperes": {
    "preuves": "L’avis, la date où vous l’avez reçu et une copie de votre réponse écrite.",
    "delai": "Un mois après avoir reçu l’avis pour refuser. Sans réponse, la hausse est considérée comme acceptée.",
    "contact": "Le Tribunal administratif du logement : 1 800 683-2245.",
    "cout": null
   },
   "verifie": "2026-12-26",
   "sources": [
    "tal-hausse",
    "tal-avis",
    "tal-pourcentages"
   ]
  },
  {
   "id": "assurance-habitation",
   "nom": "Assurance habitation",
   "ligne": 0,
   "x": 263,
   "y": 720,
   "cote": "h"
  },
  {
   "id": "demenager",
   "nom": "Déménager",
   "ligne": 0,
   "x": 430,
   "y": 720,
   "cote": "h",
   "motsCles": "déménagement"
  },
  {
   "id": "mise-de-fonds",
   "nom": "Mise de fonds",
   "ligne": 1,
   "x": 330,
   "y": 110,
   "cote": "h",
   "motsCles": "maison condo achat acheter comptant",
   "question": "Combien faut-il au départ ?",
   "definition": "La part du prix payée par l’acheteur lui-même. Le reste est emprunté.",
   "points": [
    "Au moins 5 % du prix jusqu’à 500 000 $.",
    "De 500 000 $ à 1,5 million : 5 % des premiers 500 000 $, puis 10 % du reste.",
    "À partir de 1,5 million : 20 %."
   ],
   "verifie": "2026-12-26",
   "sources": [
    "mise-de-fonds"
   ]
  },
  {
   "id": "hypotheque",
   "nom": "Hypothèque",
   "ligne": 1,
   "x": 508,
   "y": 110,
   "cote": "h",
   "motsCles": "maison condo prêt taux achat acheter",
   "question": "Fixe ou variable ?",
   "definition": "Le prêt qui finance l’achat d’une propriété.",
   "points": [
    "Un taux variable peut monter ou baisser pendant le terme. Un taux fixe reste le même.",
    "Avec une mise de fonds de moins de 20 %, il faut en général payer une assurance prêt hypothécaire."
   ],
   "verifie": "2026-12-26",
   "sources": [
    "choisir-hypotheque",
    "mise-de-fonds"
   ]
  },
  {
   "id": "inspection",
   "nom": "Inspection",
   "ligne": 1,
   "x": 687,
   "y": 110,
   "cote": "h",
   "motsCles": "maison inspecteur préachat certificat rbq registre fissure rapport défaut",
   "question": "À qui confier l’inspection avant l’achat ?",
   "definition": "À un inspecteur en bâtiments d’habitation, avant de passer chez le notaire. La Régie du bâtiment du Québec tient un registre de ceux qui sont certifiés.",
   "points": [
    "Le certificat sera obligatoire à compter du 1er octobre 2027. D’ici là, tous les inspecteurs n’en ont pas : on peut vérifier dans le registre.",
    "Un inspecteur certifié doit suivre la norme québécoise BNQ 3009-500. Les acheteurs peuvent aussi la consulter pour comprendre ce qu’une inspection couvre, et ses limites.",
    "Si le service reçu d’un inspecteur certifié ne convient pas, on peut porter plainte à la Régie."
   ],
   "reperes": {
    "preuves": "Le rapport d’inspection. Il peut servir si un défaut apparaît après l’achat.",
    "delai": null,
    "contact": "La Régie du bâtiment du Québec.",
    "cout": null
   },
   "verifie": "2026-12-26",
   "sources": [
    "rbq-inspection",
    "rbq-certificat",
    "bnq-norme"
   ]
  },
  {
   "id": "notaire",
   "nom": "Notaire",
   "ligne": 1,
   "x": 865,
   "y": 110,
   "cote": "h",
   "motsCles": "maison achat acte"
  },
  {
   "id": "copropriete",
   "nom": "Copropriété",
   "ligne": 1,
   "x": 1000,
   "y": 212,
   "cote": "d",
   "motsCles": "condo"
  },
  {
   "id": "taxes-municipales",
   "nom": "Taxes municipales",
   "ligne": 1,
   "x": 1000,
   "y": 390,
   "cote": "d",
   "motsCles": "impôt foncier"
  },
  {
   "id": "tribunal-du-logement",
   "nom": "Tribunal du logement",
   "ligne": 2,
   "x": 330,
   "y": 590,
   "cote": "d",
   "motsCles": "TAL régie plainte"
  },
  {
   "id": "reparations",
   "nom": "Réparations",
   "ligne": 2,
   "x": 330,
   "y": 436,
   "cote": "d",
   "motsCles": "propriétaire fuite dégât travaux",
   "question": "Qui doit réparer ?",
   "definition": "Le propriétaire fait toutes les réparations nécessaires, sauf celles qui reviennent au locataire.",
   "points": [
    "S’il néglige une réparation urgente et nécessaire, comme une fuite grave, le locataire peut la faire faire à certaines conditions."
   ],
   "verifie": "2026-12-26",
   "sources": [
    "obligations-locateur",
    "reparations"
   ]
  },
  {
   "id": "salubrite",
   "nom": "Salubrité",
   "ligne": 2,
   "x": 407,
   "y": 313,
   "cote": "d",
   "motsCles": "moisissure humidité insalubre coquerelles",
   "question": "Mon logement peut-il me rendre malade ?",
   "definition": "Le propriétaire doit livrer un logement en bon état, habitable et propre, puis le maintenir habitable.",
   "points": [
    "Les moisissures naissent d’un excès d’eau ou d’humidité.",
    "Réparer et assécher en 24 à 48 heures aide à les éviter."
   ],
   "verifie": "2026-12-26",
   "sources": [
    "obligations-locateur",
    "moisissures"
   ]
  },
  {
   "id": "reprise-et-eviction",
   "nom": "Reprise et éviction",
   "ligne": 2,
   "x": 551,
   "y": 290,
   "cote": "h",
   "motsCles": "expulsion rénoviction moratoire indemnité déménagement 65 ans avis propriétaire",
   "question": "Mon propriétaire peut-il reprendre mon logement ?",
   "definition": "Oui, dans certains cas. Reprendre un logement, c’est vouloir s’y loger ou y loger certains proches. Évincer, c’est vouloir le subdiviser, l’agrandir ou en changer l’usage. Il faut un avis écrit dans les deux cas.",
   "points": [
    "Pour un bail de plus de 6 mois, l’avis est donné au moins 6 mois avant la fin du bail.",
    "Si le locataire refuse ou ne répond pas, le propriétaire doit s’adresser au Tribunal et prouver que son projet est réel.",
    "Les évictions pour subdiviser, agrandir ou changer l’usage d’un logement sont interdites jusqu’au 6 juin 2029, sauf exceptions prévues par la loi.",
    "Quand une éviction est permise, la loi prévoit des frais raisonnables de déménagement et un mois de loyer par année de location, avec un minimum de 3 mois et un maximum de 24.",
    "Certains locataires de 65 ans ou plus ont une protection supplémentaire."
   ],
   "reperes": {
    "preuves": "L’avis, la date où vous l’avez reçu et une copie de votre réponse écrite.",
    "delai": "Un mois après avoir reçu l’avis pour répondre. Ne pas répondre compte comme un refus de partir.",
    "contact": "Le Tribunal administratif du logement : 1 800 683-2245.",
    "cout": null
   },
   "verifie": "2026-12-26",
   "sources": [
    "tal-reprise",
    "tal-eviction"
   ]
  },
  {
   "id": "discrimination",
   "nom": "Discrimination",
   "ligne": 2,
   "x": 706,
   "y": 290,
   "cote": "h"
  },
  {
   "id": "comites-logement",
   "nom": "Comités logement",
   "ligne": 2,
   "x": 860,
   "y": 290,
   "cote": "h"
  },
  {
   "id": "hlm",
   "nom": "HLM",
   "ligne": 3,
   "x": 580,
   "y": 880,
   "cote": "d",
   "motsCles": "loyer modique subventionné office",
   "question": "Combien paie-t-on ?",
   "definition": "Des logements à loyer modique pour des ménages à faible revenu.",
   "points": [
    "Le loyer correspond à 25 % du revenu."
   ],
   "verifie": "2026-12-26",
   "sources": [
    "aides-logement"
   ]
  },
  {
   "id": "cooperatives",
   "nom": "Coopératives",
   "ligne": 3,
   "x": 580,
   "y": 693,
   "cote": "d",
   "motsCles": "coop"
  },
  {
   "id": "supplement-au-loyer",
   "nom": "Supplément au loyer",
   "ligne": 3,
   "x": 640,
   "y": 530,
   "cote": "d",
   "motsCles": "PSL subventionné",
   "question": "Peut-on payer moins ailleurs qu’en HLM ?",
   "definition": "Un programme qui permet à des ménages à faible revenu d’habiter un logement privé ou une coopérative, avec un loyer semblable à celui d’un HLM.",
   "points": [],
   "verifie": "2026-12-26",
   "sources": [
    "aides-logement"
   ]
  },
  {
   "id": "allocation-logement",
   "nom": "Allocation-logement",
   "ligne": 3,
   "x": 815,
   "y": 500,
   "cote": "h",
   "motsCles": "aide loyer faible revenu",
   "question": "Mon loyer prend trop de place. Quelle aide ?",
   "definition": "Une aide financière pour des ménages à faible revenu qui consacrent une part trop importante de leur budget au logement.",
   "points": [],
   "verifie": "2026-12-26",
   "sources": [
    "aides-logement"
   ]
  },
  {
   "id": "habitation-des-aines",
   "nom": "Habitation des aînés",
   "ligne": 3,
   "x": 1003,
   "y": 500,
   "cote": "h",
   "motsCles": "résidence RPA personnes âgées parent",
   "question": "Qu’est-ce qu’une résidence privée pour aînés ?",
   "definition": "Un immeuble locatif destiné surtout aux 65 ans et plus, avec des services comme les repas, l’entretien ou les soins infirmiers.",
   "points": [
    "La résidence doit détenir un certificat de conformité.",
    "Un registre public permet de vérifier si elle est certifiée."
   ],
   "verifie": "2026-12-26",
   "sources": [
    "rpa"
   ]
  },
  {
   "id": "itinerance",
   "nom": "Itinérance",
   "ligne": 3,
   "x": 1190,
   "y": 500,
   "cote": "h",
   "motsCles": "sans-abri refuge",
   "question": "Que fait l’État ?",
   "definition": "Un plan d’action réunit 23 ministères et organismes pour prévenir l’itinérance et accompagner les personnes vers un logement stable.",
   "points": [
    "Il combine un logement abordable, des services d’accompagnement et des soins adaptés."
   ],
   "verifie": "2026-12-26",
   "sources": [
    "itinerance"
   ]
  },
  {
   "id": "urbanisme-et-zonage",
   "nom": "Urbanisme et zonage",
   "ligne": 4,
   "x": 1170,
   "y": 110,
   "cote": "h"
  },
  {
   "id": "permis",
   "nom": "Permis",
   "ligne": 4,
   "x": 1351,
   "y": 110,
   "cote": "h"
  },
  {
   "id": "promoteurs",
   "nom": "Promoteurs",
   "ligne": 4,
   "x": 1514,
   "y": 154,
   "cote": "g"
  },
  {
   "id": "construction",
   "nom": "Construction",
   "ligne": 4,
   "x": 1560,
   "y": 317,
   "cote": "g",
   "motsCles": "chantier charpentier métier",
   "question": "Quels métiers bâtissent les logements ?",
   "definition": "Plusieurs corps de métier se partagent un chantier. Le charpentier-menuisier peut se former par un diplôme d’études professionnelles (DEP).",
   "points": [
    "En charpenterie-menuiserie, le salaire horaire médian est de 38 $ (moyenne de 2023 à 2025)."
   ],
   "verifie": "2026-12-26",
   "sources": [
    "charpentier"
   ]
  },
  {
   "id": "renover-et-adapter",
   "nom": "Rénover et adapter",
   "ligne": 4,
   "x": 1560,
   "y": 499,
   "cote": "g",
   "motsCles": "handicap rénovation subvention PAD salle de bain",
   "question": "Peut-on être aidé pour adapter son domicile ?",
   "definition": "Le Programme d’adaptation de domicile aide à payer des travaux pour qu’une personne handicapée puisse rester chez elle.",
   "points": [
    "Une option comprend l’accompagnement d’un ergothérapeute.",
    "Une autre permet de choisir des travaux dans une liste établie."
   ],
   "verifie": "2026-12-26",
   "sources": [
    "adaptation"
   ]
  },
  {
   "id": "efficacite-energetique",
   "nom": "Efficacité énergétique",
   "ligne": 4,
   "x": 1560,
   "y": 680,
   "cote": "g",
   "motsCles": "rénoclimat thermopompe isolation chauffage facture fenêtres subvention logisvert courant d’air",
   "question": "Par où commencer pour réduire la facture de chauffage ?",
   "definition": "Par une évaluation de la maison, avant les travaux. Le programme Rénoclimat envoie un conseiller, qui repère les fuites d’air et dresse la liste des travaux utiles. Une aide financière existe ensuite pour certains travaux.",
   "points": [
    "Les travaux commencés avant la première évaluation ne donnent droit à aucune aide de Rénoclimat.",
    "L’aide de Rénoclimat vise l’isolation, l’étanchéité, les portes et fenêtres et certains systèmes mécaniques. Une maison mobile peut être admissible si elle repose sur des fondations permanentes.",
    "Rénoclimat ne finance pas les thermopompes. Pour elles, l’aide vient du programme LogisVert d’Hydro-Québec."
   ],
   "reperes": {
    "preuves": null,
    "delai": "Aucun délai n’est imposé pour faire les travaux. Si votre maison a déjà été évaluée selon les anciennes modalités, l’évaluation après travaux doit être obtenue d’ici le 31 mars 2027.",
    "contact": "Le service à la clientèle de Rénoclimat.",
    "cout": "150 $ plus taxes pour la première évaluation, remboursables lors du versement de l’aide."
   },
   "verifie": "2026-12-26",
   "sources": [
    "renoclimat-apercu",
    "renoclimat-conditions",
    "renoclimat-evaluation"
   ]
  },
  {
   "id": "penurie-de-logements",
   "nom": "Pénurie de logements",
   "ligne": 5,
   "x": 770,
   "y": 880,
   "cote": "h"
  },
  {
   "id": "abordabilite",
   "nom": "Abordabilité",
   "ligne": 5,
   "x": 995,
   "y": 880,
   "cote": "h"
  },
  {
   "id": "financiarisation",
   "nom": "Financiarisation",
   "ligne": 5,
   "x": 1220,
   "y": 880,
   "cote": "h"
  },
  {
   "id": "location-a-court-terme",
   "nom": "Location à court terme",
   "ligne": 5,
   "x": 1370,
   "y": 740,
   "cote": "d",
   "motsCles": "Airbnb"
  },
  {
   "id": "densite",
   "nom": "Densité",
   "ligne": 5,
   "x": 1370,
   "y": 515,
   "cote": "d"
  },
  {
   "id": "climat-et-inondations",
   "nom": "Climat et inondations",
   "ligne": 5,
   "x": 1370,
   "y": 290,
   "cote": "d"
  }
 ],
 "liens": [
  [
   "hausse-de-loyer",
   "tribunal-du-logement"
  ],
  [
   "bail",
   "tribunal-du-logement"
  ],
  [
   "abordabilite",
   "hausse-de-loyer"
  ],
  [
   "penurie-de-logements",
   "chercher-un-logement"
  ],
  [
   "hlm",
   "demenager"
  ],
  [
   "habitation-des-aines",
   "renover-et-adapter"
  ],
  [
   "urbanisme-et-zonage",
   "densite"
  ],
  [
   "promoteurs",
   "copropriete"
  ],
  [
   "reprise-et-eviction",
   "financiarisation"
  ],
  [
   "inspection",
   "construction"
  ],
  [
   "itinerance",
   "abordabilite"
  ],
  [
   "allocation-logement",
   "bail"
  ],
  [
   "discrimination",
   "chercher-un-logement"
  ]
 ]
};
