/* Les écoles de « Près de moi », à partir des fichiers officiels des ministères de l'Éducation et de l'Enseignement supérieur (Données Québec, CC-BY 4.0). Appelé par outils/lieux.mjs.
   Écrit donnees/pres/ecoles.js (les écoles) et donnees/pres/centres.js (les centres de services scolaires : nom, site, téléphone, territoire). */
import { readFileSync, existsSync } from 'node:fs'; import { execFileSync } from 'node:child_process';
const LOC = '2d3b5cf8-b347-49c7-ad3b-bd6a9c15e443/resource/', TER = '37d944eb-335b-40fe-8d80-835ff77bc5cb/resource/';
export const FICHIERS_ECOLES = {
  'ecoles-publiques.geojson': LOC+'9d7ad61f-be5c-4ebf-9433-f8168fabc8ed/download/pps_public_ecole.geojson', 'ecoles-immeubles.geojson': LOC+'f6fa5c86-e330-44bc-a5f4-2d6c8a1ae000/download/pps_public_immeuble.geojson',
  'ecoles-sieges.geojson': LOC+'03b26498-7d27-4c20-9b9a-9305afb4d88d/download/pps_public_ssocial_org.geojson', 'ecoles-privees.geojson': LOC+'365bd2f1-b5ac-42b6-a41a-1e01e198ab69/download/pps_prive_installation.geojson',
  'ecoles-gouvernement.geojson': LOC+'819dd537-484d-455f-85dd-af2c9cb5777d/download/pps_gouvernemental.geojson', 'collegial.geojson': LOC+'fc806a50-7e84-4f39-acae-69069e4784bf/download/es_collegial.geojson',
  'universitaire.geojson': LOC+'f93b5275-9708-4de2-aea3-38273753694d/download/es_universitaire.geojson', 'centres.geojson': LOC+'1e41afc2-1b65-4f90-86ac-900d5eeacb25/download/pps_public_ssocial_cs.geojson',
  'centres-traces.geojson': TER+'ce0b211c-1b9c-47ef-8a31-e04fdc93388e/download/cs_fra.geojson', 'centres-traces-nord.geojson': TER+'590046fb-dcea-43f3-ba23-43d81d30e8c2/download/cs_sta.geojson' };

const texte = t => (t || '').replace(/'/g, '’').replace(/\s+/g, ' ').trim(), nu = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
/* Les noms : un même nom s'écrit de la même façon partout. */
const USUELS = { 'École des Hautes Études Commerciales de Montréal': 'HEC Montréal', 'École Polytechnique de Montréal': 'Polytechnique Montréal', 'Campus de Montréal': 'Cégep de la Gaspésie et des Îles, campus de Montréal', 'Campus d’Amos': 'Cégep de l’Abitibi-Témiscamingue, campus d’Amos', 'Campus de Val-d’Or': 'Cégep de l’Abitibi-Témiscamingue, campus de Val-d’Or' };
const LANGUES = /\s*\((?:secteur |section |militaire )?(?:anglophn?one|anglophne|francophone)\)/gi;
const nommer = t => { const n = texte(t).split(' / ')[0].replace(LANGUES, '').replace(/^(?:Ecole|ÉCOLE) /, 'École ').replace(/ inc\.?$/i, '').replace(/Administration ?\. ?Technologie ?\. ?Santé ?-? ?/i, '- ').replace(/ -(?: |$)/g, ' – ').replace(/ – $/, '').replace(/^L’(?=École|Académie)/, '').replace(/ du conseil (?:de bande|des Montagnais) de.*$/i, ''); return USUELS[n] || n; };
const adresser = t => { const a = texte(t).replace(/,? ?C\. ?P\. ?\d+$/i, '').replace(/^-+$/, ''); return /^(?:C\. ?P\.|Case postale)/i.test(a) ? '' : a; }, codePostal = t => texte(t).replace(/^(...)(...)$/, '$1 $2'), site = t => /^https?:\/\/[^\s@]+$/.test(t || '') ? t : '';
/* Une école en prison ou dans un hôpital n'accueille pas le public. */
const FERMES = new Set(['Pénitencier (fédéral)', 'Établissement de détention (provincial)', 'Entente MEES/MSSS']);
export const TYPES_ECOLES = ['primaire', 'secondaire', 'superieur', 'metier'];

export function ecoles({ ici, ecrire, rond }) {
  const lire = f => JSON.parse(readFileSync(ici(f))).features.map(q => q.properties), publiques = lire('ecoles-publiques.geojson'), sieges = lire('ecoles-sieges.geojson'), lignes = [], vus = new Set();
  const immeubles = Object.fromEntries(lire('ecoles-immeubles.geojson').map(q => [q.CD_IMM, q])), tels = Object.fromEntries(sieges.map(q => [q.CD_ORGNS, q.NO_TEL])), dates = [];
  /* Une ligne : numéro, sorte, genre, nom, adresse, code postal, ville, centre de services, longitude, latitude, marques (a anglais, p privée, c communauté autochtone), téléphone, site, pavillon. */
  const ajouter = (id, type, genre, q) => { const nom = nommer(q.nom), adresse = adresser(q.adresse), cle = [type, nu(nom), nu(adresse) || id].join('|'); if (/à distance/i.test(nom) || vus.has(cle) || !q.lon || !q.lat) return; vus.add(cle); lignes.push([id, type, genre, nom, adresse, codePostal(q.cp), texte(q.ville).replace('--', '–'), +(q.cs || '').slice(0, 3) || 0, rond(q.lon, 5), rond(q.lat, 5), q.marques || '', texte(q.tel), q.site || '', q.pavillon && !nu(nom).includes(nu(q.pavillon).replace(/^(l|le|la|les|de la|des|du|de) /, '')) ? q.pavillon : '']); };
  const niveaux = q => [(+q.PRESC || +q.PRIM) && ['primaire', +q.PRIM ? 'primaire' : 'maternelle'], +q.SEC && ['secondaire', 'secondaire']].filter(Boolean), metiers = q => [+q.FORM_PRO && ['metier', 'fp'], +q.ADULTE && ['metier', 'adultes']].filter(Boolean);
  const NIVEAU = { primaire: ['PRESC', 'PRIM'], secondaire: ['SEC'] };

  /* Le public : chaque immeuble d'une école primaire ou secondaire ; pour les métiers et les adultes, l'adresse principale du centre (les autres sont souvent des ateliers ou des salles prêtées). */
  for (const q of publiques) { dates.push(q.DT_MAJ_GDUNO); if (FERMES.has(immeubles[q.CD_IMM]?.STAT_PROP_IMM)) continue;
    for (const [type, genre] of niveaux(q)) { const plusieurs = publiques.filter(p => p.CD_ORGNS === q.CD_ORGNS && NIVEAU[type].some(n => +p[n])).length > 1;
      ajouter(q.CD_ORGNS+q.CD_IMM, type, genre, { nom: q.NOM_OFFCL_ORGNS, adresse: q.ADRS_GEO_L1_GDUNO_IMM, cp: q.CD_POSTL_GDUNO_IMM, ville: q.NOM_MUNCP_GDUNO_IMM, cs: q.CD_CS, lon: q.COORD_X_LL84_IMM, lat: q.COORD_Y_LL84_IMM, marques: q.TYPE_CS === 'Anglo' ? 'a' : '', tel: tels[q.CD_ORGNS], pavillon: plusieurs ? texte(q.NOM_IMM).replace(/^(.*), ((?:secondaire )?(?:l’|la|le|les|de l’|de la|des|du|de))$/i, (_, n, a) => a+(a.endsWith('’') ? '' : ' ')+n) : '' }); } }
  for (const q of sieges) for (const [type, genre] of metiers(q)) ajouter(q.CD_ORGNS, type, genre, { nom: q.NOM_OFFCL, adresse: q.ADRS_GEO_L1_GDUNO, cp: q.CD_POSTL_GDUNO, ville: q.NOM_MUNCP, cs: q.CD_ORGNS_RESP, lon: q.COORD_X_LL84, lat: q.COORD_Y_LL84, marques: q.TYPE_CS === 'Anglo' ? 'a' : '', tel: q.NO_TEL });
  /* Le privé, puis les écoles des communautés autochtones et du gouvernement. */
  const autre = (q, marques) => ({ nom: q.NOM_OFFCL, adresse: q.ADRS_GEO_L1_GDUNO, cp: q.CD_POSTL_GDUNO, ville: q.NOM_MUNCP, lon: q.COORD_X_LL84, lat: q.COORD_Y_LL84, marques: marques+(q.LANG_ENS === 'anglais' ? 'a' : ''), tel: q.NO_TEL, site: site(q.SITE_WEB) });
  for (const q of lire('ecoles-privees.geojson')) { dates.push(q.DT_MAJ_GDUNO); for (const [t, g] of [...niveaux(q), ...metiers(q)]) ajouter(q.CD_ORGNS, t, g, autre(q, 'p')); }
  for (const q of lire('ecoles-gouvernement.geojson')) for (const [t, g] of [...niveaux(q), ...metiers(q)]) ajouter(q.CD_ORGNS, t, g, autre(q, /^(R|EI|TK)$/.test(q.STAT_MUNCP) || /Pakua Shipu/.test(q.NOM_OFFCL) ? 'c' : ''));
  /* Le cégep et l'université, sans les bureaux, les centres de recherche, l'enseignement à distance et les écoles militaires. Un même lieu en français et en anglais compte une fois. */
  const SANS = /distance|militaire|siège social|écoles affiliées|^Université du Québec$|Télé-université/i, college = lire('collegial.geojson').filter(q => !SANS.test(q.NOM_OFFCL) && !/transfert de technologie|Collège régional/.test(q.TYPE_ORGNS)), enFrancais = college.filter(q => q.LANG_ENS !== 'anglais');
  for (const q of [...enFrancais, ...college.filter(q => q.LANG_ENS === 'anglais' && !(/anglophone/i.test(q.NOM_OFFCL) && enFrancais.some(p => p.CD_POSTL_GDUNO === q.CD_POSTL_GDUNO && p.RESEAU === q.RESEAU)))]) ajouter(q.CD_ORGNS, 'superieur', { Public: 'cegep', Privé: 'college', Gouvernemental: 'specialisee' }[q.RESEAU], autre(q, q.RESEAU === 'Privé' ? 'p' : ''));
  for (const q of lire('universitaire.geojson')) if (!SANS.test(q.NOM_OFFCL)) ajouter(q.CD_ORGNS, 'superieur', 'universite', autre(q, ''));
  lignes.sort((a, b) => TYPES_ECOLES.indexOf(a[1])-TYPES_ECOLES.indexOf(b[1]) || a[3].localeCompare(b[3], 'fr') || a[0].localeCompare(b[0]));
  const d = dates.sort()[0], maj = `${d.slice(0, 4)}-${d.slice(4, 6)}-${d.slice(6)}`;
  ecrire('ecoles.js', 'Les écoles. Source : localisation des établissements d’enseignement, ministères de l’Éducation et de l’Enseignement supérieur, CC-BY 4.0. Chaque ligne : numéro, sorte, genre, nom, adresse, code postal, ville, centre de services scolaire, longitude, latitude, marques (a anglais, p privée, c communauté autochtone), téléphone, site, pavillon.', `PRES.education = { maj: '${maj}', lieux: [\n${lignes.map(l => JSON.stringify(l).replace(/(,"")+\]$/, ']')).join(',\n')}\n] };`);

  const geo = ici('centres-simples.json'); if (!existsSync(geo)) execFileSync('npx', ['-y', 'mapshaper@0.8', '-i', ici('centres-traces.geojson'), ici('centres-traces-nord.geojson'), 'combine-files', '-each', 'c=+(this.properties.CD_CS_FRA||this.properties.CD_CS_STA).slice(0,3)', '-merge-layers', 'force', '-simplify', 'visvalingam', 'weighted', '0.7%', 'keep-shapes', '-filter-islands', 'min-area=6km2', '-filter-fields', 'c', '-o', geo, 'format=geojson', 'precision=0.001']);
  const traces = JSON.parse(readFileSync(geo)), centres = Object.fromEntries(lire('centres.geojson').map(q => [+q.CD_ORGNS.slice(0, 3), [texte(q.NOM_OFFCL), site(q.SITE_WEB), q.NO_TEL]]));
  ecrire('centres.js', 'Les centres de services scolaires et les commissions scolaires : nom, site, téléphone, puis les territoires, simplifiés (réseau francophone et Nord). Sources : ministère de l’Éducation, CC-BY 4.0.', `PRES.centres = ${JSON.stringify(centres)};\nPRES.tracesCentres = ${JSON.stringify(traces)};`);
  return { lignes, traces: traces.features.length, maj };
}
