/* Petits morceaux d'interface partagés par tous les panneaux. */
const UI = (() => {
const { N, GARES, SOURCES, parCouche, ref } = Registre;
const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]).replace(/ ([?!:;»%$])/g, '\u00A0$1').replace(/« /g, '«\u00A0').replace(/(\d) (\d{3})/g, '$1\u00A0$2');
const nb = (n, mot) => `${n} ${mot}${n > 1 ? 's' : ''}`, NET = '<span class="lecteur"> (nouvel onglet)</span>';
const jour = d => { const [a, m, j] = d.split('-').map(Number); return new Intl.DateTimeFormat('fr-CA', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(a, m-1, j)); };
const ic = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const ICONES = {
  oeil: ic('<path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.600 6.500-10 6.500S2 12 2 12z"/><circle cx="12" cy="12" r="2.800"/>'), masque: ic('<path d="M4 4l16 16M9.500 5.800A10 10 0 0112 5.500C18.400 5.500 22 12 22 12a17 17 0 01-3.200 3.900M6 7.600A17 17 0 002 12s3.600 6.500 10 6.500a10 10 0 004-.8"/>'),
  isoler: ic('<path d="M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4"/><circle cx="12" cy="12" r="3.200"/>'), chevron: ic('<path d="M8 5l7 7-7 7"/>'), fermer: ic('<path d="M6 6l12 12M18 6L6 18"/>'), externe: ic('<path d="M9 5H5v14h14v-4M13 4h7v7M20 4l-9 9"/>'), retour: ic('<path d="M19 12H5M11 6l-6 6 6 6"/>'), favori: ic('<path d="M6 3.500h12v17l-6-4.500-6 4.500z"/>')
};
const puces = cs => `<span class="puces" aria-hidden="true">${cs.map(c => `<i class="${c}"></i>`).join('')}</span>`;
const lettre = c => `<span class="b ${c}">${parCouche[c].lettre}</span>`, code = k => `<span class="b ${k[0]}">${parCouche[k[0]].lettre}${N[k].ligne+1}</span>`;
const cles = t => (t || []).map(k => typeof k === 'string' ? SOURCES[k] : k);
function sources(liste, date, note = '') {
  const vues = new Set(), l = liste.filter(s => s && !vues.has(s.url) && vues.add(s.url)); if (!l.length && !note) return '';
  return `<details class="sources"><summary>Sources${l.length ? ` (${l.length})` : ''}. Contenu vérifié le ${jour(date)}</summary>${note ? `<p>${esc(note)}</p>` : ''}${l.length ? `<ul>${l.map(s => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.titre)}${NET}</a><span>${esc(s.organisme)}${s.relue === false ? '. Page que nous n’avons pas pu ouvrir pour la relire.' : ''}</span></li>`).join('')}</ul>` : ''}</details>`;
}
const tag = k => `<a class="tag ${k[0]}" href="#${ref(k)}">${esc(N[k].nom)}</a>`;
const croises = gs => gs.map(i => `<div class="croise"><div>${tag(GARES[i].de)}${tag(GARES[i].vers)}</div><p>${esc(GARES[i].texte)}</p></div>`).join('');
/* Une station dans une liste. « ici » (l'objet, ou true) : on dit pourquoi elle est à cet endroit plutôt que la question. */
const station = (k, ici) => `<li><a href="#${ref(k)}">${code(k)}<span><b>${esc(N[k].nom)}${N[k].vide ? ' <small>prévue</small>' : ''}</b>${N[k].question ? `<span class="second">${esc(ici && Registre.raison(ici, k) || N[k].question)}</span>` : ''}</span></a></li>`;
const stations = (ks, ici) => `<ul class="liste avec-code">${ks.map(k => station(k, ici)).join('')}</ul>`;
return { esc, nb, NET, jour, ICONES, puces, lettre, code, cles, sources, tag, croises, stations };
})();
