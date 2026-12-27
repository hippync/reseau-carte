/* Les formes isométriques de l'immeuble, en SVG. Une case vaut U unités ; x va vers la droite, y vers la gauche, z vers le haut. */
const Dessin = (() => {
const U = 40, KY = .58, KZ = .84, P = (x, y, z = 0) => [(x-y)*U, (x+y)*U*KY-z*U*KZ];
const rvb = c => [1, 3, 5].map(i => parseInt(c.slice(i, i+2), 16)), hexa = v => '#'+v.map(n => Math.round(n).toString(16).padStart(2, '0')).join('');
const sombre = (c, k) => { const p = rvb(c), q = rvb('#2A1539'); return hexa(p.map((n, i) => n+(q[i]-n)*k)); };
const poly = (pts, c, extra = '') => `<path d="M${pts.map(p => p.map(n => n.toFixed(1)).join(' ')).join('L')}Z" ${c ? `fill="${c}"` : ''} ${extra}/>`;
const sol = (x, y, w, d, z, c, extra) => poly([P(x, y, z), P(x+w, y, z), P(x+w, y+d, z), P(x, y+d, z)], c, extra);
/* mur gauche (y constant, on avance en x) et mur droit (x constant, on avance en y) */
const mg = (y, x, z, w, h, c, extra) => poly([P(x, y, z), P(x+w, y, z), P(x+w, y, z+h), P(x, y, z+h)], c, extra);
const md = (x, y, z, w, h, c, extra) => poly([P(x, y, z), P(x, y+w, z), P(x, y+w, z+h), P(x, y, z+h)], c, extra);
const boite = (x, y, z, w, d, h, c, droite = sombre(c, .26)) => mg(y+d, x, z, w, h, c)+md(x+w, y, z, d, h, droite);
/* Un texte peint sur le mur gauche, et un pictogramme sur le mur droit, et un plan (en unités de la carte) posé à plat. */
const enseigne = (y, x, z, t, c) => { const [a, b] = P(x, y, z); return `<text transform="matrix(1 ${KY} 0 ${KZ} ${a.toFixed(1)} ${b.toFixed(1)})" fill="${c}">${t}</text>`; };
const panneau = (x, y, z, s, c) => { const [a, b] = P(x, y, z+.84), k = 1.4; return `<g class="panneau" transform="matrix(${k} ${-k*KY} 0 ${k*KZ} ${(a).toFixed(1)} ${b.toFixed(1)})" stroke="${c}">${s}</g>`; };
const aPlat = (id, x0, y0, e, z, s) => { const a = U/e, b = U*KY/e, [px, py] = P(0, 0, z); return `<g class="planche ${id}" transform="matrix(${a} ${b} ${-a} ${b} ${px-a*(x0-y0)} ${py-b*(x0+y0)})">${s}</g>`; };
function arbre(x, y, z, s = 1, vert = '#4FA36B') {
  const [a, b] = P(x, y, z), r = 15*s; return `<ellipse cx="${a+7*s}" cy="${b}" rx="${15*s}" ry="${7*s}" fill="#2A1539" opacity=".15"/><path d="M${a} ${b}V${b-20*s}" stroke="#7A5A44" stroke-width="${4*s}"/><circle cx="${a}" cy="${b-30*s}" r="${r}" fill="${sombre(vert, .18)}"/><circle cx="${a-4*s}" cy="${b-34*s}" r="${r*.72}" fill="${vert}"/>`;
}
function adulte(x, y, z, c, peau) {
  const [a, b] = P(x, y, z); return `<g transform="translate(${a} ${b})"><ellipse cx="4" rx="8" ry="3.4" fill="#2A1539" opacity=".18"/><path d="M-2.6 0V-11M2.6 0V-11" stroke="#3F5F86" stroke-width="3.6"/><rect x="-5.6" y="-24" width="11.2" height="15" rx="3.6" fill="${c}"/><circle cy="-28.5" r="5" fill="${peau}"/></g>`;
}
return { P, sombre, sol, mg, md, boite, enseigne, panneau, aPlat, arbre, adulte };
})();
