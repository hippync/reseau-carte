/* Les portes d’entrée de la page « Où consulter ? ». Une station s’écrit « carte:sujet ». */
(window.RESEAU ??= {}).portes = [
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
];
