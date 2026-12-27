/* Le registre : relie cartes, sujets et correspondances. Aucune interface, aucun état. */
const Registre = (() => {
const COUCHES = RESEAU.couches.map(c => ({ ...RESEAU[c.cle], ...c, plus: RESEAU.plusLoin[c.id] })), parCouche = Object.fromEntries(COUCHES.map(c => [c.id, c])), GARES = RESEAU.gares, SOURCES = RESEAU.sources;
/* N : tous les sujets. avec : les liens expliqués dans la même carte ; change : ceux qui sont dessinés, les correspondances ; g : les liens vers une autre carte. */
const N = {}; for (const c of COUCHES) for (const s of c.stations) N[c.id+':'+s.id] = { ...s, k: c.id+':'+s.id, c: c.id, vide: !s.definition, complet: s.complet || RESEAU.fiches[c.cle]?.[s.id], majeure: !!(s.complet || RESEAU.fiches[c.cle]?.[s.id])?.chapitres, avec: [], change: [], g: [] };
for (const c of COUCHES) for (const [a, b, t, dessine] of c.liens) if (t) { const x = c.id+':'+a, y = c.id+':'+b, ou = dessine ? 'change' : 'avec'; N[x][ou].push([y, t]); N[y][ou].push([x, t]); }
for (const g of GARES) { N[g.de].g.push([g.vers, g]); N[g.vers].g.push([g.de, g]); }
/* Les couleurs viennent du registre : une classe par carte, --c (aplat), --p (fond pâle), --t (texte sur l'aplat). */
document.head.append(Object.assign(document.createElement('style'), { textContent: COUCHES.map(c => `.${c.id}{--c:${c.couleur};--p:${c.pale};--t:${c.sur}}`).join('') }));
const ref = k => k[0].toLowerCase()+'-'+k.slice(2), cleDe = r => { const k = r[0]?.toUpperCase()+':'+r.slice(2); return r[1] === '-' && Object.hasOwn(N, k) ? k : null; };
return { COUCHES, parCouche, N, SOURCES, VERIFIE: '2026-12-26', ref, cleDe };
})();
