/* Où se passe chaque sujet, dans chaque lieu. pos : [x, y, hauteur] dans la case de 5 sur 5 du lieu.
   Chaque station d'un lieu est rattachée à au moins un objet visible sur le dessin (contrôlé par outils/verifier.mjs).
   raisons : pourquoi ce sujet est à cet endroit précis. Sans raison écrite, on montre celle de la fiche, ou la phrase de l'objet. */
RESEAU.objets = {
 campus: [
  { id: 'cours', nom: 'Les salles de cours', pos: [.9, 2, 1.3], phrase: 'On y étudie, on y fait de la recherche, et chacun doit s’y sentir en sécurité.', st: ['E:cegep', 'E:universite', 'S:recherche', 'D:violences-campus'] },
  { id: 'aide', nom: 'L’aide financière', pos: [1.9, 2, .4], phrase: 'On y parle de ce que coûtent les études, et de comment les payer.', st: ['E:prets-et-bourses', 'F:epargne', 'F:credit'] },
  { id: 'residence', nom: 'La résidence étudiante', pos: [4.3, 1.7, 2.6], phrase: 'Une chambre d’étudiant, c’est aussi un bail.', st: ['L:bail'] },
  { id: 'atelier', nom: 'L’atelier', pos: [1.6, 4.7, .5], phrase: 'On y apprend un métier, puis on part en stage.', st: ['E:formation-professionnelle', 'L:construction', 'D:stagiaire'] }
 ],
 ecole: [
  { id: 'direction', nom: 'Le bureau de la direction', pos: [.97, 1.9, 1.54], phrase: 'Quand quelque chose ne va pas, la discussion commence à l’école.', st: ['D:plainte-ecole', 'E:protecteur-de-l-eleve'],
    raisons: { 'E:protecteur-de-l-eleve': 'Si l’école n’a pas réglé le problème, on peut aller plus haut que ce bureau.' } },
  { id: 'classe', nom: 'La classe', pos: [1.14, 1.9, .78], phrase: 'On y apprend, chacun avec ses besoins.', st: ['E:primaire', 'E:soutien-a-l-eleve', 'E:plan-d-intervention'],
    raisons: { 'E:primaire': 'Avant d’avoir sa place ici, il y a une inscription à faire.', 'E:soutien-a-l-eleve': 'Quand un élève décroche de la leçon, de l’aide existe à l’école même.', 'E:plan-d-intervention': 'Ce qui est écrit dans le plan s’applique ici, en classe.' } },
  { id: 'vaccination', nom: 'Le local de vaccination', pos: [3.98, 1.9, 1.54], phrase: 'Certaines années, la santé vient à l’école.', st: ['S:depistage'],
    raisons: { 'S:depistage': 'Des vaccins sont offerts gratuitement à l’école, en 4e année du primaire et en 3e année du secondaire.' } },
  { id: 'local', nom: 'Le local d’aide', pos: [4.09, 1.9, .74], phrase: 'Un endroit pour parler à quelqu’un dont c’est le métier.', st: ['S:sante-mentale', 'E:psychologue-scolaire', 'S:services-sociaux'],
    raisons: { 'S:sante-mentale': 'Fermer la porte et dire que ça ne va pas, c’est parfois le premier pas.', 'E:psychologue-scolaire': 'La psychologie fait partie des services offerts aux élèves.', 'S:services-sociaux': 'Quand la difficulté vient de la maison, l’aide peut aussi commencer ici.' } },
  { id: 'babillard', nom: 'Le babillard de l’entrée', pos: [2.99, 2.3, .84], phrase: 'De l’aide qui existe en dehors de l’école, jour et nuit pour le 811.', st: ['S:info-811', 'S:clsc'],
    raisons: { 'S:info-811': 'Un parent inquiet peut appeler aussi : 811, option 2, jour et nuit.', 'S:clsc': 'De 12 à 25 ans, Aire ouverte offre des services gratuits pour la santé et le bien-être.' } },
  { id: 'cour', nom: 'La cour', pos: [2.6, 3.85, .75], phrase: 'Un groupe d’un côté, un enfant seul de l’autre.', st: ['E:intimidation'],
    raisons: { 'E:intimidation': 'Elle peut arriver ici, comme dans l’autobus ou à la cafétéria. Un enfant seul mérite qu’on lui demande comment il va.' } }
 ],
 garderie: [
  { id: 'porte', nom: 'La porte d’entrée', pos: [2.15, 2.3, .5], phrase: 'Avant d’entrer, il faut avoir trouvé une place.', st: ['E:trouver-une-place', 'E:cpe-et-garderies'] },
  { id: 'facture', nom: 'La facture', pos: [3.5, 2.3, .6], phrase: 'Ce que coûte la garde, et ce qui passe par les impôts.', st: ['E:contribution-parentale', 'F:impots'] },
  { id: 'cour', nom: 'La cour', pos: [1.3, 3.9, .8], phrase: 'La santé et la sécurité des enfants se jouent aussi dehors. Une inquiétude peut se dire.', st: ['D:plainte-garderie'] }
 ],
 immeuble: [
  { id: 'pancarte', nom: 'L’annonce « À louer »', pos: [3.6, 4.75, .9], phrase: 'Tout commence par une annonce et une visite.', st: ['L:chercher-un-logement', 'D:discrimination'],
    raisons: { 'L:chercher-un-logement': 'La recherche commence souvent par une annonce comme celle-ci.' } },
  { id: 'porte', nom: 'La porte et son numéro', pos: [1.94, 4.4, .55], phrase: 'Pour passer cette porte, il y a un bail. Et son numéro est une adresse.', st: ['L:bail', 'E:choisir-son-ecole'],
    raisons: { 'L:bail': 'Avant de recevoir la clé, il y a un bail à lire.', 'E:choisir-son-ecole': 'Ce numéro est une adresse, et l’adresse détermine l’école de bassin.' } },
  { id: 'fenetre', nom: 'Une fenêtre allumée', pos: [1.04, 2, 2.02], phrase: 'La vie de tous les jours : payer, partager, et parfois demander de l’aide.', st: ['F:budget', 'L:colocation', 'F:epargne', 'S:info-811'],
    raisons: { 'F:budget': 'Le loyer revient chaque mois, avec l’épicerie et le reste.', 'L:colocation': 'On partage les pièces, mais aussi le loyer.', 'F:epargne': 'On peut être locataire aujourd’hui et mettre de côté pour plus tard.', 'S:info-811': 'Quand le moral baisse, on peut appeler de chez soi : le 811, option 2.' } },
  { id: 'boites', nom: 'Les boîtes aux lettres', pos: [1, 4.65, .65], phrase: 'Un avis du propriétaire peut arriver ici. Le temps pour répondre commence quand on le reçoit.', st: ['D:repondre-a-un-avis', 'L:hausse-de-loyer', 'L:reprise-et-eviction', 'L:tribunal-du-logement'],
    raisons: { 'L:tribunal-du-logement': 'La grande enveloppe vient du Tribunal : le désaccord n’a pas pu se régler entre les deux.', 'L:hausse-de-loyer': 'Une hausse s’annonce par un avis écrit, qui peut arriver par la poste.', 'L:reprise-et-eviction': 'Une reprise s’annonce aussi par écrit. Ne pas répondre n’est pas accepter.' } },
  { id: 'camion', nom: 'Le camion', pos: [3.9, 2.35, .98], phrase: 'Toute une vie dans des boîtes : il faut la déplacer, et la protéger.', st: ['L:demenager', 'L:assurance-habitation', 'F:protection', 'S:carte-soleil'],
    raisons: { 'L:demenager': 'Le camion est réservé, mais qui faut-il prévenir de la nouvelle adresse ?', 'L:assurance-habitation': 'Ce qui se trouve dans ces boîtes n’est pas couvert par l’assurance de l’immeuble.', 'F:protection': 'Remplacer d’un coup tout le contenu du camion coûterait cher.', 'S:carte-soleil': 'Pour renouveler la carte, il faut que la bonne adresse soit au dossier.' } },
  { id: 'toit', nom: 'Le toit en réparation', pos: [1.55, 1.3, 3.62], phrase: 'Disons que cette tour est en copropriété : le toit appartient à tout le monde, et la facture aussi.', st: ['L:copropriete', 'F:budget'],
    raisons: { 'L:copropriete': 'Avant d’acheter en dessous, on vérifie s’il y a de l’argent de côté pour ce toit.', 'F:budget': 'Les frais de condo reviennent chaque mois, en plus du prêt.' } },
  { id: 'murs', nom: 'Le mur humide', pos: [2.7, 3.7, .9], phrase: 'Une tache d’humidité concerne la santé autant que le logement.', st: ['L:salubrite', 'L:reparations', 'S:info-811', 'S:inegalites'],
    raisons: { 'L:salubrite': 'L’humidité peut faire pousser des moisissures sur un mur comme celui-ci.', 'L:reparations': 'Le mur est abîmé : il faut savoir qui doit le réparer.', 'S:info-811': 'Si des symptômes apparaissent, le 811, option 1, répond aux questions de santé.', 'S:inegalites': 'Vivre avec un mur humide n’est pas toujours un choix, et la santé peut en souffrir.' } }
 ],
 pharmacie: [
  { id: 'tablettes', nom: 'Les médicaments', pos: [.9, 2.4, .98], phrase: 'Derrière chaque boîte, il y a un long trajet.', st: ['S:medicaments'],
    raisons: { 'S:medicaments': 'Le trajet d’un traitement, de l’autorisation au remboursement, finit ici.' } },
  { id: 'comptoir', nom: 'Le comptoir', pos: [1.83, 2.4, 1.12], phrase: 'On y pose ses questions. On peut aussi y parler d’un problème.', st: ['S:pharmaciens', 'D:plainte-pharmacien'],
    raisons: { 'S:pharmaciens': 'La personne derrière ce comptoir répond aux questions, et peut parfois prescrire.' } },
  { id: 'affiche', nom: 'L’affiche sur la porte', pos: [2.59, 2.4, .98], phrase: 'Quoi apporter, et qui appeler quand on ne sait pas où aller.', st: ['S:carte-soleil', 'S:info-811'],
    raisons: { 'S:carte-soleil': 'On la présente pour recevoir les services couverts en pharmacie.', 'S:info-811': 'Des symptômes qui inquiètent : 811, option 1. Le moral qui baisse : 811, option 2.' } },
  { id: 'consultation', nom: 'Le coin consultation', pos: [3.31, 2.4, 1.1], phrase: 'Deux chaises à l’écart, pour parler du corps comme du moral.', st: ['S:sante-mentale', 'S:prevention'],
    raisons: { 'S:sante-mentale': 'On peut y parler d’un traitement pour l’anxiété, comme de n’importe quel autre.', 'S:prevention': 'Recevoir un vaccin ou de l’aide pour cesser de fumer, c’est agir avant la maladie.' } },
  { id: 'caisse', nom: 'La caisse et le reçu', pos: [4.08, 2.4, .98], phrase: 'Le reçu montre ce que l’assurance paie, et ce qui reste.', st: ['S:ramq', 'F:protection', 'F:impots'],
    raisons: { 'S:ramq': 'Le régime public d’assurance médicaments peut payer une partie de la facture.', 'F:protection': 'L’assurance sert ici : on paie une prime connue pour éviter une grosse facture.', 'F:impots': 'La prime du régime public n’est pas sur ce reçu : elle se paie avec la déclaration de revenus.' } }
 ],
 residence: [
  { id: 'appartement', nom: 'Les appartements', pos: [1.1, 2.7, 1.5], phrase: 'Un chez-soi, avec des services à portée de main.', st: ['L:habitation-des-aines'] },
  { id: 'affiche', nom: 'L’affiche à l’entrée', pos: [1.95, 2.95, .8], phrase: 'Une politique contre la maltraitance doit être affichée ici, à la vue du public.', st: ['D:maltraitance', 'S:droits'] },
  { id: 'accueil', nom: 'Le bureau d’accueil', pos: [3, 2.5, .9], phrase: 'On y parle de la contribution à payer, et de ce que la retraite permet.', st: ['S:hebergement', 'F:retraite'] }
 ],
 centre: [
  { id: 'salle', nom: 'La salle commune', pos: [1.2, 3, .55], phrase: 'On y vient chercher du soutien près de chez soi.', st: ['S:services-sociaux', 'L:itinerance'] },
  { id: 'juriste', nom: 'La table du juriste', pos: [3.5, 3, .55], phrase: 'Des juristes desservent des organismes communautaires. On peut demander si celui de son coin en accueille un.', st: ['D:information-juridique', 'D:aide-juridique'] }
 ],
 coop: [
  { id: 'salle', nom: 'La salle commune de la coop', pos: [1.27, 2, .92], phrase: 'Une main se lève. Ici, les membres votent sur la vie de leur immeuble.', st: ['L:cooperatives', 'D:repondre-a-un-avis'],
    raisons: { 'L:cooperatives': 'Autour de cette table, on est locataire et on décide avec les autres.', 'D:repondre-a-un-avis': 'Un avis de hausse peut venir de sa propre coopérative. Il demande une réponse, lui aussi.' } },
  { id: 'entree', nom: 'L’entrée du HLM', pos: [3.62, 2, .98], phrase: 'Avant de passer cette porte, il y a une demande à faire à un office d’habitation.', st: ['L:hlm'] },
  { id: 'calcul', nom: 'La fenêtre et la calculatrice', pos: [3.45, 2, 1.72], phrase: 'On refait les comptes : combien reste-t-il une fois le loyer payé ?', st: ['L:allocation-logement', 'L:supplement-au-loyer', 'F:budget', 'F:transferts'],
    raisons: { 'L:allocation-logement': 'Quand le loyer prend trop de place dans le calcul, une aide existe pour certains ménages.', 'L:supplement-au-loyer': 'Le même calcul qu’en HLM, dans un logement privé ou une coopérative.', 'F:budget': 'Le loyer est souvent la première ligne du calcul.', 'F:transferts': 'Une partie de ce calcul peut venir de l’argent public.' } },
  { id: 'babillard', nom: 'Le babillard de la cour', pos: [1.05, 3.9, 1.12], phrase: 'Des papiers à détacher, des numéros à noter : à qui demander de l’aide.', st: ['L:comites-logement', 'L:chercher-un-logement', 'D:discrimination'],
    raisons: { 'L:comites-logement': 'L’affiche d’un groupe qui défend les locataires du coin.', 'L:chercher-un-logement': 'Une annonce entre voisins, et l’adresse d’un service gratuit d’aide à la recherche.', 'D:discrimination': 'Un refus à cause de ses enfants ou de son revenu d’aide sociale, ça se dénonce.' } },
  { id: 'banc', nom: 'Le banc des voisins', pos: [3.5, 4, .72], phrase: 'On se connaît, on prend des nouvelles. Ça compte aussi, un voisin.', st: ['S:sante-mentale', 'S:services-sociaux'],
    raisons: { 'S:sante-mentale': 'Parler à un voisin peut faire du bien. Si ça ne suffit pas, le 811, option 2, répond jour et nuit.', 'S:services-sociaux': 'Difficulté de famille, d’argent ou de logement : cette aide-là existe, même sans être malade.' } }
 ],
 maison: [
  { id: 'pancarte', nom: 'L’annonce « À vendre »', pos: [2.5, 4.75, .9], phrase: 'Bien avant la visite, il y a l’argent mis de côté et le dossier de crédit.', st: ['F:epargne', 'L:mise-de-fonds', 'F:credit'],
    raisons: { 'F:epargne': 'Le montant de départ se prépare souvent des années avant la pancarte.', 'L:mise-de-fonds': 'Le prix payé pour la maison détermine le minimum à fournir soi-même.', 'F:credit': 'Avant de prêter pour cette maison, le prêteur consulte le dossier de crédit.' } },
  { id: 'salon', nom: 'Le salon éclairé', pos: [.94, 2.4, .76], phrase: 'Une famille vit ici, peu importe le nom inscrit sur l’acte de propriété.', st: ['D:residence-familiale'] },
  { id: 'porte', nom: 'La porte et sa rampe', pos: [1.55, 2.4, .62], phrase: 'Ce qui entre dans la maison, et ce qui aide à y rester.', st: ['D:vendeur-itinerant', 'S:domicile', 'L:renover-et-adapter'],
    raisons: { 'S:domicile': 'Ici, c’est l’aide qui se déplace : elle vient à la maison.', 'L:renover-et-adapter': 'Une rampe est un exemple d’adaptation qui permet d’entrer et de sortir de chez soi.' } },
  { id: 'fissure', nom: 'La fissure', pos: [2.55, 2.4, .8], phrase: 'On la cherche avant l’achat. On la découvre parfois après.', st: ['L:inspection', 'D:vice-cache', 'D:petites-creances'],
    raisons: { 'L:inspection': 'Une fissure comme celle-ci se regarde avant de signer.', 'D:petites-creances': 'Si le vendeur refuse de payer, c’est un endroit où réclamer sans avocat, jusqu’à 15 000 $.' } },
  { id: 'cles', nom: 'La remise des clés', pos: [2.62, 3.5, .86], phrase: 'Les papiers sont signés : la maison change de mains.', st: ['L:notaire'] },
  { id: 'thermopompe', nom: 'La thermopompe', pos: [4.7, 1.75, .35], phrase: 'Elle chauffe et climatise. Personne ne peut venir vous la vendre en cognant à la porte.', st: ['L:efficacite-energetique'],
    raisons: { 'L:efficacite-energetique': 'Changer le chauffage est une façon de réduire l’énergie utilisée. Isoler en est une autre.' } },
  { id: 'boite', nom: 'La boîte aux lettres', pos: [4.5, 4.82, .64], phrase: 'Une fois la maison achetée, le prêt continue pendant des années.', st: ['L:hypotheque', 'F:politique-monetaire'],
    raisons: { 'L:hypotheque': 'Le paiement revient, et le prêt se renouvelle à la fin de chaque terme.', 'F:politique-monetaire': 'Une décision prise à la Banque du Canada peut finir par changer un prêt à taux variable.' } }
 ]
};
