/* L'accueil : un immeuble fermé, un étage par carte. Viser un étage ouvre l'immeuble à cet endroit : son plancher est la vraie carte, vue en biais.
   Entrer dans l'étage : le plancher se redresse et devient la carte (Carte.montrer reçoit sa position de départ). */
const Etages = (() => {
const { COUCHES } = Registre, { P, sombre, sol, mg, md, boite, enseigne, aPlat, arbre, adulte } = Dessin, n = COUCHES.length;
/* Le plancher a les proportions d'une carte : ECH unités de carte par case. PAS : un étage, dalle comprise. */
const [X0, Y0, X1, Y1] = Champ.SOL, ECH = 240, L = (X1-X0)/ECH, l = (Y1-Y0)/ECH, DALLE = .13, MUR = 1.2, PAS = DALLE+MUR, ECART = 88, TERRAIN = .9;
const dalle = z => boite(0, 0, z, L, l, DALLE, '#FFFFFF', '#CFC2D8');
const vitres = (i, C, z) => {
  const y = z+.36, c = (k, m) => `class="vitre" fill="${(k*3+i)%4 === 1 ? '#FFE08A' : sombre(C.couleur, m)}"`, porte = i === n-1; let s = '';
  for (let k = 0; k < 4; k++) s += porte && k === 3 ? mg(l, L-.95, z, .62, .95, '#FFFFFF')+mg(l, L-.86, z, .44, .85, sombre(C.couleur, .6)) : mg(l, L-3.35+k*.8, y, .5, .56, '', c(k, .34));
  for (let k = 0; k < 4; k++) s += md(L, .42+k*l/4.3, y, .5, .56, '', c(k+2, .5));
  return s;
};
let boites = [], liste, svg, ouvert = null, verrou = 0;
const calme = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
function peindre(tour, ul) {
  const H = n*PAS, [g] = P(-TERRAIN, l+TERRAIN), [d] = P(L+TERRAIN, -TERRAIN), haut = P(0, 0, H)[1]-52, bas = P(L+TERRAIN, l+TERRAIN, -.25)[1];
  const piece = (id, s) => `<g class="piece" ${id ? `data-etage="${id}"` : ''}>${s}</g>`, T = TERRAIN;
  const terrain = piece('', boite(-T, -T, -.25, L+2*T, l+2*T, .25, '#9CCB92')+sol(-T, -T, L+2*T, l+2*T, 0, '#CDE7C3')+sol(L-1, l, .72, T, 0, '#EFE6DC'));
  const devant = piece('', arbre(.5, l+.5, 0, .8)+arbre(2.6, l+.5, 0, .7, '#6BB277')+arbre(L+.5, 2.9, 0, .8, '#6BB277')+arbre(L+.5, .7, 0, .7)+adulte(L-1.9, l+.45, 0, '#D2502B', '#E3B48F')+adulte(L-1.35, l+.62, 0, '#2468D8', '#8A5A2B'));
  const etages = COUCHES.map((C, i) => { const z = (n-1-i)*PAS, m = z+DALLE; return piece(C.id, dalle(z)+sol(0, 0, L, l, m, '', `class="sol ${C.id}"`)+aPlat(X0, Y0, ECH, m, Champ.dessiner({ champ: C.id })+Champ.points(C.id)))
    +piece(C.id, boite(0, 0, m, L, l, MUR, C.couleur)+vitres(i, C, m)+enseigne(l, .4, m+.36, C.nom, C.sur)); }).reverse().join('');
  const toit = piece(COUCHES[0].id, dalle(H)+sol(0, 0, L, l, H+DALLE, '#E9E0EF')+sol(.35, .35, L-.7, l-.7, H+DALLE, '#D5EACB')+arbre(1, .9, H+DALLE, .85)+arbre(5.9, .9, H+DALLE, .95, '#6BB277')+adulte(3.2, 1.7, H+DALLE, '#8E3BB8', '#8A5A2B')+adulte(3.9, 1.9, H+DALLE, '#1F8A66', '#E3B48F')+arbre(1.2, 3.4, H+DALLE, .8, '#6BB277')+arbre(5.6, 3.3, H+DALLE, .8));
  tour.innerHTML = `<svg viewBox="${g} ${haut} ${d-g} ${bas-haut}" aria-hidden="true" focusable="false"><g class="immeuble">${terrain+etages+toit+devant}</g></svg>`;
  ul.innerHTML = COUCHES.map(C => `<li><a class="${C.id}" href="#${C.cle}" data-etage="${C.id}"><i></i><span><b>${C.nom}</b>${UI.esc(C.resume)}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></a></li>`).join('');
  liste = ul; svg = tour.firstChild; boites = [...svg.querySelectorAll('.piece')]; boites.unshift(boites.pop());      /* le devant du terrain bouge avec le terrain */
  const vise = e => e.target.closest('[data-etage]')?.dataset.etage;
  ul.addEventListener('pointerover', e => { if (e.pointerType === 'mouse' && vise(e)) ouvrir(vise(e)); });
  ul.addEventListener('focusin', e => { if (e.target.matches(':focus-visible')) ouvrir(vise(e)); });
  ul.addEventListener('focusout', () => ouvrir(null)); for (const q of [ul, svg]) q.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') ouvrir(null); });
  /* Les étages bougent sous le pointeur : on n'écoute que ses vrais mouvements, une fois l'immeuble posé. Le vide ne referme rien. */
  svg.addEventListener('pointermove', e => { const c = vise(e); if (e.pointerType === 'mouse' && c && c !== ouvert && performance.now() > verrou) ouvrir(c); });
  svg.addEventListener('click', e => { const c = vise(e); if (c) entrer(ouvert || c); });
  ul.addEventListener('click', e => { if (vise(e) && !(e.ctrlKey || e.metaKey || e.shiftKey)) { e.preventDefault(); entrer(vise(e)); } });
}
function ouvrir(id) {
  if (id === ouvert) return; ouvert = id; verrou = performance.now()+420; const k = COUCHES.length-1-COUCHES.findIndex(C => C.id === id);
  boites.forEach((b, j) => { b.style.transform = id ? `translateY(${j <= 2+2*k ? ECART : -ECART}px)` : ''; }); svg.classList.toggle('ouvert', !!id);
  liste.querySelectorAll('a').forEach(a => a.classList.toggle('ici', a.dataset.etage === id));
}
/* On voit l'étage s'ouvrir avant d'y entrer. S'il est déjà ouvert, on entre tout de suite. */
function entrer(id) { const deja = ouvert === id && performance.now() > verrou, va = () => { location.hash = COUCHES.find(C => C.id === id).cle; }; ouvrir(id); if (deja || calme()) va(); else setTimeout(va, 380); }
/* Le départ du mouvement vers la carte : où est le plancher à l'écran, et une copie de l'immeuble qui s'efface. */
function depart(id) {
  if (calme() || ouvert !== id) return null; const r = svg.getBoundingClientRect(), image = svg.cloneNode(true); image.classList.add('fantome', 'fixe'); image.querySelector(`.piece[data-etage=${id}] .planche`).remove();
  return { m: svg.querySelector(`.piece[data-etage=${id}] .planche`).getScreenCTM(), image, x: r.left, y: r.top, w: r.width, h: r.height };
}
/* Au retour d'une carte, son étage est encore ouvert, puis l'immeuble se referme. */
function revenir(id) { svg.classList.add('fixe'); ouvert = null; ouvrir(id); svg.getBoundingClientRect(); requestAnimationFrame(() => { svg.classList.remove('fixe'); setTimeout(() => { if (ouvert === id) ouvrir(null); }, 260); }); }
return { peindre, depart, revenir };
})();
