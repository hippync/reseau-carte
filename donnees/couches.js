/* Le registre des couches. Pour en ajouter une : un fichier de données (nom, lignes, stations) et une entrée ici.
   Tout le reste (panneau, légende, recherche, dessin, adresses) s'en déduit.
   cle : nom dans RESEAU et dans l'adresse ; pale : fond des cartes ; teinte : [sombre, clair] du dessin ; plan : couleur du plan soulevé.
   L'ordre est celui du panneau, et celui de la vue éclatée, de haut en bas. */
RESEAU.couches = [
 { id: 'F', lettre: 'F', cle: 'finance', couleur: '#14805E', sur: '#FFFFFF', pale: '#D3F0E3', teinte: ['#0B5A41', '#E4F8EE'], plan: '#8AD8B8' },
 { id: 'E', lettre: 'É', cle: 'education', couleur: '#F2B705', sur: '#241330', pale: '#FFE9A3', teinte: ['#A87400', '#FFF1BF'], plan: '#FFD450' },
 { id: 'S', lettre: 'S', cle: 'sante', couleur: '#2468D8', sur: '#FFFFFF', pale: '#D5E5FD', teinte: ['#17479E', '#E2EDFF'], plan: '#8FB8FA' },
 { id: 'L', lettre: 'L', cle: 'logement', couleur: '#C4451F', sur: '#FFFFFF', pale: '#FBD5C6', teinte: ['#96331A', '#FFE4DA'], plan: '#F7A78E' },
 { id: 'D', lettre: 'D', cle: 'droits', couleur: '#8E3BB8', sur: '#FFFFFF', pale: '#EFD9F8', teinte: ['#6B2391', '#F7E8FE'], plan: '#D6A6EE' }
];
