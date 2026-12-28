/* « Près de moi » : une ville ou un code postal, puis les services autour. Les données et la carte se chargent seulement quand on ouvre cet écran.
   Adresses : #pres-de-moi (la santé), #pres-de-moi/education, et #pres-de-moi/clsc-12345678 (un lieu). Le code postal n'est ni dans l'adresse, ni enregistré : ses trois premiers caractères choisissent le fichier à lire, et le reste se fait dans la page. */
window.PRES = { codes: {} };
const Pres = (() => {
const { ref, N, parCouche } = Registre, { esc, NET, jour, embleme, petit } = UI, { simple } = Recherche, $ = id => document.getElementById(id), ecran = $('pres');
const VERSION = '3', DQ = 'https://www.donneesquebec.ca/recherche/dataset/';
/* Deux thèmes, jamais mélangés sur la carte. teinte : la zone et son bord. */
const THEMES = {
  sante: { c: 'S', adresse: '#pres-de-moi', fichiers: ['sante'], teinte: ['#2468D8', '#1A54B5'], source: ['installations de santé, ministère de la Santé', DQ+'fichiers-cartographiques-m02-des-installations-et-etablissements'], accueil: 'Vous verrez votre CLSC et les services les plus proches.' },
  education: { c: 'E', adresse: '#pres-de-moi/education', fichiers: ['centres', 'ecoles'], teinte: ['#F2B705', '#8A6500', .1], source: ['établissements d’enseignement, ministère de l’Éducation', DQ+'localisation-des-etablissements-d-enseignement-du-reseau-scolaire-au-quebec'], accueil: 'Vous verrez votre centre de services scolaire et les écoles les plus proches.' } };
const trait = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`, FLECHE = trait('M9 5l7 7-7 7'), LOUPE = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l5 5"/></svg>', CIBLE = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="6"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/></svg>';
/* Les sortes de lieux, une par pastille. Les phrases viennent des fiches du site. */
const SORTES = {
  clsc: { theme: 'sante', nom: 'CLSC', pluriel: 'CLSC', titre: 'Votre CLSC', couleur: '#2468D8', toit: '#6D9FEF', ombre: '#184C9F', signe: trait(parCouche.S.signe), texte: 'Des soins et des services sociaux de proximité, pour les gens de son territoire.', points: ['Prise de sang, vaccin, pansement ou soutien à la maison.', 'Accueil psychosocial sans rendez-vous.', 'Les services varient d’un CLSC à l’autre.'], fiches: ['S:clsc', 'S:gap'] },
  urgence: { theme: 'sante', nom: 'Urgence', pluriel: 'Urgences', titre: 'Les urgences les plus proches', couleur: '#B3151F', toit: '#E0636B', ombre: '#7E0C14', signe: trait('M12 4v16M4 12h16M6.300 6.300l11.400 11.400M17.700 6.300L6.300 17.700'), texte: 'Pour une situation grave, physique ou mentale, qui ne peut pas attendre.', points: ['Une vie est en danger : composez le 911.', 'Vous hésitez, sans danger immédiat ? Appelez le 811 avant de partir.', 'Le plus grave passe en premier, pas le premier arrivé.'], apporter: 'La carte d’assurance maladie, la liste des médicaments et des allergies.', fiches: ['S:urgence', 'S:info-811'] },
  jeunesse: { theme: 'sante', nom: 'Aire ouverte', pluriel: '12 à 25 ans', titre: 'Pour les 12 à 25 ans', couleur: '#0B7A85', toit: '#4FB0B9', ombre: '#07525A', signe: trait('M12 11.500a3.700 3.700 0 1 0 0-7.400 3.700 3.700 0 0 0 0 7.400zM5 20c.4-4 3-6 7-6s6.600 2 7 6'), texte: 'Un lieu gratuit pour les 12 à 25 ans : santé physique, santé mentale, sexualité, soutien.', points: [], fiches: ['S:clsc', 'S:sante-mentale'] },
  primaire: { theme: 'education', pluriel: 'Primaire', couleur: '#F2B705', sur: '#241330', toit: '#FBD75E', ombre: '#B98500', signe: trait('M4 20l1.200-4.800L16 4.400l3.600 3.600L8.800 18.800zM13.500 7l3.600 3.600') },
  secondaire: { theme: 'education', pluriel: 'Secondaire', couleur: '#B8480F', toit: '#E58A56', ombre: '#7E2F07', signe: trait('M12 6.500C9.500 4.800 6.500 4.500 3.500 5v13c3-.5 6-.2 8.500 1.500 2.500-1.700 5.500-2 8.500-1.500V5c-3-.5-6-.2-8.500 1.500zM12 6.500v13') },
  superieur: { theme: 'education', pluriel: 'Cégep, université', couleur: '#0B7A85', toit: '#4FB0B9', ombre: '#07525A', signe: trait(parCouche.E.signe) },
  metier: { theme: 'education', pluriel: 'Métiers, adultes', couleur: '#6B4BA3', toit: '#A58BD0', ombre: '#482E77', signe: trait('M14.500 6.500a4 4 0 0 1 5-1.500l-2.700 2.700 1.500 1.500L21 6.500a4.200 4.200 0 0 1-5.600 5.100L8 19a2.100 2.100 0 0 1-3-3l7.400-7.400a4 4 0 0 1 2.100-2.100z') } };
/* Une sorte réunit parfois plusieurs genres d'écoles : chacun a son texte. */
const PRIMAIRE = { nom: 'École primaire', texte: 'De la maternelle à la 6e année.', points: ['À l’école publique, les cours sont gratuits.', 'L’école est obligatoire dès le début de l’année scolaire des 6 ans.'], apporter: 'Pour l’inscription, en général : le certificat de naissance et une preuve de résidence.', fiches: ['E:primaire', 'E:choisir-son-ecole'] };
const GENRES = { primaire: PRIMAIRE, maternelle: { ...PRIMAIRE, nom: 'Maternelle', texte: 'Cette adresse offre la maternelle seulement.', points: ['La maternelle n’est pas obligatoire.'], fiches: ['E:maternelle-4-ans', 'E:maternelle-5-ans'] },
  secondaire: { nom: 'École secondaire', texte: 'Cinq années, après le primaire.', points: ['À l’école publique, les cours sont gratuits.', 'Certaines écoles offrent seulement une partie des cinq années. Demandez-le.'], fiches: ['E:secondaire', 'E:choisir-son-ecole'] },
  cegep: { nom: 'Cégep', texte: 'Des études après le secondaire, pour apprendre un métier ou aller à l’université.', points: ['Demande avant le 1er mars pour l’automne.', 'Demande avant le 1er novembre pour l’hiver.'], fiches: ['E:cegep', 'E:prets-et-bourses'] },
  college: { nom: 'Collège privé', texte: 'Des études après le secondaire, dans un établissement privé.', points: ['Il fixe ses frais et ses dates. Demandez le total par écrit.'], fiches: ['E:cegep', 'E:prets-et-bourses'] },
  specialisee: { nom: 'École spécialisée', texte: 'Des études après le secondaire, dans un domaine précis.', points: ['Elle fixe ses conditions d’admission. Demandez-les tôt.'], fiches: ['E:cegep', 'E:prets-et-bourses'] },
  universite: { nom: 'Université', texte: 'Des études après le cégep : baccalauréat, maîtrise, doctorat.', points: ['La demande se fait directement à l’université.', 'Une université peut avoir d’autres adresses.'], fiches: ['E:universite', 'E:frais-de-scolarite', 'E:prets-et-bourses'] },
  fp: { nom: 'Formation professionnelle', texte: 'Pour apprendre un métier et obtenir un diplôme d’études professionnelles (DEP).', points: ['Il faut en général avoir réussi la 3e ou la 4e secondaire.', 'Les cours peuvent se donner à une autre adresse. Appelez avant de partir.'], fiches: ['E:formation-professionnelle', 'E:formation-continue'] },
  adultes: { nom: 'Éducation des adultes', texte: 'Pour finir son secondaire ou mieux lire et écrire, à l’âge adulte.', points: ['Les cours prévus sont gratuits pour les résidents du Québec.', 'Les cours peuvent se donner à une autre adresse. Appelez avant de partir.'], fiches: ['E:formation-continue', 'E:litteratie'] } };
const infos = l => ({ ...SORTES[l.type], ...GENRES[l.genre] }), pastille = t => `<i class="embleme" style="--c:${SORTES[t].couleur};--t:${SORTES[t].sur || '#fff'}">${SORTES[t].signe}</i>`;
/* Une urgence spécialisée. */
const POUR = { enfants: ['Pour les enfants', 'Cette urgence est pour les enfants et les adolescents.'], esprit: ['Santé mentale', 'Cette urgence est pour la santé mentale. Pour une blessure ou une maladie, choisissez une autre urgence.'], coeur: ['Surtout pour le cœur', 'Cet hôpital est spécialisé, surtout pour le cœur. Pour un autre problème, choisissez une autre urgence.'] };
const LOIN = 150;      /* km : au-delà, on ne propose plus d'y aller */
let theme = 'sante', carte = null, ouverts = new Set(), lieux = [], parCle = {}, depart = null, choix = null, montres = new Set(Object.keys(SORTES)), cadre = '';      /* depart : { nom, lon, lat, clsc: [codes], css: [centres de services scolaires], ville, sorte: code|ville|secteur|position } */

/* ---------- Charger ---------- */
const script = src => new Promise((ok, non) => { const s = document.createElement('script'); s.src = src+'?v='+VERSION; s.onload = ok; s.onerror = () => { s.remove(); non(new Error(src)); }; document.head.append(s); });
const feuille = href => new Promise(ok => { const l = Object.assign(document.createElement('link'), { rel: 'stylesheet', href, onload: ok, onerror: ok }); document.head.prepend(l); });
const promis = {}, une = f => promis[f] ||= script(`donnees/pres/${f}.js`).catch(e => { delete promis[f]; throw e; });
const LIRE = {
  sante: ([id, type, nom, complet, adresse, cp, ville, clsc, lon, lat, pour]) => ({ cle: type+'-'+id, type, genre: type, nom, complet, adresse, cp, ville, clsc, lon, lat, pour, marques: '' }),
  education: ([id, type, genre, nom, adresse, cp, ville, css, lon, lat, marques = '', tel = '', site = '', pavillon = '']) => ({ cle: type+'-'+id, type, genre, nom, adresse, cp, ville, css, lon, lat, marques, tel, site, pavillon }) };
async function charger(t = theme) {
  await Promise.all(['villes', 'territoires', ...THEMES[t].fichiers].map(une));
  if (!THEMES[t].pret) { THEMES[t].pret = true; const l = PRES[t].lieux.map(LIRE[t]); lieux.push(...l); for (const q of l) parCle[q.cle] = q; }
  await (carte ||= ouvrirCarte());
}
async function ouvrirCarte() {
  let ok = false; try { await Promise.all([feuille('pres/maplibre/maplibre-gl.css'), script('pres/maplibre/maplibre-gl.js')]); await script('pres/carte.js'); await Ville.vol(); ok = CartePres.monter($('pres-carte'), SORTES); } catch { /* pas de carte : la liste suffit */ }
  ecran.classList.toggle('sans-carte', !ok); if (ok) CartePres.sur.choisir = l => { location.hash = 'pres-de-moi/'+l.cle; };
}

/* ---------- Chercher ---------- */
const km = (a, b) => { const r = Math.PI/180, x = (b.lon-a.lon)*r*Math.cos((a.lat+b.lat)/2*r), y = (b.lat-a.lat)*r; return Math.hypot(x, y)*6371; };
const loin = d => d < .95 ? `${Math.max(1, Math.round(d*10))*100} m` : `${d < 9.950 ? d.toFixed(1).replace('.', ',').replace(',0', '') : Math.round(d)} km`;
const proches = (type, garder = () => true) => lieux.filter(l => l.type === type && garder(l)).map(l => [l, km(depart, l)]).sort((a, b) => a[1]-b[1]);
const duTerritoire = c => PRES.territoires.features.find(f => f.properties.c === c);
const dedans = (p, a) => a.reduce((d, [x, y], i) => { const [u, v] = a[(i || a.length)-1]; return (y > p[1]) !== (v > p[1]) && p[0] < (u-x)*(p[1]-y)/(v-y)+x ? !d : d; }, false);
const zoneDe = (traces, p) => traces.features.find(({ geometry: g }) => (g.type === 'Polygon' ? [g.coordinates] : g.coordinates).some(([bord, ...trous]) => dedans(p, bord) && !trous.some(t => dedans(p, t))))?.properties.c;
const milieu = c => { const p = duTerritoire(c).geometry.coordinates.flat(Infinity), x = p.filter((v, i) => i%2 === 0), y = p.filter((v, i) => i%2); return { lon: (Math.min(...x)+Math.max(...x))/2, lat: (Math.min(...y)+Math.max(...y))/2 }; };
const territoireDe = p => zoneDe(PRES.territoires, p), centresDe = d => d.css ||= [zoneDe(PRES.tracesCentres, [d.lon, d.lat])].filter(Boolean);
const CODE = /^([ghjk]\d[a-z])\s*-?\s*(\d[a-z]\d)$/i, DEBUT = /^[ghjk]\d?[a-z]?\s?\d?[a-z]?\d?$/i, nomVille = v => v[0]+(v[1] ? ` (${v[1]})` : '');
async function duCode(t) {
  const [, a, b] = CODE.exec(t).map(q => q.toUpperCase()); if (!PRES.codes[a]) await script(`donnees/pres/codes/${a}.js`).catch(() => {});
  const l = PRES.codes[a]?.[b]; if (!l) return null; const nom = a+' '+b; return l.map(([v, c, lon, lat, s]) => ({ nom, ville: PRES.villes[v][0], lon, lat, clsc: [c], css: [s], sorte: 'code' }));
}
const propositions = $('pres-propositions'), champ = $('pres-champ'); let tour = 0, gestes = [];
function proposer(l, note = '') {
  gestes = l.map(q => q.faire); propositions.innerHTML = l.map((q, i) => `<li><button type="button" data-prop="${i}">${q.signe || ''}<span><b>${esc(q.nom)}</b><span>${esc(q.sous)}</span></span></button></li>`).join('')+(note ? `<li class="note">${esc(note)}</li>` : ''); propositions.hidden = !l.length && !note; $('annonce').textContent = l.length ? UI.nb(l.length, 'choix').replace('choixs', 'choix') : note;
}
/* Rend vrai si le premier choix est sûr : un seul endroit pour ce code postal, ou une seule ville de ce nom. */
async function chercher() {
  const n = ++tour, t = champ.value.trim(), q = simple(t).trim(); if (!t) return proposer([]); try { await charger(); } catch { return proposer([], 'Ça n’a pas chargé. Vérifiez votre connexion, puis réessayez.'); } if (n !== tour) return;
  if (CODE.test(t)) {
    const l = await duCode(t); if (n !== tour) return; if (!l) return proposer([], 'Ce code postal n’est pas dans le fichier officiel. Vérifiez-le, ou écrivez votre ville.');
    const parVille = [...new Map(l.map(d => [d.ville+d.clsc+d.css, d])).values()]; proposer(parVille.map(d => ({ nom: d.nom, sous: d.ville+(parVille.length > 1 ? ` : si vous habitez ici` : ''), signe: CIBLE, faire: () => partir(d) })), parVille.length > 1 ? 'Ce code postal couvre plusieurs endroits. Choisissez le vôtre.' : ''); return parVille.length === 1;
  }
  if (q.length < 2) return proposer([]); if (/\d/.test(t) && DEBUT.test(t)) return proposer([], 'Continuez : un code postal a six caractères, comme G1R 4S9.');
  const mots = t => simple(t).replace(/[^a-z0-9]+/g, ' ').trim(), m = mots(t).replace(/\bst\b/g, 'saint').replace(/\bste\b/g, 'sainte'), note = nom => { const s = mots(nom); return s === m ? 3 : s.startsWith(m) ? 2 : (' '+s).includes(' '+m) ? 1 : 0; };
  const villes = PRES.villes.map(v => [v, note(v[0])]).filter(v => v[1]).sort((a, b) => b[1]-a[1] || b[0][5]-a[0][5]).slice(0, 4).map(([v]) => ({ nom: nomVille(v), sous: 'Ville', signe: CIBLE, faire: () => partir({ nom: nomVille(v), lon: v[2], lat: v[3], clsc: v[4], css: v[6], ville: v[0], sorte: 'ville' }) }));
  /* Un quartier ou un ancien nom de ville : le territoire de CLSC qui porte ce nom. */
  const pris = new Set(villes.map(v => v.nom)), secteurs = m.length < 3 ? [] : Object.entries(PRES.noms).filter(([, nom]) => note(nom) && !pris.has(nom)).slice(0, villes.length ? 2 : 4).map(([c, nom]) => ({ nom, sous: 'Secteur', signe: CIBLE, faire: () => partir({ nom, ...milieu(c), clsc: [c], sorte: 'secteur' }) }));
  const endroits = m.length < 3 ? [] : lieux.map(l => [l, Math.max(note(l.nom), note(l.complet || ''))]).filter(q => q[1]).sort((a, b) => b[1]-a[1] || (SORTES[b[0].type].theme === theme)-(SORTES[a[0].type].theme === theme) || (depart ? km(depart, a[0])-km(depart, b[0]) : 0)).filter(([l], i, tous) => tous.findIndex(([p]) => p.nom === l.nom && p.type === l.type && p.ville === l.ville) === i).slice(0, villes.length ? 2 : 4).map(([l]) => ({ nom: l.nom, sous: `${infos(l).nom}, ${l.ville}`, signe: pastille(l.type), faire: () => { fermerListe(); location.hash = 'pres-de-moi/'+l.cle; } }));
  const [r, exact] = m.length < 3 ? [[], true] : Recherche.chercher(t), fiches = (exact || !villes.length ? r : []).filter(e => !e.genre).slice(0, villes.length ? 2 : 4).map(e => ({ nom: e.titre, sous: 'À comprendre : '+e.sous, signe: embleme(e.c), faire: () => { location.hash = e.href; } }));
  const l = [...villes, ...secteurs, ...endroits, ...fiches]; proposer(l, l.length ? '' : 'Rien trouvé. Écrivez une ville du Québec ou un code postal.');
  /* On cherche aussi une école depuis la santé, et l'inverse : l'autre thème se charge à ce moment-là. */
  const autre = m.length > 2 && Object.keys(THEMES).find(t => !THEMES[t].pret); if (autre) charger(autre).then(() => { if (n === tour && !propositions.hidden) chercher(); }, () => {}); return l.length === 1 || PRES.villes.filter(v => note(v[0]) === 3).length === 1;
}
const fermerListe = () => { tour++; propositions.hidden = true; };
function partir(d) { depart = d; champ.value = d.nom; champ.blur(); fermerListe(); cadre = ''; if (location.hash === THEMES[theme].adresse) peindre(); else location.hash = THEMES[theme].adresse; $('annonce').textContent = 'Services près '+(d.sorte === 'position' ? 'de vous' : de(d.nom)); }
function situer() {
  const b = $('pres-ici'), dire = t => { $('pres-avis').textContent = t; $('pres-avis').hidden = !t; }; dire(''); if (!navigator.geolocation) return dire('Votre appareil ne donne pas sa position. Écrivez votre code postal.'); b.setAttribute('aria-busy', 'true');
  navigator.geolocation.getCurrentPosition(async ({ coords: c }) => { b.removeAttribute('aria-busy'); await charger(); const t = territoireDe([c.longitude, c.latitude]); if (!t) return dire('Vous semblez être hors du Québec. Écrivez une ville ou un code postal.'); partir({ nom: 'Ma position', lon: c.longitude, lat: c.latitude, clsc: [t], sorte: 'position' }); }, () => { b.removeAttribute('aria-busy'); dire('Votre position n’est pas disponible. Écrivez votre ville ou votre code postal.'); }, { timeout: 12000, maximumAge: 300000 });
}

/* ---------- Peindre ---------- */
const de = nom => /^Les /.test(nom) ? 'des '+nom.slice(4) : /^Le /.test(nom) ? 'du '+nom.slice(3) : (/^[aeiouyéèêîôh](?!\d)/i.test(nom) ? 'd’' : 'de ')+nom;
const adresse = (l, entre) => (!l.adresse || l.adresse === l.ville ? '' : esc(l.adresse)+entre)+esc(l.ville);
const ETIQUETTES = l => [l.pour && POUR[l.pour][0], l.genre === 'maternelle' && 'Maternelle seulement', l.marques.includes('p') && 'Privée', l.marques.includes('a') && 'En anglais', l.marques.includes('c') && 'Communauté autochtone'].filter(Boolean);
const ligne = ([l, d]) => { const e = ETIQUETTES(l).join(', '); return `<li><a href="#pres-de-moi/${l.cle}" ${choix === l ? 'aria-current="true"' : ''}>${pastille(l.type)}<span><b>${esc(l.nom)}</b><span>${e ? `<strong>${e}.</strong> ` : ''}${adresse(l, ', ')}</span></span><em>${loin(d)}</em></a></li>`; };
const SUR = { position: 'Selon votre position. Avec le code postal, c’est plus sûr.', secteur: 'Selon le nom du secteur. Avec le code postal, c’est plus sûr.' };
/* Ce qu'on montre autour du départ : { titre, lieux, note, plus: [titre, lieux], html }. */
const AUTOUR = {
  sante() {
    const un = depart.clsc.length === 1, blocs = [];
    if (montres.has('clsc')) { const miens = un ? proches('clsc', l => l.clsc === depart.clsc[0]).filter((q, i) => !i || q[1] < 60) : []; blocs.push(miens.length ? { titre: miens.length > 1 ? 'Les CLSC de votre territoire' : 'Votre CLSC', lieux: miens.slice(0, 3), note: SUR[depart.sorte] } : { titre: 'Les CLSC les plus proches', lieux: proches('clsc').slice(0, 3), note: un ? 'Le fichier officiel ne montre aucun CLSC dans votre territoire. Appelez le 811 pour savoir où aller.' : 'Votre ville a plusieurs territoires. Écrivez votre code postal pour trouver votre CLSC.' }); }
    if (montres.has('urgence')) { const u = proches('urgence', l => !l.pour), pres = u.filter(q => q[1] < LOIN); blocs.push({ titre: SORTES.urgence.titre, lieux: [...pres.slice(0, 2), ...proches('urgence', l => l.pour === 'enfants').filter(q => q[1] < 20).slice(0, 1)], note: pres.length ? '' : `Le relevé officiel ne montre aucune urgence à moins de ${LOIN} km. Demandez à votre CLSC ou à votre centre de santé.` }); }
    const jeunes = proches('jeunesse')[0]; if (montres.has('jeunesse')) blocs.push({ titre: SORTES.jeunesse.titre, lieux: jeunes[1] < LOIN ? [jeunes] : [], note: jeunes[1] < LOIN ? '' : `Aucune Aire ouverte à moins de ${LOIN} km. Demandez à votre CLSC.` }); return blocs;
  },
  /* Le centre de services scolaire d'abord : c'est lui qui donne l'école d'une adresse. Les écoles montrées sont celles de ce centre. */
  education() {
    const css = centresDe(depart), un = css.length === 1, blocs = [], chez = l => l.marques.includes('c') && l.ville === depart.ville, publique = l => !l.marques && css.includes(l.css) || chez(l);
    const tri = (type, garder, max, n) => proches(type, garder).filter((q, i, l) => q[1] < max && l.findIndex(p => p[0].nom === q[0].nom && p[0].css === q[0].css) === i).slice(0, n), rien = (l, quoi) => l.length ? '' : `${quoi} à moins de ${LOIN} km.`;
    if (montres.has('primaire') || montres.has('secondaire')) blocs.push({ titre: un ? (/^Commission/.test(PRES.centres[css[0]][0]) ? 'Votre commission scolaire' : 'Votre centre de services scolaire') : 'Les centres de services scolaires de votre ville', lieux: [], html: css.map(c => centre(c, un)).join(''), note: un ? SUR[depart.sorte] : 'Écrivez votre code postal pour trouver le vôtre.' });
    for (const [type, titre] of [['primaire', 'Écoles primaires publiques'], ['secondaire', 'Écoles secondaires publiques']]) if (montres.has(type)) { const l = tri(type, publique, LOIN, 2); blocs.push({ titre: titre+', les plus proches', lieux: l, note: rien(l, 'Aucune école publique dans ce centre'), plus: ['En anglais ou privées', [...tri(type, q => q.marques === 'a', 60, 2), ...tri(type, q => q.marques.includes('p'), 60, 2)]] }); }
    if (montres.has('superieur')) { const l = [...tri('superieur', q => q.genre === 'cegep' && !q.marques, LOIN, 2), ...tri('superieur', q => q.genre === 'universite' && !q.marques && /^Université/.test(q.nom), LOIN, 1)]; blocs.push({ titre: 'Cégeps et université les plus proches', lieux: l, note: rien(l, 'Aucun cégep'), plus: ['En anglais, privés ou spécialisés', [...tri('superieur', q => q.marques === 'a', 60, 2), ...tri('superieur', q => q.genre === 'college', 60, 2), ...tri('superieur', q => !q.marques && (q.genre === 'specialisee' || q.genre === 'universite' && !/^Université/.test(q.nom)), 60, 1)]] }); }
    if (montres.has('metier')) { const l = ['fp', 'adultes'].flatMap(g => tri('metier', q => q.genre === g && (!q.marques || chez(q)), LOIN, 1)); blocs.push({ titre: 'Apprendre un métier, finir son secondaire', lieux: l, note: rien(l, 'Aucun centre'), plus: ['En anglais ou privés', [...['fp', 'adultes'].flatMap(g => tri('metier', q => q.genre === g && q.marques === 'a', 60, 1)), ...tri('metier', q => q.marques.includes('p'), 60, 1)]] }); }
    return blocs;
  } };
const lien = (href, t) => `<a href="${esc(href)}" target="_blank" rel="noopener">${t}${NET}</a>`;
const centre = (c, un) => { const [nom, site, tel] = PRES.centres[c]; return `<div class="centre"><b>${esc(nom)}</b>${un ? '<p>Il vous dit quelle école publique va avec votre adresse. Ce n’est pas toujours la plus proche.</p>' : ''}<p>Téléphone : ${esc(tel)}${site ? `<br>${lien(site, 'Site du centre')}` : ''}</p></div>`; };
const plus = ([titre, l], i) => l.length ? `<details data-plus="${theme+i}" ${ouverts.has(theme+i) ? 'open' : ''}><summary>${titre}${FLECHE}</summary><ul class="lieux">${l.map(ligne).join('')}</ul></details>` : '';
const themes = () => `<nav class="pres-themes" aria-label="Thème">${Object.entries(THEMES).map(([t, q]) => `<a href="${q.adresse}" ${t === theme ? 'aria-current="page"' : ''}><i class="embleme" style="--c:${parCouche[q.c].couleur};--t:${parCouche[q.c].sur}">${trait(parCouche[q.c].signe)}</i>${parCouche[q.c].nom}</a>`).join('')}</nav>`;
const ACCUEIL = () => `${themes()}<h2 tabindex="-1">Où aller ?</h2><p>Écrivez votre ville ou votre code postal. ${THEMES[theme].accueil}</p><p class="second">Votre code postal n’est pas enregistré.</p>`;
const ADMISSIBLE = 'https://www.quebec.ca/education/cegeps-colleges-prives/etudier/application-charte-langue-francaise/declaration-admissibilite-anglais';
/* Ce qu'il faut savoir avant d'y aller. */
function avertir(l) {
  if (l.pour) return POUR[l.pour][1]; const jeune = l.type === 'primaire' || l.type === 'secondaire', m = l.marques; if (theme !== 'education') return '';
  if (m.includes('c')) return 'École d’une communauté autochtone. Appelez-la pour savoir qui peut s’inscrire.'; if (m.includes('p')) return jeune ? 'École privée : elle choisit ses règles d’admission et demande des frais.' : ''; if (!jeune || !l.css) return '';
  if (m.includes('a')) return `L’école publique en anglais demande en général une ${lien(ADMISSIBLE, 'déclaration d’admissibilité')}. La commission scolaire explique comment l’obtenir.`;
  return depart && !centresDe(depart).includes(l.css) ? 'Cette école n’est pas dans votre centre de services scolaire. Une place n’y est pas garantie.' : 'Votre adresse donne une place dans une école précise. '+(/^Commission/.test(PRES.centres[l.css][0]) ? 'La commission scolaire' : 'Le centre de services scolaire')+' vous dit laquelle.';
}
function detail(l) {
  const s = infos(l), T = THEMES[theme], d = depart && km(depart, l), rang = (t, v) => v ? `<div><dt>${t}</dt><dd>${v}</dd></div>` : '', a = avertir(l), e = ETIQUETTES(l).filter(q => !l.pour && q !== 'Maternelle seulement' && !(l.genre === 'college' && q === 'Privée')), c = l.css && PRES.centres[l.css];
  return `<div class="haut"><span class="sorte">${pastille(l.type)}${s.nom}</span><a class="fermer" href="${T.adresse}">Fermer</a></div><h2 tabindex="-1">${esc(l.nom)}</h2>${l.complet ? `<p class="second petit">Nom officiel : ${esc(l.complet)}</p>` : ''}${e.length ? `<p class="second">${e.join(', ')}</p>` : ''}${a ? `<p class="prevue">${a}</p>` : ''}<p>${esc(s.texte)}</p>${s.points.length ? `<ul class="points">${s.points.filter(p => !(l.marques.includes('p') && /gratuit/.test(p))).map(p => `<li>${esc(p)}</li>`).join('')}</ul>` : ''}
  <dl>${rang('Adresse', `${l.pavillon ? `Pavillon : ${esc(l.pavillon)}<br>` : ''}${adresse(l, '<br>')} ${esc(l.cp)}`)}${rang('Distance', d && `Environ ${loin(d)} en ligne droite`)}${rang('Téléphone', esc(l.tel || ''))}${rang('Site', l.site && lien(l.site, 'Ouvrir le site'))}${rang(c && /^Commission/.test(c[0]) ? 'Commission' : 'Centre de services', c && (c[1] ? lien(c[1], esc(c[0])) : esc(c[0])))}${rang('À apporter', esc(s.apporter || ''))}${theme === 'sante' ? rang('Heures', 'Elles ne sont pas dans le fichier officiel. Vérifiez avant de partir.') : ''}</dl>
  <h3>Pour comprendre</h3><ul class="liens">${[...s.fiches, ...(l.marques.includes('p') && /aire$/.test(l.type) ? ['E:ecole-publique-ou-privee'] : [])].filter(k => N[k]).map(k => `<li><a href="#${ref(k)}">${esc(N[k].nom)}<span>Lire la fiche</span></a></li>`).join('')}</ul>
  <p class="second petit">Source : ${lien(T.source[1], T.source[0])}, ${jour(PRES[theme].maj)}.</p>`;
}
/* Un contenu qui vient de changer entre en bougeant. Le même contenu, repeint, ne bouge pas. */
const entrer = e => { e.classList.remove('entre'); e.getBoundingClientRect(); e.classList.add('entre'); }; let part = 0;
function fermerFiche(net) { const f = $('pres-fiche'), cacher = () => { clearTimeout(part); part = 0; f.hidden = true; f.inert = false; f.innerHTML = f.dataset.vue = ''; f.classList.remove('sort', 'entre'); }; if (net || UI.calme()) cacher(); else if (!f.hidden && !part) { f.classList.add('sort'); f.inert = true; part = setTimeout(cacher, 220); } }
function peindre() {
  const T = THEMES[theme], blocs = depart ? AUTOUR[theme]() : [], liste = $('pres-liste'), fiche = $('pres-fiche'), haut = liste.scrollTop; ecran.classList.toggle('choisi', !!choix); ecran.classList.toggle('situe', !!depart);
  liste.innerHTML = depart ? `${themes()}<h2 tabindex="-1">Près ${esc(depart.sorte === 'position' ? 'de vous' : de(depart.nom))}</h2>${blocs.map((b, i) => `<h3>${b.titre}</h3>${b.html || ''}${b.lieux.length ? `<ul class="lieux">${b.lieux.map(ligne).join('')}</ul>` : ''}${b.note ? `<p class="second petit">${esc(b.note)}</p>` : ''}${b.plus ? plus(b.plus, i) : ''}`).join('') || '<p>Choisissez au moins une sorte de lieu.</p>'}${theme === 'sante' ? '<p class="second petit">Danger immédiat : <b>911</b>. Un doute sur votre santé : <b>811</b>.</p>' : ''}` : ACCUEIL();
  const cle = theme+(depart ? depart.nom+depart.lon : 'q'), neuve = liste.dataset.vue !== cle; liste.dataset.vue = cle; if (choix || !neuve) liste.scrollTop = haut; const vueFiche = choix ? choix.cle+cle : '', fraiche = choix && fiche.dataset.vue !== vueFiche, glisse = fraiche && (fiche.hidden || part);
  if (!choix) fermerFiche(); else if (fraiche) { clearTimeout(part); part = 0; fiche.hidden = fiche.inert = false; fiche.classList.remove('sort', 'entre', 'change'); fiche.dataset.vue = vueFiche; fiche.innerHTML = detail(choix); fiche.scrollTop = 0; }
  if ($('pres-sortes').dataset.theme !== theme) { $('pres-sortes').dataset.theme = theme; $('pres-sortes').innerHTML = Object.entries(SORTES).filter(([, s]) => s.theme === theme).map(([t, s]) => `<button type="button" data-sorte="${t}" style="--c:${s.couleur};--t:${s.sur || '#fff'}"><i>${s.signe}</i>${s.pluriel}</button>`).join(''); }
  for (const b of $('pres-sortes').children) b.setAttribute('aria-pressed', montres.has(b.dataset.sorte));
  if (typeof CartePres !== 'undefined') cadrer(blocs); if (neuve) entrer(liste); if (fraiche) { fiche.classList.toggle('change', !glisse); entrer(fiche); }      /* on mesure d'abord, on bouge ensuite */
}
function cadrer(blocs) {
  marger(); const T = THEMES[theme];
  const autourDe = blocs.flatMap(b => b.lieux.map(q => q[0])), tous = lieux.filter(l => SORTES[l.type].theme === theme && montres.has(l.type) || l === choix).sort((a, b) => depart ? km(depart, a)-km(depart, b) : 0), scolaire = theme === 'education', miennes = depart && (scolaire ? centresDe(depart) : depart.clsc);
  const zones = miennes?.length === 1 && (scolaire ? montres.has('primaire') || montres.has('secondaire') : montres.has('clsc')) ? miennes : choix?.type === 'clsc' ? [choix.clsc] : [];
  CartePres.montrer({ lieux: tous, choisi: choix?.cle, liste: autourDe.map(l => l.cle), zones, theme, traces: scolaire ? PRES.tracesCentres : null, teinte: T.teinte, depart });
  const vue = choix ? choix.cle : theme+(depart ? 'd'+depart.nom+[...montres] : 'q'); if (vue === cadre) return; cadre = vue; if (choix) CartePres.vers(choix.lon, choix.lat); else if (depart) CartePres.cadrer([[depart.lon, depart.lat], ...(petit() ? blocs.map(b => b.lieux[0]?.[0]).filter(Boolean).slice(0, 2) : autourDe.slice(0, 4)).filter((l, i) => !i || km(depart, l) < 60).map(l => [l.lon, l.lat])]); else CartePres.quebec();
}
function marger() {
  if (typeof CartePres === 'undefined' || !CartePres.prete) return; const r = ecran.getBoundingClientRect(), g = $('pres-gauche').getBoundingClientRect(), f = $('pres-fiche'), v = f.getBoundingClientRect(), gauche = !!choix && v.left-r.left < 60, bas = (choix ? f : $('pres-liste')).getBoundingClientRect(), cote = bas.width < r.width*.7;
  CartePres.taille(); CartePres.marger(petit() ? { top: 116, bottom: cote ? 0 : Math.max(0, r.bottom-bas.top), left: 0, right: cote ? bas.width : 0 } : { top: 70, bottom: 0, left: (gauche ? v : g).right-r.left, right: !choix || gauche ? 0 : r.right-v.left });
}
/* app.js appelle ceci quand l'adresse est #pres-de-moi. Rend le titre de l'écran. */
function montrer(cle) {
  const [debut] = String(cle).split('-'); theme = THEMES[debut] ? debut : SORTES[debut]?.theme || 'sante'; choix = null; if (!THEMES[theme].pret) { $('pres-liste').innerHTML = depart ? themes()+'<p>Un instant…</p>' : ACCUEIL(); $('pres-liste').dataset.vue = depart ? '' : theme+'q'; fermerFiche(true); ecran.classList.remove('choisi'); ecran.classList.add('charge'); }
  const voulu = theme; charger().then(() => { if (voulu !== theme) return; ecran.classList.remove('charge'); if (ecran.hidden) return; choix = parCle[cle] || null; if (choix) montres.add(choix.type);
    peindre(); document.title = (choix ? choix.nom : 'Près de moi')+' · Québec en repères'; if (choix) $('pres-fiche').querySelector('h2').focus({ preventScroll: true }); }, () => { if (voulu !== theme) return; ecran.classList.remove('charge'); $('pres-liste').dataset.vue = ''; $('pres-liste').innerHTML = themes()+'<h2 tabindex="-1">Ça n’a pas chargé</h2><p>Vérifiez votre connexion, puis réessayez.</p><button type="button" class="bouton" data-pres="recharger">Réessayer</button>'; });
  return $('pres-liste').querySelector('h2');
}
$('pres-liste').addEventListener('toggle', e => { const i = e.target.dataset.plus; if (i) ouverts[e.target.open ? 'add' : 'delete'](i); }, true);
/* Viser un lieu de la liste le fait sauter sur la carte. */
for (const g of ['pointerover', 'focusin']) $('pres-liste').addEventListener(g, e => { const a = e.target.closest('.lieux a'); if (a && !a.contains(e.relatedTarget) && (g === 'focusin' || e.pointerType === 'mouse') && typeof CartePres !== 'undefined') CartePres.signaler(a.hash.split('/')[1]); });
champ.addEventListener('input', chercher); champ.addEventListener('focus', () => { champ.select(); charger().catch(() => {}); });
$('pres-form').addEventListener('submit', async e => { e.preventDefault(); await chercher(); gestes[0]?.(); });
ecran.addEventListener('click', e => { const b = e.target.closest('button'); if (!e.target.closest('#pres-form')) fermerListe(); if (!b) return; const d = b.dataset;
  if (d.prop) gestes[d.prop](); else if (d.sorte) { montres[montres.has(d.sorte) ? 'delete' : 'add'](d.sorte); if (choix && !montres.has(choix.type)) location.hash = THEMES[theme].adresse; else peindre(); } else if (d.pres === 'ici') situer(); else if (d.pres === 'quebec') { cadre = ''; CartePres.quebec(); } else if (d.pres === 'recharger') montrer(theme); else if (d.zoomer) CartePres.zoomer(+d.zoomer); });
ecran.addEventListener('keydown', e => { if (e.key !== 'Escape') return; if (!propositions.hidden) fermerListe(); else if (choix) location.hash = THEMES[theme].adresse; });
addEventListener('resize', () => { if (!ecran.hidden) marger(); });
/* La case de l'accueil. Une réponse sûre s'ouvre tout de suite ; sinon, on montre les choix. */
const venir = () => new Promise(ok => { addEventListener('hashchange', ok, { once: true }); location.hash = THEMES[theme].adresse; });
$('porte-form').addEventListener('submit', async e => { e.preventDefault(); const t = $('porte-champ').value.trim(); $('porte-champ').blur(); fermerListe(); await venir(); if (!t) return champ.focus(); champ.value = t; if (await chercher()) gestes[0]?.(); });
$('porte-champ').addEventListener('focus', () => { Promise.all(['villes', 'territoires', ...THEMES[theme].fichiers].map(une)).catch(() => {}); }, { once: true });
$('porte-ici').addEventListener('click', async () => { fermerListe(); await venir(); situer(); });
Ville.peindre($('porte-ville'), SORTES); $('pres-loupe').innerHTML = LOUPE; $('pres-form').querySelector('button').insertAdjacentHTML('beforeend', LOUPE); $('pres-ici').insertAdjacentHTML('afterbegin', CIBLE);
return { montrer };
})();
