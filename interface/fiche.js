/* Le panneau à droite d'une carte : un sujet, une ligne, ou la liste de tous les sujets. */
const Fiche = (() => {
const { parCouche, N, VERIFIE } = Registre, { esc, nb, pastille, cles, sources, liste } = UI, $ = id => document.getElementById(id), boite = $('fiche'), corps = $('corps-fiche');
const REPERES = [['preuves', 'À garder'], ['delai', 'Délai'], ['contact', 'À qui parler'], ['cout', 'Coût']];
let part = 0;      /* la fiche glisse vers la sortie avant de disparaître */
const cacher = () => { clearTimeout(part); part = 0; boite.classList.remove('sort'); boite.inert = false; boite.hidden = true; corps.innerHTML = ''; };
function peindre(html) { if (part) cacher(); corps.innerHTML = html; boite.hidden = false; corps.scrollTop = 0; }
function fermer(net) { if (net || UI.calme()) cacher(); else if (!boite.hidden && !part) { boite.classList.add('sort'); boite.inert = true; part = setTimeout(cacher, 240); } }
const ligneDe = (C, i) => `<a class="ligne-de" href="#${C.cle}-${i+1}">${pastille(C.id, i)}<span>${esc(C.lignes[i].nom)}</span></a>`;
const section = (titre, paires) => paires.length ? `<h3>${titre}</h3>${liste(paires)}` : '';
function sujet(k) {
  const s = N[k], C = parCouche[s.c];
  const texte = s.vide ? '<p class="prevue"><b>Fiche prévue.</b> Elle n’est pas encore écrite. Elle le sera quand son contenu aura été vérifié.</p>' : `<p class="question">${esc(s.question)}</p>${s.orientation ? '<p class="alerte"><b>Danger immédiat ? Composez le 911.</b> Idées suicidaires : 1 866 APPELLE (277-3553), jour et nuit.</p>' : ''}<p>${esc(s.definition)}</p>${s.alerte ? `<p class="prevue">${esc(s.alerte)}</p>` : ''}${s.points?.length ? `<ul class="points">${s.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul>` : ''}${s.reperes ? `<dl class="reperes">${REPERES.map(([r, n]) => `<div><dt>${n}</dt><dd ${s.reperes[r] ? '' : 'class="second"'}>${esc(s.reperes[r] || 'Non précisé dans les pages lues.')}</dd></div>`).join('')}</dl>` : ''}${Schemas.toutLire(s)}`;
  peindre(`${ligneDe(C, s.ligne)}<h2 tabindex="-1" data-sujet="${s.c}">${esc(s.nom)}</h2>${texte}
    ${section(s.change.length > 1 ? 'Sujets liés' : 'Sujet lié', s.change)}${section('Dans les autres cartes', s.g.map(([q, g]) => [q, g.texte]))}${s.c === 'S' ? '<a class="bouton" href="#consulter">Où consulter ?</a>' : ''}
    ${sources([...cles(s.sources), ...s.g.flatMap(([, g]) => cles(g.sources))], s.verifie || VERIFIE, s.origine || '')}<p class="second petit">Information générale, pas un avis juridique ni médical. Urgence : 911. Santé : 811.</p>`);
  Glossaire.souligner(corps, s.c);
}
const deLigne = (C, i) => C.stations.filter(s => s.ligne === i).map(s => [C.id+':'+s.id]);
function ligne(C, i) {
  const l = C.lignes[i], ks = deLigne(C, i), suite = (i+1)%C.lignes.length;
  peindre(`<p class="ligne-de">${pastille(C.id, i)}<span>Ligne ${i+1}</span></p><h2 tabindex="-1">${esc(l.nom)}</h2>${l.question ? `<p class="question">${esc(l.question)}</p>` : ''}${l.resume ? `<p>${esc(l.resume)}</p>` : ''}
    <h3>${nb(ks.length, 'sujet')} sur cette ligne</h3>${liste(ks)}<a class="bouton" href="#${C.cle}-${suite+1}">Ligne suivante : ${esc(C.lignes[suite].nom)}</a>`);
}
const tout = C => peindre(`<h2 tabindex="-1">${C.nom} : tous les sujets</h2><h3>Pour commencer</h3>${liste(C.stations.map(s => N[C.id+':'+s.id]).filter(s => s.majeure).map(s => [s.k]))}${C.lignes.map((l, i) => `<h3>${ligneDe(C, i)}</h3>${liste(deLigne(C, i))}`).join('')}`);
return { corps, sujet, ligne, tout, fermer, get ouverte() { return !boite.hidden && !part; }, titre: () => corps.querySelector('h2') };
})();
