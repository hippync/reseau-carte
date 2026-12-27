/* La caméra d'une carte : glisser, zoomer, viser une ligne ou un sujet. Dessine avec Champ, et signale les gestes par Carte.sur. */
const Carte = (() => {
const { COUCHES, N } = Registre, $ = id => document.getElementById(id), scene = $('scene'), svg = $('dessin'), etiq = $('etiquettes');
const { calme } = UI, sur = { fond() {}, sortir() {}, camera() {}, route() {} };
let vue = {}, marges = { l: 0, r: 0, t: 0, b: 0 }, W = 0, H = 0, cam = null, ajuste = 1, libre = false, img = 0, sortie = 1, haut = 0;

/* ---------- Caméra ---------- */
function mesurer() { W = scene.clientWidth; H = scene.clientHeight; if (W) svg.setAttribute('viewBox', `0 0 ${W} ${H}`); return W > 0; }
function cible(large) {
  const b = large ? Champ.MONDE : Champ.cadre(vue), c = { x: marges.l+14, y: marges.t+14, w: Math.max(120, W-marges.l-marges.r-28), h: Math.max(120, H-marges.t-marges.b-28) }, s = Math.min(c.w/(b[2]-b[0]), c.h/(b[3]-b[1]), 1.25);
  /* Un sujet reste assez gros pour que ses voisins ne le touchent pas, quitte à en montrer moins. */
  if (!large && vue.sujet && s < .5) { const n = N[vue.sujet]; return { s: .5, x: c.x+c.w/2-.5*n.x, y: c.y+c.h/2-.5*n.y }; }
  /* Sur un petit écran, une carte entière serait illisible : on arrive sur la première ligne, et on glisse. */
  if (!large && !vue.sujet && s < (document.documentElement.classList.contains('grand') ? .56 : .48)) { const k = vue.route != null ? Math.max(s, .48) : .62, d = k > s ? Champ.debut(vue) : b; return { s: k, x: k > s ? c.x+138-k*d[0] : c.x+c.w/2-k*(d[0]+d[2])/2, y: c.y+Math.max(20, c.h/2-k*(d[3]-d[1])/2)-k*d[1] }; }
  return { s, x: c.x+c.w/2-s*(b[0]+b[2])/2, y: c.y+c.h/2-s*(b[1]+b[3])/2 };
}
function poser(s) { svg.querySelector('#monde')?.setAttribute('transform', `translate(${cam.x} ${cam.y}) scale(${cam.s})`); Champ.poser(etiq, cam, vue, s, (s ?? cam.s) > ajuste*1.2, W-marges.l-marges.r); sur.camera(); }
function viser(doux = true) {
  if (!vue.champ || !mesurer()) return; const v = cible(), y = scene.getBoundingClientRect().top; if (cam) cam.y += haut-y; haut = y;      /* si l'en-tête change de hauteur, la carte ne saute pas */
  ajuste = v.s; libre = false; cancelAnimationFrame(img);
  if (!cam || !doux || calme()) { cam = v; poser(); return; }
  const d = { ...cam }, t0 = performance.now(), pas = t => { const u = Math.min(1, Math.max(0, t-t0)/600), e = 1-(1-u)**3; for (const k of 'sxy') cam[k] = d[k]+(v[k]-d[k])*e; poser(v.s); if (u < 1) img = requestAnimationFrame(pas); }; img = requestAnimationFrame(pas);
}
/* D'une carte à l'autre : l'ascenseur. Vers un étage plus bas, l'ancienne carte monte et la nouvelle arrive d'en dessous. */
function ascenseur(sens) {
  scene.querySelector('.passe')?.remove(); const vieux = svg.cloneNode(true); vieux.removeAttribute('id'); vieux.classList.add('passe'); scene.style.setProperty('--sens', sens); scene.prepend(vieux); vieux.addEventListener('animationend', () => vieux.remove());
  scene.classList.remove('arrive'); void scene.offsetWidth; scene.classList.add('arrive');
}
/* Pour qui préfère moins de mouvement : un simple fondu. */
function fondre() { scene.classList.remove('fondu'); void scene.offsetWidth; scene.classList.add('fondu'); }
function zoomer(f, x = (marges.l+W-marges.r)/2, y = (marges.t+H-marges.b)/2) {
  if (!cam) return; cancelAnimationFrame(img);
  const mini = Math.min(ajuste, cible(true).s)*.75; if (f < 1 && cam.s <= mini*1.001) { sortie *= f; if (sortie < .72) { sortie = 1; return sur.sortir(); } } else sortie = 1;      /* reculer encore : on revoit l'immeuble */
  const s = Math.max(mini, Math.min(2.4, cam.s*f)), k = s/cam.s; cam = { s, x: x-(x-cam.x)*k, y: y-(y-cam.y)*k }; libre = true; contenir(); poser();
}
function contenir() { /* on ne perd jamais la carte de vue */
  const [g, h, d, b] = Champ.MONDE, m = 120; cam.x = Math.min(W-marges.r-m-cam.s*g, Math.max(marges.l+m-cam.s*d, cam.x)); cam.y = Math.min(H-marges.b-m-cam.s*h, Math.max(marges.t+m-cam.s*b, cam.y));
}

/* ---------- Gestes : glisser, molette, pincer ---------- */
const doigts = new Map(); let depart = null, bouge = false;
/* Le geste peut partir du fond, d'un rond ou d'un nom : au téléphone, le doigt tombe souvent sur l'un d'eux. */
const surCarte = (type, f) => [svg, etiq].forEach(e => e.addEventListener(type, f));
surCarte('pointerdown', e => { if (e.button) return; const r = svg.getBoundingClientRect(); doigts.set(e.pointerId, [e.clientX-r.left, e.clientY-r.top]); if (doigts.size === 1) { depart = [e.clientX, e.clientY]; bouge = false; } });
surCarte('pointermove', e => {
  const a = doigts.get(e.pointerId); if (!a || !cam) return; if (!bouge && doigts.size === 1 && Math.hypot(e.clientX-depart[0], e.clientY-depart[1]) < 6) return;
  if (!bouge) { bouge = true; doigts.forEach((_, id) => { try { svg.setPointerCapture(id); } catch { /* doigt déjà levé */ } }); scene.classList.add('glisse'); }
  const r = svg.getBoundingClientRect(), p = [e.clientX-r.left, e.clientY-r.top], avant = [...doigts.values()].map(q => [...q]); doigts.set(e.pointerId, p); cancelAnimationFrame(img);
  if (doigts.size === 1) { cam.x += p[0]-a[0]; cam.y += p[1]-a[1]; libre = true; contenir(); poser(); }
  else { const v = [...doigts.values()], d = q => Math.hypot(q[0][0]-q[1][0], q[0][1]-q[1][1]), m = q => [(q[0][0]+q[1][0])/2, (q[0][1]+q[1][1])/2], [mx, my] = m(v), [ax, ay] = m(avant); cam.x += mx-ax; cam.y += my-ay; zoomer(d(v)/Math.max(1, d(avant)), mx, my); }
});
const lever = e => { doigts.delete(e.pointerId); if (!doigts.size) scene.classList.remove('glisse'); };
surCarte('pointerup', lever); surCarte('pointercancel', lever); etiq.addEventListener('dragstart', e => e.preventDefault());
etiq.addEventListener('click', e => { if (bouge && e.detail) { bouge = false; e.preventDefault(); } });      /* glisser n'est pas choisir */
svg.addEventListener('click', e => { if (bouge) { bouge = false; return; } const l = e.target.closest('[data-route]'); if (l) sur.route(vue.champ, +l.dataset.route); else sur.fond(); });
scene.addEventListener('wheel', e => { if (e.target.closest('[data-hors-carte]')) return; e.preventDefault(); const r = scene.getBoundingClientRect(); zoomer(Math.exp(-Math.max(-60, Math.min(60, e.deltaY*(e.deltaMode ? 16 : 1)))*.0035), e.clientX-r.left, e.clientY-r.top); }, { passive: false });
scene.addEventListener('scroll', () => scene.scrollTo(0, 0)); etiq.addEventListener('scroll', () => etiq.scrollTo(0, 0));
new ResizeObserver(() => { if (!scene.clientWidth || !vue.champ || scene.clientWidth === W && scene.clientHeight === H) return; if (libre && cam) { mesurer(); contenir(); poser(); } else viser(false); }).observe(scene);

/* Les noms mesurés avant l'arrivée de la police n'ont pas la bonne largeur : on les replace. */
document.fonts?.addEventListener?.('loadingdone', () => { Champ.remesurer(); if (cam && scene.clientWidth) poser(); });

/* Au clavier, la carte suit la station choisie. */
etiq.addEventListener('focusin', e => { const a = e.target.closest('[data-x]'); if (!a || !cam || !a.matches(':focus-visible')) return; const x = cam.x+cam.s*a.dataset.x, y = cam.y+cam.s*a.dataset.y, m = 60; if (x > marges.l+m && x < W-marges.r-m && y > marges.t+m && y < H-marges.b-m) return; cancelAnimationFrame(img); cam = { ...cam, x: cam.x+(marges.l+W-marges.r)/2-x, y: cam.y+(marges.t+H-marges.b)/2-y }; libre = true; poser(); });

return {
  sur, zoomer: f => zoomer(f), recentrer: () => viser(), marger(m) { marges = m; }, get libre() { return libre; },
  /* v : { champ, route?, sujet? }. Changer de carte ne fait pas glisser la caméra d'une carte à l'autre. */
  montrer(v, visible) { if (visible && v.champ !== vue.champ && !calme()) ascenseur(Math.sign(COUCHES.findIndex(C => C.id === v.champ)-COUCHES.findIndex(C => C.id === vue.champ))); sortie = 1; if (visible && calme()) fondre();
    const meme = visible && v.champ === vue.champ; if (v.champ !== vue.champ) cam = null; vue = v;
    for (const [e, html] of [[svg, `<g id="monde">${Champ.dessiner(v)}</g>`], [etiq, Champ.etiquettes(v)]]) if (meme) { const neuf = e.cloneNode(false); neuf.innerHTML = html; UI.accorder(e, neuf); } else e.innerHTML = html;
    Champ.remesurer(); viser(!!visible); },
  /* La place de la carte à l'écran, pour que le plancher de l'immeuble s'y pose exactement. */
  ecran() { const r = svg.getBoundingClientRect(); return [cam.s, cam.x+r.left, cam.y+r.top]; },
  relire() { if (vue.champ && scene.clientWidth) { etiq.innerHTML = Champ.etiquettes(vue); viser(false); } }
};
})();
