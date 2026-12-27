/* L'application : adresses et gestes. Trois écrans : l'accueil (les étages), une carte, une page.
   Adresses : #finance (la carte), #finance-2 (une ligne), #finance-liste, #f-budget (un sujet), #consulter, #sources. Tout le reste mène à l'accueil. */
(() => {
const { COUCHES, parCouche, N, cleDe } = Registre, $ = id => document.getElementById(id), scene = $('scene'), fiche = $('fiche'), ECRANS = { accueil: $('accueil'), plan: $('plan'), page: $('page') };
let carte = null, premiere = true;                              /* carte : celle qui est affichée */
const aller = h => { location.hash = h; };

function lireAdresse() {
  let h; try { h = decodeURIComponent(location.hash.slice(1)); } catch { h = ''; }
  if (Object.hasOwn(Pages, h)) return { page: h };
  if (h === 'l-discrimination') h = 'd-discrimination'; const k = cleDe(h.replace(/^carte-/, '')); if (k) return { C: parCouche[k[0]], k };      /* anciennes adresses */
  const [, cle, n, liste] = /^([a-z]+)(?:-(\d)|-(liste))?$/.exec(h) || [], C = COUCHES.find(q => q.cle === cle); return C && (!n || C.lignes[n-1]) ? { C, i: n && n-1, liste } : {};
}
/* La place que la fiche et l'en-tête laissent à la carte. */
function marger() {
  const w = scene.clientWidth, h = scene.clientHeight, f = Fiche.ouverte, m = { l: 0, r: 0, t: f ? 0 : $('tete').offsetHeight, b: 0 };
  if (f && innerWidth < 761) m.b = Math.max(0, h-fiche.offsetTop); else if (f) m.r = w-fiche.offsetLeft;      /* sa place finale, même si elle glisse encore */
  scene.classList.toggle('serre', w-m.r < 1150 || h < 720); scene.style.setProperty('--libre', m.r+'px'); Carte.marger(m);
}
function aiguiller() {
  const { page, C, k, i, liste } = lireAdresse(), ecran = page ? 'page' : C ? 'plan' : 'accueil'; if (location.hash === '#contenu') return; if (Recherche.dialogue.open) Recherche.dialogue.close();
  Etages.finir(); const deja = !ECRANS.plan.hidden, part = C && !premiere && !ECRANS.accueil.hidden && !UI.calme(), retour = ecran === 'accueil' && deja && carte && !UI.calme() && [carte.id, Carte.ecran()], haut = $('contenu').getBoundingClientRect().top;      /* de l'immeuble à la carte, et retour */
  for (const [nom, e] of Object.entries(ECRANS)) e.hidden = nom !== ecran && !(part && nom === 'accueil');
  document.body.dataset.ecran = ecran; if (retour) Etages.revenir(...retour);
  document.body.classList.toggle('fiche-ouverte', !!C && !!(k || i !== undefined || liste)); let titre = '', cible = $('accueil').querySelector('h1');
  if (!C) Fiche.fermer(true);
  if (page) { const [t, f] = Pages[page]; titre = t; ECRANS.page.innerHTML = `<div class="feuille">${f()}</div>`; ECRANS.page.scrollTop = 0; cible = ECRANS.page.querySelector('h1'); }
  if (C) {
    if (carte !== C) { carte = C; scene.className = 'scene '+C.id; const n = C.stations.filter(s => s.definition).length; $('tete').innerHTML = `<a class="retour" href="#accueil" aria-label="Revenir à l’immeuble">${immeuble(C)}<span>Immeuble</span></a><h1 tabindex="-1">${C.nom}</h1><p>Touchez une station pour lire sa fiche.${n < C.stations.length ? ' En pointillé : les fiches à venir.' : ''}</p><p class="cle"><svg viewBox="0 0 46 18" aria-hidden="true"><path d="M9 9H37" stroke="#2A1539" stroke-width="9"/><path d="M9 9H37" stroke="#fff" stroke-width="4"/><circle cx="9" cy="9" r="6.500"/><circle cx="37" cy="9" r="6.500"/></svg><span>Correspondance<span> : on change de ligne</span></span></p>${C.id === 'S' ? '<a class="bouton" href="#consulter">Où consulter ?</a>' : ''}<a class="bouton" href="#${C.cle}-liste">Liste des sujets</a>`; }
    if (k) Fiche.sujet(k); else if (i !== undefined) Fiche.ligne(C, i); else if (liste) Fiche.tout(C); else Fiche.fermer();
    titre = k ? N[k].nom : i !== undefined ? C.lignes[i].nom : 'Carte '+C.nom; cible = Fiche.titre() || $('tete').querySelector('h1'); marger(); Carte.montrer({ champ: C.id, sujet: k, route: i }, deja);
    if (part) { const d = $('contenu').getBoundingClientRect().top-haut, a = ECRANS.accueil.style; if (d) { a.top = -d+'px'; a.clipPath = `inset(${d}px 0 0)`; }      /* le menu apparaît au téléphone : l'immeuble ne bouge pas */
      scene.classList.add('attend'); Etages.partir(C.id, Carte.ecran(), () => { a.top = a.clipPath = ''; ECRANS.accueil.hidden = !ECRANS.plan.hidden; scene.classList.remove('attend'); }); }
  }
  const onglet = C ? '#'+C.cle : page ? '' : '#accueil'; for (const a of $('onglets').children) { if (a.hash === onglet) { a.setAttribute('aria-current', 'page'); $('onglets').scrollLeft = a.offsetLeft-60; } else a.removeAttribute('aria-current'); }
  document.title = titre ? `${titre} · La municipalité` : 'La municipalité'; if (!premiere) cible.focus({ preventScroll: true }); premiere = false;
}
/* L'immeuble en petit : l'étage où l'on est ressort, les autres pâlissent. */
const immeuble = C => `<svg viewBox="0 0 44 44" aria-hidden="true">${COUCHES.map((c, i) => [c, 11+i*5.500]).reverse().map(([c, y]) => `<g fill="${c.couleur}" ${c === C ? 'transform="translate(-3 0)"' : 'opacity=".32"'}><path d="M7 ${y}l18 8v5l-18-8z"/><path d="M25 ${y+8}l14-6v5l-14 6z" opacity=".75"/></g>`).join('')}<path d="M7 10.500 21 4.500l18 8-14 6z" fill="#D9CCE3"/></svg>`;
const fermer = () => aller(location.hash === '#'+carte.cle ? 'accueil' : carte.cle);      /* la fiche d'abord, puis la carte */

/* ---------- Gestes ---------- */
document.addEventListener('click', e => {
  const b = e.target.closest('button, a'); if (!b) return; const d = b.dataset;
  if ('saut' in d) { e.preventDefault(); $('contenu').focus(); }
  else if (b.closest('#resultats') && b.getAttribute('href') === location.hash) Recherche.dialogue.close();
  else if (d.mot) Glossaire.definir(b);
  else if (d.act === 'recherche') Recherche.ouvrir(); else if (d.act === 'confort') Confort.ouvrir(); else if (d.act === 'ecouter') Confort.lire(b, Fiche.corps); else if (d.act === 'fermer') fermer(); else if (d.act === 'recentrer') Carte.recentrer(); else if (d.zoom) Carte.zoomer(+d.zoom);
  else if (d.act === 'agrandir') b.setAttribute('aria-expanded', fiche.classList.toggle('grand'));
});
addEventListener('keydown', e => {
  if (Recherche.dialogue.open || Confort.dialogue.open || /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName) || e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key === '/') { e.preventDefault(); Recherche.ouvrir(); } else if (ECRANS.plan.hidden) return;
  else if (e.key === 'Escape') fermer(); else if (e.key === '+' || e.key === '=') Carte.zoomer(1.3); else if (e.key === '-') Carte.zoomer(1/1.3); else if (e.key === '0') Carte.recentrer();
});
Object.assign(Carte.sur, { route: (c, i) => aller(parCouche[c].cle+'-'+(i+1)), fond() { if (Fiche.ouverte) fermer(); }, sortir: () => aller('accueil'), camera() { $('recentrer').disabled = !Carte.libre; } });
$('onglets').innerHTML = `<a href="#accueil">Accueil</a>${COUCHES.map(C => `<a class="${C.id}" href="#${C.cle}"><i>${UI.signe(C.id)}</i>${C.nom}</a>`).join('')}`;
Etages.peindre($('tour'), $('etages')); addEventListener('resize', () => { if (!ECRANS.plan.hidden) marger(); }); aiguiller(); addEventListener('hashchange', aiguiller);
})();
