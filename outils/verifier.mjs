/* node outils/verifier.mjs : contrôle que les cartes, les correspondances, les fiches et les sources se répondent. */
import { readFileSync, readdirSync } from 'node:fs';
globalThis.window = globalThis; const lire = f => (0, eval)(readFileSync(new URL('../'+f, import.meta.url), 'utf8'));
for (const [, f] of readFileSync(new URL('../index.html', import.meta.url), 'utf8').matchAll(/src="(donnees\/[^"]+)"/g)) lire(f);
const R = RESEAU, mal = [], C = Object.fromEntries(R.couches.map(c => [c.id, R[c.cle]])), ok = k => C[k[0]]?.stations.some(s => s.id === k.slice(2)); let nCor = 0;
R.gares.forEach((g, i) => { ok(g.de) && ok(g.vers) && g.de[0] !== g.vers[0] && g.texte && g.sources.length && g.sources.every(s => R.sources[s]) || mal.push(`lien entre cartes ${i} : ${g.de}, ${g.vers}`); });
/* Une carte : six lignes complètes, chaque sujet sur sa ligne, des liens valides. */
const surTrace = (s, t) => t.slice(1).some((q, i) => { const p = t[i], dx = q[0]-p[0], dy = q[1]-p[1], u = Math.max(0, Math.min(1, ((s.x-p[0])*dx+(s.y-p[1])*dy)/(dx*dx+dy*dy))); return Math.hypot(s.x-p[0]-u*dx, s.y-p[1]-u*dy) < 24; });
for (const c of R.couches) {
  const d = R[c.cle], par = Object.fromEntries(d.stations.map(s => [s.id, s])); c.lettre && c.couleur && c.sur && c.pale && c.signe || mal.push(`${c.cle} : identité incomplète`); d.lignes.length === 6 || mal.push(`${c.cle} : il faut six lignes`);
  d.lignes.forEach((l, i) => { l.nom && l.couleur && l.encre && l.borne?.length === 2 && l.trace?.length > 1 || mal.push(`${c.cle}, ligne ${i+1} incomplète`); });
  for (const s of d.stations) { d.lignes[s.ligne] && surTrace(s, d.lignes[s.ligne].trace) || mal.push(`${c.id}:${s.id} : hors de sa ligne`); if (s.definition && !(s.question && (s.origine || s.sources?.length) && (s.sources || []).every(k => typeof k === 'object' ? k.url : R.sources[k]))) mal.push(`${c.id}:${s.id} : question ou sources`); }
  for (const [a, b] of d.liens) par[a] && par[b] || mal.push(`${c.cle} : lien ${a}, ${b}`);
  /* Les correspondances relient deux lignes différentes, disent pourquoi, et aucune ligne n'est isolée. */
  const cor = d.liens.filter(l => l[3]), reliees = new Set(cor.flatMap(([a, b]) => [par[a].ligne, par[b].ligne])); nCor += cor.length;
  for (const [a, b, t] of cor) t && par[a].ligne !== par[b].ligne || mal.push(`${c.cle} : correspondance ${a}, ${b}`); d.lignes.forEach((l, i) => reliees.has(i) || mal.push(`${c.cle} : la ligne « ${l.nom} » n’a aucune correspondance`));
}
const CLES = ['role', 'corps', 'schemas', 'intervenants', 'cas', 'piege', 'quebec', 'confondre', 'mots', 'chapitres'], TYPES = ['etapes', 'barres', 'calcul', 'colonnes', 'chemins', 'tableau', 'courbe'];
/* Un chapitre : un titre, un sous-titre, un texte, et des parties bien formées. */
const PARTIES = ['titre', 'sous', 'texte', 'avantages', 'faire', 'pieges', 'schemas', 'paires', 'liens', 'dabord'], duos = l => !l || l.length > 0 && l.every(p => Array.isArray(p) && p.length === 2 && p[0] && p[1]), textes = l => !l || Array.isArray(l) && l.every(t => typeof t === 'string' && t);
const chapitre = c => c.titre && c.sous && Object.keys(c).every(k => PARTIES.includes(k)) && Object.keys(c).length > 2 && (!c.dabord || c.schemas || c.paires) && textes(c.texte) && textes(c.avantages) && [c.faire, c.pieges, c.paires, c.liens].every(duos) && (c.liens || []).every(([k]) => ok(k)) && (c.schemas || []).every(q => q.titre && TYPES.includes(q.type) && (q.type !== 'tableau' || q.lignes.every(l => l.length === q.colonnes.length)));
/* « Tout lire » : complet s'il existe, et toujours sourcé. */
for (const c of R.couches) for (const s of R[c.cle].stations) if (s.complet) { const f = s.complet, paires = l => l?.length && l.every(p => p.length === 2 && p[0] && p[1]); (f.chapitres ? f.chapitres.length > 1 && f.chapitres.every(chapitre) : f.etapes?.length > 1 && f.exemple && paires(f.confondre)) && paires(f.mots) && s.verifie && s.sources?.length || mal.push(`${c.id}:${s.id} : « Tout lire » incomplet`); }
for (const [c, f] of Object.entries(R.fiches)) { const ids = R[c].stations.map(s => s.id); for (const id of ids) { const s = f[id]; s?.mots?.length && (s.cas || s.chapitres?.length > 1 && s.chapitres.every(chapitre)) && Object.keys(s).every(k => CLES.includes(k)) && (s.schemas || []).every(q => q.titre && TYPES.includes(q.type)) || mal.push(`${c}, ${id} : suite incomplète`); } Object.keys(f).forEach(id => ids.includes(id) || mal.push(`${c}, ${id} : suite sans fiche`)); }
for (const o of [...R.portes, ...R.motsEnPlus]) ok(o.station) || mal.push(`porte ou mot : ${o.station}`);
for (const [t, k] of R.situations) t && ok(k) || mal.push(`situation : ${t}, ${k}`); for (const c of R.couches) Array.isArray(R.plusLoin[c.id]) && R.plusLoin[c.id].every(i => R[c.cle].lignes[i]) || mal.push(`${c.cle} : plusLoin`);
for (const [m, l] of Object.entries(R.synonymes)) /^[a-z0-9]+$/.test(m) && l.every(s => /^[a-z0-9 ]+$/.test(s)) || mal.push(`synonyme : ${m}`);
/* « Près de moi » : chaque lieu, chaque ville et chaque code postal mène à un territoire connu et à un point au Québec. */
globalThis.PRES = { codes: {} }; const dossier = 'donnees/pres/'; for (const f of ['sante.js', 'territoires.js', 'villes.js']) lire(dossier+f); for (const f of readdirSync(new URL('../'+dossier+'codes', import.meta.url))) lire(dossier+'codes/'+f);
const P = PRES, auQuebec = (lon, lat) => lon > -80 && lon < -57 && lat > 44.900 && lat < 62.700, traces = new Set(P.territoires.features.map(f => f.properties.c)), cles = new Set(), nb = {}; let nCodes = 0;
for (const [id, type, nom, , adresse, , ville, clsc, lon, lat] of P.sante.lieux) { nb[type] = (nb[type] || 0)+1; !cles.has(type+id) && nom && adresse && ville && traces.has(clsc) && auQuebec(lon, lat) || mal.push(`lieu : ${type} ${id} ${nom}`); cles.add(type+id); }
nb.clsc > 400 && nb.urgence > 100 && nb.jeunesse > 20 || mal.push(`lieux : il en manque (${JSON.stringify(nb)})`); for (const c of Object.keys(P.noms)) traces.has(c) || mal.push(`territoire sans tracé : ${c}`);
for (const [nom, , lon, lat, clsc] of P.villes) nom && auQuebec(lon, lat) && clsc.length && clsc.every(c => traces.has(c)) || mal.push(`ville : ${nom}`);
for (const [a, l] of Object.entries(P.codes)) for (const [b, r] of Object.entries(l)) { nCodes++; r.length && r.every(([v, c, lon, lat]) => P.villes[v] && traces.has(c) && auQuebec(lon, lat)) || mal.push(`code postal : ${a} ${b}`); }
console.log(mal.length ? mal.join('\n') : `Tout est cohérent : ${R.couches.length} cartes, ${Object.values(C).flatMap(d => d.stations).length} sujets, ${nCor} correspondances, ${R.gares.length} liens entre cartes ; ${P.sante.lieux.length} lieux, ${P.villes.length} villes, ${nCodes} codes postaux.`); process.exitCode = mal.length ? 1 : 0;
