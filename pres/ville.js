/* La petite ville de l'accueil : des immeubles lavande, des rues blanches, et quatre lieux de « Près de moi » en couleur. Un dessin, pas une vraie carte.
   plonger() : la ville s'agrandit et devient la carte de « Près de moi » ; au retour, la carte rentre dans la ville. */
const Ville = (() => {
const L = 760, H = 330, E = 8, LAVANDE = ['#F1EAF6', '#DDD0E8', '#C9B8D8'];      /* E : la taille d'une case ; un pâté de maisons fait 5 cases, rue comprise */
const LIEUX = { '2,5': ['clsc', 'CLSC'], '2,3': ['primaire', 'École'], '4,2': ['urgence', 'Urgence'], '6,1': ['superieur', 'Cégep'] }, PARCS = new Set(['4,3', '0,6', '1,3', '5,5', '8,-2', '6,-1', '3,6', '0,1', '-2,8']);
const P = (x, y, z = 0) => [L/2+(x-y)*E, 52+(x+y)*E/2-z*E], tracer = (l, c) => `<path d="M${l.map(p => P(...p).map(n => +n.toFixed(1)).join(' ')).join('L')}Z" fill="${c}"/>`;
const bloc = (x, y, l, z, [toit, gauche, droite]) => { const u = x+l, v = y+l; return tracer([[x, y, z], [u, y, z], [u, v, z], [x, v, z]], toit)+tracer([[x, v, z], [u, v, z], [u, v], [x, v]], gauche)+tracer([[u, y, z], [u, v, z], [u, v], [u, y]], droite); };
const arbre = (x, y) => { const [a, b] = P(x, y); return `<path d="M${a} ${b}v-9" stroke="#8A6A4A" stroke-width="2"/><circle cx="${a}" cy="${b-12}" r="5.500" fill="#58A35C"/>`; };
function peindre(boite, sortes) {
  let n = 7, sol = '', haut = '', noms = ''; const hasard = () => (n = (n*73+41)%997)/997, cases = []; for (let i = -9; i < 20; i++) for (let j = -9; j < 20; j++) cases.push([i, j]);
  for (const [i, j] of cases.sort((a, b) => a[0]+a[1]-b[0]-b[1])) {
    const x = i*5, y = j*5, [a, b] = P(x, y); if (a < -60 || a > L+60 || b < -50 || b > H+20) continue; const cle = i+','+j, lieu = LIEUX[cle], parc = PARCS.has(cle);
    sol += tracer([[x, y], [x+4, y], [x+4, y+4], [x, y+4]], parc ? '#CFE7C0' : '#EFE8F4');
    if (lieu) { const s = sortes[lieu[0]], [u, v] = P(x+2, y+2, 3.4); haut += bloc(x+.7, y+.7, 2.6, 2.6, [s.toit, s.couleur, s.ombre]); noms += `<span data-lieu="${lieu[0]}" style="left:calc(50% + ${u-L/2}px);top:calc(50% + ${v-H/2}px);--c:${s.couleur};--t:${s.sur || '#fff'}"><i>${s.signe}</i><b>${lieu[1]}</b></span>`; }
    else if (parc) haut += arbre(x+1, y+1)+arbre(x+2.8, y+1.6)+arbre(x+1.6, y+3);
    else haut += bloc(x+.4, y+.4, 1.4, .7+hasard()*1.9, LAVANDE)+bloc(x+2.2, y+.4, 1.4, .6+hasard()*1.4, LAVANDE)+bloc(x+.4, y+2.2, 1.4, .7+hasard()*1.6, LAVANDE)+bloc(x+2.2, y+2.2, 1.4, .6+hasard()*1.7, LAVANDE);
  }
  boite.innerHTML = `<svg viewBox="0 0 ${L} ${H}" aria-hidden="true" focusable="false"><path d="M0 0H${L}V${H}H0Z" fill="#fff"/>${sol+haut}</svg>${noms}`;
}
/* L'écran « Près de moi » est posé sur l'accueil et découpé à la place de la ville. Il s'ouvre, ou se referme. Rien n'attend la fin : on peut toucher l'écran tout de suite. */
const DUREE = 560, DOUX = 'cubic-bezier(.45, .05, .15, 1)'; let arret = null, vol = Promise.resolve();
function plonger(versCarte, ecran, apres) {
  finir(); const porte = document.getElementById('porte-ville'), v = porte.getBoundingClientRect(), r = ecran.getBoundingClientRect(); if (!v.width || v.bottom < r.top+30 || v.top > r.bottom-30) return false;      /* la ville n'est pas à l'écran */
  const image = document.createElement('div'), n = q => Math.max(0, Math.round(q))+'px', trou = `inset(${n(v.top-r.top)} ${n(r.right-v.right)} ${n(r.bottom-v.bottom)} ${n(v.left-r.left)} round 20px)`, plein = 'inset(0px 0px 0px 0px round 0px)', sens = versCarte ? 'normal' : 'reverse';
  image.className = 'ville plongee'; image.innerHTML = porte.innerHTML; image.style.cssText = `left:${v.left-r.left}px;top:${v.top-r.top}px;width:${v.width}px;height:${v.height}px`; ecran.append(image); ecran.classList.add('plonge'); ecran.classList.toggle('quitte', !versCarte);
  const taille = Math.max(r.width/v.width, r.height/v.height), dx = (r.left+r.right-v.left-v.right)/2, dy = (r.top+r.bottom-v.top-v.bottom)/2, o = { duration: DUREE, easing: DOUX, direction: sens, fill: 'both' };
  const jeux = [ecran.animate([{ clipPath: trou }, { clipPath: plein }], o), image.animate([{ transform: 'none', opacity: 1 }, { opacity: 1, offset: .3 }, { transform: `translate(${dx}px, ${dy}px) scale(${taille})`, opacity: 0 }], o)];
  let fini; vol = new Promise(ok => { fini = ok; }); arret = () => { arret = null; clearTimeout(garde); jeux.forEach(a => a.cancel()); image.remove(); ecran.classList.remove('plonge', 'quitte'); apres(); fini(); }; const garde = setTimeout(() => arret?.(), DUREE+20); return true;
}
const finir = () => arret?.();
return { peindre, plonger, finir, vol: () => vol };
})();
