/* Le panneau à droite d'une carte : un sujet, une ligne, ou la liste de tous les sujets. */
const Fiche = (() => {
const { parCouche, N, VERIFIE } = Registre, { esc, nb, rond, embleme, cles, sources, liste } = UI, $ = id => document.getElementById(id), boite = $('fiche'), corps = $('corps-fiche'), ou = $('ou');
/* Ce qui presse reste visible ; le reste se déplie. */
const PRESSE = [['delai', 'Délai'], ['contact', 'À qui parler']], AUTRES = [['cout', 'Coût'], ['preuves', 'À garder']];
/* Les sujets qui sont aussi un lieu : un bouton mène à « Près de moi ». */
const PRES_DE_MOI = { 'S:clsc': 'Trouver mon CLSC', 'S:urgence': 'Trouver une urgence près de moi', 'E:primaire': 'Trouver une école près de moi', 'E:secondaire': 'Trouver une école près de moi', 'E:choisir-son-ecole': 'Trouver mon centre de services scolaire', 'E:centre-de-services-scolaire': 'Trouver mon centre de services scolaire', 'E:cegep': 'Trouver un cégep près de moi', 'E:universite': 'Trouver une université près de moi', 'E:formation-professionnelle': 'Trouver un centre près de moi', 'E:formation-continue': 'Trouver un centre près de moi' };
let part = 0, memoire = null;      /* part : la fiche glisse vers la sortie avant de disparaître. memoire : où on en était dans la liste */
const retenir = () => { if (corps.dataset.liste) memoire = { c: corps.dataset.liste, y: corps.scrollTop, ouverts: [...corps.querySelectorAll('details')].map(d => d.open) }; delete corps.dataset.liste; };
const cacher = () => { clearTimeout(part); part = 0; retenir(); boite.classList.remove('sort'); boite.inert = false; boite.hidden = true; corps.innerHTML = ou.innerHTML = ''; };
function peindre(html, dessus = '') { if (part) cacher(); retenir(); ou.innerHTML = dessus; corps.innerHTML = html; boite.hidden = false; corps.scrollTop = 0; }
function fermer(net) { if (net || UI.calme()) cacher(); else if (!boite.hidden && !part) { boite.classList.add('sort'); boite.inert = true; part = setTimeout(cacher, 240); } }
const reperes = (s, l) => `<dl class="reperes">${l.map(([r, n]) => `<div><dt>${n}</dt><dd ${s.reperes[r] ? '' : 'class="second"'}>${esc(s.reperes[r] || 'Non précisé dans les pages lues.')}</dd></div>`).join('')}</dl>`;
const pli = (titre, html) => `<details class="pli"><summary>${titre}</summary>${html}</details>`;
/* La réponse, le délai et à qui parler, quoi faire, puis le reste replié. */
function sujet(k) {
  const s = N[k], C = parCouche[s.c], lies = [...s.change, ...s.avec, ...s.g.map(([q, g]) => [q, g.texte])];
  const texte = s.vide ? '<p class="prevue"><b>Fiche prévue.</b> Elle n’est pas encore écrite. Elle le sera quand son contenu aura été vérifié.</p>' : `<p class="question">${esc(s.question)}</p>${s.orientation ? '<p class="alerte"><b>Danger immédiat ? Composez le 911.</b> Idées suicidaires : 1 866 APPELLE (277-3553), jour et nuit.</p>' : ''}<p>${esc(s.definition)}</p>${s.alerte ? `<p class="prevue">${esc(s.alerte)}</p>` : ''}${s.points?.length ? `<ul class="points">${s.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul>` : ''}${s.reperes ? reperes(s, PRESSE) : ''}${PRES_DE_MOI[k] ? `<a class="bouton vers-pres" href="#pres-de-moi${k[0] === 'E' ? '/education' : ''}">${PRES_DE_MOI[k]}</a>` : ''}${Schemas.quoiFaire(s)}${Schemas.toutLire(s)}`;
  peindre(`<h2 tabindex="-1" data-sujet="${s.c}">${esc(s.nom)}</h2>${texte}
    <div class="plis">${s.reperes ? pli('Coût et papiers à garder', reperes(s, AUTRES)) : ''}${lies.length ? pli(`${lies.length > 1 ? 'Sujets liés' : 'Sujet lié'} (${lies.length})`, liste(lies, s.c)) : ''}${sources([...cles(s.sources), ...s.g.flatMap(([, g]) => cles(g.sources))], s.verifie || VERIFIE, s.origine || '')}</div>
    ${s.orientation ? '<a class="bouton" href="#consulter">Où consulter ?</a>' : ''}<p class="second petit">Information générale, pas un avis juridique ni médical.${'SD'.includes(s.c) ? ' Urgence : 911. Santé : 811.' : ''}</p>`,
    `<a class="ligne-de" href="#${C.cle}-${s.ligne+1}">${embleme(s.c)}<span>${esc(C.lignes[s.ligne].nom)}</span></a>`);
  Glossaire.souligner(corps, s.c);
}
const deLigne = (C, i) => C.stations.filter(s => s.ligne === i).map(s => [C.id+':'+s.id]);
function ligne(C, i) {
  const l = C.lignes[i], ks = deLigne(C, i), suite = (i+1)%C.lignes.length;
  peindre(`<h2 tabindex="-1">${esc(l.nom)}</h2>${l.question ? `<p class="question">${esc(l.question)}</p>` : ''}${l.resume ? `<p>${esc(l.resume)}</p>` : ''}
    <h3>${nb(ks.length, 'sujet')}</h3>${liste(ks)}<a class="bouton" href="#${C.cle}-${suite+1}">Suite : ${esc(C.lignes[suite].nom)}</a>`, `<span class="ligne-de">${embleme(C.id)}<span>${C.nom}</span></span>`);
}
/* Tous les sujets d'une carte : les essentiels, puis une ligne à ouvrir à la fois. */
function tout(C) {
  const groupes = C.lignes.map((l, i) => [l, i, deLigne(C, i).filter(([k]) => !N[k].majeure)]).filter(g => g[2].length), bloc = l => l.map(([x, i, ks]) => `<details class="chapitre"><summary><h3>${rond(C.id, i)}${esc(x.nom)}</h3><span>${esc(ks.map(([k]) => N[k].nom).join(', '))}</span></summary>${liste(ks)}</details>`).join('');
  const plus = groupes.filter(g => C.plus.includes(g[1])), autres = groupes.filter(g => !C.plus.includes(g[1])), garde = memoire?.c === C.id && memoire;
  peindre(`<h2 tabindex="-1">${C.nom} : les sujets</h2><h3>Pour commencer</h3>${liste(C.stations.map(s => N[C.id+':'+s.id]).filter(s => s.majeure).map(s => [s.k]))}<h3>Les autres sujets</h3><div class="lignes">${bloc(autres)}</div>${plus.length ? `<h3>Pour aller plus loin</h3><div class="lignes">${bloc(plus)}</div>` : ''}`, `<span class="ligne-de">${embleme(C.id)}<span>${C.nom}</span></span>`);
  corps.dataset.liste = C.id; if (garde) { corps.querySelectorAll('details').forEach((d, n) => { d.open = garde.ouverts[n]; }); corps.scrollTop = garde.y; }
}
return { corps, sujet, ligne, tout, fermer, oublier: () => { memoire = null; }, get ouverte() { return !boite.hidden && !part; }, titre: () => boite.hidden || part ? null : corps.querySelector('h2') };
})();
