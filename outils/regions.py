"""Fabrique donnees/quebec.js : le contour des 17 régions et un indicateur par couche.

    python3 outils/regions.py DOSSIER        (demande : pyshp, pyproj, shapely >= 2.1)

DOSSIER contient les fichiers officiels, tels que téléchargés (adresses dans SOURCES, plus bas) :
  rls.zip    limites des réseaux locaux de services (MSSS)      pop.csv   estimations et projections de population (MSSS)
  afdr.csv   aide financière de dernier recours (MESS)          prix.csv  ventes par plage de prix (Registre foncier, MRNF)
  cur.csv    adultes sous mesure de représentation (Curateur)   land.json littoral 1:10 M (Natural Earth, paquet npm world-atlas)
Les limites officielles débordent dans le golfe : le littoral sert seulement à retirer l'eau du dessin."""
import csv, io, json, sys, zipfile
from pathlib import Path
import shapefile, shapely, pyproj
from shapely.geometry import shape, box
from shapely.ops import unary_union

D = Path(sys.argv[1]); lire = lambda f: list(csv.DictReader(open(D/f, encoding='utf-8-sig')))
NOMS = ['Bas-Saint-Laurent', 'Saguenay–Lac-Saint-Jean', 'Capitale-Nationale', 'Mauricie', 'Estrie', 'Montréal', 'Outaouais', 'Abitibi-Témiscamingue', 'Côte-Nord', 'Nord-du-Québec', 'Gaspésie–Îles-de-la-Madeleine', 'Chaudière-Appalaches', 'Laval', 'Lanaudière', 'Laurentides', 'Montérégie', 'Centre-du-Québec']
IDS = [f'{i:02}' for i in range(1, 18)]
def region(rls):                     # code de RLS (4 chiffres) -> région administrative
    if rls[:2] == '04': return '17' if rls in ('0416', '0417', '0418') else '04'
    return '10' if rls[:2] in ('10', '17', '18') else rls[:2]

# ---------- Contours ----------
z = zipfile.ZipFile(D/'rls.zip'); f = {n.rsplit('.', 1)[1]: z.read(n) for n in z.namelist()}
r = shapefile.Reader(shp=io.BytesIO(f['shp']), dbf=io.BytesIO(f['dbf']), shx=io.BytesIO(f['shx']), encoding='utf8')
parts = {i: [] for i in IDS}
for s in r.iterShapeRecords(): parts[region(s.record['RLS_code'])].append(shapely.make_valid(shape(s.shape.__geo_interface__)))
geo = [unary_union(parts[i]) for i in IDS]
t = json.load(open(D/'land.json')); (kx, ky), (dx, dy) = t['transform']['scale'], t['transform']['translate']; arcs = []
for a in t['arcs']:
    x = y = 0; l = []
    for p in a: x += p[0]; y += p[1]; l.append((x*kx+dx, y*ky+dy))
    arcs.append(l)
def anneau(ix):
    l = []
    for i in ix: a = arcs[i] if i >= 0 else arcs[~i][::-1]; l += a[1:] if l else a
    return l
terre = []; cadre = box(-82, 43, -55, 64)
for o in t['objects']['land']['geometries']:
    for poly in (o['arcs'] if o['type'] == 'MultiPolygon' else [o['arcs']]):
        ex = anneau(poly[0]); xs = [p[0] for p in ex]; ys = [p[1] for p in ex]
        if max(xs) < -82 or min(xs) > -55 or max(ys) < 43 or min(ys) > 64: continue
        terre.append(shapely.make_valid(shapely.Polygon(ex, [anneau(h) for h in poly[1:]])).intersection(cadre))
vers = pyproj.Transformer.from_crs('EPSG:4326', pyproj.CRS.from_wkt(f['prj'].decode()), always_xy=True).transform
terre = shapely.transform(shapely.segmentize(unary_union(terre), .05), vers, interleaved=False).buffer(400)
nord, large = [shapely.transform(shapely.segmentize(box(-85, s, -50, 66), 1), vers, interleaved=False) for s in (51.5, 50.8)]
terre = unary_union([terre.difference(nord), terre.intersection(large).simplify(3500).buffer(300).intersection(nord.buffer(200))])   # littoral du Nord allégé
geo = shapely.coverage_simplify(shapely.set_precision(geo, 1), 900)
ile = 2.5e7                          # on garde les îles de plus de 25 km² (150 km² au nord)
geo = [shapely.MultiPolygon([p for p in shapely.get_parts(shapely.make_valid(g.intersection(terre))) if p.geom_type == 'Polygon' and p.area > (ile if p.centroid.y < 1.0e6 else 6*ile)]) for g in geo]
x0, y0, x1, y1 = shapely.total_bounds(geo); k = 1000/(y1-y0)
pt = lambda c: f'{(c[0]-x0)*k:.1f} {(y1-c[1])*k:.1f}'
def trace(g): return ''.join('M'+'L'.join(pt(c) for c in a.coords[:-1])+'Z' for p in g.geoms for a in [p.exterior, *[h for h in p.interiors if shapely.Polygon(h).area > 4e7]])

# ---------- Chiffres ----------
nombre = lambda v: float((v or '0').replace(' ', '').replace('\u00a0', '') or 0)
ages = lambda x, a, b: sum(nombre(x['MoinsUnAn' if i == 0 else '90ansOuPlus' if i == 90 else str(i)]) for i in range(a, b+1))
pop = {i: dict(tous=0, petits=0, adultes=0, aines=0) for i in IDS}
for x in lire('pop.csv'):
    if x['NiveauGeographique'] == 'RLS' and x['Annee'] == '2026' and x['Sexe'] == 'Total':
        q = pop[region(x['CodeTerritoire'].zfill(4))]; q['tous'] += nombre(x['TousLesAges']); q['petits'] += ages(x, 0, 4); q['adultes'] += ages(x, 18, 90); q['aines'] += ages(x, 75, 90)
somme = lambda c, ids=IDS: sum(pop[i][c] for i in ids)
taux = lambda a, b, m: round(a/b*m, 1)
val = {c: {} for c in 'FESLD'}; qc = {}
for i in IDS: val['E'][i] = taux(pop[i]['petits'], pop[i]['tous'], 100); val['S'][i] = taux(pop[i]['aines'], pop[i]['tous'], 100)
qc['E'] = taux(somme('petits'), somme('tous'), 100); qc['S'] = taux(somme('aines'), somme('tous'), 100)
a = {x['Valeur'][:2]: nombre(x['Nb_prestataires']) for x in lire('afdr.csv') if x['Caracteristique'] == 'Région'}
for i in IDS: val['F'][i] = taux(a[i], pop[i]['tous'], 100)
qc['F'] = taux(sum(a.values()), somme('tous'), 100)
v = {}; mois = set()
for x in lire('prix.csv'):
    if '2025-12-01' <= x['DT_DEBUT_MOIS'] <= '2026-11-01': mois.add(x['DT_DEBUT_MOIS']); w = v.setdefault(x['ID_REGN_ADMIN'], {}); w[x['CD_PLAGE_PRIX']] = w.get(x['CD_PLAGE_PRIX'], 0)+nombre(x['NB_REQST'])
assert len(mois) == 12, sorted(mois)
val['L'] = {i: taux(v[i].get('3', 0), sum(v[i].values()), 100) if i in v else None for i in IDS}
tv = [w for i, w in v.items() if i in IDS]; qc['L'] = taux(sum(w.get('3', 0) for w in tv), sum(sum(w.values()) for w in tv), 100)
c = {}
for x in csv.DictReader(open(D/'cur.csv', encoding='utf-8-sig'), delimiter=';'):
    if x['Date'] == 'Au 31 mars 2026': c[x['Region_sociosanitaire']] = c.get(x['Region_sociosanitaire'], 0)+nombre(x['n'])
def cur(noms, ids): return taux(sum(c[n] for n in noms), somme('adultes', ids), 1000)
for i, n in zip(IDS, NOMS):
    val['D'][i] = cur(['Mauricie-et-Centre-du-Québec'], ['04', '17']) if i in ('04', '17') else cur(['Nord-du-Québec', 'Nunavik et Terres-Cries-de-la-Baie-James'], ['10']) if i == '10' else cur([n], [i])
qc['D'] = taux(sum(n for r_, n in c.items() if r_ not in ('Hors Québec', 'Adresse non disponible')), somme('adultes'), 1000)

regions = []
for i, n, g in zip(IDS, NOMS, geo):
    m = max(g.geoms, key=lambda p: p.area); e = shapely.maximum_inscribed_circle(m, 2000).coords[0]; bx = m.bounds
    regions.append(dict(id=i, nom=n, pop=round(pop[i]['tous'], -2), c=[float(q) for q in pt(e).split()], b=[round((bx[0]-x0)*k), round((y1-bx[3])*k), round((bx[2]-x0)*k), round((y1-bx[1])*k)], d=trace(g), v={q: val[q][i] for q in 'FESLD'}))
sortie = dict(largeur=round((x1-x0)*k), hauteur=1000, regions=regions, ensemble=qc)
p = Path(__file__).parent.parent/'donnees/quebec.js'
p.write_text('/* Fabriqué par outils/regions.py à partir des fichiers officiels : ne pas modifier à la main. */\nRESEAU.quebec = '+json.dumps(sortie, ensure_ascii=False, separators=(',', ':')).replace('{"id"', '\n{"id"')+';\n', encoding='utf8')
print(p.stat().st_size, 'octets'); print('ensemble', qc); print({i: sorted(w) for i, w in v.items() if i not in IDS}, 'population', somme('tous'))
for q in regions: print(q['id'], q['nom'], q['pop'], q['v'], len(q['d']), q['c'])
