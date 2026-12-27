/* Le registre : relie couches, stations, lieux, objets et gares. Aucune interface, aucun état. */
const Registre = (() => {
const COUCHES = RESEAU.couches.map(c => ({ ...RESEAU[c.cle], ...c })), parCouche = Object.fromEntries(COUCHES.map(c => [c.id, c]));
const GARES = RESEAU.gares, LIEUX = RESEAU.lieux, HORIZON = { ...RESEAU.horizon, id: 'horizon' }, SOURCES = RESEAU.sources, TRAJETS = RESEAU.trajets, VIES = RESEAU.vies.filter(v => TRAJETS[v.id]);
const N = {}; for (const c of COUCHES) for (const s of c.stations) N[c.id+':'+s.id] = { ...s, k: c.id+':'+s.id, c: c.id, vide: !s.definition, complet: s.complet || RESEAU.fiches[c.cle]?.[s.id], avec: [], lieux: [], g: [] };
/* Les liens expliqués entre deux sujets d'une même couche : [un, autre, raison]. Sans raison, rien ne s'affiche. */
for (const c of COUCHES) for (const [a, b, t] of c.liens || []) if (t) { const x = c.id+':'+a, y = c.id+':'+b; N[x].avec.push([y, t]); N[y].avec.push([x, t]); }
GARES.forEach((g, i) => { N[g.de].g.push(i); N[g.vers].g.push(i); });
for (const l of [...LIEUX, HORIZON]) { l.st = [...new Set([...l.gares.flatMap(i => [GARES[i].de, GARES[i].vers]), ...l.plus])]; l.objets = RESEAU.objets[l.id] || []; l.st.forEach(k => N[k].lieux.push(l)); }
/* Les couleurs viennent du registre : une classe par couche, --c (aplat), --p (fond pâle), --t (texte sur l'aplat). */
document.head.append(Object.assign(document.createElement('style'), { textContent: COUCHES.map(c => `.${c.id}{--c:${c.couleur};--p:${c.pale};--t:${c.sur}}`).join('') }));
const ids = COUCHES.map(c => c.id), ref = k => k[0].toLowerCase()+'-'+k.slice(2), cleDe = r => { const k = r[0]?.toUpperCase()+':'+r.slice(2); return r[1] === '-' && Object.hasOwn(N, k) ? k : null; };
const REGIONS = RESEAU.quebec.regions; for (const c of COUCHES) c.indicateur = RESEAU.indicateurs[c.id];
return { COUCHES, REGIONS, region: id => REGIONS.find(r => r.id === id), ids, parCouche, N, GARES, LIEUX, HORIZON, SOURCES, TRAJETS, VIES, VERIFIE: '2026-12-26', ref, cleDe, lieu: id => LIEUX.find(l => l.id === id), /* L'endroit d'un sujet dans un lieu : celui d'où l'on vient (pref), sinon le premier. */
  objetDe: (l, k, pref) => l.objets.find(o => o.id === pref && o.st.includes(k)) || l.objets.find(o => o.st.includes(k)), raison: (o, k) => o?.raisons?.[k] || N[k].pourquoi };
})();
