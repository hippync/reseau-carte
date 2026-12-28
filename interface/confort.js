/* Lire à sa façon : texte plus grand, contraste, sans animation. Les choix restent dans le navigateur. */
const Confort = (() => {
const REGLAGES = [['grand', 'Texte plus grand', 'Les fiches, les listes et les noms sur la carte.'], ['contraste', 'Contraste plus fort', 'Des textes et des contours plus foncés.'], ['calme', 'Sans animation', 'On passe d’un écran à l’autre d’un coup.']];
const racine = document.documentElement, boite = document.getElementById('confort'), CLE = 'municipalite-confort';      /* l'ancien nom du site : le changer effacerait les réglages déjà choisis */
let choix = {}; try { choix = JSON.parse(localStorage.getItem(CLE)) || {}; } catch { /* mémoire indisponible : on fait sans */ }
const appliquer = () => { for (const [c] of REGLAGES) racine.classList.toggle(c, !!choix[c]); };
boite.querySelector('ul').innerHTML = REGLAGES.map(([c, nom, sous]) => `<li><label><input type="checkbox" id="r-${c}" ${choix[c] ? 'checked' : ''}><span><b>${nom}</b>${sous}</span></label></li>`).join('');
boite.addEventListener('change', e => { choix[e.target.id.slice(2)] = e.target.checked; appliquer(); try { localStorage.setItem(CLE, JSON.stringify(choix)); } catch { /* idem */ } dispatchEvent(new Event('resize')); Carte.relire(); });
boite.addEventListener('click', e => { if (e.target === boite) boite.close(); }); appliquer();
return { ouvrir: () => boite.showModal(), dialogue: boite };
})();
