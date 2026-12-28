/* La recherche : les sujets, puis les cartes et leurs lignes. */
const Recherche = (() => {
const { COUCHES, parCouche, N, ref } = Registre, { esc, nb, embleme } = UI, $ = id => document.getElementById(id);
const dialogue = $('recherche'), champ = $('champ'), resultats = $('resultats');
const simple = t => String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[’']/g, ' ').replace(/œ/g, 'oe');
const INDEX = [
  ...Object.values(N).map(s => ({ genre: 0, href: ref(s.k), c: s.c, titre: s.nom, sous: s.question || `Fiche prévue, ${parCouche[s.c].nom}`, vide: s.vide, majeure: s.majeure, t: simple(s.nom), m: simple(s.motsCles || ''), d: simple([s.question, s.definition, ...(s.points || []), ...Object.values(s.reperes || {}).filter(Boolean), ...(s.complet?.mots || []).map(m => m[0]), parCouche[s.c].lignes[s.ligne].nom, parCouche[s.c].nom].join(' ')) })),
  ...COUCHES.map(c => ({ genre: 1, href: c.cle, c: c.id, titre: 'Carte '+c.nom, sous: c.resume, t: simple(c.nom+' carte'), m: '', d: simple(c.resume) })),
  ...COUCHES.flatMap(c => c.lignes.map((l, i) => ({ genre: 1, href: `${c.cle}-${i+1}`, c: c.id, titre: l.nom, sous: 'Plusieurs sujets, carte '+c.nom, t: simple(l.nom), m: '', d: simple(c.nom) }))),
  { genre: 1, href: 'consulter', c: 'S', titre: 'Où consulter ?', sous: 'Les numéros d’urgence, puis six portes d’entrée pour se faire soigner.', t: 'ou consulter', m: 'urgence numeros 911 811 pharmacie clsc gap medecin', d: '' }];
/* On écrit comme on parle : les petits mots ne comptent pas, un mot familier vaut son synonyme, et une faute de frappe est pardonnée. */
const PETITS = new Set('a ai as au aux avec avoir c ca ce ces cette ci comment d dans de des dois du elle en est et etre fait faire faut il ils j je l la le les leur m ma mal me mes moi mon n ne nos notre nous on ou par pas peut peux plus pour pourquoi premier premiere puis qu quand que quel quelle quelles quels qui quoi s sa se ses si son sont suis sur t ta te tes toi ton trop tu un une va vais veut veux vos votre vous y the my'.split(' '));
const VOCABULAIRE = [...new Set(INDEX.flatMap(e => (e.t+' '+e.m).split(/[^a-z0-9]+/)))].filter(m => m.length > 3);
function ecart(a, b) { let p = [...Array(b.length+1).keys()]; for (let i = 1; i <= a.length; i++) { const l = [i]; for (let j = 1; j <= b.length; j++) l[j] = Math.min(p[j]+1, l[j-1]+1, p[j-1]+(a[i-1] !== b[j-1])); p = l; } return p[b.length]; }
/* Un mot très court doit être entier : « bs » n'est pas « BSIF ». */
function valeur(e, m) { const deb = t => m.length > 3 ? (' '+t).includes(' '+m) : new RegExp(`(^|[^a-z0-9])${m}(?![a-z0-9])`).test(t); return e.t.startsWith(m) && deb(e.t) ? 100 : deb(e.t) ? 70 : deb(e.m) ? 45 : deb(e.d) ? 20 : m.length > 3 && (e.t+e.m).includes(m) ? 12 : 0; }
function variantes(m) {
  const court = m.length > 4 ? m.replace(/s$/, '') : m, l = [[court, 1], ...(RESEAU.synonymes[m] || RESEAU.synonymes[court] || []).map(s => [s, .9])];
  if (m.length < 5 || INDEX.some(e => l.some(([v]) => valeur(e, v)))) return l;
  const proches = VOCABULAIRE.map(v => [v, ecart(m, v)]).filter(([, n]) => n <= (m.length > 7 ? 2 : 1)).sort((a, b) => a[1]-b[1]); return proches.length ? proches.slice(0, 3).map(([v]) => [v, .8]) : l;
}
/* Rend [résultats, exact]. Si aucun sujet ne contient tous les mots, on montre les plus proches. */
function chercher(q) {
  const tous = simple(q).split(/[^a-z0-9]+/).filter(m => m.length > 1 || /\d/.test(m)), utiles = tous.filter(m => !PETITS.has(m)), mots = (utiles.length ? utiles : tous).map(variantes), phrase = simple(q).trim(); if (!mots.length) return [[], true];
  const l = INDEX.map(e => { const p = mots.map(v => Math.max(...v.map(([m, k]) => valeur(e, m)*k))), trouves = p.filter(Boolean).length; return { ...e, trouves, n: p.reduce((a, b) => a+b, 0)+(e.majeure ? 5 : 0)+(mots.length > 1 && (e.t+', '+e.m).includes(phrase) ? 150 : 0)-(e.vide ? 15 : 0)-(e.genre ? 30 : 0) }; }).filter(e => e.trouves).sort((a, b) => b.trouves-a.trouves || b.n-a.n), pleins = l.filter(e => e.trouves === mots.length);
  return pleins.length ? [pleins.slice(0, 18), true] : [l.filter(e => !e.genre && e.n > 15).slice(0, 5), false];
}
const option = e => `<a role="option" aria-selected="false" href="#${e.href}">${embleme(e.c)}<span><b>${esc(e.titre)}</b><span>${esc(e.sous)}</span></span></a>`, situations = () => '<p class="groupe">Ça vous arrive ?</p>'+RESEAU.situations.map(([t, k]) => option({ href: ref(k), c: k[0], titre: t, sous: N[k].question })).join(''); let rang = -1;
function majRecherche() {
  const q = champ.value.trim(), [r, exact] = chercher(q); let html;
  if (!q) html = situations();
  else if (!r.length) html = `<p class="vide">${esc(`Nous n’avons rien trouvé pour « ${q} ». Essayez un seul mot, comme « loyer » ou « impôt ». Le site ne couvre pas tous les sujets.`)}</p>${situations()}`;
  else html = [exact ? 'Sujets' : 'Rien d’exact. Des sujets proches :', 'Cartes et lignes'].map((nom, i) => [nom, r.filter(e => e.genre === i)]).filter(([, l]) => l.length).sort((a, b) => b[1][0].n-a[1][0].n).map(([nom, l]) => `<p class="groupe">${nom}</p>${l.map(option).join('')}`).join('');
  /* Une recherche liée à la détresse ou au danger affiche d'abord les numéros à composer. */
  resultats.innerHTML = (/suicid|mourir|me tuer|detresse|crise|urgen|danger|violence|agress|maltrait|911|avc|infarctus|frappe|battu/.test(simple(q)) ? '<p class="alerte"><b>En danger maintenant ? Composez le 911.</b> Idées suicidaires : 1 866 APPELLE (277-3553), jour et nuit. Aide psychosociale : 811, option 2.</p>' : '')+html;
  resultats.scrollTop = 0; resultats.querySelectorAll('[role=option]').forEach((o, i) => { o.id = 'opt-'+i; }); $('annonce').textContent = q ? nb(r.length, 'résultat') : ''; choisir(q && r.length ? 0 : -1);
}
function choisir(i) {
  const o = [...resultats.querySelectorAll('[role=option]')]; rang = o.length ? Math.max(-1, Math.min(o.length-1, i)) : -1; o.forEach((e, n) => e.setAttribute('aria-selected', n === rang));
  if (rang >= 0) { champ.setAttribute('aria-activedescendant', o[rang].id); o[rang].scrollIntoView({ block: 'nearest' }); } else champ.removeAttribute('aria-activedescendant');
}
const ouvrirRecherche = () => { if (dialogue.open) return; dialogue.showModal(); champ.value = ''; majRecherche(); champ.focus(); };
champ.addEventListener('input', majRecherche);
champ.addEventListener('keydown', e => { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); choisir(rang+(e.key === 'ArrowDown' ? 1 : -1)); } if (e.key === 'Enter') { e.preventDefault(); resultats.querySelectorAll('[role=option]')[Math.max(0, rang)]?.click(); } });
dialogue.addEventListener('click', e => { if (e.target === dialogue) dialogue.close(); });
return { ouvrir: ouvrirRecherche, dialogue, chercher, simple };
})();
