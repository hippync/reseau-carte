/* Une carte (Finance, Santé…) : six lignes de couleur, une station par sujet, et les correspondances entre les lignes.
   Ne garde aucun état : carte.js lui demande un dessin, un cadre et des étiquettes. */
const Champ = (() => {
const { parCouche, N, ref } = Registre, MONDE = [-30, 10, 1660, 995], SOL = [-60, -20, 1690, 1025], esc = t => UI.esc(t);
/* Un tracé aux coudes arrondis. */
function chemin(pts, r = 46) {
  let d = `M${pts[0]}`; for (let i = 1; i < pts.length-1; i++) { const c = pts[i], vers = q => { const l = Math.hypot(q[0]-c[0], q[1]-c[1]), k = Math.min(r, l/2)/l; return [c[0]+(q[0]-c[0])*k, c[1]+(q[1]-c[1])*k]; }; d += `L${vers(pts[i-1])}Q${c} ${vers(pts[i+1])}`; }
  return d+`L${pts.at(-1)}`;
}
const sujets = c => parCouche[c].stations.map(s => N[c+':'+s.id]);
const voisins = k => [...N[k].change, ...N[k].avec].map(a => a[0]);
/* Ce qui reste en couleur : le sujet choisi et ses voisins, ou une ligne. null : tout. */
function eclaires(v) {
  if (v.sujet) return new Set([v.sujet, ...voisins(v.sujet)]);
  return v.route == null ? null : new Set(sujets(v.champ).filter(s => s.ligne === v.route).flatMap(s => [s.k, ...s.change.map(a => a[0])]));
}
/* Une ligne « Pour aller plus loin » : la même couleur, plus pâle. */
const eclaircir = c => '#'+[1, 3, 5].map(i => Math.round(parseInt(c.slice(i, i+2), 16)*.42+255*.58).toString(16).padStart(2, '0')).join('');
function dessiner(v) {
  const C = parCouche[v.champ], choix = v.sujet || v.route != null, garde = i => !choix || i === v.route || v.sujet && N[v.sujet].ligne === i;
  const lignes = C.lignes.map((l, i) => { const d = chemin(l.trace), on = garde(i), pale = !choix && C.plus.includes(i); return `<g data-route="${i}"><path d="${d}" stroke="transparent" stroke-width="44"/><path d="${d}" stroke="${!on ? '#CFC6D6' : pale ? eclaircir(l.couleur) : l.couleur}" stroke-width="17"/><path d="${d}" stroke="#fff" stroke-width="2.6" stroke-dasharray="15 13" opacity=".9"/></g>`; }).join('');
  const correspondances = C.liens.filter(l => l[3]).map(([a, b]) => { const [p, q] = [N[C.id+':'+a], N[C.id+':'+b]], on = !choix || (v.sujet ? [p.k, q.k].includes(v.sujet) : [p.ligne, q.ligne].includes(v.route)), d = `M${p.x} ${p.y}L${q.x} ${q.y}`; return `<path d="${d}" stroke="${on ? '#2A1539' : '#CFC6D6'}" stroke-width="18"/><path d="${d}" stroke="#fff" stroke-width="9"/>`; }).join('');
  return `<g fill="none" stroke-linecap="round" stroke-linejoin="round">${lignes}${correspondances}</g>`;
}
/* Les stations sans leur nom : sur un plancher de l'immeuble, et pendant que ce plancher se redresse. */
const points = c => `<g class="points" fill="#fff" stroke="#241330" stroke-width="5">${sujets(c).map(s => `<circle cx="${s.x}" cy="${s.y}" r="${s.majeure ? 16 : 10}"/>`).join('')}</g>`;
function etiquettes(v) {
  const C = parCouche[v.champ], e = eclaires(v);
  return C.lignes.map((l, i) => `<a class="borne ${v.route != null && v.route !== i ? 'loin' : ''}" href="#${C.cle}-${i+1}" style="--r:${l.encre}" data-ligne="${i}" data-x="${l.borne[0]}" data-y="${l.borne[1]}" ${v.route === i ? 'aria-current="true"' : ''}><span>${esc(l.nom)}</span></a>${sujets(C.id).filter(s => s.ligne === i).map(s => `<a class="arret ${s.majeure ? 'majeure' : ''} ${s.vide ? 'prevu' : ''} ${!e && C.plus.includes(i) ? 'plus' : ''} ${e && !e.has(s.k) ? 'loin' : ''}" href="#${ref(s.k)}" style="--r:${l.encre}" data-k="${s.k}" data-x="${s.x}" data-y="${s.y}" data-cote="${s.cote}" ${s.k === v.sujet ? 'aria-current="true"' : ''}><i></i><span>${esc(s.nom)}${s.vide ? '<span class="lecteur">, fiche prévue</span>' : s.majeure ? '<span class="lecteur">, sujet essentiel</span>' : ''}</span></a>`).join('')}`).join('');
}
/* Où écrire un nom autour de son arrêt. On essaie d'abord le côté prévu par les données. */
const COTES = { c: (w, h) => [-w/2, -h/2], d: (w, h) => [17, -h/2], g: (w, h) => [-17-w, -h/2], h: (w, h) => [-w/2, -14-h], b: (w, h) => [-w/2, 14], bd: (w, h) => [-8, 14], hg: (w, h) => [8-w, -14-h], hd: (w, h) => [-8, -14-h], ag: (w, h) => [-14-w, -10-h], bg: (w, h) => [8-w, 14], sd: () => [14, 10], so: w => [-14-w, 10] };
/* Un nom écrit sur une route se lit mal : on teste chaque segment des tracés contre le rectangle du nom. */
function surRoute(segs, s, x, y, w, h) {
  const m = 8*s, X = [x-m, x+w+m], Y = [y-m+3, y+h+m-3];
  return segs.some(([p, q]) => { let a = 0, b = 1; for (const [o, d, [lo, hi]] of [[p[0]*s, (q[0]-p[0])*s, X], [p[1]*s, (q[1]-p[1])*s, Y]]) { if (!d) { if (o < lo || o > hi) return false; continue; } const u = (lo-o)/d, v = (hi-o)/d; a = Math.max(a, Math.min(u, v)); b = Math.min(b, Math.max(u, v)); } return a < b; });
}
/* Un nom de sujet sur deux lignes garde la largeur de son texte, pas la largeur permise. Un nom de ligne tient toujours sur une ligne : on n'y touche pas. */
function serrer(t) { if (t.offsetHeight < 28) return; const r = document.createRange(); r.selectNodeContents(t.firstChild); t.style.width = Math.ceil(r.getBoundingClientRect().width)+9+'px'; }
let mesures = null, faites = 0;
/* Les noms utiles : au repos, les essentiels et les lignes ; ensuite, le sujet choisi, ses liens et sa ligne. En zoomant, tous. */
function utile(o, v) { const l = v.sujet ? N[v.sujet].ligne : v.route; return o.ici || (l == null ? o.borne || o.majeure : o.ligne === l || !o.borne && !o.loin); }
/* Les noms ne se touchent pas : le sujet choisi d'abord, puis ses voisins, puis les stations majeures. Un nom sans place est caché, son arrêt reste ; en zoomant, il revient. */
function poser(etiq, cam, v, s = cam.s, tout = false, large = etiq.clientWidth) {      /* s : l'échelle d'arrivée. Pendant un trajet, les noms prennent tout de suite leur place finale au lieu de changer de côté en route. */
  const c = v.champ, tous = [...etiq.children]; if (mesures?.un !== tous[0]) { mesures = { un: tous[0], segs: [...parCouche[c].lignes.flatMap(l => l.trace.slice(1).map((q, i) => [l.trace[i], q])), ...parCouche[c].liens.filter(l => l[3]).map(l => l.slice(0, 2).map(id => [N[c+':'+id].x, N[c+':'+id].y]))], l: tous.map((e, i) => { const t = e.querySelector('span'); t.style.width = ''; if (e.dataset.k) serrer(t); return { e, t, w: t.offsetWidth, h: t.offsetHeight, x: +e.dataset.x, y: +e.dataset.y, borne: !e.dataset.k, ligne: e.dataset.k ? N[e.dataset.k].ligne : +e.dataset.ligne, majeure: e.classList.contains('majeure'), ici: !!e.ariaCurrent, loin: e.classList.contains('loin'), i }; }) }; mesures.l.sort((a, b) => b.ici-a.ici || a.loin-b.loin || b.majeure-a.majeure || b.borne-a.borne || a.i-b.i); faites = 0; }
  for (const o of mesures.l) o.e.style.transform = `translate(${(cam.x+cam.s*o.x).toFixed(1)}px, ${(cam.y+cam.s*o.y).toFixed(1)}px)`;
  if (Math.abs(faites-s) < .004) return; faites = s;
  /* Les noms mal placés passent en premier à l'essai suivant. On garde le meilleur essai. */
  const marge = etiq.clientWidth < 761 ? 35 : Math.max(0, (large-s*(MONDE[2]-MONDE[0]))/2-6); let ordre = tout ? mesures.l : mesures.l.filter(o => utile(o, v)), mieux = null;
  for (let essai = 0; essai < 8; essai++) { const r = essayer(ordre, s, marge); if (!mieux || r.prix < mieux.prix) mieux = r; if (!r.mal.length) break; ordre = [...r.mal, ...ordre.filter(o => !r.mal.includes(o))]; }
  for (const o of mesures.l) { const ok = mieux.places.get(o); o.e.classList.toggle('muet', !ok); if (ok) { o.t.style.transform = `translate(${ok[0].toFixed(1)}px, ${ok[1].toFixed(1)}px)`; o.t.style.textAlign = ok[0] < -o.w ? 'right' : ok[0] === -o.w/2 ? 'center' : 'left'; } }
}
function essayer(ordre, s, marge) {
  let prix = 0; const places = new Map(), rates = [], ronds = mesures.l.filter(o => !o.borne), mis = ronds.map(o => { const r = o.majeure ? 14 : 10; return [s*o.x-r, s*o.y-r, 2*r, 2*r, o]; }), libre = (x, y, w, h, o) => !mis.some(m => m[4] !== o && x < m[0]+m[2]+2 && x+w > m[0]-2 && y < m[1]+m[3] && y+h > m[1]);
  /* Un nom collé à la station d'un autre sujet tromperait le lecteur. */
  const ambigu = (x, y, w, h, o) => ronds.some(q => q !== o && s*q.x > x-6 && s*q.x < x+w+6 && s*q.y > y-15 && s*q.y < y+h+15);
  for (const o of ordre) {
    const X = s*o.x, Y = s*o.y, prevu = o.borne ? ['c', 'd', 'g', 'b', 'h'] : [...new Set([o.e.dataset.cote, 'd', 'g', 'h', 'b', 'bd', 'hd', 'hg', 'bg', 'sd', 'so', 'ag'])]; let ok = null, pire = 9;
    for (const c of prevu) { const p = COTES[c](o.w, o.h), e = o.majeure ? 5 : o.borne ? -12 : 0, dx = p[0]+({ d: e, sd: e, g: -e, ag: -e, so: -e }[c] || 0), dy = p[1]+({ b: e, bd: e, bg: e, h: -e, hd: -e, hg: -e }[c] || 0), x = X+dx, y = Y+dy; if (!libre(x, y, o.w, o.h, o)) continue; const mal = (x < s*MONDE[0]-marge || x+o.w > s*MONDE[2]+marge ? 2 : 0)+surRoute(mesures.segs, s, x, y, o.w, o.h)+(!o.borne && ambigu(x, y, o.w, o.h, o) ? 3 : 0); if (mal < pire) { ok = [dx, dy]; pire = mal; } if (!mal) break; }
    if (ok) { places.set(o, ok); mis.push([X+ok[0], Y+ok[1], o.w, o.h, null]); }
    prix += ok ? pire : 6; if (!ok || pire) rates.push(o);
  }
  return { places, prix, mal: rates };
}
const boite = (ks, mx, my) => { const p = ks.map(k => N[k]), x = p.map(s => s.x), y = p.map(s => s.y); return [Math.min(...x)-mx, Math.min(...y)-my, Math.max(...x)+mx, Math.max(...y)+my]; };
/* Le cadre : tout, une ligne, ou le sujet avec ses plus proches voisins. */
function cadre(v) {
  if (v.sujet) { const s = N[v.sujet]; return boite([v.sujet, ...voisins(v.sujet).filter(k => Math.hypot(N[k].x-s.x, N[k].y-s.y) < 330)], 260, 190); }
  return v.route == null ? MONDE : boite(sujets(v.champ).filter(s => s.ligne === v.route).map(s => s.k), 170, 90);
}
/* Au téléphone, ce qu'il faut voir d'abord : le début de la ligne, avec son panneau. */
const debut = v => { const i = v.route ?? 0, b = boite(sujets(v.champ).filter(s => s.ligne === i).map(s => s.k).slice(0, v.route == null ? 99 : 3), 0, 0), y = parCouche[v.champ].lignes[i].borne[1]; if (v.route == null) { b[1] = Math.min(b[1], y); b[3] = Math.max(b[3], y); } return b; };
return { dessiner, etiquettes, poser, remesurer() { mesures = null; }, cadre, debut, points, MONDE, SOL };
})();
