/* La recherche : sujets, lieux, parcours, couches et sous-catégories, visibles ou non sur la carte. */
const Recherche = (() => {
const { COUCHES, parCouche, N, LIEUX, VIES, ref } = Registre, { esc, nb, puces, lettre, code } = UI, $ = id => document.getElementById(id);
const dialogue = $('recherche'), champ = $('champ'), resultats = $('resultats');
const simple = t => String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[’']/g, ' ').replace(/œ/g, 'oe');
const INDEX = [
  ...Object.values(N).map(s => ({ genre: 0, href: ref(s.k), pastille: code(s.k), titre: s.nom, sous: s.question || `Fiche prévue, ${parCouche[s.c].nom}`, vide: s.vide, t: simple(s.nom), m: simple(s.motsCles || ''), d: simple([s.question, s.definition, ...(s.points || []), s.pourquoi || '', ...Object.values(s.reperes || {}).filter(Boolean), ...(s.complet?.mots || []).map(m => m[0]), parCouche[s.c].lignes[s.ligne].nom, parCouche[s.c].nom].join(' ')) })),
  ...LIEUX.map(l => ({ genre: 1, href: 'lieu-'+l.id, pastille: puces(Registre.ids.filter(c => l.st.some(k => k[0] === c))), titre: l.nom, sous: l.phrase, t: simple(l.nom), m: '', d: simple(l.phrase+' '+l.st.map(k => N[k].nom).join(' ')) })),
  ...Registre.REGIONS.map(r => ({ genre: 1, href: 'region-'+r.id, pastille: '<span class="b neutre">'+r.id+'</span>', titre: r.nom, sous: 'Région du Québec', t: simple(r.nom).replace(/[–-]/g, ' '), m: '', d: 'region quebec' })),
  { genre: 1, href: 'quebec', pastille: '<span class="b neutre">QC</span>', titre: 'Le Québec par région', sous: 'Les 17 régions, avec les vrais chiffres', t: 'quebec regions', m: 'carte province', d: '' },
  ...COUCHES.map(c => ({ genre: 3, href: c.cle, pastille: lettre(c.id), titre: 'Carte '+c.nom, sous: c.resume, t: simple(c.nom+' carte'), m: 'couche liste sujets', d: simple(c.resume) })),
  ...COUCHES.flatMap(c => c.lignes.map((l, i) => ({ genre: 3, href: `${c.cle}-${i+1}`, pastille: `<span class="b ${c.id}">${c.lettre}${i+1}</span>`, titre: l.nom, sous: 'Route de la carte '+c.nom, t: simple(l.nom), m: '', d: simple(c.nom) }))),
  ...Reference.PAGES.map(([h, t, d, m]) => ({ genre: 4, href: h, pastille: '<span class="b neutre">?</span>', titre: t, sous: d, t: simple(t), m, d: simple(d) })),
  ...Glossaire.MOTS.map(m => ({ genre: 5, href: 'mot-'+m.id, pastille: puces(Glossaire.champs(m)), titre: m.mot, sous: m.sens[0].def, t: simple(m.mot), m: '', d: '' })),
  ...VIES.map(v => ({ genre: 2, href: 'vie-'+v.id, pastille: puces([...new Set(v.etapes.map(e => e.station[0]))]), titre: v.titre, sous: v.resume, t: simple(v.titre), m: '', d: simple(v.resume+' '+v.etapes.map(e => e.texte).join(' ')) }))];
function chercher(q) {
  const mots = simple(q).split(/[^a-z0-9]+/).filter(m => m.length > 1 || /\d/.test(m)).map(m => m.length > 4 ? m.replace(/s$/, '') : m); if (!mots.length) return [];
  return INDEX.map(e => { let n = 0; for (const m of mots) { const deb = t => (' '+t).includes(' '+m), p = e.t.startsWith(m) ? 100 : deb(e.t) ? 70 : deb(e.m) ? 45 : deb(e.d) ? 20 : m.length > 3 && (e.t+e.m).includes(m) ? 12 : 0; if (!p) return null; n += p; } return { ...e, n: n-(e.vide ? 15 : 0)-(e.genre === 3 ? 30 : e.genre === 5 ? 35 : 0) }; }).filter(Boolean).sort((a, b) => b.n-a.n).slice(0, 18);
}
const option = e => `<a role="option" aria-selected="false" href="#${e.href}">${e.pastille}<span><b>${esc(e.titre)}</b><span>${esc(e.sous)}</span></span></a>`; let rang = -1;
function majRecherche() {
  const q = champ.value.trim(), r = chercher(q); let html;
  if (!q) html = '<p class="groupe">Pour commencer</p>'+['lieu-maison', 's-info-811', 'l-bail', 'e-prets-et-bourses', 'd-vendeur-itinerant'].map(h => option(INDEX.find(e => e.href === h))).join('');
  else if (!r.length) html = `<p class="vide">Rien pour « ${esc(q)} ». Essayez un mot plus court, comme « loyer », « école » ou « impôt ».</p>`;
  else html = ['Sujets', 'Lieux', 'Parcours', 'Cartes et routes', 'Outils', 'Mots du glossaire'].map((nom, i) => [nom, r.filter(e => e.genre === i)]).filter(([, l]) => l.length).sort((a, b) => b[1][0].n-a[1][0].n).map(([nom, l]) => `<p class="groupe">${nom}</p>${l.map(option).join('')}`).join('');
  /* Une recherche liée à la détresse ou au danger affiche d'abord les numéros à composer. */
  resultats.innerHTML = (/suicid|mourir|me tuer|detresse|crise|urgen|danger|violence|agress|maltrait|911|avc|infarctus/.test(simple(q)) ? '<p class="alerte"><b>En danger maintenant ? Composez le 911.</b> Idées suicidaires : 1 866 APPELLE (277-3553), jour et nuit. Aide psychosociale : 811, option 2.</p>' : '')+html;
  resultats.scrollTop = 0; resultats.querySelectorAll('[role=option]').forEach((o, i) => { o.id = 'opt-'+i; }); $('annonce').textContent = q ? nb(r.length, 'résultat') : ''; choisir(q && r.length ? 0 : -1);
}
function choisir(i) {
  const o = [...resultats.querySelectorAll('[role=option]')]; rang = o.length ? Math.max(-1, Math.min(o.length-1, i)) : -1; o.forEach((e, n) => e.setAttribute('aria-selected', n === rang));
  if (rang >= 0) { champ.setAttribute('aria-activedescendant', o[rang].id); o[rang].scrollIntoView({ block: 'nearest' }); } else champ.removeAttribute('aria-activedescendant');
}
const ouvrirRecherche = () => { if (dialogue.open) return; dialogue.showModal(); champ.value = ''; majRecherche(); champ.focus(); };
champ.addEventListener('input', majRecherche);
champ.addEventListener('keydown', e => { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); choisir(rang+(e.key === 'ArrowDown' ? 1 : -1)); } if (e.key === 'Enter') { e.preventDefault(); resultats.querySelectorAll('[role=option]')[Math.max(0, rang)]?.click(); } });
dialogue.addEventListener('click', e => { if (e.target === dialogue) dialogue.close(); });
return { ouvrir: ouvrirRecherche, dialogue };
})();
