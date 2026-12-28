/* L'application : adresses et gestes. Quatre écrans : l'accueil (les étages), une carte, une page, et « Près de moi ».
   Adresses : #finance (la carte), #finance-2 (une ligne), #finance-liste, #finance-carte, #f-budget (un sujet), #consulter, #sources, #pres-de-moi. Tout le reste mène à l'accueil.
   Au téléphone, #finance montre la liste des sujets, et #finance-carte la carte. Sur un écran plus grand, les deux montrent la carte. */
(() => {
const { COUCHES, parCouche, N, ref, cleDe } = Registre, $ = id => document.getElementById(id), scene = $('scene'), fiche = $('fiche'), ECRANS = { accueil: $('accueil'), plan: $('plan'), page: $('page'), pres: $('pres') };
let carte = null, premiere = true, surCarte = false, defile = 0;             /* carte : celle qui est affichée. surCarte : au téléphone, on a choisi de voir la carte. defile : où en était l'accueil quand on l'a quitté */
const aller = h => { location.hash = h; };

function lireAdresse() {
  let h; try { h = decodeURIComponent(location.hash.slice(1)); } catch { h = ''; }
  if (Object.hasOwn(Pages, h)) return { page: h }; const p = /^pres-de-moi(?:\/([a-z]+(?:-\d+)?))?$/.exec(h); if (p) return { pres: p[1] || true };
  if (h === 'l-discrimination') h = 'd-discrimination'; const k = cleDe(h.replace(/^carte-/, '')); if (k) return { C: parCouche[k[0]], k };      /* anciennes adresses */
  const [, cle, n, mode] = /^([a-z]+)(?:-(\d)|-(liste|carte))?$/.exec(h) || [], C = COUCHES.find(q => q.cle === cle); return C && (!n || C.lignes[n-1]) ? { C, i: n && n-1, liste: !n && (mode === 'liste' || !mode && UI.petit()) } : {};
}
/* La place que la fiche et l'en-tête laissent à la carte. */
function marger() {
  const w = scene.clientWidth, h = scene.clientHeight, t = $('tete').offsetHeight, plein = document.body.classList.contains('plein'), f = Fiche.ouverte && !plein, m = { l: 0, r: 0, t: f ? 0 : t, b: !f && UI.petit() ? $('zoom').offsetHeight : 0 };
  ECRANS.plan.style.setProperty('--tete', t+'px'); if (f && UI.petit()) m.b = Math.max(0, h-fiche.offsetTop); else if (f) m.r = w-fiche.offsetLeft;      /* sa place finale, même si elle glisse encore */
  scene.classList.toggle('serre', w-m.r < 1150 || h < 720); scene.style.setProperty('--libre', m.r+'px'); Carte.marger(m);
}
function aiguiller() {
  const { page, pres, C, k, i, liste } = lireAdresse(), ecran = page ? 'page' : pres ? 'pres' : C ? 'plan' : 'accueil'; if (location.hash === '#contenu') return; if (Recherche.dialogue.open) Recherche.dialogue.close();
  Etages.finir(); Ville.finir(); finirPassage(); const avant = document.body.dataset.ecran, plonge = !premiere && !UI.calme() && (avant === 'accueil' && ecran === 'pres' || avant === 'pres' && ecran === 'accueil'); if (!ECRANS.accueil.hidden) defile = ECRANS.accueil.scrollTop;      /* de la petite ville à la carte, et retour */
  const passe = !premiere && !UI.calme() && avant !== ecran, deja = !ECRANS.plan.hidden, part = C && !premiere && !ECRANS.accueil.hidden && !UI.calme() && !UI.etroit(), retour = ecran === 'accueil' && deja && carte && !UI.calme() && !UI.etroit() && [carte.id, Carte.ecran()], haut = $('contenu').getBoundingClientRect().top;      /* de l'immeuble à la carte, et retour */
  for (const [nom, e] of Object.entries(ECRANS)) e.hidden = nom !== ecran && !(part && nom === 'accueil') && !(passe && nom === avant && !part && !retour);
  document.body.dataset.ecran = ecran; if (ecran === 'accueil') ECRANS.accueil.scrollTop = defile; if (retour) Etages.revenir(...retour);
  const petit = UI.petit(), sujet = !!C && !!(k || i !== undefined); if (!sujet) surCarte = !!C && petit && !liste;
  document.body.classList.toggle('fiche-ouverte', sujet || !!liste && !petit); document.body.classList.toggle('plein', !!C && petit && !surCarte); if (!C) Fiche.oublier(); let titre = '', cible = $('accueil').querySelector('h1');
  if (!C) Fiche.fermer(true);
  if (page) { const [t, f, suite] = Pages[page]; titre = t; ECRANS.page.innerHTML = `<div class="feuille">${f()}</div>`; ECRANS.page.scrollTop = 0; suite?.(); cible = ECRANS.page.querySelector('h1'); }
  if (pres) { titre = 'Près de moi'; cible = Pres.montrer(pres) || cible; }
  if (C) {
    if (carte !== C) { carte = C; scene.className = 'scene '+C.id; const n = C.stations.filter(s => s.definition).length; $('tete').innerHTML = `<a class="retour" href="#accueil">Accueil</a><h1 tabindex="-1">${C.nom}</h1><p class="aide">Touchez un rond pour lire la réponse. Zoomez pour voir plus de noms.${n < C.stations.length ? ' En pointillé : les sujets à venir.' : ''}</p>${C.id === 'S' ? '<a class="bouton" href="#consulter">Où consulter ?</a>' : ''}<a class="bouton bascule"></a>`; }
    const b = $('tete').querySelector('.bascule'), versCarte = petit && !surCarte; b.href = `#${C.cle}${versCarte ? '-carte' : petit ? '' : '-liste'}`; b.textContent = versCarte ? 'Voir la carte' : 'Voir la liste';
    if (k) Fiche.sujet(k); else if (i !== undefined) Fiche.ligne(C, i); else if (liste) Fiche.tout(C); else Fiche.fermer();
    titre = k ? N[k].nom : i !== undefined ? C.lignes[i].nom : 'Carte '+C.nom; cible = !(petit && liste) && Fiche.titre() || $('tete').querySelector('h1'); marger(); Carte.montrer({ champ: C.id, sujet: k, route: i }, deja);
    if (part) { const d = $('contenu').getBoundingClientRect().top-haut, a = ECRANS.accueil.style; if (d) { a.top = -d+'px'; a.clipPath = `inset(${d}px 0 0)`; }      /* le menu apparaît au téléphone : l'immeuble ne bouge pas */
      scene.classList.add('attend'); Etages.partir(C.id, Carte.ecran(), () => { a.top = a.clipPath = ''; ECRANS.accueil.hidden = !ECRANS.plan.hidden; scene.classList.remove('attend'); }); }
  }
  const lieu = () => ORDRE.indexOf([...liens()].find(a => a.hasAttribute('aria-current'))?.hash || '#'), venu = lieu(), onglet = C ? '#'+C.cle : page ? '' : pres ? '#pres-de-moi' : '#accueil'; for (const a of liens()) { if (a.hash === onglet) { a.setAttribute('aria-current', 'page'); $('onglets').scrollLeft = a.offsetLeft-60; } else a.removeAttribute('aria-current'); } souligner(true);
  if (passe && !part && !retour) { const decale = haut-$('contenu').getBoundingClientRect().top, cacher = () => { ECRANS[avant].hidden = true; }; if (!plonge || Math.abs(decale) >= 1 || !Ville.plonger(ecran === 'pres', ECRANS.pres, cacher)) passer(ECRANS[avant], ECRANS[ecran], lieu() < venu ? -1 : 1, decale, cacher); }
  document.title = titre ? `${titre} · Québec en repères` : 'Québec en repères'; if (!premiere) cible.focus({ preventScroll: true }); premiere = false;
}
/* D'un écran à l'autre : le nouveau recouvre l'ancien, dans le sens du menu. Vers un onglet plus à droite, il vient de la droite. */
let finPassage = null; const finirPassage = () => finPassage?.(), ORDRE = ['#accueil', '#pres-de-moi', ...COUCHES.map(C => '#'+C.cle), '#'], liens = () => $('onglets').querySelectorAll('a');
function passer(ancien, nouveau, sens, decale, apres) {
  ancien.classList.add('ancien'); nouveau.classList.add('nouveau'); const o = { duration: 460, easing: 'cubic-bezier(.45, .05, .15, 1)', fill: 'both' }, bord = sens > 0 ? 'inset(0 0 0 100%)' : 'inset(0 100% 0 0)';
  const jeux = [nouveau.animate([{ clipPath: bord }, { clipPath: 'inset(0 0 0 0)' }], o), ancien.animate([{ transform: `translate(0, ${decale}px)` }, { transform: `translate(${-sens*12}%, ${decale}px)` }], o)], garde = setTimeout(() => finPassage?.(), 480);
  finPassage = () => { finPassage = null; clearTimeout(garde); jeux.forEach(a => a.cancel()); ancien.classList.remove('ancien'); nouveau.classList.remove('nouveau'); apres(); };
}
/* Le fond de l'onglet choisi glisse d'un onglet à l'autre. */
function souligner(bouge) {
  const a = [...liens()].find(q => q.hasAttribute('aria-current') && q.offsetWidth), g = $('glisseur'); if (!a) { g.hidden = true; return; } const net = !bouge || g.hidden;
  g.hidden = false; g.className = `${a.className}${net ? ' net' : ''}`; g.style.left = a.offsetLeft+'px'; g.style.width = a.offsetWidth+'px'; if (net) { g.getBoundingClientRect(); g.classList.remove('net'); }
}
const fermer = () => aller(['#'+carte.cle, '#'+carte.cle+'-carte'].includes(location.hash) ? 'accueil' : carte.cle+(surCarte ? '-carte' : ''));      /* la fiche d'abord, puis la carte */

/* ---------- Gestes ---------- */
document.addEventListener('click', e => {
  const b = e.target.closest('button, a'); if (!b) return; const d = b.dataset;
  if ('saut' in d) { e.preventDefault(); $('contenu').focus(); }
  else if (b.closest('#resultats') && b.getAttribute('href') === location.hash) Recherche.dialogue.close();
  else if (d.mot) Glossaire.definir(b);
  else if (d.act === 'recherche') Recherche.ouvrir(); else if (d.act === 'confort') Confort.ouvrir(); else if (d.act === 'fermer') fermer(); else if (d.act === 'recentrer') Carte.recentrer(); else if (d.zoom) Carte.zoomer(+d.zoom);
  else if (d.act === 'agrandir') b.setAttribute('aria-expanded', fiche.classList.toggle('grand'));
});
addEventListener('keydown', e => {
  if (Recherche.dialogue.open || Confort.dialogue.open || /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName) || e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key === '/') { e.preventDefault(); Recherche.ouvrir(); } else if (ECRANS.plan.hidden) return;
  else if (e.key === 'Escape') fermer(); else if (e.key === '+' || e.key === '=') Carte.zoomer(1.3); else if (e.key === '-') Carte.zoomer(1/1.3); else if (e.key === '0') Carte.recentrer();
});
Object.assign(Carte.sur, { route: (c, i) => aller(parCouche[c].cle+'-'+(i+1)), fond() { if (Fiche.ouverte) fermer(); }, sortir: () => aller('accueil'), camera() { $('recentrer').disabled = !Carte.libre; } });
$('onglets').innerHTML = `<a href="#accueil">Accueil</a><a class="moi" href="#pres-de-moi"><i><svg class="signe" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21c-4.500-5.500-7-8.500-7-12a7 7 0 0 1 14 0c0 3.500-2.500 6.500-7 12zM12 6.700a2.300 2.300 0 1 0 0 4.600 2.300 2.300 0 0 0 0-4.600z"/></svg></i>Près de moi</a>${COUCHES.map(C => `<a class="${C.id}" href="#${C.cle}"><i>${UI.signe(C.id)}</i>${C.nom}</a>`).join('')}<span id="glisseur" aria-hidden="true" hidden></span>`; new ResizeObserver(() => { if (!$('glisseur').hidden) souligner(false); }).observe($('onglets'));
$('cas').innerHTML = RESEAU.situations.map(([t, k]) => `<li><a href="#${ref(k)}">${UI.embleme(k[0])}${UI.esc(t)}</a></li>`).join('');
Etages.peindre($('tour'), $('etages')); matchMedia('(max-width: 760px)').addEventListener('change', aiguiller); addEventListener('resize', () => { if (!ECRANS.plan.hidden) marger(); }); aiguiller(); addEventListener('hashchange', aiguiller); setTimeout(() => document.body.classList.remove('debut'), 1200);
})();
