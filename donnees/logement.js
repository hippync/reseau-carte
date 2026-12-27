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
    [460, 680]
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
    [600, 680],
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
   "borne": [700, 580]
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
   "verifie": "2026-12-26",
   "sources": [
    "colocation"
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
   "verifie": "2026-12-26",
   "sources": [
    "bail",
    "loyer",
    "depot-garantie"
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
    "On peut aussi y apprendre comment demander un logement subventionné ou adapté."
   ],
   "verifie": "2026-12-26",
   "sources": [
    "aide-recherche"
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
   "verifie": "2026-12-26",
   "sources": [
    "mise-de-fonds"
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
   "x": 645,
   "y": 130,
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
   "motsCles": "impôt foncier"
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
    "S’il néglige une réparation urgente et nécessaire, comme une fuite grave, le locataire peut la faire faire à certaines conditions."
   ],
   "verifie": "2026-12-26",
   "sources": [
    "obligations-locateur",
    "reparations"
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
    "Réparer et assécher en 24 à 48 heures aide à les éviter."
   ],
   "verifie": "2026-12-26",
   "sources": [
    "obligations-locateur",
    "moisissures"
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
    "Certains couvrent un quartier, d’autres une région, comme l’Association des locataires de l’Abitibi-Témiscamingue.",
    "Un comité ne tranche pas un litige : c’est le rôle du Tribunal administratif du logement."
   ],
   "reperes": {
    "preuves": "Le bail, les avis reçus, les photos et les messages.",
    "delai": null,
    "contact": "Le 211, qui peut donner une liste d’organismes de sa région.",
    "cout": null
   },
   "verifie": "2026-12-26",
   "sources": [
    "comites-abitibi",
    "comites-montreal",
    "recherche-logement"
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
   "verifie": "2026-12-26",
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
    "contact": "L’office d’habitation de sa région, ou une coopérative.",
    "cout": null
   },
   "sources": [
    "supplement-loyer",
    "logement-subventionne"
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
    "Il combine un logement abordable, des services d’accompagnement et des soins adaptés."
   ],
   "verifie": "2026-12-26",
   "sources": [
    "itinerance"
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
    "Un registre public permet de vérifier si elle est certifiée."
   ],
   "verifie": "2026-12-26",
   "sources": [
    "rpa"
   ]
  },
  {
   "id": "urbanisme-et-zonage",
   "nom": "Urbanisme et zonage",
   "ligne": 4,
   "x": 1070,
   "y": 470,
   "cote": "d"
  },
  {
   "id": "promoteurs",
   "nom": "Promoteurs",
   "ligne": 4,
   "x": 1070,
   "y": 235,
   "cote": "d"
  },
  {
   "id": "permis",
   "nom": "Permis",
   "ligne": 4,
   "x": 1220,
   "y": 130,
   "cote": "b"
  },
  {
   "id": "construction",
   "nom": "Construction",
   "ligne": 4,
   "x": 1560,
   "y": 330,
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
   "id": "efficacite-energetique",
   "nom": "Efficacité énergétique",
   "ligne": 4,
   "x": 1450,
   "y": 680,
   "cote": "b",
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
   "id": "renover-et-adapter",
   "nom": "Rénover et adapter",
   "ligne": 4,
   "x": 1275,
   "y": 680,
   "cote": "h",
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
   "id": "penurie-de-logements",
   "nom": "Pénurie de logements",
   "ligne": 5,
   "x": 600,
   "y": 680,
   "cote": "b"
  },
  {
   "id": "financiarisation",
   "nom": "Financiarisation",
   "ligne": 5,
   "x": 745,
   "y": 680,
   "cote": "h"
  },
  {
   "id": "abordabilite",
   "nom": "Abordabilité",
   "ligne": 5,
   "x": 860,
   "y": 680,
   "cote": "sd"
  },
  {
   "id": "location-a-court-terme",
   "nom": "Location à court terme",
   "ligne": 5,
   "x": 945,
   "y": 635,
   "cote": "d",
   "motsCles": "Airbnb"
  },
  {
   "id": "climat-et-inondations",
   "nom": "Climat et inondations",
   "ligne": 5,
   "x": 980,
   "y": 553,
   "cote": "d"
  },
  {
   "id": "densite",
   "nom": "Densité",
   "ligne": 5,
   "x": 980,
   "y": 470,
   "cote": "g"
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
   "hausse-de-loyer"
  ],
  [
   "penurie-de-logements",
   "chercher-un-logement",
   "Moins il y a de logements libres, plus la recherche est longue.",
   1
  ],
  [
   "hlm",
   "demenager"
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
   "financiarisation"
  ],
  [
   "inspection",
   "construction"
  ],
  [
   "itinerance",
   "abordabilite",
   "Le plan d’action contre l’itinérance combine un logement abordable, de l’accompagnement et des soins.",
   1
  ],
  [
   "allocation-logement",
   "bail"
  ],
  [
   "inspection",
   "salubrite",
   "Avant d’acheter ou de louer, l’état du bâtiment se regarde de près.",
   1
  ]
 ]
};
