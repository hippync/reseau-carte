/* La carte : caméra (glisser, zoomer, viser un lieu), couches superposées et étiquettes.
   Elle lit Registre et Calques, dessine avec Dessin, et signale les gestes par Carte.sur. Elle ne connaît pas les panneaux. */
const Carte = (() => {
const { P, U, RUE, RUEY, LARG, PROF, origine, poly, trait, sombre, sol, caseSvg, terrain, horizon } = Dessin, { LIEUX, HORIZON, parCouche, lieu } = Registre;
const $ = id => document.getElementById(id), scene = $('scene'), svg = $('dessin'), etiq = $('etiquettes'), reperes = $('reperes');
const NS = 'http://www.w3.org/2000/svg', esc = t => t.replace(/&/g, '&amp;').replace(/« /g, '«\u00A0').replace(/ »/g, '\u00A0»');
const R = .74, PLAN = 6.6, SEUIL = 1.75;                      /* taille d'un plan de lieu ; écart entre les plans de la ville ; zoom où les objets apparaissent */
const HAUT = { campus: 3.5, immeuble: 3.6, residence: 2.2, ecole: 1.8, garderie: 1.8, pharmacie: 2.35, centre: 1.9, maison: 1.8, coop: 2 };
const COTE = { coop: .6, centre: .25 };                          /* noms décalés vers la gauche, pour ne pas toucher leur voisin */
const calme = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const VIDE = { lieu: null, objet: null, chemin: null, force: null, quebec: false, region: null, champ: null, sujet: null, route: null, vie: null, pas: 0 };
let vue = { ...VIDE }, marges = { l: 0, r: 0, t: 0, b: 0 }, W = 0, H = 0, cam = null, ajuste = 1, libre = false, lev = 1, img = 0, foyer = null;

/* ---------- Ce que montrent les couches ---------- */
const eclatee = () => Calques.etat.mode === 'eclate' && !vue.force && !vue.champ;
const presentes = l => vue.force && vue.lieu === l.id ? [vue.force] : Calques.presentes(l);
const plans = l => [...presentes(l)].reverse();              /* de bas en haut */
const etage = (l, i) => HAUT[l.id]+1+i*(HAUT[l.id]*R+.95);
/* Bande au bord de la case : une couleur par couche présente. Elle reste visible même sans étiquettes. */
function bande(l) {
  const cs = Calques.presentes(l), [x, y] = origine(l.case), n = cs.length; return cs.map((c, i) => `<g opacity="${Calques.etat.couches[c].opacite}">${sol(x+5*i/n, y+4.98, 5/n, .3, parCouche[c].plan, .02)}${sol(x+4.98, y+5*i/n, .3, 5/n, parCouche[c].plan, .02)}</g>`).join('');
}
function plaque(l, c, z) {
  const [x, y] = origine(l.case), o = 5*(1-R)/2, a = x+o, b = y+o, t = 5*R, [px, py] = P(x+2.5, y+2.5), k = parCouche[c].plan;
  const cote = (p, q, f) => `<path d="M${P(...p, z).join(' ')}L${P(...q, z).join(' ')}L${P(...q, z-.22).join(' ')}L${P(...p, z-.22).join(' ')}Z" fill="${f}"/>`;
  return cote([a, b+t], [a+t, b+t], sombre(k, .15))+cote([a+t, b], [a+t, b+t], sombre(k, .4))+`<g transform="translate(${px} ${py-z*U*.84}) scale(${R}) translate(${-px} ${-py})">${caseSvg(l.id, origine(l.case), c)}</g>`;
}
/* Un plan de toute la ville pour une couche : le sol en transparence, et seulement les lieux concernés. */
const TRI = [...LIEUX].sort((a, b) => a.case[0]+a.case[1]-b.case[0]-b.case[1]);
function planVille(c) {
  const k = parCouche[c].plan, [a, b, d, e] = [P(0, 0), P(LARG, 0), P(LARG, PROF), P(0, PROF)];
  return `<path d="M${a}L${b}L${d}L${e}Z" fill="${k}" opacity=".42"/><path d="M${e}L${d}L${b}" fill="none" stroke="${k}" stroke-width="7"/>${RUE.map(r => trait([P(r, 0), P(r, PROF)], k, 16, 'opacity=".45"')).join('')}${RUEY.map(r => trait([P(0, r), P(LARG, r)], k, 16, 'opacity=".45"')).join('')}${TRI.filter(l => Calques.presentes(l).includes(c)).map(l => `<g data-lieu="${l.id}">${caseSvg(l.id, origine(l.case), c)}</g>`).join('')}`;
}

/* ---------- Trajet dans les rues (un seul à la fois) ---------- */
function rueEntre(a, b) {
  const y = l => origine(l.case)[1]+2.5, rx = l => RUE[l.case[0] === 0 ? 0 : 1], [ax, bx] = [rx(a), rx(b)], t = RUEY[Math.max(0, Math.max(a.case[1], b.case[1])-1)], bord = l => l.case[0] === 2 ? .9 : -.9;
  return [[ax+bord(a), y(a)], [ax, y(a)], ...(ax === bx ? [] : [[ax, t], [bx, t]]), [bx, y(b)], [bx+bord(b), y(b)]];
}
const trajet = () => vue.chemin && vue.chemin !== vue.lieu ? rueEntre(lieu(vue.chemin), lieu(vue.lieu)).map(p => P(...p)) : null;

/* ---------- Caméra ---------- */
const etroit = () => W-marges.l-marges.r < 620;
function cadreVille() { const g = P(0, PROF)[0], d = P(LARG, 0)[0], n = eclatee() ? Calques.allumees().length : 0; return etroit() && !n ? [g+180, -110, d-150, P(LARG, PROF, -1)[1]] : [g, (n ? 0 : -210)-n*PLAN*U*.84, d, P(LARG, PROF, -1)[1]]; }
function cible(large) {
  etiq.classList.toggle('serre', etroit());
  const l = !large && vue.lieu && lieu(vue.lieu); let b;
  if (vue.champ) b = large ? Champ.MONDE : Champ.cadre(vue); else if (vue.quebec) b = Quebec.cadre(large ? null : vue.region, eclatee()); else if (!l) b = cadreVille();
  else {
    const [x, y] = origine(l.case), n = eclatee() ? plans(l).length : 0, z = n ? etage(l, n-1)+HAUT[l.id]*R : HAUT[l.id]+.4, m = etroit() ? 20 : n ? 150 : 190;
    b = [P(x, y+5)[0]-m, P(x+1.6, y+1.2, z)[1]-18, P(x+5, y)[0]+m, P(x+5, y+5)[1]+25];
    for (const [u, v] of trajet() || []) { b[0] = Math.min(b[0], u-30); b[2] = Math.max(b[2], u+30); b[3] = Math.max(b[3], v+30); }
  }
  const c = { x: marges.l+14, y: marges.t+14, w: Math.max(120, W-marges.l-marges.r-28), h: Math.max(120, H-marges.t-marges.b-28) }, s = Math.min(c.w/(b[2]-b[0]), c.h/(b[3]-b[1]), vue.champ ? 1.25 : vue.quebec ? 7 : 1.9);
  /* Au téléphone, une carte de champ entière serait illisible : on arrive sur la première route, et on glisse. */
  if (vue.champ && !large && !vue.sujet && s < .42) { const k = vue.vie ? .5 : vue.route != null ? Math.max(s, .48) : .62, d = k > s ? Champ.debut(vue) : b; return { s: k, x: c.x+c.w/2-k*(d[0]+d[2])/2-(k > s && !vue.vie ? c.w*.12 : 0), y: c.y+c.h/2-k*(d[1]+d[3])/2 }; }
  return { s, x: c.x+c.w/2-s*(b[0]+b[2])/2, y: c.y+c.h/2-s*(b[1]+b[3])/2 };
}
function mesurer() { W = scene.clientWidth; H = scene.clientHeight; if (W) svg.setAttribute('viewBox', `0 0 ${W} ${H}`); return W > 0; }
/* Le lieu dont on montre les objets : celui qu'on a choisi ou, si l'on zoome assez, celui qui est au centre. */
function auFoyer() {
  if (vue.quebec || vue.champ) return null; if (vue.lieu) return eclatee() ? null : vue.lieu; if (eclatee() || cam.s < SEUIL) return null;
  const cx = (marges.l+W-marges.r)/2, cy = (marges.t+H-marges.b)/2; let m = null, d0 = 360*cam.s;
  for (const l of LIEUX) { const [x, y] = origine(l.case), p = P(x+2.5, y+2.5), d = Math.hypot(cam.x+cam.s*p[0]-cx, (cam.y+cam.s*p[1]-cy)*1.7); if (d < d0) { d0 = d; m = l.id; } } return m;
}
const place = (e, x, y) => { e.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(${e.dataset.a || '-50%'}, ${e.dataset.v || '-100%'})`; };
/* Range une colonne d'étiquettes, de haut en bas : au plus près de leur objet, sans se toucher et sans couvrir un repère.
   On essaie toutes les hauteurs (pas de 4 px) et on garde la somme la plus courte. */
function ranger(ordre, gauche, points, haut, bas) {
  const PAS = 4, n = Math.max(1, Math.ceil((bas-haut)/PAS)+60); let avant = null, h0 = 0; const suivi = [];
  for (const o of ordre) {
    const g = gauche(o), bx = Math.max(g, Math.min(g+o.w, o.x)), gene = points.filter(r => r.x > g-9 && r.x < g+o.w+9), ici = new Array(n), d = Math.ceil((h0+(etroit() ? 4 : 8))/PAS); let min = Infinity, rang = -1;
    for (let i = 0; i < n; i++) {
      const p = haut+i*PAS; let passe = 0; if (avant) { const k = i-d; if (k >= 0 && avant[k].c < min) { min = avant[k].c; rang = k; } passe = min; }
      const by = bx === o.x ? (o.y < p ? p : p+o.h) : p+o.h/2; ici[i] = { c: passe+Math.hypot(bx-o.x, by-o.y)+(p+o.h > bas ? 900 : 0)+(gene.some(r => r.y > p-9 && r.y < p+o.h+9) ? 400 : 0), de: rang, m: { o, g, p, bx, by } };
    }
    suivi.push(avant = ici); h0 = o.h;
  }
  let i = avant.reduce((b, e, k) => e.c < avant[b].c ? k : b, 0), cout = avant[i].c; const mis = []; for (let k = suivi.length-1; k >= 0; k--) { mis.unshift(suivi[k][i].m); i = suivi[k][i].de; }
  mis.forEach((a, i) => mis.slice(i+1).forEach(b => { if (croise(a, b)) cout += 150; })); return { mis, cout };
}
const ordres = q => q.length < 2 ? [q] : q.flatMap((o, i) => ordres(q.filter((_, j) => j !== i)).map(r => [o, ...r]));
const cote = (ax, ay, bx, by, x, y) => Math.sign((bx-ax)*(y-ay)-(by-ay)*(x-ax)), croise = (a, b) => cote(a.bx, a.by, a.o.x, a.o.y, b.bx, b.by) !== cote(a.bx, a.by, a.o.x, a.o.y, b.o.x, b.o.y) && cote(b.bx, b.by, b.o.x, b.o.y, a.bx, a.by) !== cote(b.bx, b.by, b.o.x, b.o.y, a.o.x, a.o.y);
function poser() {
  svg.querySelector('#monde')?.setAttribute('transform', `translate(${cam.x} ${cam.y}) scale(${cam.s})`);
  svg.querySelectorAll('[data-plan]').forEach(g => { const c = g.dataset.plan; g.setAttribute('transform', `translate(0 ${lev*+g.dataset.dy})`); g.style.opacity = Math.min(1, lev*1.6)*Calques.etat.couches[c].opacite; });
  const f = auFoyer(); if (f !== foyer) { foyer = f; etiqueter(); }
  if (vue.quebec && !eclatee()) { Quebec.poser(etiq, cam, { g: marges.l, d: W-marges.r, h: marges.t, b: H-marges.b }); reperes.innerHTML = ''; sur.camera(); return; }
  if (vue.champ) { Champ.poser(etiq, cam, vue.champ); reperes.innerHTML = ''; sur.camera(); return; }
  const cols = { g: [], d: [] };
  for (const e of etiq.children) {
    const x = cam.x+cam.s*+e.dataset.x, y = cam.y+cam.s*(+e.dataset.y+(e.dataset.dy ? lev*+e.dataset.dy : 0));
    if (e.dataset.cote) cols[e.dataset.cote].push({ e, x, y, h: e.offsetHeight, w: e.offsetWidth });
    else { const m = e.offsetWidth/2+6; place(e, e.dataset.dy || cam.s > ajuste*1.15 ? x : Math.max(marges.l+m, Math.min(W-marges.r-m, x)), y); }
  }
  let traits = '';
  if (foyer) {                                                /* les objets s'alignent en deux colonnes, reliés à l'endroit exact par un trait */
    const l = lieu(foyer), [ox, oy] = origine(l.case), px = q => cam.x+cam.s*q, bg = Math.max(marges.l+(etroit() ? 8 : 16), px(P(ox, oy+5)[0])-(etroit() ? 0 : 70)), bd = Math.min(W-marges.r-(etroit() ? 8 : 16), px(P(ox+5, oy)[0])+(etroit() ? 0 : 70));
    const points = [...cols.g, ...cols.d], bas = H-marges.b-(marges.b > 40 || etroit() ? 8 : 60);
    for (const c of 'gd') {
      const q = cols[c].sort((a, b) => a.y-b.y); if (!q.length) continue; const larg = Math.max(...q.map(o => o.w));
      const x0 = c === 'g' ? Math.max(marges.l+8, Math.min(bg, Math.min(...q.map(o => o.x))-larg-26)) : Math.min(W-marges.r-8, Math.max(bd, Math.max(...q.map(o => o.x))+larg+26));
      let choix = null; for (const ordre of ordres(q)) { const e = ranger(ordre, o => c === 'g' ? x0 : x0-o.w, points, marges.t+4, bas); if (!choix || e.cout < choix.cout-1) choix = e; }
      for (const { o, g, p, bx, by } of choix.mis) { o.e.style.transform = `translate(${g.toFixed(1)}px, ${p.toFixed(1)}px)`; traits += `<path d="M${bx.toFixed(1)} ${by.toFixed(1)}L${o.x.toFixed(1)} ${o.y.toFixed(1)}"/><circle cx="${o.x.toFixed(1)}" cy="${o.y.toFixed(1)}" r="${o.e.getAttribute('aria-current') ? 8 : 5}"/>`; }
    }
  }
  reperes.innerHTML = traits; sur.camera();
}
function viser(doux = true) {
  if (!mesurer()) return; const v = cible(); ajuste = v.s; libre = false; cancelAnimationFrame(img);
  if (!cam || !doux || calme()) { cam = v; lev = 1; poser(); return; }
  const d = { ...cam }, t0 = performance.now(), l0 = lev;
  const pas = t => { const u = Math.min(1, Math.max(0, t-t0)/700), e = 1-(1-u)**3; for (const k of 'sxy') cam[k] = d[k]+(v[k]-d[k])*e; lev = l0+(1-l0)*e; poser(); if (u < 1) img = requestAnimationFrame(pas); }; img = requestAnimationFrame(pas);
}
const mini = () => Math.min(ajuste, cible(true).s)*.75; let elan = 1;
/* Reculer encore, une fois la ville au plus petit, fait passer à l'échelle du Québec. */
function zoomer(f, x = (marges.l+W-marges.r)/2, y = (marges.t+H-marges.b)/2) {
  if (!cam) return; const m = mini(); if (f < 1 && cam.s <= m*1.001) { elan *= f; if (elan < .72 && !vue.quebec && !vue.champ) { elan = 1; sur.large(); } return; } elan = 1;
  cancelAnimationFrame(img); lev = 1; const s = Math.max(m, Math.min(vue.quebec ? 12 : vue.champ ? 2.4 : 4, cam.s*f)), k = s/cam.s; cam = { s, x: x-(x-cam.x)*k, y: y-(y-cam.y)*k }; libre = true; contenir(); poser();
}
function contenir() { /* on ne perd jamais la ville de vue */
  const [gx, dx, hy, by] = vue.champ ? [Champ.MONDE[0], Champ.MONDE[2], Champ.MONDE[1], Champ.MONDE[3]] : vue.quebec ? (([a, b, c, d]) => [a, c, b, d])(Quebec.cadre(null, eclatee())) : [P(0, PROF)[0], P(LARG, 0)[0], P(0, 0)[1]-300, P(LARG, PROF)[1]], m = 120; cam.x = Math.min(W-marges.r-m-cam.s*gx, Math.max(marges.l+m-cam.s*dx, cam.x)); cam.y = Math.min(H-marges.b-m-cam.s*hy, Math.max(marges.t+m-cam.s*by, cam.y));
}

/* ---------- Dessin et étiquettes ---------- */
function dessiner() {
  scene.classList.toggle('champ', !!vue.champ); for (const c of Registre.ids) scene.classList.toggle(c, vue.champ === c);
  if (vue.champ) { svg.innerHTML = `<g id="monde">${Champ.dessiner(vue)}</g>`; return; }
  if (vue.quebec) { svg.innerHTML = `<g id="monde">${Quebec.dessiner(eclatee(), vue.region)}</g>`; return; }
  const l = vue.lieu && lieu(vue.lieu), ecl = eclatee(), on = Calques.allumees(), zone = !l && !ecl && on.length === 1 ? on[0] : null, op = zone ? Calques.etat.couches[zone].opacite : 1;
  const cases = [...LIEUX, { id: 'parc', case: [1, 1] }, ...RESEAU.terrains.map(c => ({ id: 'libre', case: c }))].sort((a, b) => a.case[0]+a.case[1]-b.case[0]-b.case[1]);
  const uneCase = q => { if (l && q.id === l.id) return ''; const o = origine(q.case); if (!zone) return caseSvg(q.id, o, null)+(q.st && !ecl ? bande(q) : ''); return q.st && Calques.presentes(q).includes(zone) ? (op < 1 ? caseSvg(q.id, o, null) : '')+`<g opacity="${op}">${caseSvg(q.id, o, zone)}</g>` : caseSvg(q.id, o, 'gris'); };
  let s = `<g id="monde">${ecl && !l ? '' : horizon()}<g ${l ? 'opacity=".45"' : ''}>${terrain(zone && 'gris')}${cases.map(q => `<g ${q.st ? `data-lieu="${q.id}"` : ''}>${uneCase(q)}</g>`).join('')}</g>`;
  if (l) {
    const o = origine(l.case), [x, y] = o; s += `<g data-lieu="${l.id}">${caseSvg(l.id, o, null)}${ecl ? '' : bande(l)}</g>`;
    const t = trajet(); if (t) s += trait(t, '#2A1539', 11)+trait(t, '#FFF35C', 6, 'stroke-dasharray="1 13"');
    if (ecl) { const n = plans(l), a = 5*(1-R)/2, z = n.length ? etage(l, n.length-1) : 0; s += (n.length ? [[a, 5-a], [5-a, a], [5-a, 5-a]].map(([u, v]) => trait([P(x+u, y+v, 0), P(x+u, y+v, z)], '#FFFFFF', 1.6, 'stroke-dasharray="2 7" opacity=".7"')).join('') : '')+n.map((c, i) => `<g data-plan="${c}" data-dy="${-etage(l, i)*U*.84}">${plaque(l, c, 0)}</g>`).join(''); }
  } else if (ecl) s += [...on].reverse().map((c, i) => `<g data-plan="${c}" data-dy="${-(i+1)*PLAN*U*.84}">${planVille(c)}</g>`).join('');
  svg.innerHTML = s+'</g>';
}
const puces = cs => `<span class="puces" aria-hidden="true">${cs.map(c => `<i class="${c}"></i>`).join('')}</span>`;
function etiqueter() {
  const l = vue.lieu && lieu(vue.lieu), pos = (p, x = '') => `data-x="${p[0].toFixed(1)}" data-y="${p[1].toFixed(1)}" ${x}`; let h = '';
  const plan = (c, p, dy, a) => `<button type="button" class="nom plan ${c}" data-couche="${c}" ${pos(p, `data-dy="${dy}" data-a="${a}"`)}>${parCouche[c].nom}</button>`;
  if (vue.champ) h = Champ.etiquettes(vue); else if (vue.quebec) h = eclatee() ? Quebec.plans().map(p => plan(p.c, [p.x, p.y], p.dy, '-50%')).reverse().join('') : Quebec.etiquettes(vue.region);
  else if (eclatee()) {
    if (l) { const [x, y] = origine(l.case), a = 5*(1-R)/2; h = plans(l).map((c, i) => plan(c, P(x+a+.4, y+5-a-.2, -.55), -etage(l, i)*U*.84, '-70%')).reverse().join(''); }
    else h = [...Calques.allumees()].reverse().map((c, i) => plan(c, P(3.4, PROF, 0), -(i+1)*PLAN*U*.84, '-50%')).reverse().join('');
  } else {
    const f = foyer && lieu(foyer);
    if (f) {
      const [x, y] = origine(f.case), milieu = P(2.5, 2.5)[0], vus = f.objets.map(o => ({ ...o, on: o.st.filter(k => vue.force ? vue.objet === o.id : Calques.visible(k)) })).filter(o => o.on.length || o.id === vue.objet).map(o => ({ ...o, u: P(o.pos[0], o.pos[1])[0]-milieu })).sort((a, b) => a.u-b.u), moitie = vus.length > 6 ? Math.floor(vus.length/2) : Math.ceil(vus.length/2);
      h = vus.map((o, i) => { const cs = Registre.ids.filter(c => o.on.some(k => k[0] === c)); return `<a class="nom objet" href="#lieu-${f.id}--${o.id}" data-cote="${i < moitie ? 'g' : 'd'}" ${vue.objet === o.id ? 'aria-current="true"' : ''} ${pos(P(x+o.pos[0], y+o.pos[1], o.pos[2]))}><span>${esc(o.nom)}</span>${puces(cs)}</a>`; }).join('');
    }
    if (!l && Calques.etat.etiquettes) h += LIEUX.filter(q => q.id !== foyer).map(q => { const [x, y] = origine(q.case), cs = Calques.presentes(q); return `<a class="nom ${cs.length ? '' : 'sans'}" href="#lieu-${q.id}" ${pos(P(x+2.3-(COTE[q.id] || 0), y+2.3+(COTE[q.id] || 0), ({ pharmacie: 2.4, ecole: 2.4, garderie: 2.6 })[q.id] ?? HAUT[q.id]+.35))}><span class="long">${q.nom.length > 20 ? q.court : q.nom}</span><span class="court" aria-hidden="true">${q.court || q.nom}</span>${puces(cs)}</a>`; }).join('')+`<a class="nom loin" href="#horizon" ${pos([600, -30])}>${HORIZON.nom}</a>`;
  }
  etiq.innerHTML = h;
}
function rafraichir() { dessiner(); foyer = cam ? auFoyer() : null; etiqueter(); if (cam) poser(); }

/* ---------- Gestes : glisser, molette, pincer ---------- */
const doigts = new Map(); let depart = null, bouge = false, ecart = 0;
svg.addEventListener('pointerdown', e => { if (e.button) return; doigts.set(e.pointerId, [e.offsetX, e.offsetY]); if (doigts.size === 1) { depart = [e.clientX, e.clientY]; bouge = false; } });
svg.addEventListener('pointermove', e => {
  const a = doigts.get(e.pointerId); if (!a || !cam) return; if (!bouge && doigts.size === 1 && Math.hypot(e.clientX-depart[0], e.clientY-depart[1]) < 6) return;
  if (!bouge) { bouge = true; doigts.forEach((_, id) => { try { svg.setPointerCapture(id); } catch { /* doigt déjà levé */ } }); scene.classList.add('glisse'); }
  const r = svg.getBoundingClientRect(), p = [e.clientX-r.left, e.clientY-r.top], avant = [...doigts.values()].map(q => [...q]); doigts.set(e.pointerId, p); cancelAnimationFrame(img); lev = 1;
  if (doigts.size === 1) { cam.x += p[0]-a[0]; cam.y += p[1]-a[1]; libre = true; contenir(); poser(); }
  else { const v = [...doigts.values()], d = q => Math.hypot(q[0][0]-q[1][0], q[0][1]-q[1][1]), m = q => [(q[0][0]+q[1][0])/2, (q[0][1]+q[1][1])/2], [mx, my] = m(v), [ax, ay] = m(avant); cam.x += mx-ax; cam.y += my-ay; zoomer(d(v)/Math.max(1, d(avant)), mx, my); }
});
const lever = e => { doigts.delete(e.pointerId); if (!doigts.size) scene.classList.remove('glisse'); };
svg.addEventListener('pointerup', lever); svg.addEventListener('pointercancel', lever);
svg.addEventListener('click', e => {
  if (bouge) { bouge = false; return; } const p = e.target.closest('[data-plan]'), g = e.target.closest('[data-lieu]'), r = e.target.closest('[data-region]'), t = e.target.closest('[data-route]');
  if (t) sur.route(vue.champ, +t.dataset.route); else if (p && vue.lieu) sur.couche(p.dataset.plan); else if (r && !p) sur.region(r.dataset.region); else if (g) sur.lieu(g.dataset.lieu); else if (p) sur.couche(p.dataset.plan); else sur.fond();
});
scene.addEventListener('wheel', e => { if (e.target.closest('[data-hors-carte]')) return; e.preventDefault(); const r = scene.getBoundingClientRect(); zoomer(Math.exp(-Math.max(-60, Math.min(60, e.deltaY*(e.deltaMode ? 16 : 1)))*.0035), e.clientX-r.left, e.clientY-r.top); }, { passive: false });
scene.addEventListener('scroll', () => scene.scrollTo(0, 0)); etiq.addEventListener('scroll', () => etiq.scrollTo(0, 0));
new ResizeObserver(() => { if (!scene.clientWidth) return; if (libre && cam) { mesurer(); contenir(); poser(); } else viser(false); }).observe(scene);

const sur = { lieu() {}, couche() {}, fond() {}, camera() {}, region() {}, large() {}, route() {} };
return {
  sur, rafraichir,
  montrer(v) { const n = { ...VIDE, ...v }, echelle = n.quebec !== vue.quebec || n.champ !== vue.champ, autre = echelle || n.lieu !== vue.lieu || !!n.force !== !!vue.force; vue = n; if (autre) lev = 0;
    if (mesurer() && echelle && cam) { const c = cible(), f = n.quebec ? 1.5 : .6, x = (marges.l+W-marges.r)/2, y = (marges.t+H-marges.b)/2; cam = { s: c.s*f, x: x-(x-c.x)*f, y: y-(y-c.y)*f }; }   /* on arrive en reculant, ou en s'approchant */
    dessiner(); foyer = cam ? auFoyer() : null; etiqueter(); if (mesurer()) viser(); },
  marger(m) { marges = m; }, recentrer: () => viser(), zoomer: f => zoomer(f), mode() { lev = 0; rafraichir(); viser(); },
  get vue() { return vue; }, get libre() { return libre; }, get foyer() { return foyer; }
};
})();
