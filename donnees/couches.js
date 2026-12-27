/* Le registre des cartes. L'ordre est celui des étages de l'accueil, de haut en bas, et celui du menu.
   cle : nom dans RESEAU et dans l'adresse ; pale : fond de la carte ; plan : dessus de l'étage ; batiment : son dessin dans carte/dessin.js. */
RESEAU.couches = [
 { id: 'F', lettre: 'F', cle: 'finance', batiment: 'caisse', couleur: '#14805E', sur: '#FFFFFF', pale: '#D3F0E3', plan: '#8AD8B8' },
 { id: 'E', lettre: 'É', cle: 'education', batiment: 'ecole', couleur: '#F2B705', sur: '#241330', pale: '#FFE9A3', plan: '#FFD450' },
 { id: 'S', lettre: 'S', cle: 'sante', batiment: 'pharmacie', couleur: '#2468D8', sur: '#FFFFFF', pale: '#D5E5FD', plan: '#8FB8FA' },
 { id: 'L', lettre: 'L', cle: 'logement', batiment: 'maison', couleur: '#C4451F', sur: '#FFFFFF', pale: '#FBD5C6', plan: '#F7A78E' },
 { id: 'D', lettre: 'D', cle: 'droits', batiment: 'palais', couleur: '#8E3BB8', sur: '#FFFFFF', pale: '#EFD9F8', plan: '#D6A6EE' }
];
