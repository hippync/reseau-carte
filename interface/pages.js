/* Les deux pages pleines : où consulter, et sources et limites. */
const Pages = (() => {
const { N, COUCHES, SOURCES, ref } = Registre, { esc, NET, sources, cles } = UI;
const consulter = () => `<h1 tabindex="-1">Où consulter ?</h1><p class="chapeau">Les numéros à connaître d’abord, puis les portes d’entrée.</p>
  <div class="numeros"><div class="n911"><p class="grand-numero">911</p><h2>Urgence immédiate</h2><p>La vie ou la sécurité de quelqu’un est en danger, à cause du corps ou de l’esprit.</p></div>
    <div><p class="grand-numero">811</p><h2>Conseils et orientation</h2><p>Pas de danger immédiat. Trois services, selon l’option choisie.</p><ol><li><b>Info-Santé</b> Une question sur la santé physique. Jour et nuit.</li><li><b>Info-Social</b> Une question sur le moral, la famille ou un proche. Jour et nuit.</li><li><b>GAP</b> Un rendez-vous, seulement si vous n’avez ni médecin de famille ni IPS.</li></ol></div>
    <div><p class="grand-numero">1 866 APPELLE</p><h2>Prévention du suicide</h2><p>1 866 277-3553, texto au 535353 ou clavardage à suicide.ca. Jour et nuit, pour vous ou pour un proche.</p></div></div>
  <h2 class="rubrique">Les six portes d’entrée</h2><ul class="portes">${RESEAU.portes.map(p => `<li><h3>${esc(p.nom)}</h3><p>${esc(p.quand)}</p><dl><div><dt>Pour le corps</dt><dd>${esc(p.corps)}</dd></div><div><dt>Pour l’esprit</dt><dd>${esc(p.esprit)}</dd></div><div><dt>Comment</dt><dd>${esc(p.comment)}</dd></div></dl><p>Fiche : <a href="#${ref(p.station)}">${esc(N[p.station].nom)}</a></p></li>`).join('')}</ul>
  <p class="second">Information générale. Elle ne remplace pas l’avis d’un professionnel.</p>${sources(['S:info-811', 'S:gap', 'S:clsc', 'S:pharmaciens', 'S:urgence'].flatMap(k => cles(N[k].sources)), '2026-12-27')}`;
function limites() {
  const l = Object.values(SOURCES), org = [...new Set(l.map(s => s.organisme))].sort((a, b) => a.localeCompare(b, 'fr')), fermees = l.filter(s => !s.relue), sans = COUCHES.map(C => [C.nom, C.stations.filter(s => !s.sources?.length).length]).filter(q => q[1]);
  return `<h1 tabindex="-1">Sources et limites</h1><p class="chapeau">Ce qui est vérifié, et ce qui manque encore.</p><div class="colonnes">
  <section><h2>Des faits vérifiés</h2><p>Les faits viennent de pages officielles, lues en décembre 2026, sauf ${fermees.length} que notre outil de lecture n’a pas pu ouvrir (${[...new Set(fermees.map(s => s.organisme))].join(', ')}). Elles sont signalées dans les fiches.</p></section>
  <section><h2>Ce qui manque encore</h2><p>${sans.length ? `Des sujets n’ont pas encore de source affichée : ${sans.map(([nom, n]) => `${n} en ${nom}`).join(', ')}. ` : ''}Les tarifs changent souvent en janvier et en juillet : avant une décision, ouvrez la page officielle.</p></section>
  <section><h2>Des droits, pas des conseils</h2><p>Un délai n’est écrit que si une page officielle le donne. La rubrique « À garder » est une suggestion générale de notre part, pas une liste officielle. Le site de la CNESST refuse notre outil de lecture : ce qui vient d’elle repose sur des extraits. Vérifiez auprès de la CNESST.</p></section>
  <section><h2>Un projet indépendant</h2><p>Sans lien avec le gouvernement du Québec. Les bâtiments de l’accueil sont inventés.</p></section>
  <section><h2>« Près de moi »</h2><p>Les adresses viennent du ministère de la Santé, et les codes postaux de l’Institut de la statistique du Québec (Données Québec, licence CC-BY 4.0). Le fond de carte vient d’OpenFreeMap et d’OpenStreetMap : leur serveur voit quelle région vous regardez, pas votre nom ni votre code postal. Les heures d’ouverture ne sont pas dans ces fichiers.</p></section></div>
  <p class="avis-page">Ce site éducatif ne donne pas de diagnostic, de conseil financier ni d’avis juridique. En cas d’urgence, composez le 911. Conseils de santé ou aide psychosociale : 811. Idées suicidaires : 1 866 APPELLE (277-3553).</p>
  <h2 class="rubrique">Les ${l.length} pages citées dans les fiches</h2><div class="colonnes">${org.map(o => `<section class="sources ouverte"><h3>${esc(o)}</h3><ul>${l.filter(s => s.organisme === o).map(s => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.titre)}${NET}</a>${s.relue ? '' : '<span>Page non relue</span>'}</li>`).join('')}</ul></section>`).join('')}</div>`;
}
return { consulter: ['Où consulter ?', consulter], sources: ['Sources et limites', limites] };
})();
