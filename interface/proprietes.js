/* Panneau droit : les propriétés de ce qui est sélectionné (lieu, objet, couche, sous-catégorie, sujet, étape). */
const Proprietes = (() => {
const { COUCHES, REGIONS, parCouche, N, GARES, LIEUX, HORIZON, SOURCES, TRAJETS, VIES, VERIFIE, ref, lieu, objetDe } = Registre, { esc, nb, NET, jour, ICONES, puces, lettre, code, cles, sources, croises, stations } = UI;
const $ = id => document.getElementById(id), boite = $('proprietes'), corps = $('corps-proprietes');
const REPERES = [['preuves', 'À garder'], ['delai', 'Délai'], ['contact', 'À qui parler'], ['cout', 'Coût']], ALERTE = '<p class="avis petit">Information générale, pas un avis juridique ni médical. Urgence : 911. Santé : 811.</p>';
const CONSULTER = '<a class="bouton" href="#consulter">Où consulter ?</a>';
function peindre(html) { corps.innerHTML = html; boite.hidden = false; corps.scrollTop = 0; }
/* Le fil d'Ariane : de l'échelle la plus large à l'élément choisi. */
const fil = (...pas) => `<nav class="ariane" aria-label="Où je suis"><ol><li><a href="#accueil">Ville</a></li>${pas.filter(Boolean).map(([h, t], i, l) => `<li>${i === l.length-1 ? `<span aria-current="page">${esc(t)}</span>` : `<a href="#${h}">${esc(t)}</a>`}</li>`).join('')}</ol></nav>`;
const filQc = (...pas) => fil(...pas).replace('<a href="#accueil">Ville</a>', pas[0] ? '<a href="#quebec">Québec</a>' : '<span aria-current="page">Québec</span>');
const pasLieu = l => [l === HORIZON ? 'horizon' : 'lieu-'+l.id, l.court || l.nom], masques = ks => { const n = ks.filter(k => !Calques.visible(k)).length; return n ? `<p class="prevue petit">${n > 1 ? `${n} sujets sont masqués` : '1 sujet est masqué'} par vos réglages de couches. <button type="button" class="texte" data-act="defaut">Tout rétablir</button></p>` : ''; };
/* Le fil d'Ariane d'une carte de champ : la carte, la route, le sujet. */
const filChamp = (C, ...pas) => `<nav class="ariane" aria-label="Où je suis"><ol><li>${pas.length ? `<a href="#${C.cle}">Carte ${C.nom}</a>` : `<span aria-current="page">Carte ${C.nom}</span>`}</li>${pas.map(([h, t], i) => `<li>${i === pas.length-1 ? `<span aria-current="page">${esc(t)}</span>` : `<a href="#${h}">${esc(t)}</a>`}</li>`).join('')}</ol></nav>`;
/* Les endroits de la ville où un sujet se passe, au plus précis. */
const dansLaVille = (k, ls) => `<ul class="liste">${ls.map(l => { const o = l !== HORIZON && objetDe(l, k); return `<li><a href="#${pasLieu(l)[0]}${o ? '--'+o.id : ''}"><span><b>${esc(l.nom)}</b><span class="second">${esc(o ? o.nom : l.phrase)}</span></span>${puces(Calques.presentes(l))}</a></li>`; }).join('')}</ul>`;
const listeLieux = ls => `<ul class="liste">${ls.map(l => `<li><a href="#${pasLieu(l)[0]}"><span><b>${esc(l.nom)}</b><span class="second">${esc(l.phrase)}</span></span>${puces(Calques.presentes(l))}</a></li>`).join('')}</ul>`;

/* ---------- Échelle du Québec ---------- */
const jauge = (c, v, max) => v === null ? '' : `<span class="jauge ${c}"><i style="width:${Math.max(2, v/max*100).toFixed(0)}%"></i></span>`;
function leQuebec() {
  const c = Calques.indicateur(), I = c && parCouche[c].indicateur;
  if (!I) return peindre(`${filQc()}<h2 tabindex="-1">Le Québec par région</h2><p>Aucune couche avec un chiffre n’est affichée.</p><p><button type="button" class="bouton plein" data-act="defaut">Tout rétablir</button></p>`);
  const E = RESEAU.quebec.ensemble[c], l = [...REGIONS].sort((a, b) => (b.v[c] ?? -1)-(a.v[c] ?? -1)), max = l[0].v[c];
  peindre(`${filQc()}<h2 tabindex="-1">Le Québec par région</h2><div class="choix" role="group" aria-label="Couche qui colore les régions">${Calques.allumees().filter(q => parCouche[q].indicateur).map(q => `<button type="button" class="${q}" data-indicateur="${q}" aria-pressed="${q === c}">${parCouche[q].nom}</button>`).join('')}</div>
    <h3>${esc(I.nom)}</h3><p>${esc(I.phrase)}</p><p class="ensemble ${c}"><b>${Quebec.nombre(E)}${I.unite ? '\u00A0%' : ''}</b><span>${I.court}, dans tout le Québec<br>${I.periode}</span></p>
    <ul class="liste regions">${l.map(r => `<li><a href="#region-${r.id}"><span><b>${r.nom}</b>${jauge(c, r.v[c], max)}</span><span class="val">${Quebec.valeur(c, r)}</span></a></li>`).join('')}</ul>
    <p class="prevue petit"><b>À lire avec prudence.</b> ${esc(I.limite)}</p>${I.sujets.length ? `<h3>Pour comprendre</h3>${stations(I.sujets)}` : ''}${sources([...I.sources, RESEAU.contours], VERIFIE, 'Notre calcul : '+I.calcul)}`);
}
function uneRegion(r) {
  const L = Calques.allumees().map(q => parCouche[q]).filter(C => C.indicateur), i = REGIONS.indexOf(r), suite = REGIONS[(i+1)%REGIONS.length];
  peindre(`${filQc(['', r.nom])}<h2 tabindex="-1">${r.nom}</h2><p class="second">Environ ${r.pop.toLocaleString('fr-CA')} habitants (projection 2026).</p>
    <ul class="mesures">${L.map(C => { const v = r.v[C.id], E = RESEAU.quebec.ensemble[C.id], I = C.indicateur; return `<li class="${C.id}"><button type="button" data-indicateur="${C.id}" aria-pressed="${C.id === Calques.indicateur()}">${lettre(C.id)}<span><b>${esc(I.nom)}</b><span class="second">${v === null ? 'Pas de chiffre pour cette région.' : `${Quebec.nombre(v)}${I.unite ? '\u00A0%' : ''} ${I.court}. Québec : ${Quebec.nombre(E)}${I.unite ? '\u00A0%' : ''}.`}</span></span></button></li>`; }).join('') || '<li class="second">Aucune couche affichée.</li>'}</ul>
    <p class="second petit">Touchez une ligne pour colorer la carte. Un écart entre deux régions ne dit pas, à lui seul, ce qui va bien ou mal.</p>
    <div class="rang souple"><a class="bouton plein" href="#region-${suite.id}">Région suivante</a><a class="bouton" href="#accueil">Voir la ville illustrée</a></div>
    ${sources([...L.flatMap(C => C.indicateur.sources), RESEAU.contours], VERIFIE)}`);
}

function unLieu(l) {
  const vus = Calques.stations(l), objets = l.objets.map(o => ({ ...o, on: o.st.filter(Calques.visible) })).filter(o => o.on.length), gares = l.gares.filter(i => Calques.visible(GARES[i].de) && Calques.visible(GARES[i].vers));
  peindre(`${fil(pasLieu(l))}<h2 tabindex="-1">${esc(l.nom)}</h2><p>${esc(l.phrase)}</p>
    ${l === HORIZON ? `<h3>Ce qu’on y trouve</h3>${stations(vus, true)}` : `<h3>Où regarder</h3><ul class="liste">${objets.map(o => `<li><a href="#lieu-${l.id}--${o.id}"><span><b>${esc(o.nom)}</b><span class="second">${esc(o.on.map(k => N[k].nom).join(', '))}</span></span>${puces(Registre.ids.filter(c => o.on.some(k => k[0] === c)))}</a></li>`).join('') || '<li class="second">Aucun sujet avec ces réglages.</li>'}</ul>`}
    ${masques(l.st)}
    ${gares.length ? `<details class="plus" ${l === HORIZON ? 'open' : ''}><summary>${l === HORIZON ? 'L’effet ici' : 'Ce qui se croise ici'} (${gares.length})</summary>${croises(gares)}</details>` : ''}
    ${l === HORIZON ? '' : `<details class="plus"><summary>Les sujets par couche (${vus.length})</summary><div class="pile">${Calques.presentes(l).map(c => `<section class="couche ${c}"><h4>${lettre(c)}<span>${parCouche[c].nom}</span></h4><ul class="liste">${vus.filter(k => k[0] === c).map(k => `<li><a href="#${ref(k)}"><span><b>${esc(N[k].nom)}${N[k].vide ? ' <small>prévue</small>' : ''}</b></span></a></li>`).join('')}</ul></section>`).join('')}</div></details>`}
    ${['pharmacie', 'ecole'].includes(l.id) ? CONSULTER : ''}
    ${sources(l.gares.flatMap(i => cles(GARES[i].sources)), VERIFIE)}`);
}
function unObjet(l, o) {
  const on = o.st.filter(Calques.visible), rang = l.objets.indexOf(o), autre = l.objets[(rang+1)%l.objets.length];
  peindre(`${fil(pasLieu(l), ['', o.nom])}<h2 tabindex="-1">${esc(o.nom)}</h2><p>${esc(o.phrase)}</p><h3>${on.length > 1 ? 'Les sujets à cet endroit' : 'Le sujet à cet endroit'}</h3>${stations(on, o)}${masques(o.st)}
    ${autre !== o ? `<a class="bouton" href="#lieu-${l.id}--${autre.id}">Voir aussi : ${esc(autre.nom)}</a>` : ''}`);
}
function uneCouche(C) {
  const c = C.id, ls = LIEUX.filter(l => l.st.some(k => k[0] === c && Calques.passe(k))), pretes = C.stations.filter(s => s.definition).length, seule = Calques.etat.isole === c;
  peindre(`${filChamp(C, ['', 'Liste des sujets'])}<h2 tabindex="-1" class="avec-lettre">${lettre(c)}<span>${C.nom}</span></h2><p>${esc(C.resume)}</p>
    <dl class="fiche"><div><dt>Sujets</dt><dd>${C.stations.length}</dd></div><div><dt>Fiches rédigées</dt><dd>${pretes}</dd></div><div><dt>Lieux touchés</dt><dd>${ls.length} sur ${LIEUX.length}</dd></div></dl>
    <div class="rang souple"><button type="button" class="bouton" data-ville="${c}">${seule ? 'Voir la ville' : 'Voir cette couche dans la ville'}</button></div>
    ${C.indicateur ? `<h3>Au Québec</h3><ul class="liste"><li><a href="#quebec" data-indicateur="${c}"><span><b>${esc(C.indicateur.nom)}</b><span class="second">Les 17 régions, avec les vrais chiffres.</span></span></a></li></ul>` : ''}
    <h3>Les routes de la carte</h3><ul class="liste">${C.lignes.map((l, i) => `<li><a href="#${C.cle}-${i+1}"><span><b>${esc(l.nom)}</b><span class="second">${esc(C.stations.filter(s => s.ligne === i).map(s => s.nom).join(', '))}</span></span></a></li>`).join('')}</ul>
    <h3>Dans la ville</h3><div class="pile">${ls.map(l => `<section class="couche ${c}"><h4><a href="#lieu-${l.id}">${esc(l.nom)}</a></h4><ul class="liste">${l.st.filter(k => k[0] === c && Calques.passe(k)).map(k => `<li><a href="#${ref(k)}"><span><b>${esc(N[k].nom)}</b>${N[k].question ? `<span class="second">${esc(N[k].question)}</span>` : ''}</span></a></li>`).join('')}</ul></section>`).join('')}</div>`);
}
function uneLigne(C, i) {
  const ks = C.stations.filter(s => s.ligne === i).map(s => C.id+':'+s.id), l = C.lignes[i], suite = (i+1)%C.lignes.length;
  peindre(`${filChamp(C, ['', l.nom])}<h2 tabindex="-1">${esc(l.nom)}</h2>${l.question ? `<p class="question">${esc(l.question)}</p>` : ''}${l.resume ? `<p>${esc(l.resume)}</p>` : ''}
    <h3>${nb(ks.length, 'sujet')} sur cette route</h3>${stations(ks)}<a class="bouton" href="#${C.cle}-${suite+1}">Route suivante : ${esc(C.lignes[suite].nom)}</a>`);
}
function uneStation(k, l, venu, pref, champ) {
  const s = N[k], C = parCouche[s.c], o = l && l !== HORIZON && objetDe(l, k, pref), dit = Registre.raison(o, k), autres = s.lieux.filter(q => q !== l);
  const texte = s.vide ? '<p class="prevue"><b>Fiche prévue.</b> Elle n’est pas encore écrite. Elle le sera quand son contenu aura été vérifié.</p>' : `<p class="question">${esc(s.question)}</p>${s.orientation ? '<p class="alerte"><b>Danger immédiat ? Composez le 911.</b> Idées suicidaires : 1 866 APPELLE (277-3553), jour et nuit.</p>' : ''}<p>${esc(s.definition)}</p>${s.alerte ? `<p class="prevue">${esc(s.alerte)}</p>` : ''}${s.points?.length ? `<ul class="points">${s.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul>` : ''}${s.reperes ? `<dl class="reperes">${REPERES.map(([r, n]) => `<div><dt>${n}</dt><dd ${s.reperes[r] ? '' : 'class="second"'}>${esc(s.reperes[r] || 'Non précisé dans les pages lues.')}</dd></div>`).join('')}</dl>` : ''}${Schemas.toutLire(s)}`;
  peindre(`${venu ? `<a class="retour ${s.c}" href="#vie-${venu.vie.id}">${ICONES.retour}Revenir au parcours</a>` : champ ? filChamp(C, [`${C.cle}-${s.ligne+1}`, C.lignes[s.ligne].nom], ['', s.nom]) : fil(l && pasLieu(l), o && [`lieu-${l.id}--${o.id}`, o.nom], ['', s.nom])}
    ${champ && !venu ? '' : `<div class="fil">${code(k)}<a href="#${C.cle}">${C.nom}</a><a href="#${C.cle}-${s.ligne+1}">${esc(C.lignes[s.ligne].nom)}</a></div>`}<h2 tabindex="-1" data-sujet="${s.c}">${esc(s.nom)}</h2>
    ${l && !Calques.visible(k) && !venu ? `<p class="prevue petit">Ce sujet est masqué sur la carte. <button type="button" class="texte" data-montrer="${k}">L’afficher</button></p>` : ''}
    ${o || dit ? `<p class="pourquoi ${s.c}"><b>${o ? esc(o.nom)+'.' : 'Pourquoi ici ?'}</b> ${esc(dit || o.phrase)}</p>` : ''}${texte}
    <div class="rang souple">${champ ? '' : `<a class="bouton" href="#carte-${ref(k)}">Carte ${C.nom}</a>`}<button type="button" class="bouton favori" data-favori="${k}" aria-pressed="${Calques.estFavori(k)}">${ICONES.favori}<span>${Calques.estFavori(k) ? 'Dans les favoris' : 'Garder'}</span></button></div>
    ${s.g.length ? `<h3>Ce que ça touche</h3><div class="pile">${s.g.map(g => { const q = GARES[g].de === k ? GARES[g].vers : GARES[g].de; return `<a class="lien ${q[0]}" href="#${ref(q)}">${code(q)}<b>${esc(N[q].nom)}</b><span>${esc(GARES[g].texte)}</span></a>`; }).join('')}</div>` : ''}
    ${autres.length ? `<h3>${champ ? 'Dans la ville' : 'Aussi à cette adresse'}</h3>${dansLaVille(k, autres)}` : ''}${s.c === 'S' ? CONSULTER : ''}${champ && !s.lieux.length ? '<p class="second">Ce sujet n’a pas encore d’endroit dans la ville.</p>' : ''}
    ${sources([...cles(s.sources), ...s.g.flatMap(g => cles(GARES[g].sources))], s.verifie || VERIFIE, s.origine || '')}${ALERTE}`); Glossaire.souligner(corps, s.c);
}
function lesParcours() {
  peindre(`${fil(['', 'Parcours'])}<h2 tabindex="-1">Parcours de vie</h2><p class="second">Des situations racontées pas à pas. Personne ne passe forcément par toutes les étapes.</p>${[['Dans la ville', v => TRAJETS[v.id]], ['D’une carte à l’autre', v => !TRAJETS[v.id] && !v.champ], ...COUCHES.map(C => [`Sur la carte ${C.nom}`, v => v.champ === C.id])].map(([nom, f]) => [nom, VIES.filter(f)]).filter(q => q[1].length).map(([nom, l]) => `<h3>${nom}</h3><ul class="liste">${l.map(v => `<li><a href="#vie-${v.id}"><span><b>${esc(v.titre)}</b><span class="second">${esc(v.resume)}</span></span>${puces([...new Set(v.etapes.map(e => e.station[0]))])}</a></li>`).join('')}</ul>`).join('')}`);
}
function uneEtape(vie, pas) {
  const T = TRAJETS[vie.id], e = vie.etapes;
  peindre(`${fil(['parcours', 'Parcours'], ['', vie.titre])}<h2 tabindex="-1">${esc(vie.titre)}</h2><p class="second">${esc(vie.resume)}</p><ol class="etapes">${e.map((q, j) => `<li class="${j <= pas ? 'fait' : ''} ${j === pas ? 'ici' : ''}">${code(q.station)}<div><button type="button" data-etape="${j}" ${j === pas ? 'aria-current="step"' : ''}>${esc(N[q.station].nom)}</button>${T && (j === 0 || T[j] !== T[j-1]) ? `<p><b>${esc(lieu(T[j]).nom)}</b></p>` : ''}${j === pas ? `<p>${esc(q.texte)}</p><a href="#${ref(q.station)}">Voir la fiche</a>` : ''}</div></li>`).join('')}</ol>
    ${sources(e.flatMap(q => cles(q.sources)), VERIFIE)}<div class="rang colle"><button type="button" class="bouton plein" data-etape="${pas < e.length-1 ? pas+1 : 0}" data-suite>${pas < e.length-1 ? 'Étape suivante' : 'Recommencer'}</button><a class="bouton" href="#parcours">Fermer</a></div>`);
  const li = corps.querySelector('.ici'); corps.scrollTop = Math.max(0, li.offsetTop+li.offsetHeight-corps.clientHeight+110);
}

/* ---------- Pages pleines ---------- */
const favoris = () => { const f = Calques.favoris; return `<h1 tabindex="-1">Mes favoris</h1>${f.length ? `<p class="chapeau">Gardés dans ce navigateur seulement.</p><ul class="liste">${f.map(k => `<li class="avec">${code(k)}<a href="#${ref(k)}"><span><b>${esc(N[k].nom)}</b><span class="second">${esc(N[k].question || 'Fiche prévue')}</span></span></a><button type="button" class="bouton" data-favori="${k}" data-page aria-label="Retirer ${esc(N[k].nom)} des favoris">Retirer</button></li>`).join('')}</ul>` : '<p class="chapeau">Aucun sujet gardé pour l’instant. Le bouton « Garder », dans une fiche, l’ajoute ici.</p><p><a class="bouton plein" href="#accueil">Explorer la carte</a></p>'}`; };
const orgDQ = () => { const l = [...new Map([...COUCHES.flatMap(C => C.indicateur?.sources || []), RESEAU.contours].map(s => [s.url, s])).values()]; return `<section class="sources ouverte"><h3>Chiffres et contours des régions</h3><ul>${l.map(s => `<li><a href="${s.url}" target="_blank" rel="noopener">${esc(s.titre)}${NET}</a><span>${esc(s.organisme)}</span></li>`).join('')}</ul></section>`; };
function pageSources() {
  const l = Object.values(SOURCES), org = [...new Set(l.map(s => s.organisme))].sort((a, b) => a.localeCompare(b, 'fr')), places = Object.values(N).filter(s => s.lieux.length).length, p = c => parCouche[c].stations.filter(s => s.definition).length;
  return `<h1 tabindex="-1">Sources et limites</h1><p class="chapeau">Ce qui est vérifié, ce qui est inventé, et ce qui manque encore.</p><div class="colonnes">
  <section><h2>Une ville inventée</h2><p>Cette ville n’existe pas. Elle est de taille moyenne pour ressembler un peu à beaucoup d’endroits. Une version village et une version Nord demanderaient l’avis de gens qui y vivent.</p></section>
  <section><h2>Des faits vérifiés</h2><p>Les faits viennent de pages officielles, lues le ${jour(VERIFIE)}, sauf ${l.filter(s => !s.relue).length} dont le site refuse notre outil de lecture (${[...new Set(l.filter(s => !s.relue).map(s => s.organisme))].join(', ')}). Elles sont signalées dans les fiches.</p></section>
  <section><h2>De vraies régions</h2><p>À l’échelle du Québec, les 17 régions et leurs chiffres sont réels. Les fichiers viennent de Données Québec (licence CC-BY 4.0) ; les parts et les taux sont nos calculs. Le contour est simplifié, et le littoral vient de Natural Earth.</p></section>
  <section><h2>Des lieux qui manquent</h2><p>${LIEUX.length} lieux sont dessinés. La clinique, l’hôpital, la caisse et l’hôtel de ville n’y sont pas encore. ${places} sujets sur ${Object.keys(N).length} ont une adresse ; tous se trouvent sur la carte de leur champ.</p></section>
  <section><h2>Des fiches à écrire</h2><p>Finance et Santé ont toutes leurs fiches. ${p('E')} sujets d’Éducation, ${p('L')} de Logement et ${p('D')} de Droits sont écrits. Les autres portent la mention « prévue ». Les tarifs changent souvent en janvier et en juillet : avant une décision, ouvrez la page officielle.</p></section>
  <section><h2>Des droits, pas des conseils</h2><p>Un délai n’est écrit que si une page officielle le donne. La rubrique « À garder » est une suggestion générale de notre part, pas une liste officielle. Le site de la CNESST refuse notre outil de lecture : les fiches sur le salaire et le harcèlement au travail restent donc prévues.</p></section>
  <section><h2>Un projet indépendant</h2><p>Sans lien avec le gouvernement du Québec.</p></section></div>
  <p class="avis-page">Cette maquette éducative ne donne pas de diagnostic, de conseil financier ni d’avis juridique. En cas d’urgence, composez le 911. Conseils de santé ou aide psychosociale : 811. Idées suicidaires : 1 866 APPELLE (277-3553).</p>
  <h2 class="rubrique">Les ${l.length} pages citées dans les fiches, et les fichiers de données</h2><div class="colonnes">${orgDQ()}${org.map(o => `<section class="sources ouverte"><h3>${esc(o)}</h3><ul>${l.filter(s => s.organisme === o).map(s => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.titre)}${NET}</a>${s.relue ? '' : '<span>Page non relue</span>'}</li>`).join('')}</ul></section>`).join('')}</div>`;
}
return { corps, fermer() { boite.hidden = true; corps.innerHTML = ''; }, unLieu, leQuebec, uneRegion, unObjet, uneCouche, uneLigne, uneStation, lesParcours, uneEtape, favoris, pageSources, titre: () => corps.querySelector('h2') };
})();
