/* L'état des couches, à un seul endroit. Tout changement passe par ici, est mémorisé dans le navigateur, puis annoncé
   aux abonnés (carte, panneau, légende). Isoler ne touche pas aux réglages : rétablir les retrouve tels quels. */
const Calques = (() => {
const { ids, parCouche, N } = Registre, CLE = 'municipalite-calques', CLE_FAV = 'municipalite-favoris', FILTRES = ['tout', 'pretes', 'favoris'];
const lire = (cle, d) => { try { return JSON.parse(localStorage.getItem(cle)) ?? d; } catch { return d; } }, ecrire = (cle, v) => { try { localStorage.setItem(cle, JSON.stringify(v)); } catch { /* navigation privée */ } };
const garde = lire(CLE, {}) || {}, vu = garde.couches || {};
const etat = { isole: null, indicateur: ids.includes(garde.indicateur) ? garde.indicateur : ids[0], mode: garde.mode === 'eclate' ? 'eclate' : 'marqueurs', etiquettes: garde.etiquettes !== false, volet: garde.volet !== false,
  couches: Object.fromEntries(ids.map(c => { const g = vu[c] || {}, n = parCouche[c].lignes.length; return [c, { visible: g.visible !== false, ouverte: !!g.ouverte, opacite: g.opacite >= .2 && g.opacite <= 1 ? g.opacite : 1, filtre: FILTRES.includes(g.filtre) ? g.filtre : 'tout', cachees: Array.isArray(g.cachees) ? g.cachees.filter(i => i >= 0 && i < n) : [] }]; })) };
if (ids.includes(garde.isole)) etat.isole = garde.isole;
let favoris = lire(CLE_FAV, []); favoris = Array.isArray(favoris) ? favoris.filter(k => Object.hasOwn(N, k)) : [];
const abonnes = []; let attente = 0;
const annoncer = quoi => { clearTimeout(attente); attente = setTimeout(() => ecrire(CLE, etat), 120); abonnes.forEach(f => f(quoi)); };
addEventListener('pagehide', () => ecrire(CLE, etat));

const allumee = c => etat.isole ? etat.isole === c : etat.couches[c].visible;
const passe = k => { const s = N[k], q = etat.couches[s.c]; return !q.cachees.includes(s.ligne) && (q.filtre === 'tout' || (q.filtre === 'pretes' ? !s.vide : favoris.includes(k))); };
const visible = k => allumee(k[0]) && passe(k);
return {
  etat, visible, passe, allumee, sur: f => abonnes.push(f),
  allumees: () => ids.filter(allumee),
  /* La couche qui colore les régions : celle qu'on a choisie si elle est visible, sinon la première visible. */
  indicateur: () => allumee(etat.indicateur) ? etat.indicateur : ids.find(allumee) || null,
  presentes: l => ids.filter(c => l.st.some(k => k[0] === c && visible(k))),
  stations: l => l.st.filter(visible),
  regler(c, champ, v) { etat.couches[c][champ] = v; annoncer(champ); },
  basculer(c) { if (etat.isole) { const i = etat.isole; etat.isole = null; ids.forEach(q => { etat.couches[q].visible = q === i || q === c; }); if (c === i) etat.couches[c].visible = false; } else etat.couches[c].visible = !etat.couches[c].visible; annoncer('visible'); },
  montrer(k) { const s = N[k], q = etat.couches[s.c]; if (etat.isole && etat.isole !== s.c) etat.isole = null; q.visible = true; q.cachees = q.cachees.filter(i => i !== s.ligne); if (!passe(k)) q.filtre = 'tout'; annoncer('visible'); },
  ligne(c, i) { const q = etat.couches[c]; q.cachees = q.cachees.includes(i) ? q.cachees.filter(j => j !== i) : [...q.cachees, i]; annoncer('visible'); },
  isoler(c) { etat.isole = etat.isole === c ? null : c; annoncer('visible'); },
  toutes(v) { etat.isole = null; ids.forEach(c => { etat.couches[c].visible = v; }); annoncer('visible'); },
  retablir() { etat.isole = null; ids.forEach(c => Object.assign(etat.couches[c], { visible: true, opacite: 1, filtre: 'tout', cachees: [] })); annoncer('visible'); },
  affichage(champ, v) { etat[champ] = v; annoncer(champ); },
  modifie: () => !!etat.isole || ids.some(c => { const q = etat.couches[c]; return !q.visible || q.opacite < 1 || q.filtre !== 'tout' || q.cachees.length; }),
  get favoris() { return favoris; }, estFavori: k => favoris.includes(k),
  favori(k) { favoris = favoris.includes(k) ? favoris.filter(q => q !== k) : [...favoris, k]; ecrire(CLE_FAV, favoris); annoncer('favoris'); }
};
})();
