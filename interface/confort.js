/* Lire à sa façon : texte plus grand, contraste, sans animation, et écouter une fiche. Les choix restent dans le navigateur. */
const Confort = (() => {
const REGLAGES = [['grand', 'Texte plus grand', 'Les fiches, les listes et les noms des stations.'], ['contraste', 'Contraste plus fort', 'Des textes et des contours plus foncés.'], ['calme', 'Sans animation', 'On passe d’un écran à l’autre d’un coup.']];
const racine = document.documentElement, boite = document.getElementById('confort'), CLE = 'municipalite-confort';
let choix = {}; try { choix = JSON.parse(localStorage.getItem(CLE)) || {}; } catch { /* mémoire indisponible : on fait sans */ }
const appliquer = () => { for (const [c] of REGLAGES) racine.classList.toggle(c, !!choix[c]); };
boite.querySelector('ul').innerHTML = REGLAGES.map(([c, nom, sous]) => `<li><label><input type="checkbox" id="r-${c}" ${choix[c] ? 'checked' : ''}><span><b>${nom}</b>${sous}</span></label></li>`).join('');
boite.addEventListener('change', e => { choix[e.target.id.slice(2)] = e.target.checked; appliquer(); try { localStorage.setItem(CLE, JSON.stringify(choix)); } catch { /* idem */ } dispatchEvent(new Event('resize')); Carte.relire(); });
boite.addEventListener('click', e => { if (e.target === boite) boite.close(); }); appliquer();

/* ---------- Écouter ---------- */
/* Le bouton porte ses deux états, l'un sur l'autre : aria-pressed montre le bon, l'autre est caché à tous. */
const voix = window.speechSynthesis; let bouton = null;
const francaise = () => { const l = voix.getVoices().filter(v => /^fr/i.test(v.lang)); return l.find(v => /ca/i.test(v.lang.slice(2))) || l[0]; };
const possible = () => !!voix && (!voix.getVoices().length || !!francaise()); voix?.getVoices();
function taire() { if (!bouton) return; voix.cancel(); bouton.setAttribute('aria-pressed', 'false'); bouton = null; document.querySelectorAll('.lu').forEach(e => e.classList.remove('lu')); }
/* Un bloc à la fois, surligné pendant qu'on l'entend. Ce qui est replié n'est pas lu. Les phrases sont dites une par une : une longue lecture est coupée par certains navigateurs. */
function lire(b, corps) {
  if (bouton) return taire(); bouton = b; b.setAttribute('aria-pressed', 'true'); voix.cancel();
  const blocs = [...corps.querySelectorAll('h2, h3, h4, p, li, dt, dd')].filter(e => e.getClientRects().length && !e.closest('details:not([open]) > :not(summary)') && !e.closest('.sources, .liste, .ligne-de, .petit') && !e.parentElement.closest('p, li, dt, dd') && !e.nextElementSibling?.matches('.liste')), v = francaise(), phrases = blocs.flatMap(e => (e.innerText.match(/[^.!?\n]+[.!?]*/g) || []).filter(t => /[\p{L}\d]/u.test(t)).map(t => [e, t.trim()]));
  phrases.forEach(([e, t], i) => { const u = new SpeechSynthesisUtterance(t); u.lang = v?.lang || 'fr-CA'; if (v) u.voice = v; u.rate = .95; u.onstart = () => { if (bouton !== b) return; corps.querySelector('.lu')?.classList.remove('lu'); e.classList.add('lu'); e.scrollIntoView({ block: 'nearest' }); }; if (i === phrases.length-1) u.onend = () => bouton === b && taire(); voix.speak(u); });
}
const ecouter = () => possible() ? `<button type="button" class="ecouter" data-act="ecouter" aria-pressed="false">${[['M4 9.500v5h3.500L13 19V5L7.500 9.500zM16.500 9a4.500 4.500 0 0 1 0 6M19 6.500a8 8 0 0 1 0 11', 'Écouter'], ['M6 6h12v12H6z', 'Arrêter']].map(([d, t]) => `<span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>${t}</span>`).join('')}</button>` : '';
addEventListener('pagehide', taire);
return { ouvrir: () => boite.showModal(), ecouter, lire, taire, dialogue: boite };
})();
