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
   "motsCles": "stage étudiant CNESST harcèlement congé absence",
   "pourquoi": "Un programme d’études peut comprendre un stage.",
   "question": "En stage, ai-je des droits ?",
   "definition": "Une loi protège les stagiaires. Elle permet des congés de courte durée, par exemple en cas de maladie ou de deuil, et protège contre le harcèlement et les représailles.",
   "points": [
    "L’employeur et l’établissement doivent prendre des moyens raisonnables pour que l’exercice d’un droit ne compromette pas la réussite du stage.",
    "Une association étudiante peut porter plainte au nom d’un stagiaire."
   ],
   "reperes": {
    "preuves": "La convention de stage, l’horaire et les échanges écrits.",
    "delai": null,
    "contact": "La CNESST, ou l’association étudiante.",
    "cout": null
   },
   "sources": [
    "stagiaires"
   ],
   "verifie": "2026-12-26",
   "x": 820,
   "y": 330,
   "cote": "d"
  },
  {
   "id": "salaire-impaye",
   "nom": "Salaire impayé",
   "ligne": 0,
   "motsCles": "paye employeur normes travail CNESST heures supplémentaires",
   "x": 870,
   "y": 160,
   "cote": "d"
  },
  {
   "id": "harcelement-au-travail",
   "nom": "Harcèlement au travail",
   "ligne": 0,
   "motsCles": "psychologique sexuel employeur CNESST",
   "x": 1120,
   "y": 130,
   "cote": "b"
  },
  {
   "id": "vol-d-identite",
   "nom": "Vol d’identité",
   "ligne": 1,
   "motsCles": "fraude arnaque renseignements personnels",
   "x": 130,
   "y": 360,
   "cote": "d"
  },
  {
   "id": "dettes-et-recouvrement",
   "nom": "Dettes et recouvrement",
   "ligne": 1,
   "motsCles": "agence huissier saisie faillite",
   "x": 250,
   "y": 130,
   "cote": "h"
  },
  {
   "id": "garanties",
   "nom": "Garanties",
   "ligne": 1,
   "motsCles": "garantie légale prolongée appareil brisé commerçant",
   "x": 460,
   "y": 130,
   "cote": "h"
  },
  {
   "id": "vendeur-itinerant",
   "nom": "Vendeur itinérant",
   "ligne": 1,
   "motsCles": "porte-à-porte thermopompe annuler contrat OPC consommateur 10 jours isolation décontamination",
   "pourquoi": "C’est à votre porte que le vendeur se présente.",
   "question": "Puis-je annuler ce que j’ai signé à ma porte ?",
   "definition": "Oui, dans un certain délai. Un contrat conclu avec un vendeur itinérant peut être annulé sans frais ni explication, même si le bien ou le service a déjà été fourni.",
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
   "sources": [
    "opc-annulation",
    "opc-itinerant"
   ],
   "verifie": "2026-12-26",
   "x": 580,
   "y": 385,
   "cote": "g"
  },
  {
   "id": "residence-familiale",
   "nom": "Résidence familiale",
   "ligne": 2,
   "motsCles": "union parentale conjoint de fait séparation vendre maison couple",
   "pourquoi": "La maison peut être à un seul nom et abriter toute une famille.",
   "question": "Mon conjoint peut-il vendre la maison sans moi ?",
   "definition": "Pas en union parentale. Même si la maison lui appartient, un conjoint ne peut ni la vendre ni l’hypothéquer sans l’accord de l’autre.",
   "points": [
    "L’union parentale se forme automatiquement quand deux conjoints de fait, qui vivent ensemble et se présentent comme un couple, ont un enfant né après le 29 juin 2025.",
    "Si l’enfant est né avant, les conjoints peuvent y adhérer par acte notarié ou par contrat écrit devant deux témoins.",
    "Sans union parentale, des conjoints de fait n’ont pas cette protection automatique."
   ],
   "reperes": {
    "preuves": "L’acte de naissance de l’enfant, le bail ou l’acte de propriété.",
    "delai": "La protection continue 120 jours après la séparation.",
    "contact": "Un notaire, un avocat ou un centre Info Justice.",
    "cout": null
   },
   "sources": [
    "union-parentale",
    "union-parentale-faq",
    "residence-conjoints"
   ],
   "verifie": "2026-12-26",
   "x": 300,
   "y": 630,
   "cote": "d"
  },
  {
   "id": "testament-et-succession",
   "nom": "Testament et succession",
   "ligne": 2,
   "motsCles": "héritage décès liquidateur notaire",
   "x": 560,
   "y": 860,
   "cote": "h"
  },
  {
   "id": "mandat-de-protection",
   "nom": "Mandat de protection",
   "ligne": 2,
   "motsCles": "inaptitude curateur public notaire",
   "x": 960,
   "y": 740,
   "cote": "g"
  },
  {
   "id": "separation",
   "nom": "Séparation et garde",
   "ligne": 2,
   "motsCles": "divorce garde enfants pension alimentaire médiation familiale",
   "x": 960,
   "y": 575,
   "cote": "g"
  },
  {
   "id": "discrimination",
   "nom": "Refusé pour ce qu’on est",
   "ligne": 3,
   "motsCles": "discrimination harcèlement racisme CDPDJ Charte enfants aide sociale handicap logement annonce",
   "pourquoi": "Un refus peut arriver dès l’annonce ou la visite d’un logement.",
   "question": "Peut-on me refuser un logement parce que j’ai des enfants ?",
   "definition": "La Charte interdit de traiter une personne différemment pour un motif comme l’origine, l’âge, le handicap, la grossesse ou la condition sociale. Elle s’applique au logement, au travail et aux services.",
   "points": [
    "Un propriétaire ne peut pas exiger de caution parce qu’une personne reçoit de l’aide sociale.",
    "Une annonce de logement ne peut pas non plus être discriminatoire.",
    "Un organisme peut porter plainte au nom de la personne."
   ],
   "reperes": {
    "preuves": "L’annonce, les messages, les dates et les noms des témoins.",
    "delai": "Au plus tard 3 ans après les faits, ou 6 mois si une police ou une municipalité est en cause. Après 2 ans, la plainte peut être refusée.",
    "contact": "La Commission des droits de la personne : 1 800 361-6477.",
    "cout": "Gratuit. Un avocat n’est pas obligatoire."
   },
   "sources": [
    "cdpdj-plainte",
    "cdpdj-logement",
    "cdpdj-annonces"
   ],
   "verifie": "2026-12-26",
   "x": 1240,
   "y": 130,
   "cote": "h"
  },
  {
   "id": "vie-privee",
   "nom": "Vie privée",
   "ligne": 3,
   "motsCles": "renseignements personnels caméra données consentement CAI",
   "x": 1240,
   "y": 300,
   "cote": "g"
  },
  {
   "id": "violences-campus",
   "nom": "Violences sexuelles sur le campus",
   "ligne": 3,
   "motsCles": "agression harcèlement sexuel cégep université signalement plainte politique",
   "pourquoi": "Chaque cégep et chaque université doit avoir une politique pour prévenir et combattre ces violences.",
   "question": "Que doit faire mon établissement ?",
   "definition": "L’établissement doit offrir de l’accueil, de l’accompagnement et du soutien, que la personne porte plainte ou non.",
   "points": [
    "Un signalement n’est pas une plainte. La personne choisit sa démarche, et peut aussi s’adresser à la police en tout temps.",
    "L’établissement doit mettre en place les accommodements possibles dans un délai d’au plus 7 jours et traiter la plainte dans un délai d’au plus 90 jours.",
    "En danger maintenant : 911."
   ],
   "reperes": {
    "preuves": "Rien n’est exigé pour demander du soutien.",
    "delai": "Aucun délai pour signaler ou pour déposer une plainte à l’établissement.",
    "contact": "Info-aide violence sexuelle : 1 888 933-9007, ou la ressource spécialisée du campus.",
    "cout": "Info-aide est gratuit, anonyme et confidentiel."
   },
   "sources": [
    "violences-campus",
    "aide-agression"
   ],
   "verifie": "2026-12-26",
   "x": 1240,
   "y": 480,
   "cote": "so"
  },
  {
   "id": "maltraitance",
   "nom": "Maltraitance d’un aîné",
   "ligne": 3,
   "motsCles": "abus négligence signaler personne âgée résidence CHSLD LAMAA commissaire",
   "pourquoi": "Les résidences pour aînés doivent afficher une politique contre la maltraitance.",
   "question": "Vers qui me tourner si je m’inquiète ?",
   "definition": "Une loi protège les aînés et les autres adultes en situation de vulnérabilité. Tout témoin peut signaler une situation, et certains cas doivent obligatoirement l’être.",
   "points": [
    "La loi protège contre les représailles.",
    "La ligne d’aide écoute, évalue la situation et dirige vers la bonne ressource.",
    "Urgence : 911."
   ],
   "reperes": {
    "preuves": "Des notes datées de ce qui a été vu ou entendu.",
    "delai": "Un signalement volontaire peut se faire en tout temps.",
    "contact": "Ligne Aide Maltraitance : 1 888 489-2287, de 8 h à 20 h, 7 jours sur 7.",
    "cout": null
   },
   "sources": [
    "maltraitance-aide",
    "maltraitance-loi"
   ],
   "verifie": "2026-12-26",
   "x": 1055,
   "y": 740,
   "cote": "b"
  },
  {
   "id": "repondre-a-un-avis",
   "nom": "Répondre à un avis",
   "ligne": 4,
   "motsCles": "hausse de loyer augmentation refuser reprise éviction propriétaire TAL silence un mois",
   "pourquoi": "L’avis du propriétaire arrive chez vous, et le temps commence à compter ce jour-là.",
   "question": "Et si je ne réponds pas ?",
   "definition": "Ça dépend de l’avis. Pour une hausse de loyer, le silence vaut une acceptation. Pour une reprise de logement, il vaut un refus.",
   "points": [
    "En général, on peut refuser une hausse et garder son logement.",
    "Exceptions : certaines coopératives, et les immeubles construits ou transformés depuis cinq ans ou moins, si le bail l’indique. Refuser oblige alors à partir.",
    "Une reprise est en principe interdite si la personne a 65 ans ou plus, habite là depuis au moins 10 ans et a un revenu modeste. Il existe des exceptions."
   ],
   "reperes": {
    "preuves": "L’avis reçu, la date de réception et une copie de votre réponse écrite.",
    "delai": "Un mois après avoir reçu l’avis.",
    "contact": "Le Tribunal administratif du logement : 1 800 683-2245.",
    "cout": null
   },
   "sources": [
    "tal-avis",
    "tal-reprise"
   ],
   "verifie": "2026-12-26",
   "x": 210,
   "y": 480,
   "cote": "h"
  },
  {
   "id": "vice-cache",
   "nom": "Vice caché",
   "ligne": 4,
   "motsCles": "défaut achat maison vendeur fondation infiltration poursuite avis",
   "pourquoi": "Le défaut se découvre une fois qu’on habite la maison.",
   "question": "Que faire si je découvre un défaut après l’achat ?",
   "definition": "Un acheteur peut poursuivre le vendeur pour un vice caché. Il doit d’abord l’aviser par écrit, dans un délai raisonnable après la découverte, pour lui permettre de corriger le problème.",
   "points": [
    "Il n’est pas recommandé de faire les travaux soi-même avant, sauf urgence.",
    "Le délai peut commencer à la découverte, ou quand on soupçonne la gravité d’un problème graduel.",
    "Les petites créances entendent les réclamations de 15 000 $ ou moins."
   ],
   "reperes": {
    "preuves": "L’avis écrit au vendeur, des photos datées et le rapport d’inspection.",
    "delai": "3 ans pour déposer une demande aux petites créances.",
    "contact": "Un centre Info Justice ou un conseiller juridique.",
    "cout": null
   },
   "sources": [
    "creances-delai",
    "mise-en-demeure"
   ],
   "verifie": "2026-12-26",
   "x": 390,
   "y": 480,
   "cote": "h"
  },
  {
   "id": "petites-creances",
   "nom": "Petites créances",
   "ligne": 4,
   "motsCles": "tribunal poursuite mise en demeure 15 000 $ juge médiation réclamer argent rénovation",
   "pourquoi": "Des travaux ou un achat pour la maison peuvent mal tourner.",
   "question": "Comment réclamer une somme sans avocat ?",
   "definition": "Une division de la Cour du Québec entend les litiges de 15 000 $ ou moins, sans compter les intérêts.",
   "points": [
    "Souvent, la première étape est une mise en demeure : une lettre que l’on peut écrire soi-même.",
    "Des heures gratuites avec un médiateur sont offertes pour régler à l’amiable.",
    "Le jugement est sans appel."
   ],
   "reperes": {
    "preuves": "Le contrat, les factures, les photos et la copie de la mise en demeure.",
    "delai": "Il varie selon la réclamation. Passé ce délai, le recours est perdu. Pour des dommages matériels causés par une municipalité : en général 6 mois, après un avis envoyé dans les 15 jours.",
    "contact": "Un centre Info Justice, qui offre des séances d’information gratuites.",
    "cout": "Des frais judiciaires, indexés chaque 1er janvier."
   },
   "sources": [
    "creances",
    "creances-delai",
    "mise-en-demeure",
    "creances-mediation",
    "creances-seances",
    "creances-cout"
   ],
   "verifie": "2026-12-26",
   "x": 580,
   "y": 480,
   "cote": "b"
  },
  {
   "id": "information-juridique",
   "nom": "Information juridique gratuite",
   "ligne": 4,
   "motsCles": "centre Info Justice centre de justice de proximité juriste avocat notaire conseil",
   "pourquoi": "Des juristes sont embauchés pour desservir des organismes communautaires, partout au Québec.",
   "question": "Où poser une question de droit sans payer ?",
   "definition": "Les centres Info Justice, auparavant centres de justice de proximité, offrent un premier soutien juridique gratuit et confidentiel, quel que soit le revenu.",
   "points": [
    "Toutes les régions du Québec sont desservies.",
    "En juillet 2026, Québec a annoncé l’embauche de 19 juristes pour soutenir des organismes communautaires. Demandez si celui de votre coin est desservi."
   ],
   "reperes": {
    "preuves": "Les documents liés à votre question : contrat, lettre, avis.",
    "delai": "Le plus tôt possible : plusieurs droits se perdent avec le temps.",
    "contact": "Le centre Info Justice de votre région.",
    "cout": "Gratuit."
   },
   "sources": [
    "juristes-communautaires",
    "justice-proximite",
    "creances-seances"
   ],
   "verifie": "2026-12-26",
   "x": 770,
   "y": 480,
   "cote": "b"
  },
  {
   "id": "aide-juridique",
   "nom": "Aide juridique",
   "ligne": 4,
   "motsCles": "avocat gratuit admissibilité revenu cour",
   "pourquoi": "On y cherche un coup de main près de chez soi.",
   "question": "Puis-je avoir un avocat si je n’en ai pas les moyens ?",
   "definition": "L’aide juridique est offerte à toute personne admissible qui en fait la demande, gratuitement ou avec une contribution.",
   "points": [
    "Le bureau d’aide juridique le plus près de chez vous évalue l’admissibilité.",
    "Ce n’est pas la même chose que l’information juridique, offerte à tous."
   ],
   "reperes": {
    "preuves": null,
    "delai": null,
    "contact": "Le bureau d’aide juridique le plus près de chez vous.",
    "cout": "Gratuit ou avec une contribution, selon l’admissibilité."
   },
   "sources": [
    "guide-aines"
   ],
   "verifie": "2026-12-26",
   "x": 960,
   "y": 480,
   "cote": "h"
  },
  {
   "id": "victimes-d-un-crime",
   "nom": "Victimes d’un crime",
   "ligne": 4,
   "motsCles": "IVAC indemnisation police agression CAVAC",
   "x": 1145,
   "y": 480,
   "cote": "h"
  },
  {
   "id": "protecteur-du-citoyen",
   "nom": "Protecteur du citoyen",
   "ligne": 5,
   "motsCles": "ombudsman plainte ministère service public retard Revenu Québec CHSLD",
   "pourquoi": "Quand un service public répond mal, une instance indépendante peut enquêter.",
   "question": "Et si le ministère ne répond pas ?",
   "definition": "Un ombudsman impartial et indépendant qui enquête sur les services publics du Québec et recommande des corrections.",
   "points": [
    "Il ne s’occupe ni du fédéral, ni des municipalités, ni des entreprises privées.",
    "En santé, il intervient en deuxième recours, après le commissaire aux plaintes."
   ],
   "reperes": {
    "preuves": "Le numéro de dossier, les lettres et les dates d’appel.",
    "delai": "En général, un an pour un ministère ou un organisme. En santé, deux ans après la réponse du commissaire.",
    "contact": "Le Protecteur du citoyen : 1 800 463-5070.",
    "cout": "Gratuit et confidentiel."
   },
   "sources": [
    "protecteur",
    "protecteur-faq",
    "protecteur-sante"
   ],
   "verifie": "2026-12-26",
   "x": 1540,
   "y": 130,
   "cote": "b"
  },
  {
   "id": "acces-information",
   "nom": "Accès à l’information",
   "ligne": 5,
   "motsCles": "document public demande ministère CAI dossier personnel rectification",
   "pourquoi": "Ce qui se décide au loin laisse des documents, et on peut les demander.",
   "question": "Puis-je voir un document du gouvernement ?",
   "definition": "Oui, en général. Toute personne peut demander un document d’un organisme public, ou les renseignements que l’organisme détient sur elle, et les faire corriger.",
   "points": [
    "Une demande de document peut être orale ou écrite. Pour ses propres renseignements, elle doit être écrite.",
    "En cas de refus ou de silence, on peut demander une révision à la Commission d’accès à l’information."
   ],
   "reperes": {
    "preuves": "Une copie de la demande et sa date d’envoi.",
    "delai": "L’organisme a 20 jours pour répondre, plus 10 au besoin. Pour demander une révision : 30 jours.",
    "contact": "Le responsable de l’accès de l’organisme.",
    "cout": "Consulter est généralement gratuit. Des copies peuvent être facturées."
   },
   "sources": [
    "acces-information"
   ],
   "verifie": "2026-12-26",
   "x": 1330,
   "y": 300,
   "cote": "d"
  },
  {
   "id": "plainte-ecole",
   "nom": "Plainte à l’école",
   "ligne": 5,
   "motsCles": "protecteur de l’élève intimidation centre de services scolaire direction parent",
   "pourquoi": "La première étape se passe à l’école, avec la personne concernée ou son supérieur.",
   "question": "À qui dire que ça ne va pas ?",
   "definition": "Un élève ou son parent peut porter plainte sur les services reçus, ou qui auraient dû l’être. La démarche a trois étapes, au public comme au privé.",
   "points": [
    "1. La personne concernée ou son supérieur : réponse en 10 jours ouvrables.",
    "2. Le responsable du traitement des plaintes : 15 jours ouvrables.",
    "3. Le protecteur régional de l’élève : 20 jours ouvrables pour examiner la plainte.",
    "Pour une violence à caractère sexuel, on peut s’adresser directement au protecteur régional."
   ],
   "reperes": {
    "preuves": "Une plainte écrite, de préférence, et des notes sur les dates et les réponses.",
    "delai": "Si la réponse ne vient pas à temps, on peut passer à l’étape suivante.",
    "contact": "Le Protecteur national de l’élève, par téléphone ou texto : 1 833 420-5233.",
    "cout": null
   },
   "sources": [
    "plainte-ecole"
   ],
   "verifie": "2026-12-26",
   "x": 1330,
   "y": 480,
   "cote": "d"
  },
  {
   "id": "plainte-garderie",
   "nom": "Plainte sur une garderie",
   "ligne": 5,
   "motsCles": "CPE service de garde éducatrice expulsion sécurité ministère de la Famille",
   "pourquoi": "On en parle d’abord avec le service de garde lui-même.",
   "question": "Que faire si quelque chose m’inquiète ?",
   "definition": "Toute personne peut porter plainte au ministère de la Famille et de la Jeunesse, par exemple pour la santé et la sécurité, une expulsion ou la gestion d’une liste d’attente.",
   "points": [
    "En milieu familial, on s’adresse au bureau coordonnateur.",
    "Le Ministère peut intervenir par téléphone, inspecter ou enquêter.",
    "Le Ministère s’engage à garder confidentielle l’identité de la personne qui se plaint."
   ],
   "reperes": {
    "preuves": "Les dates, les faits et les échanges avec le service de garde.",
    "delai": "Le Ministère fait un suivi en 45 jours ouvrables au maximum. Une révision se demande dans les 30 jours ouvrables.",
    "contact": "Le ministère de la Famille et de la Jeunesse : 1 855 336-8568.",
    "cout": null
   },
   "sources": [
    "plainte-garde"
   ],
   "verifie": "2026-12-26",
   "x": 1330,
   "y": 620,
   "cote": "d"
  },
  {
   "id": "plainte-pharmacien",
   "nom": "Problème avec un pharmacien",
   "ligne": 5,
   "motsCles": "ordre des pharmaciens syndic enquête erreur refus servir plainte",
   "pourquoi": "Le premier geste peut être d’en parler au comptoir.",
   "question": "Qui surveille les pharmaciens ?",
   "definition": "L’Ordre des pharmaciens protège le public. On peut lui faire un signalement, même anonyme, ou une demande d’enquête, avec suivi.",
   "points": [
    "Un pharmacien peut refuser de servir une personne pour un motif juste, mais jamais pour un motif de discrimination.",
    "Il doit alors s’assurer que la personne pourra être servie ailleurs.",
    "La démarche ne donne pas d’argent. Pour une compensation, il faut un autre recours."
   ],
   "reperes": {
    "preuves": "L’étiquette du médicament, le reçu, les dates et les échanges.",
    "delai": "Une enquête dure en moyenne 12 mois. Pour contester la décision du syndic : 30 jours.",
    "contact": "L’Ordre des pharmaciens du Québec : 1 800 363-0324.",
    "cout": null
   },
   "sources": [
    "opq-plainte",
    "opq-droits",
    "recours-ordres"
   ],
   "verifie": "2026-12-26",
   "x": 1540,
   "y": 740,
   "cote": "b"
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
   "À l’école, une violence à caractère sexuel permet d’aller directement au protecteur régional.",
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
  ]
 ]
};
