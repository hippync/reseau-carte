/* Le registre des cartes. L'ordre est celui des étages de l'accueil, de haut en bas, et celui du menu.
   cle : nom dans RESEAU et dans l'adresse ; sur : texte posé sur la couleur ; pale : fond de la carte ; signe : son pictogramme (24 sur 24), le même sur la façade, dans le menu et sur la carte. */
RESEAU.couches = [
 { id: 'F', lettre: 'F', cle: 'finance', couleur: '#14805E', sur: '#FFFFFF', pale: '#D3F0E3', signe: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM15 9c-.6-1.200-1.700-1.600-3-1.600-1.700 0-2.900.8-2.900 2.200 0 3 5.900 1.700 5.900 4.700 0 1.500-1.300 2.300-3 2.300-1.500 0-2.600-.6-3.100-1.700M12 5.700v12.600' },
 { id: 'E', lettre: 'É', cle: 'education', couleur: '#F2B705', sur: '#241330', pale: '#FFE9A3', signe: 'M2 9.500 12 5l10 4.500L12 14zM6 11.500V16c3 2.700 9 2.700 12 0v-4.500M22 9.500V15' },
 { id: 'S', lettre: 'S', cle: 'sante', couleur: '#2468D8', sur: '#FFFFFF', pale: '#D5E5FD', signe: 'M9.300 4h5.400v5.300H20v5.400h-5.300V20H9.300v-5.300H4V9.300h5.300z' },
 { id: 'L', lettre: 'L', cle: 'logement', couleur: '#C4451F', sur: '#FFFFFF', pale: '#FBD5C6', signe: 'M3.500 11.500 12 4l8.500 7.500M6 9.500V20h12V9.500M10 20v-6h4v6' },
 { id: 'D', lettre: 'D', cle: 'droits', couleur: '#8E3BB8', sur: '#FFFFFF', pale: '#EFD9F8', signe: 'M12 3.500V20M7.500 20h9M5 7h14M5 7l-3 7.500h6zM19 7l-3 7.500h6z' }
];
/* Les lignes « Pour aller plus loin » : des sujets utiles, mais pas pour la vie de tous les jours. Leur tracé est plus pâle, et elles passent à la fin de la liste. */
RESEAU.plusLoin = { F: [1, 2, 3, 4, 5], E: [5], S: [4, 5], L: [5], D: [] };
