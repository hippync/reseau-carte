/* « Près de moi » : une ville ou un code postal, puis les services autour. Les données et la carte se chargent seulement quand on ouvre cet écran.
   Adresses : #pres-de-moi, et #pres-de-moi/clsc-12345678 (un lieu). Le code postal n'est ni dans l'adresse, ni enregistré : ses trois premiers caractères choisissent le fichier à lire, et le reste se fait dans la page. */
window.PRES = { codes: {} };
const Pres = (() => {
const { ref, N, parCouche } = Registre, { esc, NET, jour, embleme, petit } = UI, { simple } = Recherche, $ = id => document.getElementById(id), ecran = $('pres');
const VERSION = '1', DONNEES = ['donnees/pres/villes.js', 'donnees/pres/sante.js', 'donnees/pres/territoires.js'], SOURCE = 'https://www.donneesquebec.ca/recherche/dataset/fichiers-cartographiques-m02-des-installations-et-etablissements';
const trait = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`, FLECHE = trait('M9 5l7 7-7 7'), LOUPE = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l5 5"/></svg>', CIBLE = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="6"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/></svg>';
/* Les sortes de lieux. Les phrases viennent des fiches du site. */
const SORTES = {
  clsc: { nom: 'CLSC', pluriel: 'CLSC', titre: 'Votre CLSC', couleur: '#2468D8', toit: '#6D9FEF', ombre: '#184C9F', signe: trait(parCouche.S.signe), texte: 'Des soins et des services sociaux de proximité, pour les gens de son territoire.', points: ['Prise de sang, vaccin, pansement ou soutien à la maison.', 'Accueil psychosocial sans rendez-vous.', 'Les services varient d’un CLSC à l’autre.'], fiches: ['S:clsc', 'S:gap'] },
  urgence: { nom: 'Urgence', pluriel: 'Urgences', titre: 'Les urgences les plus proches', couleur: '#B3151F', toit: '#E0636B', ombre: '#7E0C14', signe: trait('M12 4v16M4 12h16M6.300 6.300l11.400 11.400M17.700 6.300L6.300 17.700'), texte: 'Pour une situation grave, physique ou mentale, qui ne peut pas attendre.', points: ['Une vie est en danger : composez le 911.', 'Vous hésitez, sans danger immédiat ? Appelez le 811 avant de partir.', 'Le plus grave passe en premier, pas le premier arrivé.'], apporter: 'La carte d’assurance maladie, la liste des médicaments et des allergies.', fiches: ['S:urgence', 'S:info-811'] },
  jeunesse: { nom: 'Aire ouverte', pluriel: '12 à 25 ans', titre: 'Pour les 12 à 25 ans', couleur: '#0B7A85', toit: '#4FB0B9', ombre: '#07525A', signe: trait('M12 11.500a3.700 3.700 0 1 0 0-7.400 3.700 3.700 0 0 0 0 7.400zM5 20c.4-4 3-6 7-6s6.600 2 7 6'), texte: 'Un lieu gratuit pour les 12 à 25 ans : santé physique, santé mentale, sexualité, soutien.', points: [], fiches: ['S:clsc', 'S:sante-mentale'] } };
/* Une urgence spécialisée. */
const POUR = { enfants: ['Pour les enfants', 'Cette urgence est pour les enfants et les adolescents.'], esprit: ['Santé mentale', 'Cette urgence est pour la santé mentale. Pour une blessure ou une maladie, choisissez une autre urgence.'], coeur: ['Surtout pour le cœur', 'Cet hôpital est spécialisé, surtout pour le cœur. Pour un autre problème, choisissez une autre urgence.'] };
const LOIN = 150;      /* km : au-delà, on ne propose plus d'y aller */
let pret = null, lieux = [], parCle = {}, depart = null, choix = null, montres = new Set(Object.keys(SORTES)), cadre = '';      /* depart : { nom, lon, lat, clsc: [codes], sorte: code|ville|position } */

/* ---------- Charger ---------- */
const script = src => new Promise((ok, non) => { const s = document.createElement('script'); s.src = src+'?v='+VERSION; s.onload = ok; s.onerror = () => { s.remove(); non(new Error(src)); }; document.head.append(s); });
const feuille = href => new Promise(ok => { const l = Object.assign(document.createElement('link'), { rel: 'stylesheet', href, onload: ok, onerror: ok }); document.head.prepend(l); });
const charger = () => pret ||= (async () => {
  await Promise.all(DONNEES.map(script)); lieux = PRES.sante.lieux.map(([id, type, nom, complet, adresse, cp, ville, clsc, lon, lat, pour]) => ({ cle: type+'-'+id, type, nom, complet, adresse, cp, ville, clsc, lon, lat, pour })); parCle = Object.fromEntries(lieux.map(l => [l.cle, l]));
  for (const t of Object.keys(SORTES)) if (!lieux.some(l => l.type === t)) { delete SORTES[t]; montres.delete(t); }
  let ok = false; try { await Promise.all([feuille('pres/maplibre/maplibre-gl.css'), script('pres/maplibre/maplibre-gl.js')]); await script('pres/carte.js'); ok = CartePres.monter($('pres-carte'), SORTES); } catch { /* pas de carte : la liste suffit */ }
  ecran.classList.toggle('sans-carte', !ok); if (ok) CartePres.sur.choisir = l => { location.hash = 'pres-de-moi/'+l.cle; };
})().catch(e => { pret = null; throw e; });

/* ---------- Chercher ---------- */
const km = (a, b) => { const r = Math.PI/180, x = (b.lon-a.lon)*r*Math.cos((a.lat+b.lat)/2*r), y = (b.lat-a.lat)*r; return Math.hypot(x, y)*6371; };
const loin = d => d < .95 ? `${Math.max(1, Math.round(d*10))*100} m` : `${d < 9.950 ? d.toFixed(1).replace('.', ',').replace(',0', '') : Math.round(d)} km`;
const proches = (type, garder = () => true) => lieux.filter(l => l.type === type && garder(l)).map(l => [l, km(depart, l)]).sort((a, b) => a[1]-b[1]);
const duTerritoire = c => PRES.territoires.features.find(f => f.properties.c === c);
const dedans = (p, a) => a.reduce((d, [x, y], i) => { const [u, v] = a[(i || a.length)-1]; return (y > p[1]) !== (v > p[1]) && p[0] < (u-x)*(p[1]-y)/(v-y)+x ? !d : d; }, false);
const territoireDe = p => PRES.territoires.features.find(({ geometry: g }) => (g.type === 'Polygon' ? [g.coordinates] : g.coordinates).some(([bord, ...trous]) => dedans(p, bord) && !trous.some(t => dedans(p, t))))?.properties.c;
const milieu = c => { const p = duTerritoire(c).geometry.coordinates.flat(Infinity), x = p.filter((v, i) => i%2 === 0), y = p.filter((v, i) => i%2); return { lon: (Math.min(...x)+Math.max(...x))/2, lat: (Math.min(...y)+Math.max(...y))/2 }; };
const CODE = /^([ghjk]\d[a-z])\s*-?\s*(\d[a-z]\d)$/i, DEBUT = /^[ghjk]\d?[a-z]?\s?\d?[a-z]?\d?$/i, nomVille = v => v[0]+(v[1] ? ` (${v[1]})` : '');
async function duCode(t) {
  const [, a, b] = CODE.exec(t).map(q => q.toUpperCase()); if (!PRES.codes[a]) await script(`donnees/pres/codes/${a}.js`).catch(() => {});
  const l = PRES.codes[a]?.[b]; if (!l) return null; const nom = a+' '+b; return l.map(([v, c, lon, lat]) => ({ nom, ville: PRES.villes[v][0], lon, lat, clsc: [c], sorte: 'code' }));
}
const propositions = $('pres-propositions'), champ = $('pres-champ'); let tour = 0, gestes = [];
function proposer(l, note = '') {
  gestes = l.map(q => q.faire); propositions.innerHTML = l.map((q, i) => `<li><button type="button" data-prop="${i}">${q.signe || ''}<span><b>${esc(q.nom)}</b><span>${esc(q.sous)}</span></span></button></li>`).join('')+(note ? `<li class="note">${esc(note)}</li>` : ''); propositions.hidden = !l.length && !note; $('annonce').textContent = l.length ? UI.nb(l.length, 'choix').replace('choixs', 'choix') : note;
}
async function chercher() {
  const n = ++tour, t = champ.value.trim(), q = simple(t).trim(); if (!t) return proposer([]); try { await charger(); } catch { return proposer([], 'Ça n’a pas chargé. Vérifiez votre connexion, puis réessayez.'); } if (n !== tour) return;
  if (CODE.test(t)) {
    const l = await duCode(t); if (n !== tour) return; if (!l) return proposer([], 'Ce code postal n’est pas dans le fichier officiel. Vérifiez-le, ou écrivez votre ville.');
    const parVille = [...new Map(l.map(d => [d.ville+d.clsc, d])).values()]; return proposer(parVille.map(d => ({ nom: d.nom, sous: d.ville+(parVille.length > 1 ? ` : si vous habitez ici` : ''), signe: CIBLE, faire: () => partir(d) })), parVille.length > 1 ? 'Ce code postal couvre plusieurs endroits. Choisissez le vôtre.' : '');
  }
  if (q.length < 2) return proposer([]); if (/\d/.test(t) && DEBUT.test(t)) return proposer([], 'Continuez : un code postal a six caractères, comme G1R 4S9.');
  const mots = t => simple(t).replace(/[^a-z0-9]+/g, ' ').trim(), m = mots(t).replace(/\bst\b/g, 'saint').replace(/\bste\b/g, 'sainte'), note = nom => { const s = mots(nom); return s === m ? 3 : s.startsWith(m) ? 2 : (' '+s).includes(' '+m) ? 1 : 0; };
  const villes = PRES.villes.map(v => [v, note(v[0])]).filter(v => v[1]).sort((a, b) => b[1]-a[1] || b[0][5]-a[0][5]).slice(0, 4).map(([v]) => ({ nom: nomVille(v), sous: 'Ville', signe: CIBLE, faire: () => partir({ nom: nomVille(v), lon: v[2], lat: v[3], clsc: v[4], sorte: 'ville' }) }));
  /* Un quartier ou un ancien nom de ville : le territoire de CLSC qui porte ce nom. */
  const pris = new Set(villes.map(v => v.nom)), secteurs = m.length < 3 ? [] : Object.entries(PRES.noms).filter(([, nom]) => note(nom) && !pris.has(nom)).slice(0, villes.length ? 2 : 4).map(([c, nom]) => ({ nom, sous: 'Secteur', signe: CIBLE, faire: () => partir({ nom, ...milieu(c), clsc: [c], sorte: 'secteur' }) }));
  const endroits = m.length < 3 ? [] : lieux.filter(l => note(l.nom) || note(l.complet)).slice(0, villes.length ? 2 : 4).map(l => ({ nom: l.nom, sous: `${SORTES[l.type].nom}, ${l.ville}`, signe: `<i class="embleme" style="--c:${SORTES[l.type].couleur};--t:#fff">${SORTES[l.type].signe}</i>`, faire: () => { fermerListe(); location.hash = 'pres-de-moi/'+l.cle; } }));
  const [r, exact] = m.length < 3 ? [[], true] : Recherche.chercher(t), fiches = (exact || !villes.length ? r : []).filter(e => !e.genre).slice(0, villes.length ? 2 : 4).map(e => ({ nom: e.titre, sous: 'À comprendre : '+e.sous, signe: embleme(e.c), faire: () => { location.hash = e.href; } }));
  const l = [...villes, ...secteurs, ...endroits, ...fiches]; proposer(l, l.length ? '' : 'Rien trouvé. Écrivez une ville du Québec ou un code postal.');
}
const fermerListe = () => { tour++; propositions.hidden = true; };
function partir(d) { depart = d; champ.value = d.nom; champ.blur(); fermerListe(); cadre = ''; if (location.hash === '#pres-de-moi') peindre(); else location.hash = 'pres-de-moi'; $('annonce').textContent = 'Services près '+(d.sorte === 'position' ? 'de vous' : de(d.nom)); }
function situer() {
  const b = $('pres-ici'), dire = t => { $('pres-avis').textContent = t; $('pres-avis').hidden = !t; }; dire(''); if (!navigator.geolocation) return dire('Votre appareil ne donne pas sa position. Écrivez votre code postal.'); b.setAttribute('aria-busy', 'true');
  navigator.geolocation.getCurrentPosition(async ({ coords: c }) => { b.removeAttribute('aria-busy'); await charger(); const t = territoireDe([c.longitude, c.latitude]); if (!t) return dire('Vous semblez être hors du Québec. Écrivez une ville ou un code postal.'); partir({ nom: 'Ma position', lon: c.longitude, lat: c.latitude, clsc: [t], sorte: 'position' }); }, () => { b.removeAttribute('aria-busy'); dire('Votre position n’est pas disponible. Écrivez votre ville ou votre code postal.'); }, { timeout: 12000, maximumAge: 300000 });
}

/* ---------- Peindre ---------- */
const de = nom => /^Les /.test(nom) ? 'des '+nom.slice(4) : /^Le /.test(nom) ? 'du '+nom.slice(3) : (/^[aeiouyéèêîôh](?!\d)/i.test(nom) ? 'd’' : 'de ')+nom;
const adresse = (l, entre) => (l.adresse === l.ville ? '' : esc(l.adresse)+entre)+esc(l.ville);
const ligne = ([l, d]) => `<li><a href="#pres-de-moi/${l.cle}" ${choix === l ? 'aria-current="true"' : ''}><i class="embleme" style="--c:${SORTES[l.type].couleur};--t:#fff">${SORTES[l.type].signe}</i><span><b>${esc(l.nom)}</b><span>${l.pour ? `<strong>${POUR[l.pour][0]}.</strong> ` : ''}${adresse(l, ', ')}</span></span>${depart ? `<em>${loin(d)}</em>` : ''}</a></li>`;
/* Ce qu'on montre autour du départ : [titre, lieux, note]. */
function autour() {
  const un = depart.clsc.length === 1, blocs = [];
  if (montres.has('clsc')) { const miens = un ? proches('clsc', l => l.clsc === depart.clsc[0]).filter((q, i) => !i || q[1] < 60) : []; blocs.push(miens.length ? [miens.length > 1 ? 'Les CLSC de votre territoire' : 'Votre CLSC', miens.slice(0, 3), { position: 'Selon votre position. Avec le code postal, c’est plus sûr.', secteur: 'Selon le nom du secteur. Avec le code postal, c’est plus sûr.' }[depart.sorte] || ''] : ['Les CLSC les plus proches', proches('clsc').slice(0, 3), un ? 'Le fichier officiel ne montre aucun CLSC dans votre territoire. Appelez le 811 pour savoir où aller.' : 'Votre ville a plusieurs territoires. Écrivez votre code postal pour trouver votre CLSC.']); }
  if (montres.has('urgence')) { const u = proches('urgence', l => !l.pour), pres = u.filter(q => q[1] < LOIN); blocs.push([SORTES.urgence.titre, [...pres.slice(0, 2), ...proches('urgence', l => l.pour === 'enfants').filter(q => q[1] < 20).slice(0, 1)], pres.length ? '' : `Le relevé officiel ne montre aucune urgence à moins de ${LOIN} km. Demandez à votre CLSC ou à votre centre de santé.`]); }
  const jeunes = proches('jeunesse')[0]; if (montres.has('jeunesse')) blocs.push([SORTES.jeunesse.titre, jeunes[1] < LOIN ? [jeunes] : [], jeunes[1] < LOIN ? '' : `Aucune Aire ouverte à moins de ${LOIN} km. Demandez à votre CLSC.`]); return blocs;
}
const ACCUEIL = () => `<h2 tabindex="-1">Où aller ?</h2><p>Écrivez votre ville ou votre code postal. Vous verrez votre CLSC et les services les plus proches.</p><p class="second">Votre code postal n’est pas enregistré.</p>`;
function detail(l) {
  const s = SORTES[l.type], d = depart && km(depart, l), rang = (t, v) => `<div><dt>${t}</dt><dd>${v}</dd></div>`;
  return `<div class="haut"><span class="sorte"><i class="embleme" style="--c:${s.couleur};--t:#fff">${s.signe}</i>${s.nom}</span><a class="fermer" href="#pres-de-moi">Fermer</a></div><h2 tabindex="-1">${esc(l.nom)}</h2>${l.complet ? `<p class="second petit">Nom officiel : ${esc(l.complet)}</p>` : ''}${l.pour ? `<p class="prevue">${POUR[l.pour][1]}</p>` : ''}<p>${esc(s.texte)}</p>${s.points.length ? `<ul class="points">${s.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul>` : ''}
  <dl>${rang('Adresse', `${adresse(l, '<br>')} ${esc(l.cp)}`)}${d ? rang('Distance', `Environ ${loin(d)} en ligne droite`) : ''}${s.apporter ? rang('À apporter', esc(s.apporter)) : ''}${rang('Heures', 'Elles ne sont pas dans le fichier officiel. Vérifiez avant de partir.')}</dl>
  <h3>Pour comprendre</h3><ul class="liens">${s.fiches.filter(k => N[k]).map(k => `<li><a href="#${ref(k)}">${esc(N[k].nom)}<span>Lire la fiche</span></a></li>`).join('')}</ul>
  <p class="second petit">Source : <a href="${SOURCE}" target="_blank" rel="noopener">installations de santé, ministère de la Santé${NET}</a>, ${jour(PRES.sante.maj)}.</p>`;
}
function peindre() {
  const blocs = depart ? autour() : [], liste = $('pres-liste'), fiche = $('pres-fiche'); ecran.classList.toggle('choisi', !!choix); ecran.classList.toggle('situe', !!depart);
  liste.innerHTML = depart ? `<h2 tabindex="-1">Près ${esc(depart.sorte === 'position' ? 'de vous' : de(depart.nom))}</h2>${blocs.map(([t, l, n]) => `<h3>${t}</h3><ul class="lieux">${l.map(ligne).join('')}</ul>${n ? `<p class="second petit">${esc(n)}</p>` : ''}`).join('') || '<p>Choisissez au moins une sorte de lieu.</p>'}<p class="second petit">Danger immédiat : <b>911</b>. Un doute sur votre santé : <b>811</b>.</p>` : ACCUEIL();
  fiche.hidden = !choix; fiche.innerHTML = choix ? detail(choix) : ''; fiche.scrollTop = 0; for (const b of $('pres-sortes').children) b.setAttribute('aria-pressed', montres.has(b.dataset.sorte));
  if (typeof CartePres === 'undefined') return; marger();
  const autourDe = blocs.flatMap(b => b[1].map(q => q[0])), tous = lieux.filter(l => montres.has(l.type) || l === choix).sort((a, b) => depart ? km(depart, a)-km(depart, b) : 0), un = depart?.clsc.length === 1;
  CartePres.montrer({ lieux: tous, choisi: choix?.cle, liste: autourDe.map(l => l.cle), zones: un && montres.has('clsc') ? depart.clsc : choix?.type === 'clsc' ? [choix.clsc] : [], depart });
  const vue = choix ? choix.cle : depart ? 'd'+depart.nom+[...montres] : 'q'; if (vue === cadre) return; cadre = vue; if (choix) CartePres.vers(choix.lon, choix.lat); else if (depart) CartePres.cadrer([[depart.lon, depart.lat], ...(petit() ? blocs.map(b => b[1][0]?.[0]).filter(Boolean).slice(0, 2) : autourDe.slice(0, 4)).filter((l, i) => !i || km(depart, l) < 60).map(l => [l.lon, l.lat])]); else CartePres.quebec();
}
function marger() {
  if (typeof CartePres === 'undefined' || !CartePres.prete) return; const r = ecran.getBoundingClientRect(), g = $('pres-gauche').getBoundingClientRect(), f = $('pres-fiche'), v = f.getBoundingClientRect(), gauche = !f.hidden && v.left-r.left < 60, bas = (choix ? f : $('pres-liste')).getBoundingClientRect(), cote = bas.width < r.width*.7;
  CartePres.taille(); CartePres.marger(petit() ? { top: 116, bottom: cote ? 0 : Math.max(0, r.bottom-bas.top), left: 0, right: cote ? bas.width : 0 } : { top: 70, bottom: 0, left: (gauche ? v : g).right-r.left, right: f.hidden || gauche ? 0 : r.right-v.left });
}
/* app.js appelle ceci quand l'adresse est #pres-de-moi. Rend le titre de l'écran. */
function montrer(cle) {
  choix = null; if (!lieux.length) { $('pres-liste').innerHTML = ACCUEIL(); ecran.classList.add('charge'); }
  charger().then(() => { ecran.classList.remove('charge'); if (ecran.hidden) return; choix = parCle[cle] || null; if (choix) montres.add(choix.type); if (!$('pres-sortes').children.length) $('pres-sortes').innerHTML = Object.entries(SORTES).map(([t, s]) => `<button type="button" data-sorte="${t}" style="--c:${s.couleur}" aria-pressed="true"><i>${s.signe}</i>${s.pluriel}</button>`).join('');
    peindre(); document.title = (choix ? choix.nom : 'Près de moi')+' · La municipalité'; if (choix) $('pres-fiche').querySelector('h2').focus({ preventScroll: true }); }, () => { ecran.classList.remove('charge'); $('pres-liste').innerHTML = '<h2 tabindex="-1">Ça n’a pas chargé</h2><p>Vérifiez votre connexion, puis réessayez.</p><button type="button" class="bouton" data-pres="recharger">Réessayer</button>'; });
  return $('pres-liste').querySelector('h2');
}
champ.addEventListener('input', chercher); champ.addEventListener('focus', () => { champ.select(); charger().catch(() => {}); });
$('pres-form').addEventListener('submit', async e => { e.preventDefault(); await chercher(); gestes[0]?.(); });
ecran.addEventListener('click', e => { const b = e.target.closest('button'); if (!e.target.closest('#pres-form')) fermerListe(); if (!b) return; const d = b.dataset;
  if (d.prop) gestes[d.prop](); else if (d.sorte) { montres[montres.has(d.sorte) ? 'delete' : 'add'](d.sorte); if (choix && !montres.has(choix.type)) location.hash = 'pres-de-moi'; else peindre(); } else if (d.pres === 'ici') situer(); else if (d.pres === 'quebec') { cadre = ''; CartePres.quebec(); } else if (d.pres === 'recharger') montrer(); else if (d.zoomer) CartePres.zoomer(+d.zoomer); });
ecran.addEventListener('keydown', e => { if (e.key !== 'Escape') return; if (!propositions.hidden) fermerListe(); else if (choix) location.hash = 'pres-de-moi'; });
addEventListener('resize', () => { if (!ecran.hidden) marger(); });
$('pres-loupe').innerHTML = LOUPE; $('pres-ici').insertAdjacentHTML('afterbegin', CIBLE);
return { montrer };
})();
