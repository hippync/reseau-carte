/* Les pages de référence : où consulter, glossaire, qui fait quoi, public ou privé. */
const Reference = (() => {
const { N, COUCHES, parCouche, ref } = Registre, { esc, nb, sources, cles } = UI, O = RESEAU.outils, MAJ = '2026-12-27';
const PAGES = [['consulter', 'Où consulter ?', 'Les numéros d’urgence, puis six portes d’entrée pour se faire soigner.', 'urgence numeros 911 811 pharmacie clsc gap medecin'], ['glossaire', 'Glossaire', `${Glossaire.MOTS.length} mots et sigles expliqués simplement.`, 'mots definitions sigles lexique'], ['qui-fait-quoi', 'Qui fait quoi en santé ?', 'Qui décide, qui gère, qui paie et à qui se plaindre.', 'ministere ramq sante quebec inesss plainte'], ['public-ou-prive', 'Public ou privé ?', 'Pour 15 services de santé : qui l’offre et qui le paie.', 'payer ramq prive assurance couvert']];
const tete = (t, p) => `<h1 tabindex="-1">${esc(t)}</h1><p class="chapeau">${esc(p)}</p>`, src = (...ks) => sources(ks.flatMap(k => cles(N[k].sources)), MAJ);
const fiche = (k, t) => `<a href="#${ref(k)}">${esc(t || N[k].nom)}</a>`;
const accueil = () => `${tete('Repères', 'Des outils à garder sous la main, pour tous les champs.')}<ul class="outillage">${[...PAGES, ['parcours', 'Parcours', 'Des situations racontées pas à pas.'], ['sources', 'Sources et limites', 'D’où viennent les informations, et ce qu’elles ne disent pas.']].map(([h, t, d]) => `<li><a href="#${h}"><b>${esc(t)}</b><span>${esc(d)}</span></a></li>`).join('')}</ul>`;
const consulter = () => `${tete('Où consulter ?', 'Les numéros à connaître d’abord, puis les portes d’entrée.')}
  <div class="numeros"><div class="n911"><p class="grand-numero">911</p><h2>Urgence immédiate</h2><p>La vie ou la sécurité de quelqu’un est en danger, à cause du corps ou de l’esprit.</p></div>
    <div><p class="grand-numero">811</p><h2>Conseils et orientation</h2><p>Pas de danger immédiat. Trois services, selon l’option choisie.</p><ol><li><b>Info-Santé</b> Une question sur la santé physique. Jour et nuit.</li><li><b>Info-Social</b> Une question sur le moral, la famille ou un proche. Jour et nuit.</li><li><b>GAP</b> Un rendez-vous, seulement si vous n’avez ni médecin de famille ni IPS.</li></ol></div>
    <div><p class="grand-numero">1 866 APPELLE</p><h2>Prévention du suicide</h2><p>1 866 277-3553, texto au 535353 ou clavardage à suicide.ca. Jour et nuit, pour vous ou pour un proche.</p></div></div>
  <h2 class="rubrique">Les six portes d’entrée</h2><ul class="portes">${O.portes.map(p => `<li><h3>${esc(p.nom)}</h3><p>${esc(p.quand)}</p><dl><div><dt>Pour le corps</dt><dd>${esc(p.corps)}</dd></div><div><dt>Pour l’esprit</dt><dd>${esc(p.esprit)}</dd></div><div><dt>Comment</dt><dd>${esc(p.comment)}</dd></div></dl><p>Fiche : ${fiche(p.station)}</p></li>`).join('')}</ul>
  <p class="second">Information générale. Elle ne remplace pas l’avis d’un professionnel.</p>${src('S:info-811', 'S:gap', 'S:clsc', 'S:pharmaciens', 'S:urgence')}`;
const AVANT = 'Le ministère décide, Santé Québec gère, les établissements et les professionnels offrent les services.';
function quiFaitQuoi() {
  const { acteurs, questions } = O.quiFaitQuoi, un = a => `<li data-acteur="${a.id}"><i></i><b>${esc(a.nom)}</b><span>${esc(a.role)}</span>${fiche(a.station)}</li>`;
  return `${tete('Qui fait quoi en santé ?', 'Choisissez une question. Le schéma montre qui agit, et dans quel ordre.')}
    <div class="choix S" role="group" aria-label="Questions">${questions.map((q, i) => `<button type="button" data-question="${i}" aria-pressed="false">${esc(q.q)}</button>`).join('')}</div><p class="reponse" role="status">${AVANT}</p>
    <div class="reseau"><ol>${acteurs.filter(a => a.rang === 'axe').map(un).join('')}</ol><ul aria-label="Autres organismes">${acteurs.filter(a => a.rang === 'cote').map(un).join('')}</ul></div>
    <p class="prevue"><b>En transition.</b> Le gouvernement a annoncé vouloir abolir Santé Québec. Au 27 décembre 2026, son site officiel décrit toujours le rôle montré ici. Ce schéma sera revu.</p><p class="second">Schéma simplifié, non exhaustif.</p>${src('S:ministere', 'S:sante-quebec', 'S:ramq')}`;
}
function question(page, i) {
  const bs = [...page.querySelectorAll('[data-question]')], actif = bs[i].getAttribute('aria-pressed') === 'true', q = O.quiFaitQuoi.questions[i], ch = actif ? [] : q.chemin; bs.forEach((b, n) => b.setAttribute('aria-pressed', !actif && n === i));
  page.querySelector('.reseau').classList.toggle('filtre', !actif); page.querySelectorAll('[data-acteur]').forEach(n => { const r = ch.indexOf(n.dataset.acteur); n.classList.toggle('allume', r >= 0); n.querySelector('i').textContent = r >= 0 ? r+1 : ''; }); page.querySelector('.reponse').textContent = actif ? AVANT : q.reponse;
}
const publicPrive = () => `${tete('Public ou privé ?', '« Public » ne veut pas dire « sans frais », et « privé » ne veut pas dire « payant ». Pour chaque service : qui l’offre, et qui le paie ?')}
  <div class="choix S" role="group" aria-label="Filtrer">${[['tout', 'Tout'], ['corps', 'Santé physique'], ['esprit', 'Santé mentale']].map(([d, n]) => `<button type="button" data-domaine="${d}" aria-pressed="${d === 'tout'}">${n}</button>`).join('')}</div>
  <table class="pp" role="table"><thead role="rowgroup"><tr role="row">${['Service', 'Qui l’offre', 'Qui le paie', 'À vérifier'].map(t => `<th role="columnheader" scope="col">${t}</th>`).join('')}</tr></thead><tbody role="rowgroup">${O.publicPrive.map(l => `<tr role="row" data-pour="${l.domaine}"><th role="rowheader" scope="row">${fiche(l.station, l.service)}</th>${[['Qui l’offre', l.offre], ['Qui le paie', l.paie], ['À vérifier', l.verifier]].map(([n, t]) => `<td role="cell"><span aria-hidden="true">${n}</span><span>${esc(t)}</span></td>`).join('')}</tr>`).join('')}</tbody></table>
  <p class="second">Aperçu général. Des exceptions existent : confirmez auprès de la RAMQ ou de la clinique avant d’engager une dépense.</p>${src('S:public-prive', 'S:ramq')}`;
function domaine(page, d) { page.querySelectorAll('[data-domaine]').forEach(b => b.setAttribute('aria-pressed', b.dataset.domaine === d)); page.querySelectorAll('[data-pour]').forEach(l => { l.hidden = d !== 'tout' && ![d, 'les deux'].includes(l.dataset.pour); }); }
function glossaire() {
  const avec = COUCHES.filter(C => Glossaire.MOTS.some(m => Glossaire.champs(m).includes(C.id)));
  return `${tete('Glossaire', `${Glossaire.MOTS.length} mots et sigles, en langage clair. Dans une fiche, un mot souligné en pointillé affiche sa définition.`)}
    <div class="tri"><label>Chercher un mot<input type="search" id="tri-mot" autocomplete="off" spellcheck="false"></label><div class="choix" role="group" aria-label="Filtrer par champ"><button type="button" data-champ="" aria-pressed="true">Tout</button>${avec.map(C => `<button type="button" class="${C.id}" data-champ="${C.id}" aria-pressed="false">${C.nom}</button>`).join('')}</div><p class="second" id="tri-compte" role="status"></p></div>
    <dl class="mots-liste">${Glossaire.MOTS.map(m => `<div id="mot-${m.id}" data-champs="${Glossaire.champs(m).join('')}"><dt>${esc(m.mot)}</dt>${m.sens.map(s => `<dd class="${s.k[0]}">${m.sens.length > 1 ? `<b>${parCouche[s.k[0]].nom}.</b> ` : ''}${esc(s.def)}${s.exemple ? ` <span class="second">${esc(s.exemple)}</span>` : ''} ${fiche(s.k)}</dd>`).join('')}</div>`).join('')}</dl><p class="vide" id="tri-vide" hidden>Aucun mot trouvé. Essayez un autre mot ou un autre champ.</p>`;
}
function trier(page, c) {
  if (c !== undefined) page.querySelectorAll('[data-champ]').forEach(b => b.setAttribute('aria-pressed', b.dataset.champ === c));
  const ch = page.querySelector('[data-champ][aria-pressed=true]').dataset.champ, q = Glossaire.nu(page.querySelector('#tri-mot').value.trim()); let n = 0;
  page.querySelectorAll('.mots-liste > div').forEach(d => { const ok = d.dataset.champs.includes(ch) && (!q || Glossaire.nu(d.textContent).includes(q)); d.hidden = !ok; n += ok; }); page.querySelector('#tri-compte').textContent = nb(n, 'mot'); page.querySelector('#tri-vide').hidden = n > 0;
}
/* Ouvre ou ferme la définition, juste après le mot touché. */
function definir(b) {
  const ouvert = b.getAttribute('aria-expanded') === 'true'; b.setAttribute('aria-expanded', !ouvert); if (ouvert) { b.nextElementSibling?.matches('.def') && b.nextElementSibling.remove(); return; }
  const m = Glossaire.trouver(b.dataset.mot), s = Glossaire.sens(m, document.querySelector('#corps-proprietes [data-sujet]')?.dataset.sujet); b.insertAdjacentHTML('afterend', `<span class="def" role="note"><b>${esc(m.mot)}.</b> ${esc(s.def)}</span>`);
}
const VUES = { reperes: accueil, consulter, glossaire, 'qui-fait-quoi': quiFaitQuoi, 'public-ou-prive': publicPrive };
return { PAGES, VUES, question, domaine, trier, definir, titre: h => h === 'reperes' ? 'Repères' : PAGES.find(p => p[0] === h)[1] };
})();
