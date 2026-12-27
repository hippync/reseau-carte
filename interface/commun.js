/* Petits morceaux d'interface partagés. */
const UI = (() => {
const { N, SOURCES, parCouche, ref } = Registre;
const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]).replace(/ ([?!:;»%$])/g, '\u00A0$1').replace(/« /g, '«\u00A0').replace(/(\d) (\d{3})/g, '$1\u00A0$2');
const nb = (n, mot) => `${n} ${mot}${n > 1 ? 's' : ''}`, NET = '<span class="lecteur"> (nouvel onglet)</span>';
const jour = d => { const [a, m, j] = d.split('-').map(Number); return new Intl.DateTimeFormat('fr-CA', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(a, m-1, j)); };
/* La pastille d'une ligne : sa lettre de carte et son numéro, dans sa couleur. */
const pastille = (c, i) => `<span class="b" style="background:${parCouche[c].lignes[i].encre}">${parCouche[c].lettre}${i+1}</span>`, code = k => pastille(k[0], N[k].ligne), lettre = c => `<span class="b ${c}">${parCouche[c].lettre}</span>`;
/* Le pictogramme d'une carte. calme : la personne ne veut pas d'animation. */
const signe = c => `<svg class="signe" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="${parCouche[c].signe}"/></svg>`, calme = () => matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.classList.contains('calme');
/* Met un dessin à jour sans le refaire : ce qui change de couleur le fait en douceur. Un morceau dont la clé (data-cle) change est remplacé. Le style posé par le script reste. */
function accorder(vieux, neuf) {
  const l = [...neuf.children], garde = n => n.name !== 'style';
  l.forEach((n, i) => {
    const v = vieux.children[i]; if (!v) return vieux.append(n); if (v.tagName !== n.tagName || v.dataset.cle !== n.dataset.cle) return v.replaceWith(n);
    for (const a of [...v.attributes].filter(garde)) if (!n.hasAttribute(a.name)) v.removeAttribute(a.name);
    for (const a of [...n.attributes].filter(garde)) if (v.getAttribute(a.name) !== a.value) v.setAttribute(a.name, a.value);
    accorder(v, n);
  });
  while (vieux.children.length > l.length) vieux.lastElementChild.remove();
}
const cles = t => (t || []).map(k => typeof k === 'string' ? SOURCES[k] : k);
function sources(liste, date, note = '') {
  const vues = new Set(), l = liste.filter(s => s && !vues.has(s.url) && vues.add(s.url)); if (!l.length && !note) return '';
  return `<details class="sources"><summary>Sources${l.length ? ` (${l.length})` : ''}. Contenu vérifié le ${jour(date)}</summary>${note ? `<p>${esc(note)}</p>` : ''}${l.length ? `<ul>${l.map(s => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.titre)}${NET}</a><span>${esc(s.organisme)}${s.relue === false ? '. Page que nous n’avons pas pu ouvrir pour la relire.' : ''}</span></li>`).join('')}</ul>` : ''}</details>`;
}
/* Une liste de sujets : la pastille, le nom, et une phrase (la raison du lien, ou la question de la fiche). */
const liste = paires => `<ul class="liste">${paires.map(([k, t]) => `<li><a href="#${ref(k)}">${code(k)}<span><b>${esc(N[k].nom)}${N[k].vide ? ' <small>prévue</small>' : ''}</b>${t || N[k].question ? `<span class="second">${esc(t || N[k].question)}</span>` : ''}</span></a></li>`).join('')}</ul>`;
return { accorder, signe, calme, esc, nb, NET, jour, pastille, code, lettre, cles, sources, liste };
})();
