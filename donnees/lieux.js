/* Les lieux de la municipalité. « gares » : rangs dans gares.js (les faits qui s'y croisent).
   « plus » : stations ajoutées à celles des gares. Aucun fait nouveau ici : tout vient des fiches. */
RESEAU.lieux = [
 { id: 'campus', nom: 'Campus et centre de formation', court: 'Campus', case: [0, 0], phrase: 'Étudier, payer ses études et se loger.', gares: [4, 5, 15, 21, 22, 23, 24], plus: [] },
 { id: 'ecole', nom: 'École', case: [1, 0], phrase: 'Apprendre, mais aussi être suivi et soutenu.', gares: [12, 13, 14, 25], plus: ['E:plan-d-intervention', 'E:intimidation', 'S:info-811', 'S:clsc'] },
 { id: 'garderie', nom: 'Garderie', case: [2, 0], phrase: 'Trouver une place et savoir ce qu’elle coûte.', gares: [6, 26], plus: ['E:trouver-une-place'] },
 { id: 'immeuble', nom: 'Immeuble à logements', court: 'Immeuble', case: [0, 1], phrase: 'Louer, payer, et vivre dans un logement sain.', gares: [11, 16, 20, 27, 28, 29, 40, 41, 42, 43], plus: ['L:colocation', 'L:reparations', 'S:info-811', 'F:epargne'] },
 { id: 'pharmacie', nom: 'Pharmacie', case: [2, 1], phrase: 'Des médicaments, des conseils, et une assurance pour les payer.', gares: [1, 2, 30], plus: ['S:pharmaciens', 'S:sante-mentale', 'S:prevention', 'S:carte-soleil', 'S:info-811'] },
 { id: 'residence', nom: 'Résidence pour aînés', court: 'Résidence', case: [0, 2], phrase: 'Un logement, des services et une contribution à prévoir.', gares: [3, 18, 31, 32], plus: [] },
 { id: 'centre', nom: 'Centre communautaire', court: 'Centre', case: [1, 2], phrase: 'Un coup de main quand la vie, le logement ou un litige devient difficile.', gares: [19], plus: ['D:information-juridique', 'D:aide-juridique'] },
 { id: 'coop', nom: 'Coopérative et HLM', court: 'Coop et HLM', case: [1, 3], phrase: 'Se loger autrement : payer selon son revenu, ou décider avec ses voisins.', gares: [37, 38, 39], plus: ['L:supplement-au-loyer', 'L:comites-logement', 'L:chercher-un-logement', 'D:discrimination', 'S:sante-mentale', 'S:services-sociaux'] },
 { id: 'maison', nom: 'Maison', case: [2, 2], phrase: 'Acheter, emprunter, puis pouvoir y rester longtemps.', gares: [8, 9, 10, 17, 33, 34, 35], plus: ['D:petites-creances', 'L:notaire'] }
];
/* Terrains libres : la ville s'agrandira ici (hôtel de ville, maison de rang). */
RESEAU.terrains = [[0, 3], [2, 3]];
/* Ce qui se décide ailleurs : dessiné au loin, derrière la municipalité. */
RESEAU.horizon = { nom: 'À l’horizon', phrase: 'Budgets, ministères et marchés : ça se décide loin d’ici, mais ça se sent partout en ville.', gares: [0, 7, 36], plus: ['D:acces-information', 'F:politique-monetaire', 'F:marches', 'S:ministere', 'E:ministere-de-l-education'] };
/* Dans quel lieu se passe chaque étape des parcours de vies.js. Les parcours absents d'ici attendent
   un lieu qui n'existe pas encore (clinique, caisse). */
RESEAU.trajets = {
 etudes: ['campus', 'campus', 'immeuble', 'immeuble', 'immeuble'],
 maison: ['immeuble', 'maison', 'maison', 'maison', 'maison', 'maison', 'immeuble'],
 ecole: ['ecole', 'ecole', 'ecole', 'ecole', 'ecole'],
 parent: ['maison', 'centre', 'maison', 'residence', 'residence', 'residence'],
 logement: ['immeuble', 'immeuble', 'immeuble', 'immeuble', 'immeuble']
};
