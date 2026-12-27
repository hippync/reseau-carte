/* La caméra d'une carte : glisser, zoomer, viser une ligne ou un sujet. Dessine avec Champ, et signale les gestes par Carte.sur. */
const Carte = (() => {
const $ = id => document.getElementById(id), scene = $('scene'), svg = $('dessin'), etiq = $('etiquettes');
const calme = () => matchMedia('(prefers-reduced-motion: reduce)').matches, sur = { fond() {}, camera() {}, route() {} };
let vue = {}, marges = { l: 0, r: 0, t: 0, b: 0 }, W = 0, H = 0, cam = null, ajuste = 1, libre = false, img = 0, vol = false;

/* ---------- Caméra ---------- */
function mesurer() { W = scene.clientWidth; H = scene.clientHeight; if (W) svg.setAttribute('viewBox', `0 0 ${W} ${H}`); return W > 0; }
function cible(large) {
  const b = large ? Champ.MONDE : Champ.cadre(vue), c = { x: marges.l+14, y: marges.t+14, w: Math.max(120, W-marges.l-marges.r-28), h: Math.max(120, H-marges.t-marges.b-28) }, s = Math.min(c.w/(b[2]-b[0]), c.h/(b[3]-b[1]), 1.25);
  /* Au téléphone, une carte entière serait illisible : on arrive sur la première ligne, et on glisse. */
  if (!large && !vue.sujet && s < .42) { const k = vue.route != null ? Math.max(s, .48) : .62, d = k > s ? Champ.debut(vue) : b; return { s: k, x: k > s ? c.x+138-k*d[0] : c.x+c.w/2-k*(d[0]+d[2])/2, y: c.y+c.h/2-k*(d[1]+d[3])/2 }; }
  return { s, x: c.x+c.w/2-s*(b[0]+b[2])/2, y: c.y+c.h/2-s*(b[1]+b[3])/2 };
}
function poser() { if (vol) atterrir(); svg.querySelector('#monde')?.setAttribute('transform', `translate(${cam.x} ${cam.y}) scale(${cam.s})`); Champ.poser(etiq, cam, vue.champ); sur.camera(); }
function viser(doux = true) {
  if (!vue.champ || !mesurer()) return; const v = cible(); ajuste = v.s; libre = false; cancelAnimationFrame(img);
  if (!cam || !doux || calme()) { cam = v; poser(); return; }
  const d = { ...cam }, t0 = performance.now(), pas = t => { const u = Math.min(1, Math.max(0, t-t0)/600), e = 1-(1-u)**3; for (const k of 'sxy') cam[k] = d[k]+(v[k]-d[k])*e; poser(); if (u < 1) img = requestAnimationFrame(pas); }; img = requestAnimationFrame(pas);
}
/* Le plancher de l'immeuble se redresse et devient la carte. m : sa position à l'écran au départ ; image : l'immeuble, qui s'efface. */
function voler({ m, image, x: ix, y: iy, w, h }) {
  const r = svg.getBoundingClientRect(); image.style.cssText = `left:${ix-r.left}px;top:${iy-r.top}px;width:${w}px;height:${h}px`; scene.prepend(image);
  const a = [m.a, m.b, m.c, m.d, m.e-r.left, m.f-r.top], z = [cam.s, 0, 0, cam.s, cam.x, cam.y], g = svg.querySelector('#monde'), [x, y, x1, y1] = Champ.SOL, t0 = performance.now();
  g.insertAdjacentHTML('afterbegin', `<rect class="sol vole" x="${x}" y="${y}" width="${x1-x}" height="${y1-y}"/>`); g.insertAdjacentHTML('beforeend', Champ.points(vue.champ)); vol = true; scene.classList.add('vol');
  const pas = t => { const u = Math.min(1, Math.max(0, t-t0)/650), e = u < .5 ? 4*u**3 : 1-(2-2*u)**3/2; g.setAttribute('transform', `matrix(${a.map((n, i) => n+(z[i]-n)*e).join(' ')})`); if (u < 1) img = requestAnimationFrame(pas); else poser(); }; pas(t0);
}
function atterrir() { vol = false; scene.classList.remove('vol'); scene.querySelectorAll('.vole, .points, .fantome').forEach(e => e.remove()); }
function zoomer(f, x = (marges.l+W-marges.r)/2, y = (marges.t+H-marges.b)/2) {
  if (!cam) return; cancelAnimationFrame(img);
  const s = Math.max(Math.min(ajuste, cible(true).s)*.75, Math.min(2.4, cam.s*f)), k = s/cam.s; cam = { s, x: x-(x-cam.x)*k, y: y-(y-cam.y)*k }; libre = true; contenir(); poser();
}
function contenir() { /* on ne perd jamais la carte de vue */
  const [g, h, d, b] = Champ.MONDE, m = 120; cam.x = Math.min(W-marges.r-m-cam.s*g, Math.max(marges.l+m-cam.s*d, cam.x)); cam.y = Math.min(H-marges.b-m-cam.s*h, Math.max(marges.t+m-cam.s*b, cam.y));
}

/* ---------- Gestes : glisser, molette, pincer ---------- */
const doigts = new Map(); let depart = null, bouge = false;
svg.addEventListener('pointerdown', e => { if (e.button) return; doigts.set(e.pointerId, [e.offsetX, e.offsetY]); if (doigts.size === 1) { depart = [e.clientX, e.clientY]; bouge = false; } });
svg.addEventListener('pointermove', e => {
  const a = doigts.get(e.pointerId); if (!a || !cam) return; if (!bouge && doigts.size === 1 && Math.hypot(e.clientX-depart[0], e.clientY-depart[1]) < 6) return;
  if (!bouge) { bouge = true; doigts.forEach((_, id) => { try { svg.setPointerCapture(id); } catch { /* doigt déjà levé */ } }); scene.classList.add('glisse'); }
  const r = svg.getBoundingClientRect(), p = [e.clientX-r.left, e.clientY-r.top], avant = [...doigts.values()].map(q => [...q]); doigts.set(e.pointerId, p); cancelAnimationFrame(img);
  if (doigts.size === 1) { cam.x += p[0]-a[0]; cam.y += p[1]-a[1]; libre = true; contenir(); poser(); }
  else { const v = [...doigts.values()], d = q => Math.hypot(q[0][0]-q[1][0], q[0][1]-q[1][1]), m = q => [(q[0][0]+q[1][0])/2, (q[0][1]+q[1][1])/2], [mx, my] = m(v), [ax, ay] = m(avant); cam.x += mx-ax; cam.y += my-ay; zoomer(d(v)/Math.max(1, d(avant)), mx, my); }
});
const lever = e => { doigts.delete(e.pointerId); if (!doigts.size) scene.classList.remove('glisse'); };
svg.addEventListener('pointerup', lever); svg.addEventListener('pointercancel', lever);
svg.addEventListener('click', e => { if (bouge) { bouge = false; return; } const l = e.target.closest('[data-route]'); if (l) sur.route(vue.champ, +l.dataset.route); else sur.fond(); });
scene.addEventListener('wheel', e => { if (e.target.closest('[data-hors-carte]')) return; e.preventDefault(); const r = scene.getBoundingClientRect(); zoomer(Math.exp(-Math.max(-60, Math.min(60, e.deltaY*(e.deltaMode ? 16 : 1)))*.0035), e.clientX-r.left, e.clientY-r.top); }, { passive: false });
scene.addEventListener('scroll', () => scene.scrollTo(0, 0)); etiq.addEventListener('scroll', () => etiq.scrollTo(0, 0));
new ResizeObserver(() => { if (!scene.clientWidth || !vue.champ || vol) return; if (libre && cam) { mesurer(); contenir(); poser(); } else viser(false); }).observe(scene);

return {
  sur, zoomer: f => zoomer(f), recentrer: () => viser(), marger(m) { marges = m; }, get libre() { return libre; },
  /* v : { champ, route?, sujet? }. Changer de carte ne fait pas glisser la caméra d'une carte à l'autre. */
  montrer(v, depart) { if (vol) atterrir(); if (depart || v.champ !== vue.champ) cam = null; vue = v; svg.innerHTML = `<g id="monde">${Champ.dessiner(v)}</g>`; etiq.innerHTML = Champ.etiquettes(v); viser(); if (depart && cam) voler(depart); }
};
})();
