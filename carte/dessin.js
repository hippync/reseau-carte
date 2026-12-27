/* Le dessin des étages, en SVG isométrique : un bâtiment par carte, posé dans une case de 5 sur 5. */
const Dessin = (() => {
const U = 40, P = (x, y, z = 0) => [(x-y)*U, (x+y)*U*.58-z*U*.84];
const rvb = c => [1, 3, 5].map(i => parseInt(c.slice(i, i+2), 16)), hexa = v => '#'+v.map(n => Math.round(Math.max(0, Math.min(255, n))).toString(16).padStart(2, '0')).join('');
const mele = (a, b, t) => { const p = rvb(a), q = rvb(b); return hexa(p.map((n, i) => n+(q[i]-n)*t)); };
const sombre = (c, k) => mele(c, '#2A1539', k);

/* ---------- Formes ---------- */
let pile = [];
const poly = (pts, c, extra = '') => `<path d="M${pts.map(p => p.map(n => n.toFixed(1)).join(' ')).join('L')}Z" fill="${c}"${extra}/>`;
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
  ajoute(x+y, `<g><ellipse cx="${a+7*s}" cy="${b}" rx="${15*s}" ry="${7*s}" fill="#2A1539" opacity=".15"/><path d="M${a} ${b}V${b-20*s}" stroke="${'#7A5A44'}" stroke-width="${4*s}"/><circle cx="${a}" cy="${b-30*s}" r="${r}" fill="${sombre(vert, .18)}"/><circle cx="${a-4*s}" cy="${b-34*s}" r="${r*.72}" fill="${vert}"/></g>`);
}
function sapin(x, y, s = 1) {
  const [a, b] = P(x, y), t = (h, w, c) => `<path d="M${a} ${b-h-24*s}L${a+w} ${b-h}H${a-w}Z" fill="${c}"/><path d="M${a} ${b-h-24*s}L${a+w} ${b-h}H${a+w*.1}Z" fill="${'#255C48'}"/>`;
  ajoute(x+y, `<g><ellipse cx="${a+6*s}" cy="${b}" rx="${14*s}" ry="${6*s}" fill="#2A1539" opacity=".15"/><path d="M${a} ${b}V${b-9*s}" stroke="${'#6B4C3A'}" stroke-width="${4*s}"/>${t(7*s, 14*s, '#2F7A5C')}${t(20*s, 11*s, '#38896A')}${t(32*s, 8*s, '#429877')}</g>`);
}
/* Une tête : un rond posé sur la façade. Sert aux silhouettes derrière les vitres. */
const rond = (x, y, z, n, c) => { const [u, v] = P(x, y, z); return `<ellipse cx="${u}" cy="${v}" rx="${n}" ry="${n*1.15}" fill="${c}"/>`; };
function enfant(x, y, c, peau) {
  const [a, b] = P(x, y);
  ajoute(x+y, `<g><ellipse cx="${a+3}" cy="${b}" rx="7" ry="3" fill="#2A1539" opacity=".18"/><path d="M${a-2} ${b}V${b-7}M${a+2} ${b}V${b-7}" stroke="${'#3F5F86'}" stroke-width="3"/><rect x="${a-4.5}" y="${b-17}" width="9" height="11" rx="3" fill="${c}"/><circle cx="${a}" cy="${b-21}" r="4.6" fill="${peau}"/></g>`);
}
/* Un adulte debout. « objet » : du SVG ajouté dans sa main, le repère étant à ses pieds. */
function adulte(x, y, c, peau, objet = '', z = 0, k = x+y) {
  const [a, b] = P(x, y, z);
  ajoute(k, `<g transform="translate(${a} ${b})"><ellipse cx="4" cy="0" rx="8" ry="3.4" fill="#2A1539" opacity=".18"/><path d="M-2.6 0V-11M2.6 0V-11" stroke="${'#3F5F86'}" stroke-width="3.6"/><rect x="-5.6" y="-24" width="11.2" height="15" rx="3.6" fill="${c}"/><circle cx="0" cy="-28.500" r="5" fill="${peau}"/>${objet}</g>`);
}
function auto(x, y, c, sens = 0, l = 1) {
  const w = sens ? .5 : l, d = sens ? l : .5;
  ajoute(x+w/2+y+d/2, mg(y+d, x, .1, w, .22, c)+md(x+w, y, .1, d, .22, sombre(c, .25))+sol(x, y, w, d, mele(c, '#FFFFFF', .2), .32)
    +mg(y+d-.05, x+w*.2, .32, w*.55, .18, FEN2)+md(x+w*.75, y+.05, .32, d-.1, .18, '#2F4A6B')+sol(x+w*.2, y+.05, w*.55, d-.1, c, .5));
}
const trait = (pts, c, l = 2, extra = '') => `<path d="M${pts.map(p => p.map(n => n.toFixed(1)).join(' ')).join('L')}" fill="none" stroke="${c}" stroke-width="${l}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const herbe = (x, y) => { ajoute(-99, sol(x+.22, y+.22, 4.56, 4.56, '#DDEFD5')); };

/* Une pancarte plantée devant la maison. */
function pancarte(x, y, c) { ajoute(x+y+1.2, trait([P(x, y), P(x, y, 1.15)], '#5F5069', 3)+trait([P(x+.8, y), P(x+.8, y, 1.15)], '#5F5069', 3)+mg(y, x-.1, .55, 1, .62, '#FFFFFF')+mg(y, x-.1, .55, 1, .16, c)+poly([P(x+.18, y, .8), P(x+.4, y, 1.08), P(x+.62, y, .8)], c)); }

/* ---------- Les lieux, chacun dans une case de 5 sur 5 ---------- */
const DESSIN = {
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
    adulte(x+2.35, y+3.72, '#5B2A78', '#C98F62', `<rect x="-11" y="-21" width="9" height="12" fill="${'#FFFFFF'}"/><path d="M-9 -18h5M-9 -15h5M-9 -12h3" stroke="${'#8E3BB8'}" stroke-width="1.500"/><path d="M4 -20L12 -23" stroke="${'#5B2A78'}" stroke-width="3.6" stroke-linecap="round"/><circle cx="15" cy="-24" r="3.4" fill="none" stroke="${'#F2B705'}" stroke-width="2.6"/><path d="M15 -20.500v8M15 -13h3.500M15 -16h3" stroke="${'#F2B705'}" stroke-width="2.4"/>`);
    adulte(x+2.85, y+3.3, '#1F8A66', '#8A5A2B', `<path d="M-4 -20L-10 -18" stroke="${'#1F8A66'}" stroke-width="3.6" stroke-linecap="round"/>`);
    /* La boîte aux lettres, drapeau levé, au bord de la rue. */
    ajoute(x+y+9.3, trait([P(x+4.5, y+4.6), P(x+4.5, y+4.6, .5)], '#5F5069', 4)); bloc(x+4.32, y+4.42, .36, .4, .3, '#3F5F86', { z: .48, k: x+y+9.4, toit: '#5B7FA6', plus: () => mg(y+4.82, x+4.38, .56, .24, .15, '#FFFFFF')+md(x+4.68, y+4.5, .62, .05, .4, '#D2502B')+md(x+4.68, y+4.5, .86, .24, .17, '#D2502B') });
    bloc(x+4.4, y+1.5, .3, .45, .42, '#E9EDF0', { toit: '#BFC8CE', plus: () => md(x+4.7, y+1.58, .08, .28, .26, '#5E6D7A') });
  },
  caisse(x, y) {
    herbe(x, y); ajoute(-98, sol(x+2, y+2.9, 1, 2.1, '#EFE6DA'));
    const f = y+2.9, r = (a, z, w, h, c) => mg(f, x+a, z, w, h, c);
    /* Le guichet et le guichet automatique, vus à travers la façade. */
    const guichet = () => r(.75, .12, 1.05, .9, '#FFEFC4')+rond(x+1.28, f, .74, 4.2, '#8A5A2B')+r(1.15, .34, .28, .3, '#5B2A78')+r(.75, .12, 1.05, .32, '#14805E')+r(.75, .42, 1.05, .05, '#F4EFF7')+r(1.52, .47, .16, .14, '#F2B705');
    const automate = () => r(3.3, .1, .72, 1, '#2A1539')+r(3.42, .62, .48, .34, '#9CC3E6')+r(3.42, .42, .3, .08, '#F2B705')+r(3.42, .28, .48, .05, '#FFFFFF');
    bloc(x+.5, y+.7, 3.8, 2.2, 1.55, '#F4EFF7', { rebord: 1, toit: '#CFE9DD', fen: [0, 3, 1], plus: () => guichet()+automate()+r(2.06, 0, .88, 1.05, '#1F6E54')+r(2.12, .1, .36, .86, '#CFE3F2')+r(2.52, .1, .36, .86, '#CFE3F2')+r(.5, 1.18, 3.8, .22, '#14805E') });
    const [a, b] = P(x+2.5, y+2.2, 2.1); ajoute(x+y+5.2, trait([P(x+2.5, y+2.2, 1.55), P(x+2.5, y+2.2, 1.8)], '#5F5069', 4)+`<circle cx="${a}" cy="${b}" r="21" fill="#D9950A"/><circle cx="${a-3}" cy="${b-1}" r="20" fill="#F2B705"/><text x="${a-3}" y="${b+9}" text-anchor="middle" font-family="Overpass, sans-serif" font-weight="800" font-size="27" fill="#6B4A00">$</text>`);
    adulte(x+2.2, y+3.9, '#D2502B', '#C98F62'); adulte(x+3.8, y+3.6, '#2468D8', '#8A5A2B'); arbre(x+4.65, y+3.1, .9); arbre(x+.6, y+4.2, .85, '#6BB277'); sapin(x+4.65, y+.6, .8);
  },
  palais(x, y) {
    herbe(x, y); ajoute(-98, sol(x+1.9, y+3.3, 1.1, 1.7, '#EFE6DA'));
    /* Un palais de justice : des marches, quatre colonnes, un fronton et sa balance. */
    const f = y+2.6, m = (y0, a, z, w, h, c) => mg(y0, x+a, z, w, h, c);
    bloc(x+.5, y+.6, 3.9, 2, 1.65, '#E8DCF0', { toit: '#CDB6DB', rebord: 1, fen: [0, 3, 2], plus: () => m(f, 2.05, .2, .8, 1.1, '#5B2A78')+m(f, 2.42, .2, .05, 1.1, '#E8DCF0')+[.75, 3.6].map(a => m(f, a, .5, .45, .72, FEN)).join('') });
    [[.75, .1], [.5, .2]].forEach(([d, h], i) => bloc(x+1.25, y+2.6, 2.4, d, h, '#F7F1FA', { k: x+y+6+i*.1 }));
    ajoute(x+y+6.5, [1.4, 1.98, 2.76, 3.34].map(a => m(y+3.05, a, .2, .2, 1.3, '#FFFFFF')+m(y+3.05, a+.14, .2, .06, 1.3, '#CDB6DB')).join('')+m(y+3.05, 1.25, 1.5, 2.4, .2, '#F7F1FA')+poly([P(x+1.25, y+3.05, 1.7), P(x+3.65, y+3.05, 1.7), P(x+2.45, y+3.05, 2.4)], '#8E3BB8')
      +trait([P(x+2.45, y+3.05, 1.78), P(x+2.45, y+3.05, 2.18)], '#FFD34F', 2.6)+trait([P(x+2.1, y+3.05, 2.08), P(x+2.8, y+3.05, 2.08)], '#FFD34F', 2.6)+[2.1, 2.8].map(a => trait([P(x+a-.13, y+3.05, 1.88), P(x+a+.13, y+3.05, 1.88)], '#FFD34F', 3.4)+trait([P(x+a, y+3.05, 2.08), P(x+a, y+3.05, 1.88)], '#FFD34F', 1.4)).join(''));
    adulte(x+2.2, y+4.3, '#8E3BB8', '#8A5A2B'); adulte(x+2.8, y+4.05, '#1F8A66', '#E3B48F'); arbre(x+4.6, y+3.6, .95); arbre(x+.55, y+3.9, .9, '#6BB277');
  }
};
/* Un étage : une dalle à la couleur de la carte, et son bâtiment. */
function etage(C) {
  pile = []; DESSIN[C.batiment](0, 0); const e = .3;
  return poly([P(0, 5), P(5, 5), P(5, 5, -e), P(0, 5, -e)], C.couleur)+poly([P(5, 0), P(5, 5), P(5, 5, -e), P(5, 0, -e)], sombre(C.couleur, .3))+sol(0, 0, 5, 5, C.plan)+pile.sort((a, b) => a[0]-b[0]).map(p => p[1]).join('');
}
return { P, trait, etage };
})();
