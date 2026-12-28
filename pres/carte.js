/* La carte de « Près de moi » : le fond, les lieux, la zone (CLSC ou centre de services scolaire) et le point de départ. Elle ne décide de rien : pres/pres.js lui dit quoi montrer.
   Le fond vient d'OpenFreeMap (données OpenStreetMap). Sans réseau, il reste les territoires des CLSC. Sans WebGL, monter() rend false et la liste suffit. */
const CartePres = (() => {
const { esc } = UI, FOND = 'https://tiles.openfreemap.org', QUEBEC = [[-79.6, 44.9], [-57.2, 62.2]], SUD = [[-79.6, 44.9], [-57.2, 51.800]], SEUIL = 12.800;      /* SEUIL : en dessous, seuls les lieux de la liste ont un nom, les autres sont des points */
const sur = {}, marques = new Map(); let carte = null, prete = false, listes = new Set(), marges = { top: 0, right: 0, bottom: 0, left: 0 }, vus = [], choisi = null, depart = null, zones = [], traces = null, teinte = '', sortes = {}, theme = '', neufs = new Set(), vives = new Set(), saut = null;
const texte = (id, filtre, taille, couleur, plus = {}) => ({ id, type: 'symbol', source: 'fond', 'source-layer': 'place', filter: filtre, layout: { 'text-field': ['coalesce', ['get', 'name:fr'], ['get', 'name']], 'text-font': ['Noto Sans Bold'], 'text-size': taille, 'text-max-width': 8 }, paint: { 'text-color': couleur, 'text-halo-color': '#fff', 'text-halo-width': 1.800 }, ...plus });
const rue = (id, classes, couleur, bas, haut, plus = {}) => ({ id, type: 'line', source: 'fond', 'source-layer': 'transportation', filter: ['match', ['get', 'class'], classes, true, false], layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': couleur, 'line-width': ['interpolate', ['exponential', 1.600], ['zoom'], ...bas, ...haut] }, ...plus });
const GRANDES = ['motorway', 'trunk', 'primary'], MOYENNES = ['secondary', 'tertiary'], PETITES = ['minor', 'service'];
/* Le dessin de la maquette : sol presque blanc, rues blanches, immeubles lavande, parcs verts. */
const STYLE = () => ({ version: 8, glyphs: FOND+'/fonts/{fontstack}/{range}.pbf', light: { anchor: 'map', position: [1.300, 215, 35], color: '#ffffff', intensity: .45 },
  sources: { fond: { type: 'vector', url: FOND+'/planet' }, zones: { type: 'geojson', data: PRES.territoires, promoteId: 'c' }, lieux: { type: 'geojson', data: { type: 'FeatureCollection', features: [] } } },
  layers: [
    { id: 'sol', type: 'background', paint: { 'background-color': '#F6F2F9' } },
    { id: 'terre', type: 'fill', source: 'zones', maxzoom: 9, paint: { 'fill-color': '#ffffff', 'fill-opacity': ['interpolate', ['linear'], ['zoom'], 7, 1, 9, 0] } },
    { id: 'verdure', type: 'fill', source: 'fond', 'source-layer': 'landcover', filter: ['match', ['get', 'class'], ['wood', 'grass'], true, false], paint: { 'fill-color': '#CFE7C0', 'fill-opacity': ['interpolate', ['linear'], ['zoom'], 6, .25, 12, .55] } },
    { id: 'parcs', type: 'fill', source: 'fond', 'source-layer': 'park', minzoom: 9, paint: { 'fill-color': '#C3E3B2', 'fill-opacity': .55 } },
    { id: 'eau', type: 'fill', source: 'fond', 'source-layer': 'water', paint: { 'fill-color': '#B9D7EF' } },
    { id: 'rivieres', type: 'line', source: 'fond', 'source-layer': 'waterway', minzoom: 9, paint: { 'line-color': '#B9D7EF', 'line-width': 1.500 } },
    { id: 'zone', type: 'fill', source: 'zones', filter: ['in', ['get', 'c'], ['literal', []]], paint: { 'fill-color': '#2468D8', 'fill-opacity': .16 } },
    rue('rues-petites', PETITES, '#ffffff', [12, .5], [18, 16], { minzoom: 12 }), rue('rues-moyennes', MOYENNES, '#ffffff', [9, .6], [18, 24], { minzoom: 9 }),
    rue('rues-bord', GRANDES, '#D5C8E0', [5, .9], [18, 36]), rue('rues-grandes', GRANDES, '#ffffff', [5, .3], [18, 30], { minzoom: 8 }),
    { id: 'terre-bord', type: 'line', source: 'zones', maxzoom: 9, paint: { 'line-color': '#CDBFDA', 'line-width': 1 } },
    { id: 'zone-bord', type: 'line', source: 'zones', filter: ['in', ['get', 'c'], ['literal', []]], layout: { 'line-join': 'round' }, paint: { 'line-color': '#1A54B5', 'line-width': 3 } },
    { id: 'immeubles', type: 'fill-extrusion', source: 'fond', 'source-layer': 'building', minzoom: 13, paint: { 'fill-extrusion-color': ['interpolate', ['linear'], ['coalesce', ['get', 'render_height'], 6], 0, '#E6DDEE', 20, '#D8CCE3', 90, '#C2B2D4'], 'fill-extrusion-height': ['interpolate', ['linear'], ['zoom'], 13, 0, 14.500, ['coalesce', ['get', 'render_height'], 6]], 'fill-extrusion-base': ['coalesce', ['get', 'render_min_height'], 0], 'fill-extrusion-opacity': .92 } },
    { id: 'noms-rues', type: 'symbol', source: 'fond', 'source-layer': 'transportation_name', minzoom: 14, layout: { 'symbol-placement': 'line', 'text-field': ['coalesce', ['get', 'name:fr'], ['get', 'name']], 'text-font': ['Noto Sans Regular'], 'text-size': 13 }, paint: { 'text-color': '#4B3B56', 'text-halo-color': '#fff', 'text-halo-width': 1.800 } },
    texte('quartiers', ['match', ['get', 'class'], ['suburb', 'quarter', 'neighbourhood'], true, false], 13, '#5F5069', { minzoom: 12 }), texte('villages', ['match', ['get', 'class'], ['village', 'hamlet'], true, false], 14, '#4B3B56', { minzoom: 9.500 }),
    texte('villes', ['match', ['get', 'class'], ['city', 'town'], true, false], ['interpolate', ['linear'], ['zoom'], 5, 14, 11, 19], '#241330'),
    { id: 'points', type: 'circle', source: 'lieux', paint: { 'circle-color': ['get', 'k'], 'circle-radius': ['interpolate', ['linear'], ['zoom'], 4, 3.500, 9, 6, 13, 8], 'circle-stroke-color': '#fff', 'circle-stroke-width': 1.500 } }] });
/* Une marque : le nom, puis un petit immeuble de la couleur de sa sorte. */
function marquer(l) {
  const s = sortes[l.type], b = document.createElement('button'); b.type = 'button'; b.className = 'marque-lieu'; b.style.setProperty('--k', s.couleur); b.style.setProperty('--s', s.sur || '#fff'); b.innerHTML = `<span class="nom"><i>${s.signe}</i><b>${esc(l.nom)}</b></span><svg viewBox="0 0 52 50" aria-hidden="true"><path d="M26 2 50 14 26 26 2 14Z" fill="${s.toit}"/><path d="M2 14 26 26V48L2 36Z" fill="${s.couleur}"/><path d="M50 14 26 26V48L50 36Z" fill="${s.ombre}"/></svg>`;
  b.setAttribute('aria-label', `${s.nom} : ${l.nom}, ${l.ville}`); b.addEventListener('click', e => { e.stopPropagation(); sur.choisir?.(l); }); return new maplibregl.Marker({ element: b, anchor: 'bottom', offset: [0, 12] }).setLngLat([l.lon, l.lat]);
}
/* Les mouvements. Un lieu pousse là où il est, une fois la carte arrivée. ranger() mesure les noms : il arrête d'abord ce qui bouge. */
const bouger = (e, images, o) => { const a = e.animate(images, { fill: 'backwards', ...o }); vives.add(a); a.onfinish = a.oncancel = () => vives.delete(a); }, visible = e => !e.classList.contains('cache');
function poser() {
  if (!carte || carte.isMoving()) return; let i = 0;
  for (const e of neufs) { e.classList.remove('attend'); if (!e.isConnected || !visible(e)) continue; const delay = Math.min(i++, 12)*45; bouger(e.lastElementChild, [{ opacity: 0, transform: 'scale(.2, 0)' }, { opacity: 1, transform: 'scale(1.04, 1.18)', offset: .6 }, { transform: 'none' }], { duration: 380, delay, easing: 'ease-out' }); bouger(e.firstElementChild, [{ opacity: 0, transform: 'translateY(14px) scale(.4)' }, { opacity: 1, transform: 'translateY(-3px) scale(1.04)', offset: .7 }, { transform: 'none' }], { duration: 340, delay: delay+130, easing: 'ease-out' }); }
  neufs.clear(); if (saut) { signaler(saut); saut = null; }
}
function signaler(cle) { const e = marques.get(cle)?.getElement(); if (!e || UI.calme() || carte.isMoving() || neufs.has(e) || !visible(e)) return; for (const q of e.children) if (!q.getAnimations().length) bouger(q, [{ transform: 'none' }, { transform: 'translateY(-11px)', offset: .3 }, { transform: 'none', offset: .6 }, { transform: 'translateY(-4px)', offset: .8 }, { transform: 'none' }], { duration: 520, easing: 'ease-in-out' }); }
function enlever(m) { const e = m.getElement(); neufs.delete(e); if (UI.calme() || !visible(e) || e.classList.contains('attend')) return m.remove(); e.inert = true; for (const q of e.children) q.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'scale(.5)' }], { duration: 170, easing: 'ease-in', fill: 'forwards' }); setTimeout(() => m.remove(), 170); }
/* Les points poussent quand on change de thème ; la zone se remplit doucement quand la carte arrive. */
const RAYONS = k => ['interpolate', ['linear'], ['zoom'], 4, 3.500*k, 9, 6*k, 13, 8*k]; let grandit = 0, remplit = 0;
function grandir() { cancelAnimationFrame(grandit); if (UI.calme()) return; const t0 = performance.now(), pas = t => { const u = Math.min(1, Math.max(0, t-t0)/700), k = u === 1 ? 1 : 1+2.200*(u-1)**3+1.200*(u-1)**2; carte.setPaintProperty('points', 'circle-radius', RAYONS(Math.max(0, k))); carte.setPaintProperty('points', 'circle-stroke-width', 1.500*Math.min(1, u*2)); if (u < 1) grandit = requestAnimationFrame(pas); }; pas(t0); }
function remplir(force) {
  const mettre = (a, b, transition) => { for (const [c, p, v] of [['zone', 'fill-opacity', a], ['zone-bord', 'line-opacity', b]]) { carte.setPaintProperty(c, p+'-transition', transition); carte.setPaintProperty(c, p, v); } };
  clearTimeout(remplit); if (UI.calme() || !zones.length) return mettre(force, 1, { duration: 0, delay: 0 }); mettre(0, 0, { duration: 0, delay: 0 }); remplit = setTimeout(() => mettre(force, 1, { duration: 800, delay: 500 }), 80);
}
/* Les noms sans se cacher : le lieu choisi d'abord, puis les plus proches du départ. Celui qui ne tient pas garde son pictogramme. */
function ranger() {
  if (!carte) return; vives.forEach(a => a.cancel()); const detail = carte.getZoom() >= SEUIL, b = carte.getBounds(), l = vus.filter(q => q.cle === choisi || listes.has(q.cle) || detail && b.contains([q.lon, q.lat])).slice(0, 60), garde = new Set(l.map(q => q.cle));
  for (const [cle, m] of marques) if (!garde.has(cle)) { enlever(m); marques.delete(cle); }
  for (const q of l) if (!marques.has(q.cle)) { const m = marquer(q).addTo(carte); marques.set(q.cle, m); if (!UI.calme()) { m.getElement().classList.add('attend'); neufs.add(m.getElement()); } }
  const vue = carte.getContainer().getBoundingClientRect(), sous = r => r.top < vue.top+marges.top, dedans = r => !sous(r) && r.left > vue.left+marges.left+4 && r.right < vue.right-marges.right-4;
  const pris = depart ? [depart.getElement().getBoundingClientRect()] : [], rang = q => q.cle === choisi ? 0 : listes.has(q.cle) ? 1 : 2, libre = (r, siens = []) => pris.every(p => siens.includes(p) || r.right < p.left-4 || r.left > p.right+4 || r.bottom < p.top-3 || r.top > p.bottom+3);
  for (const q of [...l].sort((a, z) => rang(a)-rang(z))) { const e = marques.get(q.cle).getElement(), n = e.firstElementChild; e.classList.toggle('choisi', q.cle === choisi); e.setAttribute('aria-pressed', q.cle === choisi); e.style.zIndex = 3-rang(q); e.classList.remove('court', 'cache'); if (rang(q) < 2) { e.classList.add('court'); q.boites = [n.getBoundingClientRect(), e.lastElementChild.getBoundingClientRect()]; pris.push(...q.boites); continue; } let r = n.getBoundingClientRect(); if (!dedans(r) || !libre(r)) { e.classList.add('court'); r = n.getBoundingClientRect(); if (sous(r) || !libre(r)) { e.classList.add('cache'); continue; } } pris.push(r, e.lastElementChild.getBoundingClientRect()); }
  /* Les lieux de la liste ont tous leur signe ; ils prennent leur nom s'il ne cache rien et ne sort pas de la carte visible. */
  for (const q of l.filter(q => rang(q) < 2).sort((a, z) => rang(a)-rang(z))) { const e = marques.get(q.cle).getElement(); e.classList.remove('court'); const r = e.firstElementChild.getBoundingClientRect(); if (q.cle !== choisi && !(dedans(r) && libre(r, q.boites))) e.classList.add('court'); else pris.push(r); }
  if (neufs.size || saut) requestAnimationFrame(poser);      /* si la carte part entre-temps, on attend son arrivée */
}
function monter(boite, s) {
  sortes = s; try { carte = new maplibregl.Map({ container: boite, style: STYLE(), bounds: UI.petit() ? SUD : QUEBEC, fitBoundsOptions: { padding: 20 }, minZoom: 3, maxZoom: 18, maxPitch: 60, attributionControl: false, locale: { 'Map.Title': 'Carte' }, maxBounds: [[-140, 25], [-5, 75]] }); } catch { carte = null; return false; }
  carte.addControl(new maplibregl.AttributionControl({ compact: UI.petit() }), 'bottom-right'); if (UI.petit()) carte.once('idle', () => { const a = boite.querySelector('.maplibregl-ctrl-attrib'); a?.classList.remove('maplibregl-compact-show'); a?.removeAttribute('open'); }); carte.touchZoomRotate.disableRotation(); carte.dragRotate.disable(); carte.keyboard.disableRotation();
  carte.on('error', e => { if (e.sourceId === 'fond' || /openfreemap/.test(e.error?.url || e.error?.message || '')) boite.classList.add('sans-fond'); }); carte.on('style.load', () => { prete = true; peindre(); }); carte.on('moveend', ranger); carte.on('zoom', () => { boite.classList.toggle('loin', carte.getZoom() < 12); });
  carte.on('click', 'points', e => { const l = vus.find(q => q.cle === e.features[0].properties.cle); if (l) sur.choisir?.(l); }); carte.on('mouseenter', 'points', () => { carte.getCanvas().style.cursor = 'pointer'; }); carte.on('mouseleave', 'points', () => { carte.getCanvas().style.cursor = ''; }); return true;
}
let peints = null, zonesPeintes = '', themePeint = '';
function peindre() {
  if (!carte || !prete) return; const f = ['in', ['get', 'c'], ['literal', zones]]; if (traces !== peints) { carte.getSource('zones').setData(traces || PRES.territoires); peints = traces; } carte.setFilter('zone', f); carte.setFilter('zone-bord', f); if (teinte) { carte.setPaintProperty('zone', 'fill-color', teinte[0]); carte.setPaintProperty('zone-bord', 'line-color', teinte[1]); }
  if (zonesPeintes !== theme+zones) { zonesPeintes = theme+zones; remplir(teinte?.[2] || .16); } if (themePeint !== theme) { themePeint = theme; grandir(); }
  carte.getSource('lieux').setData({ type: 'FeatureCollection', features: vus.map(l => ({ type: 'Feature', properties: { cle: l.cle, k: sortes[l.type].couleur }, geometry: { type: 'Point', coordinates: [l.lon, l.lat] } })) }); ranger();
}
/* Montre des lieux, une zone et un départ. */
function montrer(q) {
  if (q.choisi && q.choisi !== choisi && !UI.calme()) saut = q.choisi; theme = q.theme; const la = depart && q.depart && depart.pour === q.depart, garde = new Set(q.lieux.map(l => l.cle));
  vus = q.lieux; listes = new Set(q.liste); choisi = q.choisi; zones = q.zones; traces = q.traces; teinte = q.teinte; if (!carte) return; for (const [cle, m] of marques) if (!garde.has(cle)) { enlever(m); marques.delete(cle); } if (!la) { depart?.remove(); depart = null; }
  if (q.depart && !la) { const e = document.createElement('div'); e.className = 'depart'; e.innerHTML = `<i></i><span>${esc(q.depart.nom)}</span>`; depart = new maplibregl.Marker({ element: e, anchor: 'top', offset: [0, -10] }).setLngLat([q.depart.lon, q.depart.lat]).addTo(carte); depart.pour = q.depart; } peindre();
}
const glisse = o => ({ ...o, padding: marges, ...(UI.calme() ? { duration: 0 } : { duration: 1400 }) }), PENTE = 52;
return { sur, monter, montrer, ranger, signaler, get prete() { return !!carte; },
  marger(m) { marges = m; }, taille() { carte?.resize(); },
  vers(lon, lat, zoom = 16) { carte?.flyTo(glisse({ center: [lon, lat], zoom: Math.max(zoom, Math.min(carte.getZoom(), 17)), pitch: PENTE })); },
  cadrer(points, max = 14.500) { if (!carte || !points.length) return; const b = new maplibregl.LngLatBounds(); points.forEach(p => b.extend(p)); carte.fitBounds(b, { ...glisse({ maxZoom: max, pitch: PENTE }), padding: UI.petit() ? { top: marges.top+70, right: marges.right+70, bottom: marges.bottom+36, left: marges.left+70 } : { top: marges.top+90, right: marges.right+110, bottom: marges.bottom+50, left: marges.left+110 } }); },
  quebec() { carte?.fitBounds(UI.petit() ? SUD : QUEBEC, { ...glisse({ pitch: 0 }), padding: { top: marges.top+10, right: 20, bottom: marges.bottom+10, left: marges.left+10 } }); }, zoomer(n) { carte?.zoomTo(carte.getZoom()+n, { duration: UI.calme() ? 0 : 300 }); } };
})();
