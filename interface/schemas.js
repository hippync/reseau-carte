/* « Tout lire » : la suite d'une fiche, dans le même panneau, pour toutes les cartes.
   Les sections s'affichent dans l'ordre des clés de la fiche. Une clé absente n'affiche rien.
   Une station majeure a des chapitres à la place du bouton : on ouvre seulement celui dont on a besoin. */
const Schemas = (() => {
const { esc, liste } = UI;
const duo = ([t, d]) => `<li><b>${esc(t)}</b><span>${esc(d)}</span></li>`, bout = ([t, d]) => `<p class="bout"><b>${esc(t)}</b><span>${esc(d)}</span></p>`;
const paires = l => `<dl>${l.map(([m, t]) => `<div><dt>${esc(m)}</dt><dd>${esc(t)}</dd></div>`).join('')}</dl>`;
const TYPES = {
  etapes: f => `<ol>${f.etapes.map(duo).join('')}</ol>`,
  barres: f => { const max = Math.max(...f.lignes.map(l => l.valeur)); return `<ul class="s-barres">${f.lignes.map(l => `<li><span>${esc(l.nom)}</span><b>${esc(l.affiche)}</b><span class="piste" aria-hidden="true"><i style="width:${l.valeur/max*100}%">${l.part ? `<i style="width:${l.part/l.valeur*100}%"></i>` : ''}</i></span></li>`).join('')}</ul>${f.legende ? `<p class="s-legende"><span><i class="fonce"></i>${esc(f.legende[0])}</span><span><i></i>${esc(f.legende[1])}</span></p>` : ''}`; },
  calcul: f => `<dl class="s-calcul">${f.lignes.map(([v, n]) => `<div><dt>${esc(n)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`,
  colonnes: f => `<div class="s-colonnes">${f.colonnes.map(c => `<div><h4>${esc(c.titre)}</h4><ul>${c.lignes.map(duo).join('')}</ul></div>`).join('')}</div>`,
  chemins: f => `<div class="s-chemins">${bout(f.depart)}<ul>${f.voies.map(duo).join('')}</ul>${bout(f.arrivee)}</div>`,
  /* Dans un panneau étroit, chaque rangée du tableau devient un petit bloc. Les rôles gardent le tableau pour les lecteurs d'écran. */
  tableau: f => `<table role="table"><thead role="rowgroup"><tr role="row">${f.colonnes.map(c => `<th role="columnheader" scope="col">${esc(c)}</th>`).join('')}</tr></thead><tbody role="rowgroup">${f.lignes.map(l => `<tr role="row">${l.map((c, i) => i ? `<td role="cell"><span aria-hidden="true">${esc(f.colonnes[i])}</span><span>${esc(c)}</span></td>` : `<th role="rowheader" scope="row">${esc(c)}</th>`).join('')}</tr>`).join('')}</tbody></table>`,
  courbe: () => `<svg class="s-courbe" viewBox="0 0 520 300" role="img" aria-label="La satisfaction monte lentement avec les gains. La douleur descend environ deux fois plus vite avec les pertes."><path class="axe" d="M20 130H500M260 14V286"/><path class="trait" d="M40 272C90 262 180 236 260 130C320 88 400 74 480 70"/><text x="500" y="156" text-anchor="end">Gain</text><text x="20" y="118">Perte</text><text x="272" y="30">Satisfaction</text><text x="272" y="284">Douleur</text></svg>`
};
const figure = f => `<figure><figcaption><h3>${esc(f.titre)}</h3>${f.sous ? `<p class="second">${esc(f.sous)}</p>` : ''}</figcaption>${TYPES[f.type](f)}${f.note ? `<p class="second petit">${esc(f.note)}</p>` : ''}</figure>`;
const encadre = (titre, t) => `<div class="exemple"><h3>${titre}</h3><p>${t}</p></div>`;
const pas = l => `<ol>${l.map(e => `<li>${esc(e)}</li>`).join('')}</ol>`;
/* Des étapes qui commencent par un verbe (« Lire l’avis ») disent quoi faire : elles sortent de « Tout lire ». Les autres expliquent un mécanisme. */
const agir = s => { const e = s.complet?.etapes; return !!e && e.filter(t => /(^|[,:] )(?:En |Se |S’|Ne (?:rien|pas) )?[\p{L}]+(?:er|ir|re)(?![\p{L}])/u.test(t.split('.')[0])).length > e.length/2; };
const quoiFaire = s => agir(s) ? `<div class="complet agir"><h3>Quoi faire</h3>${pas(s.complet.etapes)}</div>` : '';
const SECTIONS = {
  role: t => `<h3>Son rôle</h3><p>${esc(t)}</p>`,
  corps: l => paires(l),
  etapes: l => `<h3>Comment ça marche</h3>${pas(l)}`,
  schemas: l => l.map(figure).join(''),
  intervenants: l => `<h3>Qui intervient</h3>${paires(l)}`,
  exemple: t => encadre('Un exemple inventé', esc(t)),
  cas: t => encadre('Concrètement', esc(t)),
  piege: p => encadre('Le piège fréquent', `<b>${esc(p.titre)}.</b> ${esc(p.texte)}`),
  quebec: t => encadre('Au Québec', esc(t)),
  confondre: l => `<h3>À ne pas confondre</h3>${paires(l)}`,
  mots: l => `<div class="mots"><h3>Mots à connaître</h3>${paires(l)}</div>`
};
/* Un chapitre : ce que c'est, les avantages, quoi faire, les pièges, puis un exemple chiffré. Ses parties s'affichent dans cet ordre.
   Avec `dabord: true`, les schémas et les paires passent avant les conseils : on comprend d'abord, on agit ensuite. */
const PARTIES = {
  texte: l => l.map(t => `<p>${esc(t)}</p>`).join(''),
  avantages: l => `<h4>Les avantages</h4><ul class="points">${l.map(t => `<li>${esc(t)}</li>`).join('')}</ul>`,
  faire: l => `<h4>Quoi faire</h4><ol>${l.map(duo).join('')}</ol>`,
  pieges: l => `<div class="exemple"><h4>Les pièges</h4>${paires(l)}</div>`,
  schemas: l => l.map(figure).join(''),
  paires,
  liens: l => liste(l)
};
const DABORD = [...new Set(['texte', 'schemas', 'paires', ...Object.keys(PARTIES)])];
const chapitre = c => `<details class="chapitre"><summary><h3>${esc(c.titre)}</h3><span>${esc(c.sous)}</span></summary><div>${(c.dabord ? DABORD : Object.keys(PARTIES)).map(k => c[k] ? PARTIES[k](c[k]) : '').join('')}</div></details>`;
const toutLire = s => s.complet?.chapitres ? `<div class="complet ${s.c}">${[...s.complet.chapitres, { titre: 'Mots à connaître', sous: 'Les mots importants, en clair', paires: s.complet.mots }].map(chapitre).join('')}</div>` : s.complet ? `<details class="complet ${s.c}"><summary><span class="ferme">Tout lire</span><span class="ouvert">Réduire</span></summary><div>${Object.entries(s.complet).filter(([k]) => k !== 'etapes' || !agir(s)).map(([k, v]) => SECTIONS[k](v)).join('')}</div></details>` : '';
return { toutLire, quoiFaire };
})();
