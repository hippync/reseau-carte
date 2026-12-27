/* Les outils de référence : où consulter, qui fait quoi, public ou privé. Une station s'écrit « couche:sujet ». */
(window.RESEAU ??= {}).outils = {
 "portes": [
  {
   "nom": "Pharmacie",
   "quand": "Un problème courant, une question sur un traitement",
   "corps": "Infection urinaire, allergie, renouvellement, vaccin",
   "esprit": "Effets d’un antidépresseur, sommeil, trouble anxieux déjà diagnostiqué",
   "comment": "Se présenter ou appeler",
   "station": "S:pharmaciens"
  },
  {
   "nom": "CLSC",
   "quand": "Un soin courant ou une difficulté personnelle",
   "corps": "Pansement, prélèvement, soutien à domicile",
   "esprit": "Accueil psychosocial sans rendez-vous ni référence",
   "comment": "Appeler le CLSC de son territoire",
   "station": "S:clsc"
  },
  {
   "nom": "GAP",
   "quand": "Vous n’avez ni médecin de famille ni IPS",
   "corps": "Une douleur ou une infection qui dure",
   "esprit": "Un besoin psychosocial pour vous ou un proche",
   "comment": "En ligne, ou au 811, option 3",
   "station": "S:gap"
  },
  {
   "nom": "Médecin de famille, IPS ou GMF",
   "quand": "Vous êtes inscrit dans une clinique",
   "corps": "Suivi, symptômes nouveaux, renouvellement",
   "esprit": "Déprime, anxiété, épuisement",
   "comment": "Appeler votre clinique ou utiliser Rendez-vous santé Québec",
   "station": "S:medecin"
  },
  {
   "nom": "Aire ouverte",
   "quand": "Vous avez entre 12 et 25 ans",
   "corps": "Sexualité, contraception, dépistage",
   "esprit": "Stress, idées noires, consommation, famille",
   "comment": "Trouver le point de service de sa région",
   "station": "S:clsc"
  },
  {
   "nom": "Urgence de l’hôpital",
   "quand": "Une situation grave qui ne peut pas attendre",
   "corps": "Blessure sérieuse, douleur intense et soudaine",
   "esprit": "Crise avec danger pour soi ou pour les autres",
   "comment": "S’y rendre, ou composer le 911 si la vie est en danger",
   "station": "S:urgence"
  }
 ],
 "quiFaitQuoi": {
  "acteurs": [
   {
    "id": "ottawa",
    "nom": "Gouvernement fédéral",
    "role": "Verse des transferts, fixe de grands principes et autorise les médicaments (Santé Canada).",
    "station": "S:financement",
    "rang": "cote"
   },
   {
    "id": "ministere",
    "nom": "Ministère",
    "role": "Décide des orientations, des lois et du budget.",
    "station": "S:ministere",
    "rang": "axe"
   },
   {
    "id": "sante-quebec",
    "nom": "Santé Québec",
    "role": "Coordonne le réseau et emploie son personnel. Structure en transition.",
    "station": "S:sante-quebec",
    "rang": "axe"
   },
   {
    "id": "etablissements",
    "nom": "Établissements",
    "role": "Offrent les services sur un territoire : hôpital, CLSC, CHSLD, réadaptation, protection de la jeunesse.",
    "station": "S:clsc",
    "rang": "axe"
   },
   {
    "id": "professionnels",
    "nom": "Professionnels",
    "role": "Évaluent, soignent, accompagnent. Une partie travaille hors des établissements, en GMF ou en pharmacie.",
    "station": "S:gmf",
    "rang": "axe"
   },
   {
    "id": "vous",
    "nom": "Vous",
    "role": "Décidez de vos soins, avec l’information utile.",
    "station": "S:droits",
    "rang": "axe"
   },
   {
    "id": "ramq",
    "nom": "RAMQ",
    "role": "Assure les personnes, paie les médecins et rembourse les médicaments couverts.",
    "station": "S:ramq",
    "rang": "cote"
   },
   {
    "id": "inesss",
    "nom": "INESSS",
    "role": "Évalue les médicaments et les pratiques, puis fait des recommandations.",
    "station": "S:medicaments",
    "rang": "cote"
   },
   {
    "id": "sante-publique",
    "nom": "Santé publique",
    "role": "Surveille et protège la santé de toute la population.",
    "station": "S:prevention",
    "rang": "cote"
   },
   {
    "id": "commissaire",
    "nom": "Commissaire et Protecteur du citoyen",
    "role": "Examinent les plaintes, en premier puis en deuxième recours.",
    "station": "S:droits",
    "rang": "cote"
   }
  ],
  "questions": [
   {
    "q": "Qui décide des priorités ?",
    "reponse": "Le ministère fixe les orientations et le budget. Santé Québec les traduit en opérations.",
    "chemin": [
     "ministere",
     "sante-quebec"
    ]
   },
   {
    "q": "Qui gère mon hôpital ou mon CLSC ?",
    "reponse": "L’établissement de votre territoire, qui relève de Santé Québec.",
    "chemin": [
     "sante-quebec",
     "etablissements"
    ]
   },
   {
    "q": "Qui paie mon médecin ?",
    "reponse": "La RAMQ, avec l’argent public, si le médecin participe au régime. La plupart sont des travailleurs autonomes.",
    "chemin": [
     "ramq",
     "professionnels",
     "vous"
    ]
   },
   {
    "q": "Qui m’aide si je suis en détresse ?",
    "reponse": "Des professionnels de votre établissement, au 811, option 2, ou à l’accueil de votre CLSC. En danger immédiat, le 911.",
    "chemin": [
     "etablissements",
     "professionnels",
     "vous"
    ]
   },
   {
    "q": "Qui décide si un médicament est couvert ?",
    "reponse": "Santé Canada autorise la vente, l’INESSS recommande, le ministre décide et la RAMQ rembourse.",
    "chemin": [
     "ottawa",
     "inesss",
     "ministere",
     "ramq"
    ]
   },
   {
    "q": "Qui agit en cas d’éclosion ?",
    "reponse": "La santé publique enquête et recommande. Les établissements et les professionnels appliquent.",
    "chemin": [
     "sante-publique",
     "etablissements",
     "professionnels"
    ]
   },
   {
    "q": "À qui me plaindre ?",
    "reponse": "Au commissaire aux plaintes de l’établissement, puis au Protecteur du citoyen si la réponse ne vous satisfait pas.",
    "chemin": [
     "vous",
     "commissaire"
    ]
   },
   {
    "q": "D’où vient l’argent ?",
    "reponse": "Des impôts, des taxes et des cotisations du Québec, avec des transferts fédéraux. Le budget est voté à Québec.",
    "chemin": [
     "vous",
     "ottawa",
     "ministere"
    ]
   }
  ]
 },
 "publicPrive": [
  {
   "service": "Voir un médecin en GMF",
   "offre": "Clinique le plus souvent privée",
   "paie": "RAMQ, si le médecin participe",
   "verifier": "Rien à payer avec une carte valide.",
   "domaine": "corps",
   "station": "S:public-prive"
  },
  {
   "service": "Voir un médecin non participant",
   "offre": "Clinique privée",
   "paie": "Vous",
   "verifier": "La RAMQ ne rembourse pas. Demandez le prix par écrit.",
   "domaine": "corps",
   "station": "S:public-prive"
  },
  {
   "service": "Rencontrer une intervenante au CLSC",
   "offre": "Réseau public",
   "paie": "L’État",
   "verifier": "Aucune référence nécessaire.",
   "domaine": "esprit",
   "station": "S:clsc"
  },
  {
   "service": "Psychothérapie au CLSC ou en GMF",
   "offre": "Réseau public ou clinique",
   "paie": "L’État",
   "verifier": "Une attente est possible, selon la région.",
   "domaine": "esprit",
   "station": "S:sante-mentale"
  },
  {
   "service": "Psychothérapie en cabinet",
   "offre": "Professionnel privé",
   "paie": "Vous ou votre assurance",
   "verifier": "Vérifiez le permis de psychothérapeute et le plafond de votre assurance.",
   "domaine": "esprit",
   "station": "S:sante-mentale"
  },
  {
   "service": "Consulter un psychiatre",
   "offre": "Hôpital ou clinique",
   "paie": "RAMQ, si le médecin participe",
   "verifier": "Une demande de consultation est habituellement nécessaire.",
   "domaine": "esprit",
   "station": "S:specialistes"
  },
  {
   "service": "Appeler le 811 ou 1 866 APPELLE",
   "offre": "Services publics et communautaires",
   "paie": "L’État",
   "verifier": "Gratuit et confidentiel.",
   "domaine": "esprit",
   "station": "S:info-811"
  },
  {
   "service": "Se faire opérer à l’hôpital",
   "offre": "Réseau public",
   "paie": "Régime public",
   "verifier": "Certains extras, comme une chambre privée, peuvent être facturés.",
   "domaine": "corps",
   "station": "S:chirurgie"
  },
  {
   "service": "Se faire opérer en clinique privée",
   "offre": "Clinique privée",
   "paie": "L’État, si l’hôpital vous y envoie. Sinon, vous",
   "verifier": "Demandez qui paie avant d’accepter.",
   "domaine": "corps",
   "station": "S:chirurgie"
  },
  {
   "service": "Résonance magnétique",
   "offre": "Hôpital ou clinique",
   "paie": "Régime public à l’hôpital",
   "verifier": "En clinique, elle est en général à vos frais ou à ceux de votre assurance.",
   "domaine": "corps",
   "station": "S:imagerie"
  },
  {
   "service": "Physiothérapie",
   "offre": "Réseau public ou clinique",
   "paie": "L’État dans le réseau public. Vous ou votre assurance en clinique",
   "verifier": "La CNESST ou la SAAQ peuvent payer après un accident.",
   "domaine": "corps",
   "station": "S:readaptation"
  },
  {
   "service": "Médicament sur ordonnance",
   "offre": "Pharmacie privée",
   "paie": "Votre régime public ou privé, et vous",
   "verifier": "Une franchise et une coassurance s’appliquent souvent.",
   "domaine": "les deux",
   "station": "S:ramq"
  },
  {
   "service": "Transport en ambulance",
   "offre": "Service public ou entreprise mandatée",
   "paie": "En partie vous",
   "verifier": "Des exceptions existent, notamment à 65 ans et plus sous conditions.",
   "domaine": "les deux",
   "station": "S:urgence"
  },
  {
   "service": "Dentiste",
   "offre": "Cabinet privé",
   "paie": "Vous, votre assurance ou un programme public",
   "verifier": "Moins de 10 ans et certaines situations : RAMQ. Un programme fédéral existe aussi.",
   "domaine": "corps",
   "station": "S:ramq"
  },
  {
   "service": "Vivre en CHSLD public",
   "offre": "Réseau public",
   "paie": "L’État et le résident",
   "verifier": "La contribution dépend de la capacité de payer.",
   "domaine": "les deux",
   "station": "S:hebergement"
  }
 ]
};
