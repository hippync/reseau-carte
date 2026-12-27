(window.RESEAU ??= {}).sante = {
 "nom": "Santé",
 "statut": "en-ligne",
 "resume": "Soins, santé mentale, droits, accès.",
 "lignes": [
  {
   "nom": "Ma santé",
   "couleur": "#00A79D",
   "trace": [
    [
     250,
     900
    ],
    [
     250,
     170
    ],
    [
     330,
     90
    ],
    [
     600,
     90
    ]
   ],
   "encre": "#00736C",
   "borne": [
    250,
    966
   ],
   "question": "Comment prendre soin de soi et connaître ses droits ?",
   "resume": "Tout ce qui se passe avant une consultation : prévenir, dépister, demander conseil, prouver son identité, consulter son dossier et faire respecter ses droits."
  },
  {
   "nom": "Première ligne",
   "couleur": "#2F7DE1",
   "trace": [
    [
     700,
     490
    ],
    [
     700,
     630
    ],
    [
     630,
     700
    ],
    [
     470,
     700
    ],
    [
     400,
     770
    ],
    [
     400,
     850
    ],
    [
     470,
     920
    ],
    [
     720,
     920
    ]
   ],
   "encre": "#1D5BB0",
   "borne": [
    800,
    920
   ],
   "question": "Qui consulter en premier et comment y avoir accès ?",
   "resume": "La première ligne est la porte d’entrée du réseau, pour le corps comme pour l’esprit. Elle règle la plupart des besoins courants et dirige vers des services spécialisés quand il le faut."
  },
  {
   "nom": "Hôpital et spécialités",
   "couleur": "#E0457B",
   "trace": [
    [
     1490,
     450
    ],
    [
     1030,
     450
    ],
    [
     960,
     520
    ],
    [
     960,
     610
    ],
    [
     1030,
     680
    ],
    [
     1230,
     680
    ]
   ],
   "encre": "#B3265A",
   "borne": [
    1090,
    370
   ],
   "question": "Comment fonctionne la prise en charge spécialisée ?",
   "resume": "Quand la première ligne ne suffit pas, l’hôpital et les spécialistes prennent le relais : urgence, psychiatrie, examens, opérations, séjours et formation de la relève."
  },
  {
   "nom": "Soins dans la durée",
   "couleur": "#8A5BD6",
   "trace": [
    [
     540,
     800
    ],
    [
     1330,
     800
    ],
    [
     1380,
     730
    ],
    [
     1380,
     580
    ]
   ],
   "encre": "#6A3FB5",
   "borne": [
    1380,
    530
   ],
   "question": "Comment accompagner une personne au-delà d’une consultation ?",
   "resume": "Certains besoins durent des mois ou des années. Cette ligne suit l’accompagnement : santé mentale, domicile, réadaptation, hébergement, soutien social et fin de vie."
  },
  {
   "nom": "Organisation et argent",
   "couleur": "#E5A50A",
   "trace": [
    [
     1010,
     180
    ],
    [
     460,
     180
    ],
    [
     390,
     250
    ],
    [
     390,
     310
    ],
    [
     450,
     370
    ],
    [
     860,
     370
    ]
   ],
   "encre": "#855B00",
   "borne": [
    1092,
    180
   ],
   "question": "Qui organise, finance et administre le système ?",
   "resume": "Derrière chaque rendez-vous, il y a des décideurs, des gestionnaires, un assureur public et des impôts. Cette ligne montre qui décide, qui gère et qui paie."
  },
  {
   "nom": "Grands enjeux",
   "couleur": "#F26B38",
   "trace": [
    [
     1240,
     920
    ],
    [
     1550,
     920
    ],
    [
     1580,
     850
    ],
    [
     1580,
     300
    ],
    [
     1550,
     230
    ],
    [
     1240,
     230
    ]
   ],
   "encre": "#B0410F",
   "borne": [
    1120,
    920
   ],
   "question": "Qu’est-ce qui transforme le système de santé ?",
   "resume": "Vieillissement, personnel, attente, données, médicaments, inégalités : six forces qui touchent toutes les autres lignes et expliquent une bonne partie des débats actuels."
  }
 ],
 "stations": [
  {
   "id": "prevention",
   "nom": "Prévention",
   "ligne": 0,
   "x": 250,
   "y": 900,
   "cote": "g",
   "question": "Que peut-on faire avant de tomber malade ?",
   "definition": "Tout ce qui réduit le risque de tomber malade ou d’aller moins bien : habitudes de vie, liens sociaux, sécurité et milieux de vie sains.",
   "motsCles": "Habitudes de vie, sommeil, activité physique, tabac, santé publique, bien-être",
   "verifie": "2026-12-25",
   "sources": [
    {
     "titre": "La santé publique au Québec",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/systeme-et-services-de-sante/sante-publique-quebec/a-propos-sante-publique-quebec",
     "relue": true
    },
    {
     "titre": "Conseils et prévention",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/conseils-et-prevention",
     "relue": true
    },
    {
     "titre": "S’informer sur la santé mentale",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/sante-mentale/s-informer-sur-sante-mentale-et-troubles-mentaux",
     "relue": true
    }
   ]
  },
  {
   "id": "depistage",
   "nom": "Dépistage et vaccins",
   "ligne": 0,
   "x": 250,
   "y": 800,
   "cote": "g",
   "question": "Quels examens et quels vaccins existent quand on se sent bien ?",
   "definition": "Des tests et des vaccins proposés à des groupes précis de la population, même sans symptôme.",
   "motsCles": "Mammographie, test VPH, cancer colorectal, grippe, COVID, ITSS, rendez-vous, Clic Santé",
   "verifie": "2026-12-25",
   "sources": [
    {
     "titre": "Dépistage et offre de tests",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/conseils-et-prevention/depistage-et-offre-de-tests-de-porteur",
     "relue": true
    },
    {
     "titre": "Programme de dépistage du cancer du sein",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/conseils-et-prevention/depistage-et-offre-de-tests-de-porteur/programme-quebecois-de-depistage-du-cancer-du-sein",
     "relue": true
    },
    {
     "titre": "Vaccination",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/conseils-et-prevention/vaccination",
     "relue": true
    },
    {
     "titre": "Points de service locaux",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/systeme-et-services-de-sante/organisation-des-services/point-service-local",
     "relue": true
    }
   ]
  },
  {
   "id": "info-811",
   "nom": "811, santé et social",
   "ligne": 0,
   "x": 250,
   "y": 700,
   "cote": "g",
   "question": "À qui parler quand on ne sait pas où aller ?",
   "definition": "Une ligne téléphonique gratuite et confidentielle qui offre trois services différents selon l’option choisie.",
   "motsCles": "Appeler, infirmière, téléphone, conseil, Info-Santé, Info-Social, détresse, suicide, option 1, option 2, option 3, GAP, 211, 311, 511",
   "verifie": "2026-12-27",
   "sources": [
    {
     "titre": "Info-Santé 811",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/trouver-une-ressource/info-sante-811",
     "relue": true
    },
    {
     "titre": "Info-Social 811",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/trouver-une-ressource/info-social-811",
     "relue": true
    },
    {
     "titre": "Guichet d’accès à la première ligne",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/trouver-une-ressource/guichet-acces-premiere-ligne",
     "relue": true
    },
    {
     "titre": "811 en ligne",
     "organisme": "Santé Québec",
     "url": "https://811.sante.quebec/",
     "relue": true
    },
    {
     "titre": "Ressources d’aide par besoin",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/sante-mentale/trouver-aide-et-soutien-en-sante-mentale/trouver-ressource-aide-et-soutien-en-sante-mentale/ressources-aide-et-soutien-sante-mentale-par-besoin",
     "relue": true
    },
    {
     "titre": "Trouver une ressource en santé",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/trouver-une-ressource",
     "relue": true
    },
    {
     "titre": "Quand et comment utiliser le 911",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/securite-situations-urgence/urgence-9-1-1/quand-et-comment-utiliser-le-911-au-quebec",
     "relue": true
    },
    {
     "titre": "Rendez-vous santé Québec",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/trouver-une-ressource/medecin-de-famille-prendre-rendez-vous-en-ligne",
     "relue": true
    }
   ],
   "orientation": true,
   "points": [
    "Option 1 : une question de santé. Une infirmière ou un infirmier répond.",
    "Option 2 : une détresse, un conflit, une inquiétude pour un proche.",
    "Option 3 : pas de médecin de famille, et besoin d’un rendez-vous.",
    "Danger immédiat : raccrochez et composez le 911."
   ],
   "reperes": {
    "preuves": "Votre numéro d’assurance maladie, si vous acceptez de le donner.",
    "delai": "Options 1 et 2 : jour et nuit, toute l’année. Option 3 : de 8 h à 20 h en semaine, de 8 h à 16 h la fin de semaine et les jours fériés.",
    "contact": "Le 811, avec un téléphone du Québec.",
    "cout": "Gratuit et confidentiel."
   }
  },
  {
   "id": "carte-soleil",
   "nom": "Carte d’assurance maladie",
   "ligne": 0,
   "x": 250,
   "y": 280,
   "cote": "g",
   "question": "À quoi donne droit la carte soleil ?",
   "definition": "La preuve que vous êtes couvert par le régime public d’assurance maladie, administré par la RAMQ.",
   "motsCles": "RAMQ, inscription, renouvellement, nouvel arrivant, délai de carence, NAM, carte perdue, carte volée, carte expirée, remboursement, services couverts, voyage",
   "verifie": "2026-12-27",
   "sources": [
    {
     "titre": "Assurance maladie : espace citoyens",
     "organisme": "RAMQ",
     "url": "https://www.ramq.gouv.qc.ca/fr/citoyens",
     "relue": false
    },
    {
     "titre": "Conditions d’admissibilité (page en anglais)",
     "organisme": "RAMQ",
     "url": "https://www.ramq.gouv.qc.ca/en/citizens/health-insurance/know-eligibility-conditions",
     "relue": false
    },
    {
     "titre": "Régimes d’assurance maladie et médicaments",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/systeme-et-services-de-sante/regimes-dassurance/assurance-maladie-assurance-medicaments",
     "relue": true
    },
    {
     "titre": "S’installer et s’intégrer au Québec",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/immigration/installer-integrer",
     "relue": true
    },
    {
     "titre": "Assurance maladie et absence du Québec",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/systeme-et-services-de-sante/sejours-hors-du-quebec",
     "relue": true
    },
    {
     "titre": "Rendez-vous santé Québec",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/trouver-une-ressource/medecin-de-famille-prendre-rendez-vous-en-ligne",
     "relue": true
    },
    {
     "titre": "Renouveler sa carte (page en anglais)",
     "organisme": "RAMQ",
     "url": "https://www.ramq.gouv.qc.ca/en/citizens/health-insurance/renew-card",
     "relue": false
    },
    {
     "titre": "Remplacer ou corriger sa carte (page en anglais)",
     "organisme": "RAMQ",
     "url": "https://www.ramq.gouv.qc.ca/en/citizens/health-insurance/replace-correct-card",
     "relue": false
    },
    {
     "titre": "Tarifs de l’assurance médicaments, juillet 2026",
     "organisme": "RAMQ, sur Québec.ca",
     "url": "https://www.quebec.ca/nouvelles/actualites/details/ajustement-des-tarifs-pour-les-personnes-couvertes-par-le-regime-public-dassurance-medicaments-71515",
     "relue": true
    },
    {
     "titre": "Services couverts",
     "organisme": "RAMQ",
     "url": "https://www.ramq.gouv.qc.ca/fr/citoyens/assurance-maladie/connaitre-services-couverts",
     "relue": false
    },
    {
     "titre": "Régime canadien de soins dentaires",
     "organisme": "Gouvernement du Canada",
     "url": "https://www.canada.ca/fr/services/prestations/dentaire/regime-soins-dentaires.html",
     "relue": false
    }
   ],
   "points": [
    "Présentez-la à chaque visite : les services couverts ne vous coûtent rien.",
    "Votre carte expire ? Un avis arrive environ trois mois avant. Répondez vite.",
    "Vous arrivez au Québec ? Inscrivez-vous dès l’arrivée, et prévoyez une assurance privée.",
    "Ne la prêtez jamais : chaque personne a la sienne."
   ],
   "reperes": {
    "preuves": "La carte, l’avis de renouvellement et les reçus de soins payés.",
    "delai": "Nouvel arrivant : une attente qui peut aller jusqu’à trois mois. Absence : être au Québec au moins 183 jours par année.",
    "contact": "La RAMQ, au 1 800 561‑9749.",
    "cout": "Les services couverts sont gratuits. Remplacer une carte perdue peut entraîner des frais."
   }
  },
  {
   "id": "dossier",
   "nom": "Dossier de santé",
   "ligne": 0,
   "x": 400,
   "y": 90,
   "cote": "h",
   "question": "Où sont vos résultats, et qui peut les voir ?",
   "definition": "L’ensemble des renseignements sur votre santé : notes, résultats, médicaments, images, services reçus.",
   "motsCles": "Carnet santé, résultats, DSN, DSQ, Votre Santé, confidentialité, prise de sang",
   "verifie": "2026-12-25",
   "sources": [
    {
     "titre": "Carnet santé Québec",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/vos-informations-de-sante/carnet-sante-quebec",
     "relue": true
    },
    {
     "titre": "Dossier santé Québec",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/vos-informations-de-sante/dossier-sante-quebec",
     "relue": true
    },
    {
     "titre": "Loi sur les renseignements de santé",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/vos-informations-de-sante/loi-renseignements-sante-services-sociaux",
     "relue": true
    },
    {
     "titre": "Transformation numérique",
     "organisme": "Santé Québec",
     "url": "https://sante.quebec/a-propos/transformation-numerique/",
     "relue": true
    }
   ]
  },
  {
   "id": "droits",
   "nom": "Droits et consentement",
   "ligne": 0,
   "x": 600,
   "y": 90,
   "cote": "h",
   "question": "Que pouvez-vous demander, refuser ou contester ?",
   "definition": "Les règles qui protègent toute personne qui reçoit des soins : être informée, décider, être respectée et pouvoir se plaindre.",
   "motsCles": "Plainte, refus, consentement, confidentialité, commissaire, Protecteur du citoyen, anglais, deuxième avis",
   "verifie": "2026-12-25",
   "sources": [
    {
     "titre": "Régime d’examen des plaintes",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/systeme-et-services-de-sante/droits-recours-et-plaintes/regime-d-examen-des-plaintes",
     "relue": true
    },
    {
     "titre": "Faire une plainte",
     "organisme": "Santé Québec",
     "url": "https://sante.quebec/a-propos/faire-une-plainte/",
     "relue": true
    },
    {
     "titre": "Plaintes en santé et services sociaux",
     "organisme": "Protecteur du citoyen",
     "url": "https://protecteurducitoyen.qc.ca/fr/porter-plainte/sante-services-sociaux",
     "relue": true
    },
    {
     "titre": "Loi sur la protection des personnes dont l’état mental présente un danger",
     "organisme": "LégisQuébec",
     "url": "https://www.legisquebec.gouv.qc.ca/fr/document/lc/P-38.001",
     "relue": false
    },
    {
     "titre": "Services aux personnes d’expression anglaise",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/systeme-et-services-de-sante/droits-recours-et-plaintes/services-population-expression-anglaise",
     "relue": true
    }
   ],
   "orientation": true
  },
  {
   "id": "medecin",
   "nom": "Médecin de famille",
   "ligne": 1,
   "x": 700,
   "y": 490,
   "cote": "d",
   "question": "À quoi sert un suivi, et comment trouver quelqu’un ?",
   "definition": "Le médecin qui vous suit dans le temps, pour l’ensemble de votre santé.",
   "motsCles": "GAMF, omnipraticien, inscription, liste d’attente, rendez-vous, suivi",
   "verifie": "2026-12-25",
   "sources": [
    {
     "titre": "Guichet d’accès à un médecin de famille",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/trouver-une-ressource/guichet-acces-medecin-famille",
     "relue": true
    },
    {
     "titre": "Partenaires du système de santé",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/systeme-et-services-de-sante/organisation-des-services/systeme-quebecois-de-sante-et-de-services-sociaux/partenaires-sante-services-sociaux-quebec",
     "relue": true
    },
    {
     "titre": "Carnet santé Québec",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/vos-informations-de-sante/carnet-sante-quebec",
     "relue": true
    }
   ]
  },
  {
   "id": "gmf",
   "nom": "GMF et cliniques",
   "ligne": 1,
   "x": 700,
   "y": 590,
   "cote": "d",
   "question": "En quoi un GMF diffère-t-il d’une clinique ordinaire ?",
   "definition": "Un groupe de médecine de famille réunit des médecins et d’autres professionnels qui se partagent le suivi des patients inscrits.",
   "motsCles": "Clinique, sans rendez-vous, équipe, GMF-U, GMF-A, GMF-R, super-clinique",
   "verifie": "2026-12-25",
   "sources": [
    {
     "titre": "GMF, GMF-U et super-cliniques",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/systeme-et-services-de-sante/organisation-des-services/gmf-gmf-u-et-super-clinique",
     "relue": true
    },
    {
     "titre": "Partenaires du système de santé",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/systeme-et-services-de-sante/organisation-des-services/systeme-quebecois-de-sante-et-de-services-sociaux/partenaires-sante-services-sociaux-quebec",
     "relue": true
    }
   ]
  },
  {
   "id": "gap",
   "nom": "GAP",
   "ligne": 1,
   "x": 480,
   "y": 700,
   "cote": "h",
   "question": "Que faire quand on n’a pas de médecin de famille ?",
   "definition": "Le Guichet d’accès à la première ligne aide les personnes sans médecin de famille ni IPS à trouver le bon service.",
   "motsCles": "Sans médecin, orphelin, 811 option 3, rendez-vous, guichet",
   "verifie": "2026-12-25",
   "sources": [
    {
     "titre": "Guichet d’accès à la première ligne",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/trouver-une-ressource/guichet-acces-premiere-ligne",
     "relue": true
    },
    {
     "titre": "Info-Santé 811",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/trouver-une-ressource/info-sante-811",
     "relue": true
    },
    {
     "titre": "Trouver de l’aide en santé mentale",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/sante-mentale/trouver-aide-et-soutien-en-sante-mentale",
     "relue": true
    }
   ],
   "orientation": true
  },
  {
   "id": "ips",
   "nom": "IPS",
   "ligne": 1,
   "x": 400,
   "y": 820,
   "cote": "d",
   "question": "Qu’est-ce qu’une infirmière praticienne spécialisée peut faire ?",
   "definition": "Une infirmière ou un infirmier avec une formation universitaire avancée, qui peut diagnostiquer, prescrire et suivre des patients.",
   "motsCles": "Infirmière praticienne, superinfirmière, prescription, IPSPL, clinique IPS",
   "verifie": "2026-12-25",
   "sources": [
    {
     "titre": "Services offerts par les IPS",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/systeme-et-services-de-sante/organisation-des-services/infirmieres-praticiennes-specialisees/services-offerts-par-les-infirmieres-praticiennes-specialisees",
     "relue": true
    },
    {
     "titre": "Guichet d’accès à un médecin de famille",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/trouver-une-ressource/guichet-acces-medecin-famille",
     "relue": true
    }
   ]
  },
  {
   "id": "pharmaciens",
   "nom": "Pharmaciens",
   "ligne": 1,
   "x": 540,
   "y": 920,
   "cote": "b",
   "question": "Que peut-on régler directement à la pharmacie ?",
   "definition": "Des spécialistes du médicament, accessibles près de chez vous, qui peuvent aussi évaluer et traiter certains problèmes.",
   "points": [
    "Infection urinaire, conjonctivite, feu sauvage : le pharmacien peut souvent évaluer et prescrire.",
    "Plus de renouvellements ? Il peut prolonger l’ordonnance pour éviter un arrêt.",
    "Appelez avant d’y aller : tous les services ne sont pas encore offerts partout.",
    "N’arrêtez pas un médicament sans lui en parler."
   ],
   "motsCles": "Pharmacie, ordonnance, prescrire, renouvellement, vaccin, infection urinaire, conjonctivite, contraception, pilule du lendemain, loi 67, effet indésirable, médicament, générique",
   "verifie": "2026-12-27",
   "sources": [
    {
     "titre": "Services des pharmaciens",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/systeme-et-services-de-sante/organisation-des-services/pharmaciens",
     "relue": true
    },
    {
     "titre": "Partenaires du système de santé",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/systeme-et-services-de-sante/organisation-des-services/systeme-quebecois-de-sante-et-de-services-sociaux/partenaires-sante-services-sociaux-quebec",
     "relue": true
    },
    {
     "titre": "Le rôle du pharmacien",
     "organisme": "Ordre des pharmaciens du Québec",
     "url": "https://www.opq.org/protection-du-public/votre-pharmacien-et-vous/role-du-pharmacien/",
     "relue": true
    },
    {
     "titre": "Des services mieux adaptés aux besoins de la population",
     "organisme": "Ordre des pharmaciens du Québec",
     "url": "https://www.opq.org/presse/soins-et-services-pharm-encore-mieux-adaptes-aux-besoins-de-la-population/",
     "relue": true
    },
    {
     "titre": "Tarifs de l’assurance médicaments, juillet 2026",
     "organisme": "RAMQ, sur Québec.ca",
     "url": "https://www.quebec.ca/nouvelles/actualites/details/ajustement-des-tarifs-pour-les-personnes-couvertes-par-le-regime-public-dassurance-medicaments-71515",
     "relue": true
    }
   ],
   "reperes": {
    "preuves": "La liste de tous vos médicaments, avec les vitamines et les produits naturels.",
    "delai": "Appelez avant de manquer de pilules, pas le jour même.",
    "contact": "Votre pharmacie. Si elle est fermée, le 811, option 1.",
    "cout": "La plupart des services sont gratuits. Le médicament se paie selon votre assurance."
   }
  },
  {
   "id": "clsc",
   "nom": "CLSC",
   "ligne": 1,
   "x": 720,
   "y": 920,
   "cote": "b",
   "question": "À quoi sert un CLSC ?",
   "definition": "Le centre local de services communautaires offre des soins et des services sociaux de proximité à la population de son territoire.",
   "motsCles": "Prise de sang, pansement, travailleuse sociale, quartier, sans rendez-vous, Aire ouverte, grossesse",
   "verifie": "2026-12-25",
   "sources": [
    {
     "titre": "CLSC",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/systeme-et-services-de-sante/organisation-des-services/clsc",
     "relue": true
    },
    {
     "titre": "Aire ouverte",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/trouver-une-ressource/aire-ouverte",
     "relue": true
    },
    {
     "titre": "Services de sage-femme",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/systeme-et-services-de-sante/organisation-des-services/services-de-sage-femme",
     "relue": true
    }
   ]
  },
  {
   "id": "urgence",
   "nom": "Urgence et triage",
   "ligne": 2,
   "x": 1490,
   "y": 450,
   "cote": "b",
   "question": "Quand faut-il aller à l’urgence ?",
   "definition": "Le service de l’hôpital qui reçoit les situations graves, physiques ou mentales, qui ne peuvent pas attendre.",
   "motsCles": "911, ambulance, crise, AVC, attente, civière, priorité, danger, fièvre, enfant, hôpital, triage, coût de l’ambulance",
   "verifie": "2026-12-27",
   "sources": [
    {
     "titre": "Quand consulter à l’urgence",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/systeme-et-services-de-sante/organisation-des-services/services-de-sante-et-services-sociaux-de-premiere-ligne/quand-consulter-a-lurgence",
     "relue": true
    },
    {
     "titre": "Quand consulter à l’urgence",
     "organisme": "Santé Québec",
     "url": "https://sante.quebec/aide-et-ressources/quand-consulter-urgence/",
     "relue": true
    },
    {
     "titre": "Situation dans les urgences",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/systeme-et-services-de-sante/organisation-des-services/donnees-systeme-sante-quebecois-services/situation-urgences",
     "relue": true
    },
    {
     "titre": "Coût du transport en ambulance",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/systeme-et-services-de-sante/services-prehospitaliers-urgence/cout-transport-ambulancier",
     "relue": true
    },
    {
     "titre": "Priorité des appels ambulanciers",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/systeme-et-services-de-sante/services-prehospitaliers-urgence/priorite-appels-services-ambulanciers",
     "relue": true
    },
    {
     "titre": "Fièvre chez l’enfant",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/problemes-de-sante/a-z/fievre-chez-enfant",
     "relue": true
    },
    {
     "titre": "Quand et comment utiliser le 911",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/securite-situations-urgence/urgence-9-1-1/quand-et-comment-utiliser-le-911-au-quebec",
     "relue": true
    },
    {
     "titre": "Reconnaître les signes de détresse et prévenir le suicide",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/sante-mentale/s-informer-sur-sante-mentale-et-troubles-mentaux/reconnaitre-signes-detresse-et-prevenir-suicide",
     "relue": true
    }
   ],
   "orientation": true,
   "points": [
    "Une vie est en danger : composez le 911. N’attendez pas de voir si ça passe.",
    "Douleur à la poitrine, difficulté à respirer, visage qui s’affaisse : c’est urgent.",
    "Vous hésitez, sans danger immédiat ? Appelez le 811 avant de partir.",
    "À l’urgence, le plus grave passe en premier, pas le premier arrivé."
   ],
   "reperes": {
    "preuves": "La carte d’assurance maladie, la liste des médicaments et des allergies.",
    "delai": "Aucun délai fixe : l’attente dépend de la gravité et change d’heure en heure.",
    "contact": "Le 911 en cas de danger. Le 811 en cas de doute.",
    "cout": "Ambulance : 125 $, plus 1,75 $ par kilomètre. Plusieurs personnes ne paient pas."
   }
  },
  {
   "id": "specialistes",
   "nom": "Médecins spécialistes",
   "ligne": 2,
   "x": 1290,
   "y": 450,
   "cote": "h",
   "question": "Comment obtient-on un rendez-vous avec un spécialiste ?",
   "definition": "Des médecins formés dans un domaine précis : cœur, peau, os, cerveau, santé mentale et bien d’autres.",
   "motsCles": "Référence, CRDS, dermatologue, psychiatre, orthopédiste, cardiologue, consultation",
   "verifie": "2026-12-25",
   "sources": [
    {
     "titre": "Accès priorisé aux services spécialisés",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/professionnels/acces-priorise-services-specialises",
     "relue": true
    },
    {
     "titre": "Partenaires du système de santé",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/systeme-et-services-de-sante/organisation-des-services/systeme-quebecois-de-sante-et-de-services-sociaux/partenaires-sante-services-sociaux-quebec",
     "relue": true
    },
    {
     "titre": "Étapes pour obtenir des soins en santé mentale",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/sante-mentale/trouver-aide-et-soutien-en-sante-mentale/etapes-pour-obtenir-soins-et-services-en-sante-mentale",
     "relue": true
    }
   ]
  },
  {
   "id": "imagerie",
   "nom": "Imagerie et laboratoires",
   "ligne": 2,
   "x": 1090,
   "y": 450,
   "cote": "h",
   "question": "À quoi servent les examens, et qui les paie ?",
   "definition": "Les prises de sang, radiographies, échographies, scanners et autres examens qui aident à comprendre un problème.",
   "motsCles": "Prise de sang, radiographie, IRM, scan, échographie, résultat, laboratoire, résonance",
   "verifie": "2026-12-25",
   "sources": [
    {
     "titre": "Carnet santé Québec",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/vos-informations-de-sante/carnet-sante-quebec",
     "relue": true
    },
    {
     "titre": "Frais accessoires",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/systeme-et-services-de-sante/regimes-dassurance/frais-accessoires",
     "relue": true
    },
    {
     "titre": "Points de service locaux",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/systeme-et-services-de-sante/organisation-des-services/point-service-local",
     "relue": true
    },
    {
     "titre": "Services couverts",
     "organisme": "RAMQ",
     "url": "https://www.ramq.gouv.qc.ca/fr/citoyens/assurance-maladie/connaitre-services-couverts",
     "relue": false
    }
   ]
  },
  {
   "id": "chirurgie",
   "nom": "Chirurgie",
   "ligne": 2,
   "x": 960,
   "y": 560,
   "cote": "d",
   "question": "Que se passe-t-il entre « il faut opérer » et l’opération ?",
   "definition": "Les interventions faites au bloc opératoire, d’un geste d’une heure à une opération majeure.",
   "motsCles": "Opération, bloc opératoire, genou, hanche, cataracte, anesthésie, liste d’attente",
   "verifie": "2026-12-25",
   "sources": [
    {
     "titre": "Accès aux services spécialisés",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/systeme-et-services-de-sante/organisation-des-services/donnees-systeme-sante-quebecois-services/acces-aux-services-medicaux-specialises",
     "relue": true
    },
    {
     "titre": "Régime d’examen des plaintes",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/systeme-et-services-de-sante/droits-recours-et-plaintes/regime-d-examen-des-plaintes",
     "relue": true
    }
   ]
  },
  {
   "id": "hospitalisation",
   "nom": "Hospitalisation",
   "ligne": 2,
   "x": 1040,
   "y": 680,
   "cote": "hd",
   "question": "Que se passe-t-il quand on doit rester à l’hôpital ?",
   "definition": "Un séjour pour recevoir des soins et une surveillance que l’on ne peut pas avoir autrement.",
   "motsCles": "Séjour, chambre, congé, psychiatrie, accouchement, admission",
   "verifie": "2026-12-25",
   "sources": [
    {
     "titre": "Hospitalisation à domicile",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/systeme-et-services-de-sante/hospitalisation-domicile",
     "relue": true
    },
    {
     "titre": "Missions des établissements",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/systeme-et-services-de-sante/organisation-des-services/systeme-quebecois-de-sante-et-de-services-sociaux/mission-etablissements-sante-services-sociaux-quebec",
     "relue": true
    },
    {
     "titre": "Loi sur la protection des personnes dont l’état mental présente un danger",
     "organisme": "LégisQuébec",
     "url": "https://www.legisquebec.gouv.qc.ca/fr/document/lc/P-38.001",
     "relue": false
    }
   ]
  },
  {
   "id": "recherche",
   "nom": "Recherche et enseignement",
   "ligne": 2,
   "x": 1230,
   "y": 680,
   "cote": "b",
   "question": "Pourquoi y a-t-il des étudiants et des chercheurs à l’hôpital ?",
   "definition": "La mission universitaire du réseau : former la relève et améliorer les soins par la recherche.",
   "motsCles": "CHU, étudiant, résident, essai clinique, étude, université, éthique",
   "verifie": "2026-12-25",
   "sources": [
    {
     "titre": "Centre d’accès pour la recherche",
     "organisme": "Santé Québec",
     "url": "https://sante.quebec/aide-et-ressources/centre-dacces-la-recherche/",
     "relue": true
    },
    {
     "titre": "Structure du système de santé",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/systeme-et-services-de-sante/organisation-des-services/systeme-quebecois-de-sante-et-de-services-sociaux/structure-systeme-sante-services-sociaux-quebec",
     "relue": true
    },
    {
     "titre": "GMF, GMF-U et super-cliniques",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/systeme-et-services-de-sante/organisation-des-services/gmf-gmf-u-et-super-clinique",
     "relue": true
    }
   ]
  },
  {
   "id": "sante-mentale",
   "nom": "Santé mentale",
   "ligne": 3,
   "x": 540,
   "y": 800,
   "cote": "h",
   "question": "Vers qui se tourner quand le moral ne va pas ?",
   "definition": "Les services pour prévenir, traiter et accompagner la détresse et les troubles mentaux, à tout âge.",
   "motsCles": "Anxiété, dépression, psychologue, thérapie, crise, suicide, burnout, dépendance, stress, déprime, Tel-jeunes, Aire ouverte, aider un proche, antidépresseur",
   "verifie": "2026-12-27",
   "sources": [
    {
     "titre": "Étapes pour obtenir des soins en santé mentale",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/sante-mentale/trouver-aide-et-soutien-en-sante-mentale/etapes-pour-obtenir-soins-et-services-en-sante-mentale",
     "relue": true
    },
    {
     "titre": "Ressources d’aide par besoin",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/sante-mentale/trouver-aide-et-soutien-en-sante-mentale/trouver-ressource-aide-et-soutien-en-sante-mentale/ressources-aide-et-soutien-sante-mentale-par-besoin",
     "relue": true
    },
    {
     "titre": "Info-Social 811",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/trouver-une-ressource/info-social-811",
     "relue": true
    },
    {
     "titre": "Trouver de l’aide en santé mentale",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/sante-mentale/trouver-aide-et-soutien-en-sante-mentale",
     "relue": true
    },
    {
     "titre": "À propos des troubles mentaux",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/sante-mentale/s-informer-sur-sante-mentale-et-troubles-mentaux/mieux-comprendre-troubles-mentaux/a-propos-troubles-mentaux",
     "relue": true
    },
    {
     "titre": "Reconnaître les signes de détresse et prévenir le suicide",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/sante-mentale/s-informer-sur-sante-mentale-et-troubles-mentaux/reconnaitre-signes-detresse-et-prevenir-suicide",
     "relue": true
    },
    {
     "titre": "CLSC",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/systeme-et-services-de-sante/organisation-des-services/clsc",
     "relue": true
    },
    {
     "titre": "Aire ouverte",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/trouver-une-ressource/aire-ouverte",
     "relue": true
    }
   ],
   "orientation": true,
   "points": [
    "Vous pensez au suicide ? Quelqu’un répond jour et nuit, aussi par texto au 535353.",
    "Ça ne va pas, sans danger immédiat ? Composez le 811, option 2, jour et nuit.",
    "Vous pouvez aussi aller au CLSC, sans référence d’un médecin.",
    "Demander de l’aide tôt donne de meilleures chances d’aller mieux."
   ],
   "reperes": {
    "preuves": "Vos notes : depuis quand, ce qui change, vos médicaments.",
    "delai": "N’attendez pas d’être incapable de faire vos activités habituelles.",
    "contact": "Le 811, option 2, votre CLSC ou votre médecin.",
    "cout": "Gratuit dans le réseau public. Au privé, la personne paie."
   }
  },
  {
   "id": "domicile",
   "nom": "Soins à domicile",
   "ligne": 3,
   "x": 720,
   "y": 800,
   "cote": "h",
   "question": "Quelle aide peut-on recevoir pour rester chez soi ?",
   "definition": "Des soins et de l’aide au quotidien, donnés à la maison à une personne en perte d’autonomie, malade ou en convalescence.",
   "motsCles": "Maintien à domicile, préposé, chèque emploi-service, AAD, aîné, bain, repas",
   "verifie": "2026-12-25",
   "sources": [
    {
     "titre": "Services de soutien à domicile",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/famille-et-soutien-aux-personnes/inaptitude-perte-autonomie/services-soutien-domicile",
     "relue": true
    },
    {
     "titre": "CLSC",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/systeme-et-services-de-sante/organisation-des-services/clsc",
     "relue": true
    }
   ]
  },
  {
   "id": "readaptation",
   "nom": "Réadaptation",
   "ligne": 3,
   "x": 1040,
   "y": 800,
   "cote": "b",
   "question": "Comment retrouve-t-on ses capacités ?",
   "definition": "Les services qui aident à retrouver des capacités perdues, ou à vivre autrement avec une limitation.",
   "motsCles": "Physiothérapie, physio, ergothérapie, orthophonie, dépendance, rétablissement, CNESST, SAAQ",
   "verifie": "2026-12-25",
   "sources": [
    {
     "titre": "Missions des établissements",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/systeme-et-services-de-sante/organisation-des-services/systeme-quebecois-de-sante-et-de-services-sociaux/mission-etablissements-sante-services-sociaux-quebec",
     "relue": true
    },
    {
     "titre": "CLSC",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/systeme-et-services-de-sante/organisation-des-services/clsc",
     "relue": true
    },
    {
     "titre": "Étapes pour obtenir des soins en santé mentale",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/sante-mentale/trouver-aide-et-soutien-en-sante-mentale/etapes-pour-obtenir-soins-et-services-en-sante-mentale",
     "relue": true
    }
   ]
  },
  {
   "id": "hebergement",
   "nom": "CHSLD et hébergement",
   "ligne": 3,
   "x": 1240,
   "y": 800,
   "cote": "h",
   "question": "Où vivre quand rester chez soi n’est plus possible ?",
   "definition": "Des milieux de vie qui offrent un logement, de l’aide et des soins, selon le degré d’autonomie.",
   "motsCles": "CHSLD, RPA, résidence, maison des aînés, RI, placement, coût",
   "verifie": "2026-12-25",
   "sources": [
    {
     "titre": "Missions des établissements",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/systeme-et-services-de-sante/organisation-des-services/systeme-quebecois-de-sante-et-de-services-sociaux/mission-etablissements-sante-services-sociaux-quebec",
     "relue": true
    },
    {
     "titre": "Maisons des aînés et maisons alternatives",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/systeme-et-services-de-sante/organisation-des-services/maisons-aines-et-maisons-alternatives",
     "relue": true
    },
    {
     "titre": "Structure du système de santé",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/systeme-et-services-de-sante/organisation-des-services/systeme-quebecois-de-sante-et-de-services-sociaux/structure-systeme-sante-services-sociaux-quebec",
     "relue": true
    },
    {
     "titre": "Hébergement en établissement public (page en anglais)",
     "organisme": "RAMQ",
     "url": "https://www.ramq.gouv.qc.ca/en/citizens/aid-programs/accommodation-a-public-facility",
     "relue": false
    }
   ]
  },
  {
   "id": "services-sociaux",
   "nom": "Services sociaux",
   "ligne": 3,
   "x": 1380,
   "y": 680,
   "cote": "d",
   "question": "Qui aide quand le problème n’est pas médical ?",
   "definition": "Le soutien offert pour les difficultés familiales, financières, relationnelles ou de logement, et l’appui aux proches.",
   "motsCles": "Travailleur social, proche aidant, DPJ, itinérance, violence, répit, famille, deuil",
   "verifie": "2026-12-25",
   "sources": [
    {
     "titre": "Personnes proches aidantes",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/famille-et-soutien-aux-personnes/personne-proche-aidante",
     "relue": true
    },
    {
     "titre": "Missions des établissements",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/systeme-et-services-de-sante/organisation-des-services/systeme-quebecois-de-sante-et-de-services-sociaux/mission-etablissements-sante-services-sociaux-quebec",
     "relue": true
    },
    {
     "titre": "Info-Social 811",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/trouver-une-ressource/info-social-811",
     "relue": true
    },
    {
     "titre": "Partenaires du système de santé",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/systeme-et-services-de-sante/organisation-des-services/systeme-quebecois-de-sante-et-de-services-sociaux/partenaires-sante-services-sociaux-quebec",
     "relue": true
    }
   ]
  },
  {
   "id": "palliatifs",
   "nom": "Soins palliatifs",
   "ligne": 3,
   "x": 1380,
   "y": 580,
   "cote": "d",
   "question": "Que peut-on offrir quand on ne peut plus guérir ?",
   "definition": "Des soins qui visent le confort et la qualité de vie d’une personne atteinte d’une maladie qui limite sa vie, et de ses proches.",
   "motsCles": "Fin de vie, aide médicale à mourir, AMM, DMA, douleur, confort, deuil",
   "verifie": "2026-12-25",
   "sources": [
    {
     "titre": "Soins palliatifs",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/systeme-et-services-de-sante/soins-de-fin-de-vie/soins-palliatifs/description",
     "relue": true
    },
    {
     "titre": "Aide médicale à mourir : exigences",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/systeme-et-services-de-sante/soins-de-fin-de-vie/aide-medicale-a-mourir/exigences-requises",
     "relue": true
    },
    {
     "titre": "Demande anticipée d’aide médicale à mourir",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/systeme-et-services-de-sante/soins-de-fin-de-vie/aide-medicale-a-mourir/demande-anticipe-aide-medicale-mourir",
     "relue": true
    },
    {
     "titre": "Directives médicales anticipées",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/systeme-et-services-de-sante/soins-de-fin-de-vie/directives-medicales-anticipees",
     "relue": true
    }
   ]
  },
  {
   "id": "ministere",
   "nom": "Ministère",
   "ligne": 4,
   "x": 1010,
   "y": 180,
   "cote": "h",
   "question": "Qui fixe les priorités du système ?",
   "definition": "Le ministère de la Santé, de la Prévention et des Aînés décide des orientations, des règles et du budget.",
   "motsCles": "MSSS, MSPA, ministre, politique, loi, gouvernement, orientation",
   "verifie": "2026-12-25",
   "sources": [
    {
     "titre": "Structure du système de santé",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/systeme-et-services-de-sante/organisation-des-services/systeme-quebecois-de-sante-et-de-services-sociaux/structure-systeme-sante-services-sociaux-quebec",
     "relue": true
    },
    {
     "titre": "Conseil des ministres",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/premier-ministre/equipe/conseil-des-ministres",
     "relue": true
    },
    {
     "titre": "Rôle de Santé Québec",
     "organisme": "Santé Québec",
     "url": "https://sante.quebec/a-propos/notre-role/",
     "relue": true
    }
   ]
  },
  {
   "id": "sante-quebec",
   "nom": "Santé Québec",
   "ligne": 4,
   "x": 800,
   "y": 180,
   "cote": "h",
   "question": "Qui fait fonctionner le réseau au quotidien ?",
   "definition": "La société d’État qui coordonne les services publics et emploie le personnel du réseau.",
   "motsCles": "CISSS, CIUSSS, réforme, abolition, établissement, employeur, gouvernance",
   "verifie": "2026-12-25",
   "sources": [
    {
     "titre": "Structure du système de santé",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/systeme-et-services-de-sante/organisation-des-services/systeme-quebecois-de-sante-et-de-services-sociaux/structure-systeme-sante-services-sociaux-quebec",
     "relue": true
    },
    {
     "titre": "Rôle de Santé Québec",
     "organisme": "Santé Québec",
     "url": "https://sante.quebec/a-propos/notre-role/",
     "relue": true
    },
    {
     "titre": "L’avenir de Santé Québec, novembre 2026",
     "organisme": "Radio-Canada (média)",
     "url": "https://ici.radio-canada.ca/article/info/2300984/sante-quebec-gouvernement-abolition-haute-direction",
     "relue": false
    }
   ],
   "alerte": "En transition. En novembre 2026, le gouvernement a annoncé vouloir abolir la haute direction de Santé Québec, mettre fin à son statut de société d’État et décentraliser le réseau. Au 25 décembre 2026, nous n’avons trouvé ni loi adoptée ni calendrier officiel. La structure décrite ici est encore en place."
  },
  {
   "id": "ramq",
   "nom": "RAMQ",
   "ligne": 4,
   "x": 390,
   "y": 280,
   "cote": "d",
   "question": "Que paie l’assurance publique, et que ne paie-t-elle pas ?",
   "definition": "La Régie de l’assurance maladie du Québec administre l’assurance maladie et le régime public d’assurance médicaments.",
   "motsCles": "Assurance, remboursement, dentiste, lunettes, prime, franchise, médicaments, couvert",
   "verifie": "2026-12-25",
   "sources": [
    {
     "titre": "Tarifs de l’assurance médicaments, juillet 2026",
     "organisme": "RAMQ, sur Québec.ca",
     "url": "https://www.quebec.ca/nouvelles/actualites/details/ajustement-des-tarifs-pour-les-personnes-couvertes-par-le-regime-public-dassurance-medicaments-71515",
     "relue": true
    },
    {
     "titre": "Régimes d’assurance maladie et médicaments",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/systeme-et-services-de-sante/regimes-dassurance/assurance-maladie-assurance-medicaments",
     "relue": true
    },
    {
     "titre": "Services couverts",
     "organisme": "RAMQ",
     "url": "https://www.ramq.gouv.qc.ca/fr/citoyens/assurance-maladie/connaitre-services-couverts",
     "relue": false
    },
    {
     "titre": "Services d’optométrie (page en anglais)",
     "organisme": "RAMQ",
     "url": "https://www.ramq.gouv.qc.ca/en/citizens/health-insurance/optometric-services",
     "relue": false
    },
    {
     "titre": "Régime canadien de soins dentaires",
     "organisme": "Gouvernement du Canada",
     "url": "https://www.canada.ca/fr/services/prestations/dentaire/regime-soins-dentaires.html",
     "relue": false
    }
   ]
  },
  {
   "id": "financement",
   "nom": "Financement",
   "ligne": 4,
   "x": 540,
   "y": 370,
   "cote": "h",
   "question": "D’où vient l’argent de la santé ?",
   "definition": "L’argent des impôts, des taxes, des cotisations et des transferts fédéraux, qui paie la plus grande partie des soins.",
   "motsCles": "Impôts, budget, Ottawa, transfert, milliards, dépenses, FSS",
   "verifie": "2026-12-25",
   "sources": [
    {
     "titre": "Ressources financières du système de santé",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/systeme-et-services-de-sante/organisation-des-services/donnees-systeme-sante-quebecois-services/ressources-financieres-systeme-sante-services-sociaux",
     "relue": true
    },
    {
     "titre": "Régimes d’assurance maladie et médicaments",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/systeme-et-services-de-sante/regimes-dassurance/assurance-maladie-assurance-medicaments",
     "relue": true
    }
   ]
  },
  {
   "id": "remuneration",
   "nom": "Rémunération",
   "ligne": 4,
   "x": 700,
   "y": 370,
   "cote": "h",
   "question": "Comment les professionnels sont-ils payés ?",
   "definition": "Les façons de payer les personnes qui soignent : à l’acte, à l’heure, par patient suivi ou à salaire.",
   "motsCles": "Salaire, médecin, acte, capitation, FMOQ, FMSQ, loi 2, entente",
   "verifie": "2026-12-25",
   "sources": [
    {
     "titre": "Partenaires du système de santé",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/systeme-et-services-de-sante/organisation-des-services/systeme-quebecois-de-sante-et-de-services-sociaux/partenaires-sante-services-sociaux-quebec",
     "relue": true
    },
    {
     "titre": "Entente de principe de décembre 2025, version vulgarisée",
     "organisme": "FMOQ (syndicat médical)",
     "url": "https://fmoq.s3.us-east-1.amazonaws.com/affaires-syndicales/PL2/Entente-de-principe_11122025_vulgarisee.pdf",
     "relue": true
    },
    {
     "titre": "Rôle de Santé Québec",
     "organisme": "Santé Québec",
     "url": "https://sante.quebec/a-propos/notre-role/",
     "relue": true
    }
   ],
   "alerte": "En évolution. Une entente conclue en décembre 2025 prévoit un nouveau mode pour les médecins de famille : 50 % selon les patients suivis, 30 % à l’acte et 20 % à l’heure. Prévue pour juin 2026, son application n’était pas confirmée dans les sources consultées."
  },
  {
   "id": "public-prive",
   "nom": "Public et privé",
   "ligne": 4,
   "x": 860,
   "y": 370,
   "cote": "h",
   "question": "Le privé, est-ce toujours payant ? Le public, toujours gratuit ?",
   "definition": "Deux questions différentes : qui offre le service, et qui le paie.",
   "motsCles": "Gratuit, payant, clinique privée, non participant, assurance, frais",
   "verifie": "2026-12-25",
   "sources": [
    {
     "titre": "Médecins non participants au régime",
     "organisme": "Santé Québec",
     "url": "https://sante.quebec/aide-et-ressources/devenir-non-participant-au-regime-dassurance-maladie/",
     "relue": true
    },
    {
     "titre": "Structure du système de santé",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/systeme-et-services-de-sante/organisation-des-services/systeme-quebecois-de-sante-et-de-services-sociaux/structure-systeme-sante-services-sociaux-quebec",
     "relue": true
    },
    {
     "titre": "Frais accessoires",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/systeme-et-services-de-sante/regimes-dassurance/frais-accessoires",
     "relue": true
    },
    {
     "titre": "Coût du transport en ambulance",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/systeme-et-services-de-sante/services-prehospitaliers-urgence/cout-transport-ambulancier",
     "relue": true
    }
   ]
  },
  {
   "id": "vieillissement",
   "nom": "Vieillissement",
   "ligne": 5,
   "x": 1240,
   "y": 920,
   "cote": "b",
   "question": "Que change une population plus âgée ?",
   "definition": "La hausse de la part des personnes de 65 ans et plus, qui transforme les besoins de santé.",
   "motsCles": "Aînés, 65 ans, démographie, alzheimer, retraite, isolement",
   "verifie": "2026-12-25",
   "sources": [
    {
     "titre": "Part des 65 ans et plus",
     "organisme": "Institut de la statistique du Québec",
     "url": "https://statistique.quebec.ca/vitrine/vieillissement/themes/population/effectifs-proportions-groupes-age",
     "relue": true
    },
    {
     "titre": "Services de soutien à domicile",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/famille-et-soutien-aux-personnes/inaptitude-perte-autonomie/services-soutien-domicile",
     "relue": true
    }
   ]
  },
  {
   "id": "main-doeuvre",
   "nom": "Main-d’œuvre",
   "ligne": 5,
   "x": 1450,
   "y": 920,
   "cote": "b",
   "question": "Pourquoi manque-t-on de personnel ?",
   "definition": "L’écart entre les besoins de soins et le nombre de personnes formées, disponibles et prêtes à rester.",
   "motsCles": "Pénurie, infirmière, agence, épuisement, temps supplémentaire, recrutement",
   "verifie": "2026-12-25",
   "sources": [
    {
     "titre": "Fin du recours aux agences de placement",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/gouvernement/travailler-gouvernement/sante-services-sociaux/fin-recours-services-agences-placement-personnel-reseau-sante-services-sociaux",
     "relue": true
    },
    {
     "titre": "Ressources humaines du réseau",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/systeme-et-services-de-sante/organisation-des-services/donnees-systeme-sante-quebecois-services/ressources-humaines",
     "relue": true
    }
   ]
  },
  {
   "id": "acces",
   "nom": "Accès et attente",
   "ligne": 5,
   "x": 1580,
   "y": 450,
   "cote": "ag",
   "question": "Pourquoi attend-on, et pour quoi au juste ?",
   "definition": "Le temps et les obstacles entre un besoin de soins et le service reçu.",
   "motsCles": "Liste d’attente, délai, civière, engorgement, télésanté, indicateur",
   "verifie": "2026-12-25",
   "sources": [
    {
     "titre": "Quand consulter à l’urgence",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/systeme-et-services-de-sante/organisation-des-services/services-de-sante-et-services-sociaux-de-premiere-ligne/quand-consulter-a-lurgence",
     "relue": true
    },
    {
     "titre": "Accès aux services spécialisés",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/systeme-et-services-de-sante/organisation-des-services/donnees-systeme-sante-quebecois-services/acces-aux-services-medicaux-specialises",
     "relue": true
    },
    {
     "titre": "Situation dans les urgences",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/systeme-et-services-de-sante/organisation-des-services/donnees-systeme-sante-quebecois-services/situation-urgences",
     "relue": true
    },
    {
     "titre": "Télésanté",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/systeme-et-services-de-sante/telesante/description",
     "relue": true
    }
   ]
  },
  {
   "id": "ia",
   "nom": "IA et données",
   "ligne": 5,
   "x": 1580,
   "y": 330,
   "cote": "g",
   "question": "Que change l’intelligence artificielle dans les soins ?",
   "definition": "L’usage de données et d’algorithmes pour aider à soigner, à organiser les services et à faire de la recherche.",
   "motsCles": "Intelligence artificielle, algorithme, scribe, données, confidentialité, numérique",
   "verifie": "2026-12-25",
   "sources": [
    {
     "titre": "Transcription par intelligence artificielle",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/professionnels/programme-transcription-intelligence-artificielle",
     "relue": true
    },
    {
     "titre": "Loi sur les renseignements de santé",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/vos-informations-de-sante/loi-renseignements-sante-services-sociaux",
     "relue": true
    },
    {
     "titre": "Transformation numérique",
     "organisme": "Santé Québec",
     "url": "https://sante.quebec/a-propos/transformation-numerique/",
     "relue": true
    },
    {
     "titre": "Centre d’accès pour la recherche",
     "organisme": "Santé Québec",
     "url": "https://sante.quebec/aide-et-ressources/centre-dacces-la-recherche/",
     "relue": true
    }
   ]
  },
  {
   "id": "medicaments",
   "nom": "Médicaments",
   "ligne": 5,
   "x": 1450,
   "y": 230,
   "cote": "h",
   "question": "Comment un nouveau médicament arrive-t-il jusqu’à vous ?",
   "definition": "Le parcours d’un traitement, de son autorisation à son remboursement.",
   "motsCles": "Générique, biosimilaire, prix, INESSS, Santé Canada, ordonnance, innovation",
   "verifie": "2026-12-25",
   "sources": [
    {
     "titre": "Évaluation des médicaments (page en anglais)",
     "organisme": "INESSS",
     "url": "https://www.inesss.qc.ca/en/themes/medicaments/evaluation-process-and-criteria.html",
     "relue": true
    },
    {
     "titre": "Tarifs de l’assurance médicaments, juillet 2026",
     "organisme": "RAMQ, sur Québec.ca",
     "url": "https://www.quebec.ca/nouvelles/actualites/details/ajustement-des-tarifs-pour-les-personnes-couvertes-par-le-regime-public-dassurance-medicaments-71515",
     "relue": true
    },
    {
     "titre": "Médicaments biosimilaires",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/medicaments/medicaments-biosimilaires",
     "relue": true
    }
   ]
  },
  {
   "id": "inegalites",
   "nom": "Inégalités",
   "ligne": 5,
   "x": 1240,
   "y": 230,
   "cote": "h",
   "question": "Pourquoi la santé dépend-elle aussi de l’adresse et du revenu ?",
   "definition": "Des écarts de santé évitables entre groupes et entre régions, liés aux conditions de vie.",
   "motsCles": "Pauvreté, régions, Nunavik, Premières Nations, Inuits, équité, logement, revenu",
   "verifie": "2026-12-25",
   "sources": [
    {
     "titre": "Politique gouvernementale de prévention en santé (PDF)",
     "organisme": "Gouvernement du Québec",
     "url": "https://publications.msss.gouv.qc.ca/msss/fichiers/2023/23-297-01W.pdf",
     "relue": true
    },
    {
     "titre": "La santé publique au Québec",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/systeme-et-services-de-sante/sante-publique-quebec/a-propos-sante-publique-quebec",
     "relue": true
    },
    {
     "titre": "Structure du système de santé",
     "organisme": "Gouvernement du Québec",
     "url": "https://www.quebec.ca/sante/systeme-et-services-de-sante/organisation-des-services/systeme-quebecois-de-sante-et-de-services-sociaux/structure-systeme-sante-services-sociaux-quebec",
     "relue": true
    }
   ]
  }
 ],
 "liens": [
  [
   "carte-soleil",
   "ramq",
   "La carte est la preuve. La RAMQ est l’assureur qui la délivre et paie les services couverts.",
   1
  ],
  [
   "info-811",
   "gap",
   "L’option 3 du 811 mène au GAP, pour les personnes sans médecin de famille ni IPS.",
   1
  ],
  [
   "medecin",
   "remuneration",
   "La façon de payer un médecin influence le nombre de visites, leur durée et le suivi.",
   1
  ],
  [
   "clsc",
   "domicile",
   "Le CLSC évalue les besoins et organise le soutien à la maison.",
   1
  ],
  [
   "hospitalisation",
   "readaptation",
   "La réadaptation commence souvent pendant le séjour et se poursuit après le congé.",
   1
  ],
  [
   "hebergement",
   "vieillissement",
   "Plus la population vieillit, plus la demande de milieux de vie avec soins augmente.",
   1
  ],
  [
   "acces",
   "urgence",
   "Quand les autres portes sont fermées, l’urgence déborde.",
   1
  ],
  [
   "prevention",
   "inegalites",
   "Le revenu, le logement et l’éducation pèsent autant que les gestes individuels."
  ],
  [
   "prevention",
   "sante-mentale",
   "Le sommeil, le mouvement et les liens protègent aussi le moral."
  ],
  [
   "prevention",
   "clsc",
   "Vaccins, conseils et groupes de soutien se donnent souvent au CLSC."
  ],
  [
   "depistage",
   "medecin",
   "Un médecin ou une IPS aide à décider si un test vous est utile."
  ],
  [
   "depistage",
   "pharmaciens",
   "Beaucoup de vaccins se donnent à la pharmacie."
  ],
  [
   "depistage",
   "imagerie",
   "Un résultat anormal mène à d’autres examens pour vérifier."
  ],
  [
   "info-811",
   "sante-mentale",
   "L’option 2, Info-Social, écoute et dirige, jour et nuit."
  ],
  [
   "info-811",
   "urgence",
   "Le 811 aide à savoir si l’urgence est nécessaire. En danger immédiat, c’est le 911."
  ],
  [
   "info-811",
   "services-sociaux",
   "Info-Social dirige aussi vers l’aide familiale, le répit ou l’hébergement d’urgence."
  ],
  [
   "carte-soleil",
   "public-prive",
   "La carte soleil sert dans une clinique privée si le médecin participe au régime."
  ],
  [
   "carte-soleil",
   "urgence",
   "L’hôpital la demande à l’arrivée. Sans elle, des frais peuvent s’appliquer."
  ],
  [
   "dossier",
   "ia",
   "Des données bien protégées sont la matière première des outils numériques."
  ],
  [
   "dossier",
   "imagerie",
   "Vos résultats d’analyses et d’imagerie arrivent dans le Carnet santé Québec."
  ],
  [
   "dossier",
   "gmf",
   "Les collègues du même groupe ont accès au dossier, ce qui assure la continuité."
  ],
  [
   "dossier",
   "sante-quebec",
   "Santé Québec déploie le dossier santé numérique dans le réseau."
  ],
  [
   "droits",
   "sante-quebec",
   "Chaque établissement a un commissaire indépendant qui reçoit les plaintes."
  ],
  [
   "droits",
   "chirurgie",
   "Aucune opération sans un consentement libre et éclairé, sauf urgence."
  ],
  [
   "droits",
   "hospitalisation",
   "Garder quelqu’un contre son gré est une exception encadrée par la loi."
  ],
  [
   "droits",
   "palliatifs",
   "Les directives anticipées permettent de dire d’avance ce que l’on accepte ou refuse."
  ],
  [
   "medecin",
   "specialistes",
   "Le médecin de famille fait la demande, puis reprend le suivi."
  ],
  [
   "medecin",
   "sante-mentale",
   "Beaucoup de dépressions et de troubles anxieux sont suivis en première ligne."
  ],
  [
   "medecin",
   "acces",
   "La liste d’attente pour un suivi est l’un des grands indicateurs du réseau."
  ],
  [
   "gmf",
   "public-prive",
   "Le local est souvent privé, la visite est payée par la RAMQ."
  ],
  [
   "gmf",
   "services-sociaux",
   "Plusieurs GMF comptent une travailleuse sociale ou un travailleur social."
  ],
  [
   "gmf",
   "recherche",
   "Dans un GMF universitaire, des résidents apprennent sous supervision."
  ],
  [
   "gap",
   "acces",
   "Le GAP sert à éviter que des besoins courants aboutissent à l’urgence."
  ],
  [
   "gap",
   "sante-mentale",
   "Le GAP dirige aussi les besoins psychosociaux vers le bon service."
  ],
  [
   "ips",
   "main-doeuvre",
   "Élargir le rôle des IPS permet de mieux partager le travail."
  ],
  [
   "ips",
   "sante-mentale",
   "Certaines IPS sont spécialisées en santé mentale."
  ],
  [
   "ips",
   "depistage",
   "Une IPS peut prescrire et interpréter des tests de dépistage."
  ],
  [
   "pharmaciens",
   "medicaments",
   "Le pharmacien est la dernière vérification avant que le traitement vous soit remis."
  ],
  [
   "pharmaciens",
   "ramq",
   "La part à payer au comptoir dépend de votre régime d’assurance médicaments."
  ],
  [
   "pharmaciens",
   "hebergement",
   "Des pharmaciens révisent les traitements des personnes hébergées."
  ],
  [
   "clsc",
   "services-sociaux",
   "L’accueil psychosocial du CLSC est ouvert sans référence."
  ],
  [
   "clsc",
   "sante-mentale",
   "Le CLSC offre du soutien et de la thérapie, sans frais."
  ],
  [
   "clsc",
   "sante-quebec",
   "Les CLSC relèvent des établissements territoriaux de Santé Québec."
  ],
  [
   "urgence",
   "sante-mentale",
   "Une crise suicidaire ou une psychose est une urgence, comme un infarctus."
  ],
  [
   "urgence",
   "hebergement",
   "Quand les places manquent en hébergement, des lits d’hôpital restent occupés."
  ],
  [
   "specialistes",
   "sante-mentale",
   "La psychiatrie est une spécialité médicale à part entière."
  ],
  [
   "specialistes",
   "remuneration",
   "La plupart des spécialistes sont payés à l’acte par la RAMQ."
  ],
  [
   "specialistes",
   "acces",
   "Le temps d’attente dépend de la priorité et de la spécialité."
  ],
  [
   "imagerie",
   "public-prive",
   "Le même examen peut être couvert à l’hôpital et facturé en clinique."
  ],
  [
   "imagerie",
   "ia",
   "L’aide à la lecture d’images est un usage très étudié de l’IA."
  ],
  [
   "chirurgie",
   "acces",
   "La liste d’attente en chirurgie est suivie publiquement."
  ],
  [
   "chirurgie",
   "readaptation",
   "Une opération réussie se termine en réadaptation."
  ],
  [
   "chirurgie",
   "main-doeuvre",
   "Sans personnel au bloc, une salle d’opération reste fermée."
  ],
  [
   "hospitalisation",
   "domicile",
   "Un bon congé prévoit les services à la maison."
  ],
  [
   "hospitalisation",
   "sante-mentale",
   "Les unités de psychiatrie accueillent les crises qui demandent une présence constante."
  ],
  [
   "hospitalisation",
   "financement",
   "L’hôpital est l’un des plus grands postes de dépenses."
  ],
  [
   "recherche",
   "medicaments",
   "Un nouveau médicament passe par des essais avant d’être autorisé."
  ],
  [
   "recherche",
   "ia",
   "Les données de santé servent à la recherche, sous des règles strictes."
  ],
  [
   "recherche",
   "main-doeuvre",
   "La relève se forme dans les hôpitaux et les cliniques universitaires."
  ],
  [
   "sante-mentale",
   "public-prive",
   "Une thérapie est gratuite dans le réseau public et payante au privé."
  ],
  [
   "sante-mentale",
   "inegalites",
   "La précarité et l’isolement augmentent la détresse."
  ],
  [
   "domicile",
   "vieillissement",
   "Vieillir chez soi est le souhait de la plupart des gens."
  ],
  [
   "domicile",
   "main-doeuvre",
   "Le nombre d’heures offertes dépend du personnel disponible."
  ],
  [
   "readaptation",
   "public-prive",
   "Couverte dans le réseau public, elle est facturée en clinique privée."
  ],
  [
   "hebergement",
   "ramq",
   "La RAMQ calcule la contribution selon la capacité de payer."
  ],
  [
   "services-sociaux",
   "inegalites",
   "Agir sur le logement et le revenu améliore aussi la santé."
  ],
  [
   "services-sociaux",
   "vieillissement",
   "Les proches aidants portent une grande partie de l’aide aux aînés."
  ],
  [
   "palliatifs",
   "hospitalisation",
   "Des soins palliatifs sont offerts à l’hôpital comme à la maison."
  ],
  [
   "palliatifs",
   "vieillissement",
   "Prévoir la fin de vie fait partie des conversations utiles en vieillissant."
  ],
  [
   "ministere",
   "acces",
   "Le ministère fixe les cibles et publie les tableaux de bord."
  ],
  [
   "ministere",
   "medicaments",
   "Le ministre décide quels médicaments entrent sur la liste publique."
  ],
  [
   "ministere",
   "prevention",
   "La santé publique nationale relève du ministère."
  ],
  [
   "sante-quebec",
   "main-doeuvre",
   "Santé Québec est l’employeur unique du réseau public."
  ],
  [
   "sante-quebec",
   "ia",
   "Son bureau de certification examine des outils technologiques."
  ],
  [
   "financement",
   "vieillissement",
   "Une population plus âgée fait augmenter les besoins et les coûts."
  ],
  [
   "financement",
   "medicaments",
   "Les nouveaux traitements pèsent de plus en plus dans le budget."
  ],
  [
   "ramq",
   "medicaments",
   "Un médicament doit être sur la liste pour être remboursé par le régime public."
  ],
  [
   "remuneration",
   "main-doeuvre",
   "Les conditions de travail influencent qui reste dans le réseau."
  ],
  [
   "inegalites",
   "carte-soleil",
   "Certaines personnes vivent au Québec sans couverture et retardent leurs soins."
  ]
 ]
};
