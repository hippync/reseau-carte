/* L'accueil : la vue éclatée. Un étage par carte, un bâtiment par étage. Toucher un étage ouvre sa carte. */
const Etages = (() => {
const { COUCHES } = Registre, { P, trait, etage } = Dessin, PAS = 182, HAUT = 84, n = COUCHES.length;
const [g, d, b] = [P(0, 5), P(5, 0), P(5, 5)], M = 14, X = g[0]-M, L = d[0]-g[0]+2*M, Y = -HAUT, H = HAUT+(n-1)*PAS+b[1]+26;
const pilier = ([x, y]) => trait([[x, y], [x, y+(n-1)*PAS]], '#FFFFFF', 1.6, 'stroke-dasharray="2 8" opacity=".55"');
function peindre(boite) {
  boite.style.setProperty('--forme', `${L} / ${H}`);
  boite.innerHTML = `<svg viewBox="${X} ${Y} ${L} ${H}" aria-hidden="true" focusable="false">${[g, d].map(pilier).join('')}${COUCHES.map((C, i) => [C, i]).reverse().map(([C, i]) => `<g class="etage" data-etage="${C.id}" style="--ecart:${((n-1)/2-i)*PAS*.7}px"><g transform="translate(0 ${i*PAS})">${etage(C)}</g></g>`).join('')}</svg>
    <ul>${COUCHES.map((C, i) => `<li style="top:${((d[1]+i*PAS-Y)/H*100).toFixed(2)}%"><a class="${C.id}" href="#${C.cle}" data-etage="${C.id}"><b>${C.nom}</b><span>${UI.esc(C.resume)}</span></a></li>`).join('')}</ul>`;
  /* Survoler l'étage ou son nom : les deux s'allument, les autres étages s'effacent. */
  const viser = e => { const c = e.type === 'pointerout' || e.type === 'focusout' ? null : e.target.closest('[data-etage]')?.dataset.etage; boite.classList.toggle('vise', !!c); boite.querySelectorAll('[data-etage]').forEach(q => q.classList.toggle('ici', q.dataset.etage === c)); };
  for (const t of ['pointerover', 'pointerout', 'focusin', 'focusout']) boite.addEventListener(t, viser);
  boite.querySelector('svg').addEventListener('click', e => { const c = e.target.closest('[data-etage]')?.dataset.etage; if (c) boite.querySelector(`a[data-etage=${c}]`).click(); });
}
return { peindre };
})();
