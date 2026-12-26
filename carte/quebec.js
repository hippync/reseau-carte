/* L'échelle du Québec : 17 régions réelles. Une seule couche colore la carte ; en vue éclatée, chaque couche a sa feuille.
   Ne garde aucun état : la carte lui demande un dessin, un cadre et des étiquettes. */
const Quebec = (() => {
const { REGIONS, parCouche, region } = Registre, { largeur: LG, hauteur: HT } = RESEAU.quebec, PLAT = [1, 0, -.3, .4], ECART = 175;
const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i+2), 16)), melange = (a, b, t) => `rgb(${hex(a).map((v, i) => Math.round(v+(hex(b)[i]-v)*t)).join(',')})`;
/* Quatre classes de tailles semblables, bornées par des valeurs réelles. */
const classes = Object.fromEntries(Registre.COUCHES.filter(c => c.indicateur).map(c => {
  const v = REGIONS.map(r => r.v[c.id]).filter(x => x !== null).sort((a, b) => a-b), n = v.length, bas = [...new Set([0, 1, 2, 3].map(i => v[Math.round(i*n/4)]))], teintes = [melange(c.pale, c.pale, 0), melange(c.pale, c.couleur, .5), c.couleur, c.teinte[0]];
  return [c.id, bas.map((b, i) => ({ de: b, a: i < bas.length-1 ? v.filter(x => x < bas[i+1]).at(-1) : v[n-1], teinte: teintes[i] }))];
}));
const teinte = (c, r) => { const v = c && r.v[c]; return v === null || v === undefined ? '#8E819A' : classes[c]?.findLast(k => v >= k.de).teinte ?? '#8E819A'; };
const nombre = x => x === null || x === undefined ? '–' : x.toLocaleString('fr-CA', { minimumFractionDigits: 1 }), valeur = (c, r) => { const x = r.v[c]; return x === null || x === undefined ? 'pas de chiffre' : nombre(x)+(parCouche[c].indicateur.unite ? '\u00A0%' : ''); };
const formes = (c, choisie, bord) => REGIONS.map(r => `<path data-region="${r.id}" d="${r.d}" fill="${teinte(c, r)}" stroke="${bord}" stroke-width="1" vector-effect="non-scaling-stroke" fill-rule="evenodd"/>`).join('')+(choisie ? `<path d="${region(choisie).d}" fill="none" stroke="#fff" stroke-width="3.5" vector-effect="non-scaling-stroke" pointer-events="none"/>` : '');
const plans = () => [...Calques.allumees()].reverse().map((c, i) => ({ c, x: -.3*HT*.62+30, y: HT*.4*.62, dy: -i*ECART }));
function dessiner(ecl, choisie) {
  if (ecl) return plans().map(p => `<g data-plan="${p.c}" data-dy="${p.dy}"><g transform="translate(0 9) matrix(${PLAT} 0 0)" opacity=".5">${REGIONS.map(r => `<path d="${r.d}" fill="${parCouche[p.c].teinte[0]}"/>`).join('')}</g><g transform="matrix(${PLAT} 0 0)">${formes(p.c, choisie, '#FFFFFF')}</g></g>`).join('');
  const c = Calques.indicateur(), op = c ? Calques.etat.couches[c].opacite : 1; return `<g opacity="${op}">${formes(c, choisie, '#2A1539')}</g>`;
}
const ordre = [...REGIONS].sort((a, b) => (b.b[2]-b.b[0])*(b.b[3]-b.b[1])-(a.b[2]-a.b[0])*(a.b[3]-a.b[1]));
function etiquettes(choisie) {
  if (!Calques.etat.etiquettes && !choisie) return ''; const c = Calques.indicateur();
  return ordre.filter(r => Calques.etat.etiquettes || r.id === choisie).map(r => `<a class="nom region" href="#region-${r.id}" data-x="${r.c[0]}" data-y="${r.c[1]}" ${r.id === choisie ? 'aria-current="true"' : ''}><span>${r.nom}</span>${c ? `<b class="${c}">${valeur(c, r)}</b>` : ''}</a>`).join('');
}
/* Les étiquettes qui se toucheraient sont retirées, les plus grandes régions d'abord ; en zoomant, les autres apparaissent. */
function poser(etiq, cam, z) {
  const mis = [], tous = [...etiq.children].sort((a, b) => !!b.ariaCurrent-!!a.ariaCurrent), t = tous.map(e => [e, e.offsetWidth, e.offsetHeight]);
  for (const [e, w, h] of t) { const x = cam.x+cam.s*e.dataset.x-w/2, y = cam.y+cam.s*e.dataset.y-h/2, libre = x > z.g+4 && x+w < z.d-4 && y > z.h+4 && y+h < z.b-4 && !mis.some(m => x < m[0]+m[2]+4 && x+w > m[0]-4 && y < m[1]+m[3]+4 && y+h > m[1]-4); e.style.visibility = libre ? '' : 'hidden'; e.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`; if (libre) mis.push([x, y, w, h]); }
}
function cadre(id, ecl) {
  if (ecl) { const n = Math.max(1, Calques.allumees().length); return [-.3*HT-20, -(n-1)*ECART-10, LG+10, HT*.4+20]; }
  if (!id) return [0, -10, LG, HT+10]; const [a, b, c, d] = region(id).b, m = Math.max(25, (c-a)*.35, (d-b)*.35); return [a-m, b-m, c+m, d+m];
}
return { dessiner, etiquettes, poser, cadre, plans, classes, teinte, valeur, nombre };
})();
