/* Le dessin des lieux, en SVG isométrique. Ne connaît ni les fiches, ni l'état des couches :
   on lui donne une teinte (l'identifiant d'une couche, « gris » ou rien) et il rend du SVG. */
const Dessin = (() => {
const U = 40, P = (x, y, z = 0) => [(x-y)*U, (x+y)*U*.58-z*U*.84];
const TEINTES = { ...Object.fromEntries(RESEAU.couches.map(c => [c.id, c.teinte])), gris: ['#5D4A6B', '#CFC3D8'] };
const RUE = [6.4, 12.6], RUEY = [...RUE, 18.8], origine = ([i, j]) => [.8+i*6.2, .8+j*6.2], LARG = 21.4, PROF = 25.2;

/* ---------- Couleurs : une teinte remplace toutes les couleurs d'un lieu, selon leur clarté ---------- */
let teinte = null;
const rvb = c => [1, 3, 5].map(i => parseInt(c.slice(i, i+2), 16)), hexa = v => '#'+v.map(n => Math.round(Math.max(0, Math.min(255, n))).toString(16).padStart(2, '0')).join('');
const mele = (a, b, t) => { const p = rvb(a), q = rvb(b); return hexa(p.map((n, i) => n+(q[i]-n)*t)); };
const col = c => { if (!teinte) return c; const [r, v, b] = rvb(c); return mele(...TEINTES[teinte], Math.min(1, (r*.3+v*.59+b*.11)/235)); };
const sombre = (c, k) => mele(c, '#2A1539', k);

/* ---------- Formes ---------- */
let pile = [];
const poly = (pts, c, extra = '') => `<path d="M${pts.map(p => p.map(n => n.toFixed(1)).join(' ')).join('L')}Z" fill="${col(c)}"${extra}/>`;
const ajoute = (k, s) => pile.push([k, s]);
const sol = (x, y, w, d, c, z = 0) => poly([P(x, y, z), P(x+w, y, z), P(x+w, y+d, z), P(x, y+d, z)], c);
const ombre = (x, y, w, d, h) => `<g opacity=".16">${poly([P(x+w, y+.1), P(x+w+h*.38, y-h*.12+.1), P(x+w+h*.38, y+d-h*.12), P(x+w, y+d)], '#2A1539')}</g>`;
/* mur gauche (y constant, on avance en x) et mur droit (x constant, on avance en y) */
const mg = (y, x0, z0, w, h, c) => poly([P(x0, y, z0), P(x0+w, y, z0), P(x0+w, y, z0+h), P(x0, y, z0+h)], c);
const md = (x, y0, z0, w, h, c) => poly([P(x, y0, z0), P(x, y0+w, z0), P(x, y0+w, z0+h), P(x, y0, z0+h)], c);
const FEN = '#5B7FA6', FEN2 = '#3F5F86', LUM = '#FFE08A';
function fenetres(x, y, z, w, d, h, [ng, ndr, et]) {
  let s = ''; const hf = h/et;
  for (let e = 0; e < et; e++) {
    for (let i = 0; i < ng; i++) s += mg(y+d, x+w*(i+.25)/ng, z+hf*(e+.3), w*.5/ng, hf*.46, (i*7+e*3)%5 === 1 ? LUM : FEN);
    for (let i = 0; i < ndr; i++) s += md(x+w, y+d*(i+.25)/ndr, z+hf*(e+.3), d*.5/ndr, hf*.46, (i*5+e*2)%4 === 1 ? '#F0C868' : FEN2);
  } return s;
}
function bloc(x, y, w, d, h, c, o = {}) {
  const z = o.z || 0, t = o.toit || mele(c, '#FFFFFF', .35);
  ajoute(o.k ?? x+w/2+y+d/2+z*.01, (z ? '' : ombre(x, y, w, d, h))+mg(y+d, x, z, w, h, c)+md(x+w, y, z, d, h, sombre(c, .24))+sol(x, y, w, d, t, z+h)
    +(o.rebord ? mg(y+d, x, z+h-.12, w, .12, t)+md(x+w, y, z+h-.12, d, .12, sombre(t, .2)) : '')+(o.fen ? fenetres(x, y, z, w, d, h, o.fen) : '')+(o.plus ? o.plus() : ''));
}
function maison(x, y, w, d, h, c, toit, o = {}) {
  const r = o.r ?? d*.42, e = .14, t = h-.04, m = y+d/2;
  ajoute(o.k ?? x+w/2+m, ombre(x, y, w, d, h+r*.6)+mg(y+d, x, 0, w, h, c)+poly([P(x+w, y, 0), P(x+w, y+d, 0), P(x+w, y+d, h), P(x+w, m, h+r), P(x+w, y, h)], sombre(c, .22))
    +(o.fen ? fenetres(x, y, 0, w, d, h, o.fen) : '')+(o.plus ? o.plus() : '')
    +poly([P(x-e, y-e, t), P(x+w+e, y-e, t), P(x+w+e, m, h+r), P(x-e, m, h+r)], sombre(toit, .2))+poly([P(x-e, y+d+e, t), P(x+w+e, y+d+e, t), P(x+w+e, m, h+r+.03), P(x-e, m, h+r+.03)], toit));
}
function arbre(x, y, s = 1, vert = '#4FA36B') {
  const [a, b] = P(x, y), r = 17*s;
  ajoute(x+y, `<g><ellipse cx="${a+7*s}" cy="${b}" rx="${15*s}" ry="${7*s}" fill="#2A1539" opacity=".15"/><path d="M${a} ${b}V${b-20*s}" stroke="${col('#7A5A44')}" stroke-width="${4*s}"/><circle cx="${a}" cy="${b-30*s}" r="${r}" fill="${col(sombre(vert, .18))}"/><circle cx="${a-4*s}" cy="${b-34*s}" r="${r*.72}" fill="${col(vert)}"/></g>`);
}
function sapin(x, y, s = 1) {
  const [a, b] = P(x, y), t = (h, w, c) => `<path d="M${a} ${b-h-24*s}L${a+w} ${b-h}H${a-w}Z" fill="${col(c)}"/><path d="M${a} ${b-h-24*s}L${a+w} ${b-h}H${a+w*.1}Z" fill="${col('#255C48')}"/>`;
  ajoute(x+y, `<g><ellipse cx="${a+6*s}" cy="${b}" rx="${14*s}" ry="${6*s}" fill="#2A1539" opacity=".15"/><path d="M${a} ${b}V${b-9*s}" stroke="${col('#6B4C3A')}" stroke-width="${4*s}"/>${t(7*s, 14*s, '#2F7A5C')}${t(20*s, 11*s, '#38896A')}${t(32*s, 8*s, '#429877')}</g>`);
}
/* Une tête : un rond posé sur la façade. Sert aux silhouettes derrière les vitres. */
const rond = (x, y, z, n, c) => { const [u, v] = P(x, y, z); return `<ellipse cx="${u}" cy="${v}" rx="${n}" ry="${n*1.15}" fill="${col(c)}"/>`; };
function enfant(x, y, c, peau) {
  const [a, b] = P(x, y);
  ajoute(x+y, `<g><ellipse cx="${a+3}" cy="${b}" rx="7" ry="3" fill="#2A1539" opacity=".18"/><path d="M${a-2} ${b}V${b-7}M${a+2} ${b}V${b-7}" stroke="${col('#3F5F86')}" stroke-width="3"/><rect x="${a-4.5}" y="${b-17}" width="9" height="11" rx="3" fill="${col(c)}"/><circle cx="${a}" cy="${b-21}" r="4.6" fill="${col(peau)}"/></g>`);
}
/* Un adulte debout. « objet » : du SVG ajouté dans sa main, le repère étant à ses pieds. */
function adulte(x, y, c, peau, objet = '', z = 0, k = x+y) {
  const [a, b] = P(x, y, z);
  ajoute(k, `<g transform="translate(${a} ${b})"><ellipse cx="4" cy="0" rx="8" ry="3.4" fill="#2A1539" opacity=".18"/><path d="M-2.6 0V-11M2.6 0V-11" stroke="${col('#3F5F86')}" stroke-width="3.6"/><rect x="-5.6" y="-24" width="11.2" height="15" rx="3.6" fill="${col(c)}"/><circle cx="0" cy="-28.500" r="5" fill="${col(peau)}"/>${objet}</g>`);
}
function auto(x, y, c, sens = 0, l = 1) {
  const w = sens ? .5 : l, d = sens ? l : .5;
  ajoute(x+w/2+y+d/2, mg(y+d, x, .1, w, .22, c)+md(x+w, y, .1, d, .22, sombre(c, .25))+sol(x, y, w, d, mele(c, '#FFFFFF', .2), .32)
    +mg(y+d-.05, x+w*.2, .32, w*.55, .18, FEN2)+md(x+w*.75, y+.05, .32, d-.1, .18, '#2F4A6B')+sol(x+w*.2, y+.05, w*.55, d-.1, c, .5));
}
const trait = (pts, c, l = 2, extra = '') => `<path d="M${pts.map(p => p.map(n => n.toFixed(1)).join(' ')).join('L')}" fill="none" stroke="${col(c)}" stroke-width="${l}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const herbe = (x, y, c = '#CDE6C3') => { ajoute(-99, sol(x, y, 5, 5, c)); };

/* Pancarte et boîtes aux lettres : de petits objets qui portent un marqueur. */
function pancarte(x, y, c) { ajoute(x+y+1.2, trait([P(x, y), P(x, y, 1.15)], '#5F5069', 3)+trait([P(x+.8, y), P(x+.8, y, 1.15)], '#5F5069', 3)+mg(y, x-.1, .55, 1, .62, '#FFFFFF')+mg(y, x-.1, .55, 1, .16, c)+poly([P(x+.18, y, .8), P(x+.4, y, 1.08), P(x+.62, y, .8)], c)); }
function boites(x, y) { for (let i = 0; i < 3; i++) ajoute(x+y+.6+i*.01, trait([P(x+i*.32+.12, y), P(x+i*.32+.12, y, .5)], '#5F5069', 2)+mg(y, x+i*.32, .45, .25, .3, i === 1 ? '#D2502B' : '#3F5F86')); }

/* ---------- Les lieux, chacun dans une case de 5 sur 5 ---------- */
const DESSIN = {
  campus(x, y) {
    herbe(x, y); ajoute(-98, sol(x+2.1, y+2.4, .7, 2.6, '#EADFCB')+sol(x+.4, y+2.9, 4.2, .6, '#EADFCB'));
    bloc(x+.4, y+.5, 3, 1.5, 2.1, '#D9A066', { fen: [6, 3, 3], rebord: 1, plus: () => mg(y+2, x+1.6, 0, .6, .75, '#6B4A3A') });
    bloc(x+3.6, y+.4, 1.1, 1.3, 3.5, '#EFE7DB', { fen: [3, 3, 6], rebord: 1 });
    bloc(x+.5, y+3.8, 1.5, .9, .9, '#B9C4CC', { toit: '#7D8C99', plus: () => mg(y+4.7, x+.25+.5, 0, .9, .6, '#5E6D7A') });
    arbre(x+3.3, y+2.6, .9); arbre(x+4.4, y+3.9, 1); arbre(x+3.3, y+4.4, .8, '#6BB277'); sapin(x+4.6, y+2.4, .9);
  },
  ecole(x, y) {
    herbe(x, y); ajoute(-98, sol(x+.5, y+2.9, 2.6, 1.8, '#E3D3C4')+trait([P(x+1.8, y+2.9), P(x+1.8, y+4.7)], '#FFFFFF')+trait([P(x+.5, y+2.9), P(x+3.1, y+2.9), P(x+3.1, y+4.7), P(x+.5, y+4.7), P(x+.5, y+2.9)], '#FFFFFF'));
    /* Quatre pièces ouvertes sur la façade, le babillard à côté de la porte, et la cour devant. */
    const f = y+1.9, r = (a, z, w, h, c) => mg(f, x+a, z, w, h, c), tete = (a, z, c, n = 3.8) => rond(x+a, f, z, n, c), piece = (a, z, w, h, c) => r(a-.04, z-.04, w+.08, h+.08, '#F3E5D3')+r(a, z, w, h, c);
    const classe = () => piece(.54, .12, 1.2, .66, '#FFEFC4')+r(.86, .4, .62, .3, '#1F6E54')+r(.93, .58, .3, .03, '#FFFFFF')+r(.93, .5, .2, .03, '#FFFFFF')+r(.62, .12, .15, .34, '#7B4FB0')+tete(.7, .55, '#8A5A2B')+[['#D2502B', '#C98F62'], ['#2468D8', '#8A5A2B'], ['#F2B705', '#E3B48F']].map(([c, p], k) => r(.92+k*.27, .12, .16, .14, c)+tete(1+k*.27, .32, p, 3.2)).join('');
    const direction = () => piece(.54, .98, .86, .56, '#DCEBF7')+r(1.12, 1.2, .2, .26, '#FFFFFF')+r(1.15, 1.36, .14, .03, '#8E3BB8')+r(1.15, 1.29, .1, .03, '#5F5069')+r(.74, 1.12, .22, .22, '#2A1539')+tete(.85, 1.42, '#C98F62')+r(.6, .98, .56, .18, '#9A6B4B');
    const vaccin = () => piece(3.5, .98, .96, .56, '#FFFFFF')+r(4.2, 1.28, .2, .07, '#2468D8')+r(4.265, 1.21, .07, .21, '#2468D8')+r(3.58, .98, .2, .36, '#9CC3E6')+tete(3.68, 1.43, '#8A5A2B')+r(3.78, 1.17, .16, .04, '#5F5069')+r(3.94, .98, .17, .24, '#F2B705')+tete(4.02, 1.3, '#E3B48F', 3.3);
    const aide = () => piece(3.7, .12, .78, .66, '#FFEFC4')+r(3.76, .12, .2, .34, '#1F8A66')+tete(3.86, .56, '#C98F62')+r(4.22, .12, .18, .27, '#D2502B')+tete(4.31, .48, '#8A5A2B', 3.4)+r(4.02, .12, .14, .16, '#9A6B4B');
    bloc(x+.4, y+.4, 4.2, 1.5, 1.7, '#C8674B', { fen: [0, 3, 2], rebord: 1, toit: '#E9D6C8', plus: () => classe()+direction()+vaccin()+aide()+[1.7, 2.3, 2.9].map(a => r(a, 1.14, .32, .34, FEN)).join('') });
    const g = y+2.3, m = (a, z, w, h, c) => mg(g, x+a, z, w, h, c);
    bloc(x+1.92, y+1.9, 1.5, .4, 1.02, '#F3E5D3', { plus: () => m(2.04, 0, .5, .76, '#7C3626')+m(2.66, .2, .66, .58, '#7A5A44')+m(2.7, .24, .58, .5, '#E3C79A')+m(2.74, .32, .24, .36, '#2468D8')+m(2.79, .54, .14, .06, '#FFFFFF')+m(2.79, .44, .1, .04, '#FFFFFF')+m(3.03, .4, .2, .28, '#FFFFFF')+m(3.06, .56, .14, .05, '#8E3BB8')+m(3.06, .47, .1, .04, '#5F5069') });
    /* La cour : un groupe, et un enfant seul de l'autre côté de la ligne. */
    enfant(x+.95, y+3.5, '#D2502B', '#C98F62'); enfant(x+1.2, y+3.75, '#F2B705', '#8A5A2B'); enfant(x+.85, y+3.95, '#1F8A66', '#E3B48F'); enfant(x+2.6, y+3.85, '#7B4FB0', '#C98F62');
    auto(x+3.6, y+3.3, '#F2B705', 1, 1.5); arbre(x+4.72, y+3.5, .8); arbre(x+.35, y+2.45, .55, '#6BB277');
  },
  garderie(x, y) {
    herbe(x, y, '#D6EBC6'); ajoute(-98, sol(x+.6, y+3, 2, 1.5, '#F1DDA5'));
    maison(x+.7, y+.6, 3.2, 1.7, 1, '#F6E3B4', '#4C8FD0', { fen: [4, 2, 1], plus: () => mg(y+2.3, x+1.95, 0, .42, .72, '#D2502B') });
    bloc(x+1, y+3.4, .5, .5, .7, '#D2502B', { toit: '#F2B705' }); ajoute(x+y+5.6, trait([P(x+1.5, y+3.7, .7), P(x+2.2, y+3.7, 0)], '#2468D8', 5));
    ajoute(x+y+7.4, trait([P(x+3, y+4.1), P(x+3.2, y+4.1, .9), P(x+4.3, y+4.1, .9), P(x+4.5, y+4.1)], '#7B4FB0', 3)+trait([P(x+3.6, y+4.1, .9), P(x+3.6, y+4.1, .3)], '#5F5069', 1.5)+trait([P(x+4, y+4.1, .9), P(x+4, y+4.1, .3)], '#5F5069', 1.5));
    arbre(x+4.5, y+1.7, 1); arbre(x+4.4, y+2.9, .75, '#6BB277');
  },
  immeuble(x, y) {
    herbe(x, y); ajoute(-98, sol(x+3.2, y+.4, 1.5, 4.3, '#D9D0DE'));
    const balcons = (bx, by, w, n) => () => { let s = ''; for (let e = 1; e < n; e++) for (const k of [.12, .62]) s += mg(by, bx+w*k, e*.78, w*.26, .22, '#FFFFFF'); return s; };
    const allumee = (a, b, z) => mg(b, a-.05, z-.05, .62, .54, '#FFFFFF')+mg(b, a, z, .52, .44, '#FFD34F')+mg(b, a+.24, z, .04, .44, '#FFFFFF')+mg(b, a+.32, z, .13, .2, '#8A5A2B')+poly([P(a+.34, b, z+.2), P(a+.43, b, z+.2), P(a+.43, b, z+.31), P(a+.34, b, z+.31)], '#8A5A2B');
    const entree = (a, b) => mg(b, a-.12, 0, .98, .8, '#F6EADF')+mg(b, a, 0, .44, .7, '#1F6E54')+mg(b, a+.08, .36, .28, .24, '#CFE3F2')+mg(b, a+.34, .28, .05, .06, '#FFD34F')+mg(b, a+.51, .36, .28, .26, '#2A1539')+[.57, .65, .73].map(k => mg(b, a+k-.01, .43, .035, .12, '#FFFFFF')).join('');
    /* Tache d'humidité : une auréole dans le mur, des coulures et des points de moisissure. */
    const tache = (a, b, pts, c, op) => poly(pts.map(([v, z]) => P(a, b+v, z)), c, ` opacity="${op}"`);
    const humide = (a, b) => tache(a, b, [[.16, 1.02], [.3, 1.2], [.62, 1.26], [.98, 1.2], [1.3, 1.24], [1.42, 1], [1.36, .74], [1.22, .66], [1.2, .28], [1.1, .26], [1.06, .62], [.86, .56], [.82, .12], [.7, .1], [.66, .54], [.46, .62], [.44, .34], [.34, .34], [.32, .7], [.18, .8]], '#2B1A16', .45)
      +tache(a, b, [[.3, .98], [.46, 1.12], [.8, 1.15], [1.2, 1.12], [1.28, .92], [1.08, .76], [.8, .68], [.46, .78]], '#26301F', .5)
      +[[.42, .9], [.56, 1.02], [.62, .84], [.76, .96], [.88, .8], [.94, 1.04], [1.08, .92], [1.16, 1.02], [.74, 1.08]].map(([v, z], i) => { const r = .035+i%3*.012; return tache(a, b, [[v-r, z], [v, z+r], [v+r, z], [v, z-r]], '#B9C58A', .95); }).join('');
    ajoute(-97, sol(x+1.72, y+4.4, .44, .6, '#EFE6DA'));
    bloc(x+.5, y+.4, 2.2, 1.6, 3.15, '#E8DCCB', { fen: [4, 3, 4], rebord: 1, plus: () => balcons(x+.5, y+2, 2.2, 4)()+allumee(x+.78, y+2, 1.8) });
    bloc(x+.5, y+2.9, 2.2, 1.5, 2.35, '#B9705A', { fen: [4, 3, 3], rebord: 1, toit: '#E3D3C4', plus: () => balcons(x+.5, y+4.4, 2.2, 3)()+entree(x+1.72, y+4.4)+humide(x+2.7, y+2.9) });
    auto(x+3.5, y+3.35, '#D2502B');
    /* Le camion de déménagement, portes ouvertes, et des boîtes au sol. */
    const c = y+2.1, k = (a, z, w, h, t) => mg(c, x+a, z, w, h, t), carton = (a, z, w, h) => k(a, z, w, h, '#D9A066')+k(a+w*.42, z, w*.16, h, '#B9804A');
    bloc(x+3.55, y+.35, .8, .5, .62, '#7B4FB0', { z: .1, k: x+y+4.4, plus: () => md(x+4.35, y+.42, .38, .34, .24, '#2F4A6B') });
    bloc(x+3.45, y+.85, 1, 1.25, 1.02, '#F4EFF7', { z: .14, k: x+y+5.6, plus: () => k(3.51, .2, .88, .9, '#4A3560')+carton(3.55, .2, .4, .34)+carton(3.98, .2, .36, .44)+carton(3.58, .55, .3, .26)+k(3.96, .66, .3, .06, '#1F8A66')+k(4.06, .72, .06, .2, '#1F8A66')+k(3.98, .9, .22, .12, '#F2B705')+md(x+4.45, y+1.1, .5, .75, .3, '#7B4FB0')+k(3.55, 0, .16, .16, '#2A1539')+k(4.2, 0, .16, .16, '#2A1539') });
    for (const [a, b, h] of [[3.34, 2.5, .3], [3.72, 2.62, .22]]) bloc(x+a, y+b, .32, .28, h, '#D9A066', { toit: '#EBC08B', plus: () => mg(y+b+.28, x+a+.13, 0, .06, h, '#B9804A') });
    adulte(x+4.35, y+2.62, '#1F8A66', '#8A5A2B', `<rect x="-9" y="-22" width="13" height="10" fill="${col('#D9A066')}"/><path d="M-2.500 -22v10" stroke="${col('#B9804A')}" stroke-width="2"/>`);
    /* Le toit de la tour : une partie refaite, des rouleaux et deux personnes au travail. */
    ajoute(x+y+2.9, sol(x+.75, y+.75, 1.15, 1, '#5F5069', 3.16)+[.95, 1.15, 1.35, 1.55].map(b => trait([P(x+.75, y+b, 3.17), P(x+1.9, y+b, 3.17)], '#8E8199', 1.4)).join('')+trait([P(x+2.05, y+.75, 3.2), P(x+2.05, y+1.35, 3.2)], '#2A1539', 9)+trait([P(x+2.3, y+.8, 3.2), P(x+2.3, y+1.4, 3.2)], '#4A3560', 9));
    const casque = `<path d="M-5.500 -30a5.500 5.500 0 0 1 11 0z" fill="${col('#F2B705')}"/>`;
    adulte(x+1.15, y+1.2, '#D2502B', '#C98F62', casque, 3.16, x+y+3); adulte(x+1.75, y+1.65, '#D2502B', '#8A5A2B', casque+`<path d="M5 -17L13 -3" stroke="${col('#7A5137')}" stroke-width="2.4"/><path d="M9 -3h8" stroke="${col('#2A1539')}" stroke-width="3.4"/>`, 3.16, x+y+3.1); arbre(x+4.8, y+4.7, .7); pancarte(x+3.1, y+4.75, '#C4451F'); boites(x+.6, y+4.65);
    ajoute(x+y+6, mg(y+4.66, x+.8, .62, .56, .38, '#8E3BB8')+mg(y+4.66, x+.825, .645, .51, .33, '#FFFFFF')+poly([P(x+.825, y+4.66, .975), P(x+1.335, y+4.66, .975), P(x+1.08, y+4.66, .8)], '#E6D3F0')+rond(x+1.08, y+4.66, .81, 2.2, '#C4451F'));
  },
  pharmacie(x, y) {
    herbe(x, y); ajoute(-98, sol(x+.4, y+2.75, 4.2, 1.95, '#D9D0DE')+[1.4, 2.4, 3.4].map(k => trait([P(x+k, y+3.65), P(x+k, y+4.6)], '#FFFFFF')).join(''));
    /* La vitrine est grande ouverte : chaque baie montre l'intérieur, dessiné à plat sur la façade. */
    const f = y+2.4, B = .1, H = 1, baie = (a, w, c = '#FFEFC4') => mg(f, x+a, B, w, H, c), r = (a, z, w, h, c) => mg(f, x+a, B+z, w, h, c);
    const tete = (a, z, c, n = 4.2) => rond(x+a, f, B+z, n, c);
    const boites = ['#D2502B', '#1F8A66', '#4C8FD0', '#F2B705', '#8E5BB5', '#FFFFFF'];
    const tablettes = () => baie(.5, .8)+[0, 1, 2].map(e => r(.5, .06+e*.3, .8, .04, '#8A6A52')+[0, 1, 2, 3].map(i => r(.56+i*.18, .1+e*.3, .13, .13+(i*5+e*3)%3*.035, boites[(i+e*2)%6])).join('')).join('');
    const comptoir = () => baie(1.4, .86)+r(1.7, .3, .28, .34, '#FFFFFF')+r(1.82, .3, .04, .34, '#9CC3E6')+tete(1.84, .74, '#8A5A2B')+r(1.4, 0, .86, .34, '#1F8A66')+r(1.4, .32, .86, .06, '#F4EFF7')+r(2.02, .38, .12, .12, '#F2B705');
    const porte = () => mg(f, x+2.36, 0, .46, 1.1, '#3F5F86')+mg(f, x+2.42, .36, .34, .52, '#FFFFFF')+mg(f, x+2.42, .78, .34, .1, '#2468D8')+mg(f, x+2.47, .6, .11, .11, '#F2B705')+mg(f, x+2.61, .62, .1, .03, '#2A1539')+mg(f, x+2.47, .5, .24, .03, '#2A1539')+mg(f, x+2.47, .43, .17, .03, '#2A1539');
    const assis = (a, c, s) => r(a, .06, .04, .24, '#5F5069')+r(a+.2, .06, .04, .24, '#5F5069')+r(a-.02, .28, .28, .05, '#7B4FB0')+r(a+(s ? .21 : -.02), .28, .05, .36, '#7B4FB0')+r(a+.03, .33, .18, .28, c)+tete(a+.12, .71, s ? '#C98F62' : '#8A5A2B', 3.7);
    const coin = () => baie(2.92, .78, '#DCEBF7')+assis(2.99, '#FFFFFF', 0)+assis(3.38, '#D2502B', 1);
    const caisse = () => baie(3.8, .56)+r(3.8, 0, .56, .3, '#1F8A66')+r(3.86, .3, .26, .2, '#2A1539')+r(3.89, .36, .2, .1, '#9CC3E6')+mg(f, x+4.15, .2, .15, .52, '#FFFFFF')+[.62, .54, .46, .38].map((z, i) => mg(f, x+4.17, z, i%2 ? .07 : .11, .025, '#5F5069')).join('');
    bloc(x+.4, y+.6, 4.06, 1.8, 1.42, '#F4EFF7', { rebord: 1, toit: '#D8CDE0', fen: [0, 3, 1], plus: () => tablettes()+comptoir()+porte()+coin()+caisse()+mg(f, x+.4, 1.14, 4.06, .18, '#1F8A66') });
    ajoute(x+y+4.6, mg(y+2.2, x+1.9, 1.56, .8, .8, '#1F8A66')+mg(y+2.2, x+2.2, 1.68, .2, .56, '#FFFFFF')+mg(y+2.2, x+2.02, 1.86, .56, .2, '#FFFFFF'));
    auto(x+.7, y+3.75, '#D2502B', 1, .9); auto(x+2.7, y+3.75, '#5B7FA6', 1, .9); arbre(x+4.75, y+.7, .8); arbre(x+4.75, y+3.7, .7, '#6BB277');
  },
  residence(x, y) {
    herbe(x, y); ajoute(-98, sol(x+2.4, y+2.2, .6, 2.8, '#EADFCB')+sol(x+.6, y+3.3, 4, .5, '#EADFCB'));
    bloc(x+.5, y+.5, 1.3, 2.2, 2.2, '#D7C3A3', { fen: [2, 4, 3], rebord: 1 }); bloc(x+1.8, y+.5, 1.7, 1.2, 2.2, '#EDE0C8', { fen: [3, 0, 3], rebord: 1, k: x+y+3.2 }); bloc(x+3.5, y+.5, 1.2, 2.2, 2.2, '#D7C3A3', { fen: [2, 4, 3], rebord: 1 });
    bloc(x+2.2, y+1.7, 1, .8, .14, '#7B4FB0', { z: .85, k: x+y+4.9 }); ajoute(x+y+4.95, trait([P(x+3.15, y+2.45), P(x+3.15, y+2.45, .85)], '#5F5069', 2.5)+trait([P(x+2.25, y+2.45), P(x+2.25, y+2.45, .85)], '#5F5069', 2.5));
    arbre(x+1, y+4.4, 1); arbre(x+3.9, y+4.5, .9, '#6BB277'); arbre(x+.4, y+3.1, .6); bloc(x+3.5, y+3.1, .8, .25, .25, '#9A6B4B'); ajoute(x+y+6.6, trait([P(x+1.95, y+2.95), P(x+1.95, y+2.95, .9)], '#5F5069', 2.5)+mg(y+2.95, x+1.65, .45, .6, .62, '#FFFFFF')+mg(y+2.95, x+1.72, .85, .46, .1, '#8E3BB8')+mg(y+2.95, x+1.72, .62, .46, .07, '#A797B2'));
  },
  centre(x, y) {
    herbe(x, y); ajoute(-98, sol(x+1.9, y+3, 1, 2, '#EADFCB'));
    maison(x+.5, y+.8, 3.8, 2.2, 1.15, '#E9C9A0', '#8A4A7D', { r: .75, fen: [0, 3, 1], plus: () => mg(y+3, x+.8, .25, .85, .55, LUM)+mg(y+3, x+3.1, .25, .85, .55, LUM)+mg(y+3, x+2, 0, .8, .8, '#5C2F53') });
    ajoute(x+y+8.2, trait([P(x+3.8, y+4.2), P(x+3.8, y+4.2, 1.7)], '#5F5069', 3)+mg(y+4.2, x+3.8, 1.2, .8, .45, '#2468D8'));
    bloc(x+.7, y+3.9, .9, .25, .25, '#9A6B4B'); arbre(x+4.7, y+1.6, .9); arbre(x+.5, y+4.6, .7, '#6BB277'); arbre(x+4.6, y+3, .7);
  },
  maison(x, y) {
    herbe(x, y); ajoute(-98, sol(x+3.2, y+2, .9, 3, '#D9D0DE')); ajoute(-97, sol(x+1.27, y+3.9, .56, 1.1, '#EFE6DA'));
    const f = y+2.4, t = (pts, c, l, e) => trait(pts.map(([a, z]) => P(x+a, f, z)), c, l, e);
    /* Le salon éclairé : un adulte et un enfant derrière la vitre. */
    const tete = (a, z, r, c) => rond(x+a, f, z, r, c);
    const salon = () => mg(f, x+.62, .27, .64, .6, '#FFFFFF')+mg(f, x+.67, .32, .54, .5, '#FFD34F')+mg(f, x+.75, .32, .17, .22, '#8A5A2B')+tete(.835, .61, 3.6, '#8A5A2B')+mg(f, x+1.0, .32, .12, .12, '#B0522B')+tete(1.06, .5, 2.7, '#B0522B');
    /* La fissure part de la fondation et monte en zigzag dans le mur. */
    const fissure = () => mg(f, x+2.6, .2, .16, .09, '#E0CDB8')+mg(f, x+2.84, .36, .16, .09, '#E0CDB8')+t([[3.0, .02], [2.94, .17], [2.99, .24], [2.82, .34], [2.87, .43], [2.7, .5]], '#4A3038', 3.6)+t([[2.7, .5], [2.74, .59], [2.58, .66], [2.56, .76]], '#4A3038', 2.2);
    maison(x+.6, y+.7, 2.5, 1.7, 1.05, '#FBF4E8', '#C4451F', { fen: [0, 2, 1], plus: () => mg(f, x+.6, 0, 2.5, .16, '#B7AEBB')+salon()+mg(f, x+1.35, .16, .4, .7, '#14805E')+mg(f, x+1.65, .46, .05, .06, '#FFD34F')+mg(f, x+1.9, .34, .4, .44, FEN)+fissure() });
    maison(x+3.1, y+.9, 1.2, 1.4, .8, '#F1E4CF', '#A83A19', { r: .45, plus: () => mg(y+2.3, x+3.3, 0, .8, .58, '#FFFFFF') });
    /* La rampe : un palier devant la porte, puis une pente douce et ses mains courantes. */
    const a = x+1.27, b = x+1.83, main = q => trait([P(q, f+.08, .5), P(q, f+.45, .5), P(q, f+1.5, .34)], '#2468D8', 2.6)+[[.08, .16], [.45, .16], [.98, .08], [1.5, 0]].map(([v, z]) => trait([P(q, f+v, z), P(q, f+v, z+.34)], '#2468D8', 2)).join('');
    ajoute(x+y+4.9, main(a)+poly([P(a, f, .16), P(b, f, .16), P(b, f+.45, .16), P(a, f+.45, .16)], '#EDE7F0')+poly([P(a, f+.45, .16), P(b, f+.45, .16), P(b, f+1.5, 0), P(a, f+1.5, 0)], '#D8CFDE')+poly([P(b, f, 0), P(b, f, .16), P(b, f+.45, .16), P(b, f+1.5, 0)], '#9C91A6')+main(b));
    auto(x+3.4, y+2.9, '#2468D8', 1); arbre(x+4.6, y+3.2, 1.05); arbre(x+.45, y+3.6, .8, '#6BB277'); sapin(x+4.6, y+.5, .9); pancarte(x+2.1, y+4.75, '#C4451F');
    /* La remise des clés : une personne avec le dossier, l'autre qui reçoit la clé. */
    adulte(x+2.35, y+3.72, '#5B2A78', '#C98F62', `<rect x="-11" y="-21" width="9" height="12" fill="${col('#FFFFFF')}"/><path d="M-9 -18h5M-9 -15h5M-9 -12h3" stroke="${col('#8E3BB8')}" stroke-width="1.500"/><path d="M4 -20L12 -23" stroke="${col('#5B2A78')}" stroke-width="3.6" stroke-linecap="round"/><circle cx="15" cy="-24" r="3.4" fill="none" stroke="${col('#F2B705')}" stroke-width="2.6"/><path d="M15 -20.500v8M15 -13h3.500M15 -16h3" stroke="${col('#F2B705')}" stroke-width="2.4"/>`);
    adulte(x+2.85, y+3.3, '#1F8A66', '#8A5A2B', `<path d="M-4 -20L-10 -18" stroke="${col('#1F8A66')}" stroke-width="3.6" stroke-linecap="round"/>`);
    /* La boîte aux lettres, drapeau levé, au bord de la rue. */
    ajoute(x+y+9.3, trait([P(x+4.5, y+4.6), P(x+4.5, y+4.6, .5)], '#5F5069', 4)); bloc(x+4.32, y+4.42, .36, .4, .3, '#3F5F86', { z: .48, k: x+y+9.4, toit: '#5B7FA6', plus: () => mg(y+4.82, x+4.38, .56, .24, .15, '#FFFFFF')+md(x+4.68, y+4.5, .62, .05, .4, '#D2502B')+md(x+4.68, y+4.5, .86, .24, .17, '#D2502B') });
    bloc(x+4.4, y+1.5, .3, .45, .42, '#E9EDF0', { toit: '#BFC8CE', plus: () => md(x+4.7, y+1.58, .08, .28, .26, '#5E6D7A') });
  },
  coop(x, y) {
    herbe(x, y, '#D2E8C4'); ajoute(-98, sol(x+1.95, y+2, .5, 1.2, '#EADFCB')+sol(x+3.35, y+2, .5, 1.2, '#EADFCB')+sol(x+.4, y+2.9, 4.2, .62, '#EADFCB')+sol(x+2.5, y+3.5, .5, 1.5, '#EADFCB'));
    /* Deux immeubles bas et une cour partagée : la coopérative et sa salle ouverte, le HLM et sa fenêtre éclairée. */
    const f = y+2, r = (a, z, w, h, c) => mg(f, x+a, z, w, h, c), tete = (a, z, c, n = 3.7) => rond(x+a, f, z, n, c), piece = (a, z, w, h, c, b) => r(a-.05, z-.05, w+.1, h+.1, b)+r(a, z, w, h, c);
    const gens = [['#D2502B', '#C98F62'], ['#2468D8', '#8A5A2B'], ['#F2B705', '#E3B48F'], ['#7B4FB0', '#C98F62'], ['#1F8A66', '#8A5A2B']];
    const salle = () => piece(.6, .1, 1.3, .84, '#FFEFC4', '#FFF8EA')+r(.98, .68, .54, .18, '#FFFFFF')+r(1.03, .78, .3, .03, '#8E3BB8')+r(1.03, .72, .4, .03, '#A797B2')
      +trait([P(x+1.52, f, .5), P(x+1.6, f, .82)], '#F2B705', 3.4)+rond(x+1.605, f, .85, 2, '#E3B48F')
      +gens.map(([c, p], i) => r(.68+i*.235, .26, .17, .22, c)+tete(.765+i*.235, .56, p, 3.5)).join('')+r(.64, .3, 1.22, .06, '#9A6B4B')+r(.74, .1, .05, .2, '#7A5137')+r(1.7, .1, .05, .2, '#7A5137')+r(1.02, .36, .14, .02, '#FFFFFF')+r(1.3, .36, .14, .02, '#FFFFFF');
    bloc(x+.4, y+.5, 2.15, 1.5, 1.95, '#E3A85B', { fen: [0, 3, 2], rebord: 1, toit: '#F6E3C4', plus: () => salle()+r(2.06, 0, .36, .72, '#7C3626')+r(2.12, .36, .24, .26, '#FFE08A')+[.62, 1.24, 1.86].map(a => r(a, 1.18, .42, .44, a === 1.24 ? LUM : FEN)+r(a-.06, 1.12, .54, .1, '#FFFFFF')).join('') });
    const entree = () => r(3.3, 0, .64, .86, '#F4EFF7')+r(3.38, 0, .48, .76, '#2468D8')+r(3.44, .3, .36, .38, '#CFE3F2')+r(3.98, .34, .16, .28, '#2A1539')+[.4, .48, .56].map(z => r(4.01, z-.02, .1, .035, '#F2B705')).join('');
    const calcul = () => piece(3.02, 1.02, .86, .62, '#FFEFC4', '#FFFFFF')+r(3.12, 1.14, .24, .24, '#D2502B')+tete(3.24, 1.46, '#8A5A2B')+r(3.02, 1.02, .86, .14, '#9A6B4B')+r(3.52, 1.13, .24, .36, '#2A1539')+r(3.55, 1.38, .18, .08, '#BFE3C8')+[0, 1, 2].flatMap(i => [0, 1].map(j => r(3.55+i*.064, 1.18+j*.09, .045, .06, '#FFFFFF'))).join('');
    bloc(x+2.85, y+.5, 1.75, 1.5, 1.95, '#7F9DB5', { fen: [0, 3, 2], rebord: 1, toit: '#D3DFE8', plus: () => entree()+calcul()+r(4.08, 1.12, .36, .44, FEN)+r(2.98, .3, .24, .4, LUM)+r(4.26, .3, .22, .4, FEN) });
    bloc(x+3.22, y+2, .8, .3, .07, '#5B7FA6', { z: .9, k: x+y+4.9 });
    /* Le babillard, avec ses papiers à détacher. */
    const g = y+3.9, b = (a, z, w, h, c) => mg(g, x+a, z, w, h, c);
    ajoute(x+y+5.2, trait([P(x+.58, g), P(x+.58, g, 1)], '#5F5069', 3)+trait([P(x+1.52, g), P(x+1.52, g, 1)], '#5F5069', 3)+b(.5, .42, 1.1, .68, '#7A5A44')+b(.55, .47, 1, .58, '#E3C79A')+b(.61, .56, .34, .42, '#FFFFFF')+b(.65, .88, .26, .05, '#1F8A66')+b(.65, .79, .2, .03, '#A797B2')+[0, 1, 2, 3].map(i => b(.625+i*.078, .5, .055, .08, '#FFFFFF')).join('')+b(1.03, .72, .22, .26, '#F2B705')+b(1.3, .56, .2, .4, '#FFFFFF')+b(1.33, .86, .14, .05, '#8E3BB8')+b(1.33, .77, .11, .03, '#A797B2'));
    /* Deux voisins assis sur le banc. */
    const h = y+4, q = (a, z, w, l, c) => mg(h, x+a, z, w, l, c), assis = (a, c, p) => q(a, .24, .24, .32, c)+q(a+.02, .02, .08, .24, '#3F5F86')+q(a+.14, .02, .08, .24, '#3F5F86')+rond(x+a+.12, h, .66, 4.4, p);
    ajoute(x+y+7.5, `<g opacity=".16">${sol(x+3.02, h-.02, 1.05, .22, '#2A1539')}</g>`+q(3, .4, 1, .12, '#9A6B4B')+q(3.04, 0, .06, .24, '#5F5069')+q(3.9, 0, .06, .24, '#5F5069')+q(3, .2, 1, .07, '#7A5137')+assis(3.14, '#7B4FB0', '#8A5A2B')+assis(3.58, '#D2502B', '#E3B48F'));
    arbre(x+4.6, y+3.9, .95); arbre(x+.4, y+4.6, .7, '#6BB277'); arbre(x+2.1, y+4.5, .6); arbre(x+4.75, y+2.5, .6, '#6BB277');
  },
  /* Un terrain libre, en attente d'un lieu. */
  libre(x, y) { herbe(x, y, '#C6E2B9'); for (const [a, b, s] of [[.7, .8, .9], [3.9, .7, 1], [4.4, 3.2, .7], [1.1, 4.1, .8]]) (b > 3 ? sapin : arbre)(x+a, y+b, s); },
  parc(x, y) {
    herbe(x, y, '#BFE0B6'); ajoute(-98, sol(x+1, y+1.4, 3, 2, '#F3FAFF')+trait([P(x+1, y+1.4), P(x+4, y+1.4), P(x+4, y+3.4), P(x+1, y+3.4), P(x+1, y+1.4)], '#FFFFFF', 5)+trait([P(x+2.5, y+1.4), P(x+2.5, y+3.4)], '#D2502B', 1.5)+trait([P(x+1.7, y+1.4), P(x+1.7, y+3.4)], '#2468D8', 1.5)+trait([P(x+3.3, y+1.4), P(x+3.3, y+3.4)], '#2468D8', 1.5));
    for (const [a, b, s] of [[.4, .5, 1], [1.8, .5, .8], [4.5, .6, .9], [.4, 4.4, .8], [2.6, 4.5, .9], [4.6, 4.3, 1]]) (a > 2 ? sapin : arbre)(x+a, y+b, s);
  }
};
function caseSvg(type, cs, t, z = 0) { teinte = t; pile = []; DESSIN[type](...cs); const s = pile.sort((a, b) => a[0]-b[0]).map(p => p[1]).join(''); teinte = null; return s; }
function terrain(t) {
  teinte = t; pile = []; const e = 1;
  let s = poly([P(0, PROF), P(LARG, PROF), P(LARG, PROF, -e), P(0, PROF, -e)], '#A9835F')+poly([P(LARG, 0), P(LARG, PROF), P(LARG, PROF, -e), P(LARG, 0, -e)], '#86654A')+sol(0, 0, LARG, PROF, '#B5D9A9');
  s += poly([P(19.7, 0), P(LARG, 0), P(LARG, PROF), P(19.5, PROF), P(19.2, 21), P(19.4, 17), P(19.8, 13), P(19.2, 8)], '#5CA9D6')+trait([P(20.5, 2), P(20.4, 5)], '#CDE9F7')+trait([P(20.7, 9), P(20.6, 11.500)], '#CDE9F7')+trait([P(20.3, 14.5), P(20.4, 16.500)], '#CDE9F7')+trait([P(20.6, 20), P(20.5, 22.500)], '#CDE9F7');
  for (const r of RUE) s += sol(r-.6, 0, 1.2, PROF, '#8E8199'); for (const r of RUEY) s += sol(0, r-.6, 19.4, 1.2, '#8E8199');
  const p = 'stroke-dasharray="9 11"'; for (const r of RUE) s += trait([P(r, .3), P(r, PROF-.3)], '#EDE6F1', 1.6, p); for (const r of RUEY) s += trait([P(.3, r), P(19, r)], '#EDE6F1', 1.6, p);
  auto(RUE[0]+.05, 9.2, '#F2B705', 1); auto(8.6, RUE[1]+.03, '#D2502B'); auto(RUE[1]-.5, 3.3, '#FFFFFF', 1); auto(14.6, RUE[0]-.5, '#14805E'); auto(3.4, RUEY[2]+.03, '#7B4FB0');
  s += pile.map(p => p[1]).join(''); teinte = null; return s;
}
/* Au loin : une capitale, une tour de l'horloge, des tours de bureaux. */
const LOIN = '#4B2F61', LOIN2 = '#5B3B73';
function horizon() {
  const r = (x, y, w, h, c = LOIN) => `<path d="M${x} ${y}h${w}v${-h}h${-w}z" fill="${c}"/>`, f = (x, y, w, h, c = LOIN) => `<path d="M${x} ${y}l${w/2} ${-h} ${w/2} ${h}z" fill="${c}"/>`;
  const lum = (x, y, n, m, dx, dy) => { let s = ''; for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) if ((i*3+j*5)%4 !== 1) s += `<path d="M${x+i*dx} ${y-j*dy}h5v-7h-5z" fill="#F2B705" opacity=".55"/>`; return s; };
  const b = 210;
  return `<path d="M-2600 ${b+60}C-1900 ${b-90} -1300 ${b-10} -900 ${b-40}S-300 ${b-120} 100 ${b-70} 900 ${b-60} 1300 ${b-90} 2100 ${b-30} 2800 ${b+20}V3000H-2600Z" fill="#38204B"/>
  <g data-lieu="horizon" class="loin" transform="translate(-90)">
   ${r(470, b-30, 250, 62)}${r(560, b-30, 70, 130, LOIN2)}${f(553, b-160, 84, 46, LOIN2)}${r(478, b-30, 34, 92)}${f(474, b-122, 42, 26)}${r(678, b-30, 34, 92)}${f(674, b-122, 42, 26)}${lum(488, b-46, 3, 2, 24, 22)}${lum(644, b-46, 3, 2, 24, 22)}
   ${r(770, b-20, 60, 150)}${r(822, b-20, 74, 210, LOIN2)}${r(890, b-20, 52, 120)}${lum(778, b-40, 3, 6, 18, 20)}${lum(832, b-40, 4, 9, 16, 20)}</g>
  <path d="M-2600 ${b+190}C-1700 ${b+30} -1100 ${b+90} -500 ${b+10}S500 ${b-30} 1000 ${b+20} 2000 ${b+60} 2800 ${b+110}V3000H-2600Z" fill="#311A43"/>`;
}

return { U, P, RUE, RUEY, LARG, PROF, origine, poly, trait, sombre, sol, caseSvg, terrain, horizon };
})();
