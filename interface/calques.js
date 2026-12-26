/* Panneau gauche : gestion des couches et des sous-catégories. Et la légende, qui décrit ce que la carte montre. */
const PanneauCalques = (() => {
const { COUCHES, N, LIEUX, HORIZON } = Registre, { esc, ICONES, lettre, nb } = UI, $ = id => document.getElementById(id), boite = $('calques'), legende = $('legende');
const surCarte = {}; for (const l of [...LIEUX, HORIZON]) for (const k of l.st) surCarte[k] = true;
const compte = (c, i) => { const s = c.stations.filter(q => i === undefined || q.ligne === i); return [s.filter(q => surCarte[c.id+':'+q.id]).length, s.length]; };
const NOMS_FILTRES = { tout: 'Tous les sujets', pretes: 'Fiches rédigées', favoris: 'Mes favoris' };

function rangee(c) {
  const q = Calques.etat.couches[c.id], on = Calques.allumee(c.id), seule = Calques.etat.isole === c.id, [n, t] = compte(c), restreint = q.cachees.length || q.filtre !== 'tout';
  return `<li class="calque ${c.id} ${on ? '' : 'eteint'}" data-calque="${c.id}">
    <div class="tete"><button type="button" class="ico" data-oeil="${c.id}" aria-pressed="${on}" aria-label="Afficher ${c.nom}">${on ? ICONES.oeil : ICONES.masque}</button>
      ${lettre(c.id)}<a href="#${c.cle}" title="Propriétés de la couche">${c.nom}</a><span class="nbr">${n}/${t}<span class="lecteur"> : ${n} sujets sur la carte, ${t} au total</span>${restreint ? '<i title="Filtrée"></i>' : ''}</span>
      <button type="button" class="ico" data-isoler="${c.id}" aria-pressed="${seule}" aria-label="Isoler ${c.nom}" title="Isoler">${ICONES.isoler}</button>
      <button type="button" class="ico plier" data-plier="${c.id}" aria-expanded="${q.ouverte}" aria-controls="corps-${c.id}" aria-label="Sous-catégories de ${c.nom}">${ICONES.chevron}</button></div>
    <div class="corps" id="corps-${c.id}" ${q.ouverte ? '' : 'hidden'}><ul>${c.lignes.map((l, i) => { const [a, b] = compte(c, i); return `<li><input type="checkbox" id="l-${c.id}-${i}" data-ligne="${c.id}-${i}" ${q.cachees.includes(i) ? '' : 'checked'}><label for="l-${c.id}-${i}" class="lecteur">Afficher ${esc(l.nom)}</label><a href="#${c.cle}-${i+1}">${esc(l.nom)}</a><span class="nbr">${a}/${b}</span></li>`; }).join('')}</ul>
      <div class="reglages"><label for="filtre-${c.id}">Montrer</label><select id="filtre-${c.id}" data-filtre="${c.id}">${Object.entries(NOMS_FILTRES).map(([v, nom]) => `<option value="${v}" ${q.filtre === v ? 'selected' : ''}>${nom}</option>`).join('')}</select>
      <label for="opacite-${c.id}">Opacité</label><input type="range" id="opacite-${c.id}" data-opacite="${c.id}" min="20" max="100" step="5" value="${Math.round(q.opacite*100)}"></div></div></li>`;
}
function peindre() {
  const f = document.activeElement?.closest?.('#calques') && document.activeElement, cle = f && [...f.attributes].find(a => a.name === 'id' || a.name.startsWith('data-')), y = boite.querySelector('.defile')?.scrollTop || 0, e = Calques.etat, toutes = Calques.allumees().length === COUCHES.length;
  boite.innerHTML = `<div class="titre-volet"><h2>Couches</h2><button type="button" class="ico fermer-volet" data-act="volet" aria-label="Fermer le panneau des couches">${ICONES.fermer}</button></div>
    ${e.isole ? `<p class="isole ${e.isole}"><span><b>${Registre.parCouche[e.isole].nom}</b> est isolée. Vos réglages sont gardés.</span><button type="button" data-isoler="${e.isole}">Rétablir</button></p>` : ''}
    <div class="defile"><ul class="arbre">${COUCHES.map(rangee).join('')}</ul><p class="second petit">Chiffres : sujets placés sur la carte, puis total de la couche.</p></div>
    <div class="rang"><button type="button" class="bouton" data-toutes="${toutes ? 0 : 1}">${toutes ? 'Tout masquer' : 'Tout afficher'}</button><button type="button" class="bouton" data-act="defaut" ${Calques.modifie() ? '' : 'disabled'}>Réinitialiser</button></div>
    <p class="avis petit">Maquette éducative : ni diagnostic, ni conseil financier, ni avis juridique. Urgence : 911. Santé ou aide psychosociale : 811. Idées suicidaires : 1 866 APPELLE (277-3553). <a href="#sources">Sources et limites</a></p>`;
  boite.querySelector('.defile').scrollTop = y; if (cle) boite.querySelector(`[${cle.name}="${cle.value}"]`)?.focus({ preventScroll: true });
}
function peindreLegende(large) {
  const on = Calques.allumees(), { lieu, force, quebec } = Carte.vue, ecl = Calques.etat.mode === 'eclate' && !force, carre = c => `<li class="${c}"><i></i>${Registre.parCouche[c].nom}${Calques.etat.couches[c].cachees.length || Calques.etat.couches[c].filtre !== 'tout' ? ' <small>filtrée</small>' : ''}</li>`;
  if (quebec || large === true) {
    const c = Calques.indicateur(), I = c && Registre.parCouche[c].indicateur;
    legende.innerHTML = !I ? '<p>Aucune couche affichée.</p>' : ecl ? `<p>Chaque feuille est une couche. Plus la teinte est foncée, plus le chiffre est élevé.</p><p class="fine">Régions réelles. Touchez une feuille pour l’isoler.</p>` : `<p><b>${I.nom}</b>${I.unite ? ', en %' : ' pour 1 000'}</p><ul class="echelle-c">${Quebec.classes[c].map(k => `<li><i style="background:${k.teinte}"></i>${Quebec.nombre(k.de)} à ${Quebec.nombre(k.a)}</li>`).join('')}${Registre.REGIONS.some(r => r.v[c] === null) ? '<li><i style="background:#8E819A"></i>Pas de chiffre</li>' : ''}</ul><p class="fine">Régions et chiffres réels. ${I.periode}.</p>`; return;
  }
  let t, l = on.map(carre).join('');
  if (force) { t = 'Pointillé jaune : le trajet jusqu’à cette étape.'; l = carre(force); }
  else if (!on.length) t = 'Aucune couche affichée.';
  else if (ecl) t = lieu ? 'Chaque étage est une couche de ce lieu.' : 'Chaque étage montre les lieux touchés par une couche.';
  else if (lieu) t = 'Chaque trait mène à l’endroit où le sujet se passe.';
  else if (on.length === 1) { t = 'Zone colorée : lieu touché par cette couche.'; l += '<li class="gris"><i></i>Rien ici</li>'; }
  else t = 'Bandes et points : les couches présentes dans chaque lieu.';
  legende.innerHTML = `<p>${t}</p>${l ? `<ul>${l}</ul>` : ''}<p class="fine">Ville inventée, à titre d’illustration.</p>`;
}
boite.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
  if (d.act !== 'volet') e.stopPropagation();              /* le panneau se redessine : le bouton n'existe plus pour les écoutes suivantes */
  if (d.oeil) Calques.basculer(d.oeil); else if (d.isoler) Calques.isoler(d.isoler); else if (d.plier) Calques.regler(d.plier, 'ouverte', !Calques.etat.couches[d.plier].ouverte); else if (d.toutes) Calques.toutes(d.toutes === '1'); else if (d.act === 'defaut') Calques.retablir();
});
boite.addEventListener('change', e => { const d = e.target.dataset; if (d.ligne) { const [c, i] = d.ligne.split('-'); Calques.ligne(c, +i); } else if (d.filtre) Calques.regler(d.filtre, 'filtre', e.target.value); });
boite.addEventListener('input', e => { const c = e.target.dataset.opacite; if (c) Calques.regler(c, 'opacite', e.target.value/100); });
Calques.sur(q => { if (q !== 'opacite') peindre(); peindreLegende(); $('annonce').textContent = q === 'visible' ? `${nb(Calques.allumees().length, 'couche')} sur la carte` : ''; }); peindre();
return { legende: peindreLegende };
})();
