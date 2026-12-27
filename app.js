/* L'application : adresses, gestes et mise en place. Relie la carte, les panneaux et l'état des couches. */
(() => {
const { COUCHES, REGIONS, N, LIEUX, HORIZON, TRAJETS, VIES, cleDe, lieu, objetDe } = Registre, $ = id => document.getElementById(id);
const plan = $('plan'), page = $('page'), scene = $('scene'), calques = $('calques'), proprietes = $('proprietes'), choixLieu = $('choix-lieu'), telephone = () => innerWidth < 761, docke = () => innerWidth >= 1100;
let ici = null, vie = null, pas = 0, venu = null, endroit = null, premiere = true, depuis = '', tiroir = false, surChamp = null;     /* venu : l'étape d'où l'on a ouvert une fiche ; endroit : l'objet d'où l'on vient ; tiroir : panneau des couches ouvert par-dessus la carte ; surChamp : la carte de champ affichée */

/* ---------- Place laissée à la carte ---------- */
function marger(large = Carte.vue.quebec) {
  const s = scene.getBoundingClientRect(), r = proprietes.hidden ? null : proprietes.getBoundingClientRect(), c = !docke() && !calques.hidden ? calques.getBoundingClientRect() : null, o = $('outils').getBoundingClientRect();
  const m = { l: 0, r: 0, t: o.top > s.top-5 ? o.bottom-s.top : 0, b: 0 };
  if (telephone()) { const f = r || c; m.b = f ? Math.max(0, s.bottom-f.top) : surChamp ? 10 : $('legende').offsetHeight+16; } else { if (r) m.r = s.right-r.left; if (c) m.l = Math.max(0, c.right-s.left); if (!r && !c || innerWidth > 900) m.b = 30; if (large) m.b = $('legende').offsetHeight+24; if (surChamp) m.b = 0; }
  if (telephone() && plan.classList.contains('accueil') && !surChamp && !Carte.vue.lieu && !large) m.t = Math.max(m.t, document.querySelector('.titre').getBoundingClientRect().bottom-s.top-6);
  if (surChamp && proprietes.hidden) m.t = $('tete-champ').offsetHeight+8;
  scene.classList.toggle('serre', s.width-m.r < 1150); Carte.marger(m); document.documentElement.style.setProperty('--libre-d', m.r+'px'); document.documentElement.style.setProperty('--libre-g', m.l+'px');
}
function volets() {
  document.body.classList.toggle('fiche-ouverte', !proprietes.hidden);
  const ouvert = !surChamp && ( docke() ? Calques.etat.volet : tiroir); calques.hidden = !ouvert || telephone() && !proprietes.hidden && !tiroir; plan.classList.toggle('sans-volet', docke() && !ouvert); plan.classList.toggle('sous-tiroir', !docke() && tiroir);
  document.querySelectorAll('[data-act=volet]').forEach(b => b.closest('#calques') || b.setAttribute('aria-expanded', !calques.hidden));
}
function voir(v) { surChamp = v.champ || null; document.body.classList.toggle('sur-champ', !!surChamp); scene.classList.toggle('champ', !!surChamp); volets(); if (v.quebec && !Carte.vue.quebec) PanneauCalques.legende(true); marger(!!v.quebec); Carte.montrer(v); PanneauCalques.legende(); $('noms').disabled = !!v.lieu || Calques.etat.mode === 'eclate'; }

/* ---------- Adresses ---------- */
const aller = h => { if (location.hash.slice(1) === h) aiguiller(); else location.hash = h; };
function lireAdresse() {
  let h; try { h = decodeURIComponent(location.hash.slice(1)); } catch { h = ''; }
  const [, id, ob] = /^lieu-([a-z]+)(?:--([a-z]+))?$/.exec(h) || [], l = lieu(id); if (l) return { h, type: 'lieu', l, o: l.objets.find(o => o.id === ob) };
  if (h === 'l-discrimination') h = 'd-discrimination';           /* ancienne fiche : elle vit dans Droits */
  if (h === 'quebec') return { h, type: 'quebec' }; const rg = /^region-(\d\d)$/.exec(h) && Registre.region(h.slice(7)); if (rg) return { h, type: 'region', r: rg };
  const k = cleDe(h) || h.startsWith('carte-') && cleDe(h.slice(6)); if (k) return { h, type: 'station', k, champ: h.startsWith('carte-') }; const v = VIES.find(q => 'vie-'+q.id === h); if (v) return { h, type: 'vie', v };
  if (Object.hasOwn(Reference.VUES, h)) return { h, type: 'reference', p: h }; if (h.startsWith('mot-') && Glossaire.trouver(h.slice(4))) return { h, type: 'reference', p: 'glossaire', mot: h };
  const [, cle, n, liste] = /^([a-z]+)(?:-(\d)|-(liste))?$/.exec(h) || [], C = COUCHES.find(q => q.cle === cle); if (C && (!n || C.lignes[n-1])) return { h, type: n ? 'ligne' : liste ? 'couche' : 'carte', C, i: n-1 };
  return { h, type: ['favoris', 'sources', 'parcours', 'horizon', 'contenu'].includes(h) ? h : 'accueil' };
}
function aiguiller() {
  const a = lireAdresse(), t = a.type; if (t === 'contenu') return; if (Recherche.dialogue.open) Recherche.dialogue.close(); if (!docke()) tiroir = false;
  if (vie && t !== 'station' && a.v !== vie) venu = null;
  const enPage = t === 'favoris' ? [Proprietes.favoris, 'Favoris'] : t === 'sources' ? [Proprietes.pageSources, 'Sources et limites'] : t === 'reference' ? [Reference.VUES[a.p], Reference.titre(a.p)] : null; let titre = enPage?.[1] || '', onglet = 'explorer';
  plan.hidden = !!enPage; page.hidden = !enPage; document.body.classList.toggle('en-page', !!enPage); plan.classList.toggle('accueil', t === 'accueil');
  if (enPage) { page.innerHTML = `<div class="feuille">${enPage[0]()}</div>`; page.scrollTop = 0; onglet = t === 'favoris' ? t : 'reperes'; if (a.p === 'glossaire') { Reference.trier(page); if (a.mot) { const m = $(a.mot); m.classList.add('vise'); m.scrollIntoView({ block: 'center' }); } } }
  else if (t === 'lieu') { ici = a.l; endroit = a.o?.id; if (a.o) Proprietes.unObjet(a.l, a.o); else Proprietes.unLieu(a.l); titre = a.o ? `${a.o.nom}, ${a.l.nom}` : a.l.nom; voir({ lieu: a.l.id, objet: a.o?.id }); }
  else if (t === 'station') {
    if (depuis.startsWith('vie-') && vie) venu = { vie, pas, lieu: TRAJETS[vie.id] ? lieu(TRAJETS[vie.id][pas]) : null }; const l = venu?.lieu ?? (ici?.st.includes(a.k) ? ici : N[a.k].lieux[0]) ?? null; titre = N[a.k].nom;
    /* Sur sa carte de champ : parce qu'on le demande, ou parce que la ville n'a pas encore d'endroit pour lui. */
    if (a.champ || venu && !venu.lieu || !venu && !N[a.k].lieux.some(q => q !== HORIZON) && ici !== HORIZON) { ici = null; Proprietes.uneStation(a.k, null, venu, null, true); voir({ champ: a.k[0], sujet: a.k }); }
    else {
    if (l) ici = l;
    const o = l && l !== HORIZON && objetDe(l, a.k, venu ? vie.etapes[pas].objet : endroit); endroit = o?.id; Proprietes.uneStation(a.k, l, venu, endroit); voir(o ? { lieu: l.id, objet: o.id } : l && l !== HORIZON ? { lieu: l.id } : {}); }
  }
  else if (t === 'vie') { pas = venu?.vie === a.v ? venu.pas : 0; vie = a.v; venu = null; titre = vie.titre; onglet = 'parcours'; etape(pas); }
  else if (t === 'quebec') { ici = null; titre = 'Le Québec par région'; Proprietes.leQuebec(); voir({ quebec: true }); }
  else if (t === 'region') { ici = null; titre = a.r.nom; Proprietes.uneRegion(a.r); voir({ quebec: true, region: a.r.id }); }
  else if (t === 'couche') { ici = null; titre = 'Carte '+a.C.nom+', liste des sujets'; Proprietes.uneCouche(a.C); voir({ champ: a.C.id }); }
  else if (t === 'carte') { ici = null; titre = 'Carte '+a.C.nom; Proprietes.fermer(); teteChamp(a.C); voir({ champ: a.C.id }); }
  else if (t === 'ligne') { ici = null; titre = a.C.lignes[a.i].nom; Proprietes.uneLigne(a.C, a.i); voir({ champ: a.C.id, route: a.i }); }
  else if (t === 'parcours') { ici = null; titre = 'Parcours'; onglet = t; Proprietes.lesParcours(); voir({}); }
  else if (t === 'horizon') { ici = HORIZON; titre = HORIZON.nom; Proprietes.unLieu(HORIZON); voir({}); }
  else { ici = null; Proprietes.fermer(); voir({}); }
  situer(a);
  document.title = titre ? `${titre} · La municipalité en couches` : 'La municipalité en couches';
  document.querySelectorAll('[data-onglet]').forEach(b => b.dataset.onglet === onglet ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'));
  if (!premiere) (enPage ? a.mot ? null : page.querySelector('h1') : t === 'accueil' ? $('contenu') : t === 'carte' ? $('tete-champ').querySelector('h2') : Proprietes.titre())?.focus({ preventScroll: true }); premiere = false; depuis = a.h;
}
/* La barre des cartes et la liste déroulante disent toujours où l'on est. */
function situer(a = lireAdresse()) {
  const page = document.body.classList.contains('en-page'), champ = !page && surChamp && Registre.parCouche[surChamp].cle, barre = $('champs'), t = a.type;
  barre.querySelectorAll('a').forEach(b => b.hash === '#'+(champ || (page ? '' : 'accueil')) ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'));
  const actif = barre.querySelector('[aria-current]'); if (actif) barre.scrollLeft = actif.offsetLeft-60;
  choixLieu.value = champ ? champ : t === 'quebec' || t === 'region' ? a.h : Carte.vue.lieu && !page ? 'lieu-'+Carte.vue.lieu : t === 'horizon' ? 'horizon' : 'accueil';
}
/* En haut d'une carte de champ : son nom, ce qu'elle couvre, et la liste pour qui préfère lire. */
function teteChamp(C) {
  const n = C.stations.filter(s => s.definition).length;
  $('tete-champ').innerHTML = `<h2 tabindex="-1">Carte ${C.nom}</h2><p>${UI.esc(C.resume)} ${n < C.stations.length ? `${n} fiches écrites sur ${C.stations.length}.` : `${n} fiches.`}</p><div class="rang">${C.id === 'S' ? '<a class="bouton" href="#consulter">Où consulter ?</a>' : ''}<a class="bouton" href="#${C.cle}-liste">Liste des sujets</a></div>`;
}
function etape(i, focus) {
  const T = TRAJETS[vie.id], avant = pas; pas = Math.max(0, Math.min(vie.etapes.length-1, i)); const e = vie.etapes[pas], l = T && lieu(T[pas]); ici = l || null;
  Proprietes.uneEtape(vie, pas); /* Un parcours de la ville suit les lieux ; celui d'un champ reste sur sa carte ; les autres passent d'une carte à l'autre. */
  voir(vie.champ ? { champ: vie.champ, vie, pas } : !T ? { champ: e.station[0], sujet: e.station } : { lieu: l.id, force: e.station[0], objet: objetDe(l, e.station, e.objet)?.id, chemin: (pas === avant+1 || pas > 0) && T[pas-1] !== T[pas] ? T[pas-1] : null });
  situer();
  if (focus) Proprietes.corps.querySelector(focus === 'suite' ? '[data-suite]' : '.etapes [aria-current]').focus({ preventScroll: true });
  $('annonce').textContent = `Étape ${pas+1} sur ${vie.etapes.length} : ${N[e.station].nom}${l ? ', '+l.nom : ''}`;
}

/* ---------- Quand l'état des couches change ---------- */
function outils() {
  document.querySelectorAll('[data-mode]').forEach(b => b.setAttribute('aria-pressed', b.dataset.mode === Calques.etat.mode)); $('noms').setAttribute('aria-pressed', Calques.etat.etiquettes);
  $('compte').hidden = !Calques.favoris.length; $('compte').textContent = Calques.favoris.length; $('pastilles').innerHTML = UI.puces(Calques.allumees());
}
Calques.sur(quoi => {
  outils(); if (quoi === 'ouverte') return;
  if (quoi === 'volet') { volets(); return; }
  if (quoi === 'mode') { Carte.mode(); $('noms').disabled = !!Carte.vue.lieu || Calques.etat.mode === 'eclate'; return; }
  Carte.rafraichir(); if (Calques.etat.mode === 'eclate' && quoi === 'visible') Carte.recentrer();
  /* le panneau de droite montre des listes filtrées : on le remet à jour sans le faire défiler */
  const a = lireAdresse(), y = Proprietes.corps.scrollTop; if (quoi === 'opacite' || proprietes.hidden || quoi === 'favoris' && a.type === 'station') return;
  if (a.type === 'quebec') Proprietes.leQuebec(); else if (a.type === 'region') Proprietes.uneRegion(a.r); else if (a.type === 'lieu') a.o ? Proprietes.unObjet(a.l, a.o) : Proprietes.unLieu(a.l); else if (a.type === 'horizon') Proprietes.unLieu(HORIZON); else if (a.type === 'couche') Proprietes.uneCouche(a.C); else if (a.type === 'station') surChamp ? Proprietes.uneStation(a.k, null, venu, null, true) : Proprietes.uneStation(a.k, ici, venu, endroit); else return; Proprietes.corps.scrollTop = y;
});

/* ---------- Gestes ---------- */
document.addEventListener('click', e => {
  const b = e.target.closest('button, a'); if (!b) return; const d = b.dataset;
  const vers = surChamp && b.closest('#proprietes, #resultats') && cleDe(decodeURIComponent((b.getAttribute('href') || '').slice(1)));
  if (vers && !(e.ctrlKey || e.metaKey || e.shiftKey)) { e.preventDefault(); aller('carte-'+Registre.ref(vers)); }     /* sur une carte de champ, on reste sur les cartes */
  else if ('saut' in d) { e.preventDefault(); $('contenu').focus(); }
  else if (b.closest('#resultats') && b.getAttribute('href') === location.hash) { Recherche.dialogue.close(); aiguiller(); }
  else if (d.act === 'volet') { if (docke()) Calques.affichage('volet', !Calques.etat.volet); else { tiroir = !tiroir; volets(); marger(); Carte.recentrer(); if (tiroir) calques.querySelector('button')?.focus({ preventScroll: true }); else document.querySelector('.onglets [data-act=volet]').focus({ preventScroll: true }); } }
  else if (d.mot) Reference.definir(b); else if (d.question) Reference.question(page, +d.question); else if (d.domaine) Reference.domaine(page, d.domaine); else if ('champ' in d) Reference.trier(page, d.champ);
  else if (d.act === 'recherche') Recherche.ouvrir();
  else if (d.act === 'fermer') fermer();
  else if (d.ville) { if (Calques.etat.isole !== d.ville) Calques.isoler(d.ville); aller('accueil'); }
  else if (d.act === 'agrandir') { const g = proprietes.classList.toggle('grand'); b.setAttribute('aria-expanded', g); }
  else if (d.act === 'recentrer') Carte.recentrer(); else if (d.zoom) Carte.zoomer(+d.zoom);
  else if (d.act === 'noms') Calques.affichage('etiquettes', !Calques.etat.etiquettes);
  else if (d.mode) { if (d.mode !== Calques.etat.mode) Calques.affichage('mode', d.mode); }
  else if (b.closest('#calques')) return;
  else if (d.indicateur) { Calques.affichage('indicateur', d.indicateur); Proprietes.corps.querySelector(`[data-indicateur="${d.indicateur}"]`)?.focus({ preventScroll: true }); }
  else if (d.act === 'defaut') Calques.retablir(); else if (d.isoler) { Calques.isoler(d.isoler); Proprietes.corps.querySelector('[data-isoler]')?.focus({ preventScroll: true }); } else if (d.montrer) { Calques.montrer(d.montrer); Proprietes.titre().focus({ preventScroll: true }); }
  else if (d.couche) toucherCouche(d.couche);
  else if (d.etape) etape(+d.etape, 'suite' in d ? 'suite' : 'etape');
  else if (d.favori) {
    Calques.favori(d.favori); const oui = Calques.estFavori(d.favori); $('annonce').textContent = `${N[d.favori].nom} : ${oui ? 'ajouté aux favoris' : 'retiré des favoris'}`;
    if ('page' in d) { page.innerHTML = `<div class="feuille">${Proprietes.favoris()}</div>`; page.querySelector('h1').focus({ preventScroll: true }); } else { b.setAttribute('aria-pressed', oui); b.querySelector('span').textContent = oui ? 'Dans les favoris' : 'Garder'; }
  }
});
/* Fermer une fiche ramène d'abord à sa carte, puis à la ville. */
const fermer = () => { const C = surChamp && Registre.parCouche[surChamp]; aller(C && !proprietes.hidden ? C.cle : 'accueil'); };
/* Toucher un étage de la vue éclatée : la couche s'isole, ou les autres reviennent. */
function toucherCouche(c) { Calques.isoler(c); }
$('champs').innerHTML = `<a href="#accueil">La ville</a>${COUCHES.map(C => `<a class="${C.id}" href="#${C.cle}"><i></i>${C.nom}</a>`).join('')}`;
choixLieu.innerHTML = `<optgroup label="Cartes par champ">${COUCHES.map(C => `<option value="${C.cle}">Carte ${C.nom}</option>`).join('')}</optgroup><optgroup label="Québec, régions réelles"><option value="quebec">Tout le Québec</option>${REGIONS.map(r => `<option value="region-${r.id}">${r.nom}</option>`).join('')}</optgroup><optgroup label="Ville inventée"><option value="accueil">Toute la ville</option><option value="horizon">${HORIZON.nom}</option></optgroup><optgroup label="Lieux">${LIEUX.map(l => `<option value="lieu-${l.id}">${l.nom}</option>`).join('')}</optgroup>`;
page.addEventListener('input', e => { if (e.target.id === 'tri-mot') Reference.trier(page); });
choixLieu.addEventListener('change', () => aller(choixLieu.value));
addEventListener('keydown', e => {
  if (Recherche.dialogue.open || /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName) && e.key !== 'Escape' || e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key === '/') { e.preventDefault(); Recherche.ouvrir(); }
  else if (e.key === 'Escape') { if (tiroir && !docke()) { tiroir = false; volets(); marger(); Carte.recentrer(); } else if (!plan.hidden) fermer(); }
  else if (plan.hidden) return; else if (e.key === '+' || e.key === '=') Carte.zoomer(1.3); else if (e.key === '-') Carte.zoomer(1/1.3); else if (e.key === '0') Carte.recentrer();
});
Object.assign(Carte.sur, { lieu: id => aller(id === 'horizon' ? 'horizon' : 'lieu-'+id), couche: toucherCouche, region: id => aller('region-'+id), large: () => aller('quebec'), route: (c, i) => aller(Registre.parCouche[c].cle+'-'+(i+1)), fond() { if (surChamp) { if (!proprietes.hidden) fermer(); return; } if (tiroir && !docke()) { tiroir = false; volets(); marger(); Carte.recentrer(); } else if (Carte.vue.quebec) aller('quebec'); else if (location.hash.length > 1) aller('accueil'); }, camera() { $('recentrer').disabled = !Carte.libre; } });
let large = innerWidth; addEventListener('resize', () => { if (innerWidth === large) { marger(); return; } large = innerWidth; volets(); marger(); });
outils(); aiguiller(); addEventListener('hashchange', aiguiller);
})();
