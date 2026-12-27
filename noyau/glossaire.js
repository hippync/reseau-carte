/* Le glossaire : dans une fiche, un mot connu est souligné et s'explique sur place. Les mots viennent des fiches et de donnees/glossaire.js. */
const Glossaire = (() => {
const { N, COUCHES } = Registre, cleMot = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/œ/g, 'oe').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''), par = new Map();
const ajouter = (mot, def, k) => { const id = cleMot(mot); if (!par.has(id)) par.set(id, { id, mot, sens: [] }); const m = par.get(id); if (!m.sens.some(s => s.def === def)) m.sens.push({ def, k }); };
for (const s of Object.values(N)) for (const [m, d] of s.complet?.mots || []) ajouter(m, d, s.k);
for (const m of RESEAU.motsEnPlus) ajouter(m.terme, m.definition, m.station);
const MOTS = [...par.values()], champs = m => [...new Set(m.sens.map(s => s.k[0]))];
/* Le bon sens d'un mot selon la couche où on le lit. */
const sens = (m, c) => m.sens.find(s => s.k[0] === c) || m.sens[0];
/* Les tournures à souligner. Finance et Santé ont leur liste ; ailleurs, le mot lui-même suffit. */
const TOURNURES = RESEAU.tournures.map(([c, motif, mot]) => ({ c, motif, m: par.get(cleMot(mot)) })), REGLES = Object.fromEntries(COUCHES.map(C => {
  const l = [...TOURNURES.filter(t => t.c === C.id), ...(['F', 'S'].includes(C.id) ? [] : MOTS.filter(m => champs(m).includes(C.id)).map(m => ({ motif: m.mot.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')+'s?', m })))].filter(t => t.m).sort((a, b) => b.motif.length-a.motif.length);
  return [C.id, l.length ? { l: l.map(t => ({ re: new RegExp(`^(?:${t.motif})$`, 'iu'), m: t.m })), re: new RegExp(`(?<![\\p{L}\\p{N}-])(?:${l.map(t => t.motif).join('|')})(?![\\p{L}\\p{N}-])`, 'giu') } : null];
}));
/* Garde sur la même ligne le mot souligné, son « l’ » et sa ponctuation. */
function coller(l) {
  l.forEach((b, i) => {
    if (typeof b === 'string') return; const avant = l[i-1].match(/(?:\p{L}+’|[(«]\u00a0?)*$/u)[0], apres = l[i+1].match(/^\u00a0?[.,;:!?)»…]*/)[0]; if (!avant && !apres.trim()) return;
    l[i-1] = l[i-1].slice(0, l[i-1].length-avant.length); l[i+1] = l[i+1].slice(apres.length); l[i] = Object.assign(document.createElement('span'), { className: 'colle' }); l[i].append(avant, b, apres);
  });
  return l;
}
/* Souligne la première apparition de chaque mot dans une fiche déjà affichée, et dans chaque chapitre : on peut n'en ouvrir qu'un. */
function souligner(racine, c) {
  const R = REGLES[c]; if (!R) return; const parts = new Map(), textes = [], w = document.createTreeWalker(racine, NodeFilter.SHOW_TEXT, { acceptNode: t => t.parentElement.closest('a, button, summary, h2, h3, h4, dt, svg, figure, .alerte, .sources, .ligne-de, .question, .mots, .liste, .lecteur') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
  while (w.nextNode()) textes.push(w.currentNode);
  for (const t of textes) {
    const s = t.data, part = t.parentElement.closest('.chapitre'), vus = parts.get(part) || new Set(); parts.set(part, vus); let fin = 0; const morceaux = [];
    for (const x of s.matchAll(R.re)) { const m = R.l.find(q => q.re.test(x[0]))?.m; if (!m || vus.has(m.id)) continue; vus.add(m.id); const b = Object.assign(document.createElement('button'), { type: 'button', className: 'mot', textContent: x[0] }); b.dataset.mot = m.id; b.setAttribute('aria-expanded', 'false'); morceaux.push(s.slice(fin, x.index), b); fin = x.index+x[0].length; }
    if (morceaux.length) t.replaceWith(...coller([...morceaux, s.slice(fin)]));
  }
}
/* Ouvre ou ferme la définition, juste après le mot touché. */
function definir(b) {
  const ouvert = b.getAttribute('aria-expanded') === 'true'; b.setAttribute('aria-expanded', !ouvert); if (ouvert) { b.nextElementSibling?.matches('.def') && b.nextElementSibling.remove(); return; }
  const m = par.get(b.dataset.mot), s = sens(m, document.querySelector('[data-sujet]')?.dataset.sujet); b.insertAdjacentHTML('afterend', `<span class="def" role="note"><b>${UI.esc(m.mot)}.</b> ${UI.esc(s.def)}</span>`);
}
return { souligner, definir };
})();
