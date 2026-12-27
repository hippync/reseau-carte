/* La carte d'un champ (Finance, Santé…) : six routes de couleur, un arrêt par sujet, vue d'en haut.
   Ne garde aucun état : la carte lui demande un dessin, un cadre et des étiquettes, comme pour le Québec. */
const Champ = (() => {
const { parCouche, N, VIES, ref } = Registre, MONDE = [-30, 10, 1660, 995], esc = t => UI.esc(t);
/* Un tracé aux coudes arrondis. */
function chemin(pts, r = 46) {
  let d = `M${pts[0]}`; for (let i = 1; i < pts.length-1; i++) { const c = pts[i], vers = q => { const l = Math.hypot(q[0]-c[0], q[1]-c[1]), k = Math.min(r, l/2)/l; return [c[0]+(q[0]-c[0])*k, c[1]+(q[1]-c[1])*k]; }; d += `L${vers(pts[i-1])}Q${c} ${vers(pts[i+1])}`; }
  return d+`L${pts.at(-1)}`;
}
const arc = (a, b) => `M${a.x} ${a.y}Q${(a.x+b.x)/2-(b.y-a.y)*.14} ${(a.y+b.y)/2+(b.x-a.x)*.14} ${b.x} ${b.y}`;
const sujets = c => parCouche[c].stations.map(s => N[c+':'+s.id]);
/* Ce qui reste en couleur : le sujet choisi et ses voisins, une route, ou un parcours. null : tout. */
function eclaires(v) {
  if (v.vie) return new Set(v.vie.etapes.map(e => e.station)); if (v.sujet) return new Set([v.sujet, ...N[v.sujet].avec.map(a => a[0])]);
  return v.route == null ? null : new Set(sujets(v.champ).filter(s => s.ligne === v.route).map(s => s.k));
}
function dessiner(v) {
  const C = parCouche[v.champ], choix = v.sujet || v.vie || v.route != null, garde = i => !choix || i === v.route || v.sujet && N[v.sujet].ligne === i, pt = k => N[k];
  const routes = C.lignes.map((l, i) => { const d = chemin(l.trace), on = garde(i); return `<g data-route="${i}"><path d="${d}" stroke="transparent" stroke-width="44"/><path d="${d}" stroke="${on ? l.couleur : '#CFC6D6'}" stroke-width="17"/><path d="${d}" stroke="#fff" stroke-width="2.600" stroke-dasharray="15 13" opacity=".9"/></g>`; }).join('');
  const passages = (C.liens || []).filter(l => l[3]).map(([a, b]) => { const [p, q] = [pt(C.id+':'+a), pt(C.id+':'+b)], on = !choix || v.sujet && [p.k, q.k].includes(v.sujet), d = `M${p.x} ${p.y}L${q.x} ${q.y}`; return `<path d="${d}" stroke="${on ? '#8C8194' : '#DCD5E1'}" stroke-width="9"/>`; }).join('');
  const arcs = v.sujet ? N[v.sujet].avec.map(([k]) => `<path d="${arc(pt(v.sujet), pt(k))}" stroke="#2A1539" stroke-width="2" opacity=".28"/>`).join('') : '';
  const pas = v.vie ? v.vie.etapes.map(e => pt(e.station)) : [], trajet = pas.slice(1).map((p, i) => `<path d="${arc(pas[i], p)}" stroke="#2A1539" stroke-width="11" opacity="${i < v.pas ? 1 : .22}"/>${i < v.pas ? `<path d="${arc(pas[i], p)}" stroke="#FFF35C" stroke-width="6" stroke-dasharray="1 13"/>` : ''}`).join('');
  return `<g fill="none" stroke-linecap="round" stroke-linejoin="round">${routes}${passages}${arcs}${trajet}</g>`;
}
function etiquettes(v) {
  const C = parCouche[v.champ], e = eclaires(v), rang = k => v.vie ? v.vie.etapes.findIndex(q => q.station === k) : -1, ici = v.vie ? v.vie.etapes[v.pas].station : v.sujet;
  return C.lignes.map((l, i) => `<a class="borne ${v.route != null && v.route !== i || v.vie ? 'loin' : ''}" href="#${C.cle}-${i+1}" style="--r:${l.encre}" data-x="${l.borne[0]}" data-y="${l.borne[1]}" ${v.route === i ? 'aria-current="true"' : ''}><b>${i+1}</b><span>${esc(l.nom)}</span></a>${sujets(C.id).filter(s => s.ligne === i).map(s => { const n = rang(s.k); return `<a class="arret ${s.vide ? 'prevu' : ''} ${e && !e.has(s.k) ? 'loin' : ''} ${n >= 0 ? 'pas' : ''}" href="#carte-${ref(s.k)}" style="--r:${l.encre}" data-k="${s.k}" data-x="${s.x}" data-y="${s.y}" data-cote="${s.cote}" ${s.k === ici ? 'aria-current="true"' : ''}><i>${n >= 0 ? n+1 : ''}</i><span>${esc(s.nom)}${s.vide ? '<span class="lecteur">, fiche prévue</span>' : ''}</span></a>`; }).join('')}`).join('');
}
/* Où écrire un nom autour de son arrêt. On essaie d'abord le côté prévu par les données. */
const COTES = { d: (w, h) => [17, -h/2], g: (w, h) => [-17-w, -h/2], h: (w, h) => [-w/2, -14-h], b: (w, h) => [-w/2, 14], bd: (w, h) => [-8, 14], hg: (w, h) => [8-w, -14-h], hd: (w, h) => [-8, -14-h], ag: (w, h) => [-14-w, -10-h], bg: (w, h) => [8-w, 14] };
/* Un nom écrit sur une route se lit mal : on teste chaque segment des tracés contre le rectangle du nom. */
function surRoute(segs, s, x, y, w, h) {
  const m = 8*s, X = [x-m, x+w+m], Y = [y-m+3, y+h+m-3];
  return segs.some(([p, q]) => { let a = 0, b = 1; for (const [o, d, [lo, hi]] of [[p[0]*s, (q[0]-p[0])*s, X], [p[1]*s, (q[1]-p[1])*s, Y]]) { if (!d) { if (o < lo || o > hi) return false; continue; } const u = (lo-o)/d, v = (hi-o)/d; a = Math.max(a, Math.min(u, v)); b = Math.min(b, Math.max(u, v)); } return a < b; });
}
let mesures = null, faites = 0;
/* Les noms ne se touchent pas : le sujet choisi d'abord, puis ses voisins. Un nom sans place est caché, son arrêt reste ; en zoomant, il revient. */
function poser(etiq, cam, c) {
  const tous = [...etiq.children]; if (mesures?.un !== tous[0]) { mesures = { un: tous[0], segs: parCouche[c].lignes.flatMap(l => l.trace.slice(1).map((q, i) => [l.trace[i], q])), l: tous.map((e, i) => { const t = e.querySelector('span'); return { e, t, w: t.offsetWidth, h: t.offsetHeight, x: +e.dataset.x, y: +e.dataset.y, borne: !e.dataset.k, ici: !!e.ariaCurrent, loin: e.classList.contains('loin'), i }; }) }; mesures.l.sort((a, b) => b.ici-a.ici || a.loin-b.loin || b.borne-a.borne || a.i-b.i); faites = 0; }
  for (const o of mesures.l) o.e.style.transform = `translate(${(cam.x+cam.s*o.x).toFixed(1)}px, ${(cam.y+cam.s*o.y).toFixed(1)}px)`;
  if (Math.abs(faites-cam.s) < .004) return; faites = cam.s;
  const mis = mesures.l.map(o => { const r = o.borne ? 14 : 10; return [cam.s*o.x-r, cam.s*o.y-r, 2*r, 2*r, o]; }), libre = (x, y, w, h, o) => !mis.some(m => m[4] !== o && x < m[0]+m[2]+2 && x+w > m[0]-2 && y < m[1]+m[3] && y+h > m[1]);
  for (const o of mesures.l) {
    const X = cam.s*o.x, Y = cam.s*o.y, prevu = o.borne ? ['d', 'g', 'b', 'h'] : [...new Set([o.e.dataset.cote, 'd', 'g', 'h', 'b', 'bd', 'hd', 'hg', 'bg'])]; let ok = null, pire = 9;
    for (const c of prevu) { const [dx, dy] = COTES[c](o.w, o.h), x = X+dx, y = Y+dy; if (!libre(x, y, o.w, o.h, o)) continue; const mal = (x < cam.s*MONDE[0] || x+o.w > cam.s*MONDE[2] ? 2 : 0)+surRoute(mesures.segs, cam.s, x, y, o.w, o.h); if (mal < pire) { ok = [dx, dy]; pire = mal; } if (!mal) break; }
    o.e.classList.toggle('muet', !ok); if (ok) { o.t.style.transform = `translate(${ok[0].toFixed(1)}px, ${ok[1].toFixed(1)}px)`; mis.push([X+ok[0], Y+ok[1], o.w, o.h, null]); }
  }
}
const boite = (ks, mx, my) => { const p = ks.map(k => N[k]), x = p.map(s => s.x), y = p.map(s => s.y); return [Math.min(...x)-mx, Math.min(...y)-my, Math.max(...x)+mx, Math.max(...y)+my]; };
/* Le cadre : tout, une route, un parcours, ou le sujet avec ses plus proches voisins. */
function cadre(v) {
  if (v.vie) return boite(v.vie.etapes.map(e => e.station), 170, 90);
  if (v.sujet) { const s = N[v.sujet], pres = s.avec.map(a => a[0]).filter(k => Math.hypot(N[k].x-s.x, N[k].y-s.y) < 330); return boite([v.sujet, ...pres], 260, 190); }
  if (v.route != null) return boite(sujets(v.champ).filter(s => s.ligne === v.route).map(s => s.k), 170, 90); return MONDE;
}
return { dessiner, etiquettes, poser, cadre, MONDE, /* Au téléphone, ce qu'il faut voir d'abord : l'étape du parcours et la précédente, ou le début de la route. */
  debut: v => v.vie ? boite([v.vie.etapes[v.pas].station], 0, 0) : boite(sujets(v.champ).filter(s => s.ligne === (v.route ?? 0)).map(s => s.k).slice(0, v.route == null ? 99 : 3), 0, 0) };
})();
