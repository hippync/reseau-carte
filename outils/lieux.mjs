/* node outils/lieux.mjs <dossier> : prépare « Près de moi » à partir des fichiers officiels (Données Québec, licence CC-BY 4.0).
   Le dossier garde les fichiers téléchargés. Un fichier déjà là n'est pas téléchargé de nouveau : le vider pour une mise à jour.
   Il écrit donnees/pres/ : sante.js (les lieux de santé), ecoles.js et centres.js (voir outils/ecoles.mjs), territoires.js (les zones des CLSC), villes.js, et codes/ (un petit fichier par début de code postal). */
import { readFileSync, writeFileSync, existsSync, mkdirSync, rmSync, createReadStream } from 'node:fs';
import { createInterface } from 'node:readline'; import { execFileSync } from 'node:child_process'; import { join } from 'node:path'; import { fileURLToPath } from 'node:url'; import { ecoles, FICHIERS_ECOLES, TYPES_ECOLES } from './ecoles.mjs';
const DQ = 'https://www.donneesquebec.ca/recherche/dataset/', FICHIERS = {
  'installations.csv': DQ+'51998b55-7d4c-4381-8c20-0ac1cd9c1b87/resource/2aa06e66-c1d0-4e2f-bf3c-c2e413c3f84d/download/installationscsv.csv',
  'codes-postaux.csv': DQ+'1a6267da-82ed-4ea0-b35d-9e9618a58ce7/resource/bbd5521c-120f-494b-b2a3-a6a682d8d458/download/cp_territoires.csv',
  'territoires.zip': 'https://publications.msss.gouv.qc.ca/msss/fichiers/statistiques/cartes/territoires_clsc_2026.zip',
  'urgences.csv': 'https://msss.gouv.qc.ca/professionnels/statistiques/documents/urgences/Releve_horaire_urgences_7jours.csv', ...Object.fromEntries(Object.entries(FICHIERS_ECOLES).map(([f, u]) => [f, DQ+u])) };
const source = process.argv[2]; if (!source) { console.error('Donner un dossier : node outils/lieux.mjs /tmp/lieux'); process.exit(1); }
const sortie = fileURLToPath(new URL('../donnees/pres/', import.meta.url)), ici = f => join(source, f); mkdirSync(source, { recursive: true });
await Promise.all(Object.entries(FICHIERS).map(async ([f, url]) => { if (!existsSync(ici(f))) execFileSync('curl', ['-fsSL', '--compressed', '-m', '280', '-o', ici(f), url]); }));

const champs = l => [...l.matchAll(/(?:^|,)(?:"((?:[^"]|"")*)"|([^",]*))/g)].map(m => (m[1] ?? m[2]).replace(/""/g, '"').trim());
const decoder = f => { const b = readFileSync(f); let t; try { t = new TextDecoder('utf-8', { fatal: true }).decode(b); } catch { t = new TextDecoder('windows-1252').decode(b); } return t.replace(/^\uFEFF/, ''); };
const tableau = f => { const [tete, ...l] = decoder(f).split(/\r?\n/).filter(Boolean).map(champs); return l.map(v => Object.fromEntries(tete.map((c, i) => [c, v[i]]))); };
const rond = (n, d) => +(+n).toFixed(d), ecrire = (f, commentaire, code) => writeFileSync(join(sortie, f), `/* ${commentaire} Fait par outils/lieux.mjs : ne pas modifier à la main. */\n${code}\n`);

/* « CLSC DE SAINT-FABIEN-DE-PANET » devient « CLSC de Saint-Fabien-de-Panet ». Les mots communs perdent leur majuscule, les noms propres la gardent. */
const COMMUNS = new Set('de du des la le les et en un une pour au aux sur a à centre multiservices santé services sociaux service point communautaire clinique dispensaire hébergement réadaptation déficience déficiences intellectuelle physique troubles trouble spectre autisme dépendance groupe médecine famille universitaire maison naissance ambulatoires ambulatoire mentale externes ainés aînés activités jour hospitalier régional ouverte infirmières praticiennes spécialisées pédopsychiatrie pédiatrie cardiologie pneumologie enfants général mémorial gériatrie boulevard rue avenue protection enfance jeunesse jeunes'.split(' ')), SIGLES = /^(CLSC|CHSLD|CHUS|CHU|CMC|CSSS|IRGLM|IPS|GMF|MRC)$/;
const nomPropre = t => t.replace(/’/g, "'").split(' / ')[0].toLowerCase().split(' ').map((mot, i) => {
  if (SIGLES.test(mot.toUpperCase())) return mot.toUpperCase(); const [, el, nu] = /^((?:[dl]')?)(.*)$/.exec(mot);
  const g = nu.split('-').map((p, j, tous) => tous.length > 1 && j && /^(de|du|des|la|le|les|et|en|sur|au|aux|à|d|l)$/.test(p) ? p : tous.length === 1 && COMMUNS.has(p.replace(/[(),]/g, '')) ? p : p.replace(/^((?:[dl]')?)(\p{L})/u, (_, e, l) => e+l.toUpperCase())).join('-'), r = el+g;
  return i ? r : r[0].toUpperCase()+r.slice(1); }).join(' ').replace(/'/g, '’').replace(/\bPointe St-/, 'Pointe-Saint-').replace(/à-la-Croi$/, 'à-la-Croix').replace(/^Clinique Ips/, 'Clinique IPS').replace(/(-| )le (?=(Moyne|Gardeur|Royer)$)/, '$1Le ').replace('Lasalle', 'LaSalle').replace('Barrie memorial', 'Barrie Memorial').replace(/ \(point de service\)/i, ', point de service');
/* Le nom affiché sur la carte : sans les autres missions du même immeuble. « Hôpital et CLSC de Sept-Îles » devient « CLSC de Sept-Îles » pour le CLSC, « Hôpital de Sept-Îles » pour l'urgence. */
const USUELS = { 'Centre hospitalier de l’Université de Montréal': 'CHUM', 'Centre hospitalier de l’Université Laval': 'CHUL', 'Centre hospitalier universitaire général Juif': 'Hôpital général juif' };
function abreger(n, type) {
  n = n.replace(/^Centre multiservices de santé et de services sociaux/, 'Centre multiservices'); if (USUELS[n]) return USUELS[n];
  if (type === 'urgence') return n.replace(/^(?:CLSC et|CHSLD et|CHUS -|L’)\s*(?=Hôpital|Hôtel)/, '').replace(/^(Hôpital|CLSC) et (?:centre|CHSLD|CLSC|groupe).*?(?= (?:de la |de l’|de |du |des |d’)?[\p{Lu}])/u, '$1');
  const chef = type === 'jeunesse' ? 'Aire ouverte' : 'CLSC', i = n.lastIndexOf(chef); if (i < 0) return n;
  const suite = n.slice(i+chef.length), m = /(?:^|\s)((?:(?:de|du|des|la|le|les) )*(?:[dl]’)?(?!(?:CLSC|CHSLD|CHUS|CHU|IRGLM)\b)[\p{Lu}0-9].*)$/u.exec(suite); if (!m) return n;
  return chef+' '+m[1].replace(/(?:,| et) (?=\p{Ll}|CLSC|CHSLD).*$/u, '');
}

/* Les lieux. Un CLSC : la mission CLSC, sans les maisons de naissance, les points de service jeunesse et les hôpitaux. Une urgence : un hôpital du relevé officiel des urgences. */
const inst = tableau(ici('installations.csv')), nu = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().replace(/[^A-Z0-9]+/g, ' ').trim();
/* Les deux fichiers n'ont pas toujours le même permis : on cherche alors le même nom, puis le même établissement. Une urgence sans adresse arrête tout : il ne doit pas en manquer. */
const AUTRE_NOM = { 'HÔPITAL GÉNÉRAL JUIF': 'CENTRE HOSPITALIER UNIVERSITAIRE GÉNÉRAL JUIF' }, perdues = [], urgences = new Set(tableau(ici('urgences.csv')).map(u => {
  const direct = inst.find(l => l.INSTAL_COD === u.No_permis_installation); if (direct) return direct.INSTAL_COD;
  const n = nu(AUTRE_NOM[u.Nom_installation] || u.Nom_installation), l = inst.filter(q => nu(q.INSTAL_NOM) === n), e = l.length > 1 ? l.filter(q => nu(u.Nom_etablissement).startsWith(nu(q.ETAB_NOM.split(' – ')[0]))) : l; if (e.length !== 1) perdues.push(u.Nom_installation); return e[0]?.INSTAL_COD; }));
if (perdues.length || urgences.size < 100) { console.error(`Relevé des urgences : ${urgences.size} urgences, sans adresse : ${perdues.join(' ; ') || 'aucune'}`); process.exit(1); }
/* Une urgence spécialisée le dit : on n'y va pas pour tout. */
const SPECIALITES = [[/DOUGLAS|ALBERT-PRÉVOST|SANTÉ MENTALE DE MONTRÉAL/, 'esprit'], [/SAINTE-JUSTINE|POUR ENFANTS/, 'enfants'], [/CARDIOLOGIE/, 'coeur']];
const estJeunesse = n => /AIRE OUVERTE/.test(n), estClsc = n => /\bCLSC\b|^(DISPENSAIRE|CMC |CENTRE MULTISERVICES|CENTRE DE SANTÉ|CLINIQUE COMMUNAUTAIRE|OUJE-BOUGOUMOU)/.test(n), autre = n => /MAISON DE NAISSANCE|PROTECTION|MAISON DE TRANSIT/.test(n);
const lieux = inst.flatMap(l => { const n = l.INSTAL_NOM, t = []; if (urgences.has(l.INSTAL_COD)) { t.push('urgence'); } if (l.CLSC === 'Oui' && estJeunesse(n)) t.push('jeunesse'); if (l.CLSC === 'Oui' && estClsc(n) && !autre(n)) t.push('clsc'); return t.map(type => ({ type, l })); });
/* Un territoire sans CLSC de ce nom : on prend le lieu qui en a la mission, même un hôpital. */
const couverts = new Set(lieux.filter(q => q.type === 'clsc').map(q => q.l.CLSC_CODE)); for (const l of inst) if (l.CLSC === 'Oui' && !couverts.has(l.CLSC_CODE) && !estJeunesse(l.INSTAL_NOM) && !autre(l.INSTAL_NOM)) lieux.push({ type: 'clsc', l });
const maj = inst[0].DATE_MAJ, TYPES = ['clsc', 'urgence', 'jeunesse'];
const lignes = lieux.sort((a, b) => TYPES.indexOf(a.type)-TYPES.indexOf(b.type) || a.l.INSTAL_NOM.localeCompare(b.l.INSTAL_NOM, 'fr')).map(({ type, l }) => { const nom = nomPropre(l.INSTAL_NOM), court = abreger(nom, type).replace(/^CLSC Aire ouverte( (?=\p{L})|$)/u, type === 'clsc' ? 'CLSC ' : 'Aire ouverte ').replace(/^CLSC (?:- Aire ouverte)?$/, `${type === 'clsc' ? 'CLSC' : 'Aire ouverte'} de ${l.MUN_NOM}`); return [l.INSTAL_COD, type, court, court === nom.replace(/^L’/, '') ? '' : nom, l.ADRESSE.replace(/'/g, '’'), l.CODE_POSTA.replace(/^(...)(...)$/, '$1 $2'), l.MUN_NOM.replace(/'/g, '’').replace('--', '–'), l.CLSC_CODE, rond(l.LONGITUDE, 5), rond(l.LATITUDE, 5), type === 'urgence' && SPECIALITES.find(([r]) => r.test(l.INSTAL_NOM.toUpperCase()))?.[1] || ''].slice(0, type === 'urgence' ? 11 : 10); });
rmSync(sortie, { recursive: true, force: true }); mkdirSync(join(sortie, 'codes'), { recursive: true });
ecrire('sante.js', 'Les lieux de santé. Sources : installations (M02) et relevé des urgences, ministère de la Santé, CC-BY 4.0. Chaque ligne : permis, sorte, nom court, nom complet, adresse, code postal, ville, territoire de CLSC, longitude, latitude, et pour une urgence sa spécialité.', `PRES.sante = { maj: '${maj}', lieux: [\n${lignes.map(l => JSON.stringify(l)).join(',\n')}\n] };`);

/* Les territoires : simplifiés pour rester légers. Ils servent à montrer, pas à décider : c'est le code postal qui donne le CLSC. */
const geo = ici('territoires.json'); if (!existsSync(geo)) { execFileSync('unzip', ['-qo', ici('territoires.zip'), '-d', ici('territoires')]); execFileSync('npx', ['-y', 'mapshaper@0.8', ici('territoires/*.shp'), '-proj', 'wgs84', '-simplify', 'visvalingam', 'weighted', '2%', 'keep-shapes', '-filter-islands', 'min-area=4km2', '-filter-fields', 'CLSC_code,CLSC_nom', '-o', geo, 'format=geojson', 'precision=0.0005']); }
const terr = JSON.parse(readFileSync(geo)), noms = {}; for (const f of terr.features) { const { CLSC_code: c, CLSC_nom: n } = f.properties; noms[c] = n.replace(/'/g, '’'); f.properties = { c }; }
ecrire('territoires.js', 'Les territoires des CLSC, simplifiés. Source : limites territoriales 2026, ministère de la Santé, CC-BY 4.0.', `PRES.noms = ${JSON.stringify(noms)};\nPRES.territoires = ${JSON.stringify(terr)};`);

/* Les codes postaux et les villes. Un code de campagne peut couvrir plusieurs villes : on les garde toutes, la plus peuplée d'abord. */
const villes = new Map(), debuts = new Map(), tete = []; let n = 0;
for await (const ligne of createInterface({ input: createReadStream(ici('codes-postaux.csv')) })) {
  const v = champs(ligne.replace(/^\uFEFF/, '')); if (!tete.length) { tete.push(...v); continue; } const l = Object.fromEntries(tete.map((c, i) => [c, v[i]])), lon = +l.LONG, lat = +l.LAT, u = +l.NB_UNITE_AD || 1; if (!lon || !lat || !l.CP) continue; n++;
  const V = villes.get(l.CO_MUN) || villes.set(l.CO_MUN, { nom: l.NOM_MUN.replace(/'/g, '’').replace('--', '–'), mrc: l.NOM_MRC.replace(/'/g, '’'), pts: [], clsc: {}, css: {}, u: 0 }).get(l.CO_MUN); V.pts.push([lon, lat, u]); V.u += u; if (l.CO_CLSC) V.clsc[l.CO_CLSC] = (V.clsc[l.CO_CLSC] || 0)+u; const css = +(l.CO_CSF || l.CO_CSSP) || 0; if (css) V.css[css] = (V.css[css] || 0)+u;
  const d = l.CP.slice(0, 3), D = debuts.get(d) || debuts.set(d, {}).get(d); (D[l.CP.slice(3)] ||= []).push([l.CO_MUN, l.CO_CLSC, rond(lon, 3), rond(lat, 3), u, css]);
}
const milieu = (pts, i) => { const t = [...pts].sort((a, b) => a[i]-b[i]), m = t.reduce((s, p) => s+p[2], 0)/2; let s = 0; for (const p of t) if ((s += p[2]) >= m) return rond(p[i], 3); };
const L = [...villes].sort((a, b) => a[1].nom.localeCompare(b[1].nom, 'fr')), rang = Object.fromEntries(L.map(([c], i) => [c, i])), fois = {}; for (const [, v] of L) fois[v.nom] = (fois[v.nom] || 0)+1;
ecrire('villes.js', 'Les villes : nom, MRC si deux villes ont le même nom, longitude, latitude, territoires de CLSC (le plus peuplé d’abord), nombre d’adresses, centres de services scolaires (le plus peuplé d’abord). Source : CP Territoires, Institut de la statistique du Québec, CC-BY 4.0.', `PRES.villes = [\n${L.map(([, v]) => JSON.stringify([v.nom, fois[v.nom] > 1 ? v.mrc : '', milieu(v.pts, 0), milieu(v.pts, 1), Object.entries(v.clsc).sort((a, b) => b[1]-a[1]).map(q => q[0]), v.u, Object.entries(v.css).sort((a, b) => b[1]-a[1]).map(q => +q[0])])).join(',\n')}\n];`);
for (const [d, D] of debuts) writeFileSync(join(sortie, 'codes', d+'.js'), `PRES.codes.${d}=${JSON.stringify(Object.fromEntries(Object.entries(D).map(([k, l]) => [k, l.sort((a, b) => b[4]-a[4]).map(([m, c, x, y, , s]) => [rang[m], c, x, y, s])])))};\n`);
const E = ecoles({ ici, ecrire, rond });
console.log(`${E.lignes.length} écoles (${TYPES_ECOLES.map(t => `${E.lignes.filter(l => l[1] === t).length} ${t}`).join(', ')}), ${E.traces} centres de services scolaires, données du ${E.maj}.`);
console.log(`${lignes.length} lieux (${TYPES.map(t => `${lignes.filter(l => l[1] === t).length} ${t}`).join(', ')}), ${terr.features.length} territoires, ${L.length} villes, ${n} lignes de codes postaux en ${debuts.size} fichiers. Données du ${maj}.`);
