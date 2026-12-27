# La municipalité en couches

Carte interactive éducative : cinq couches (Finance, Éducation, Santé, Logement, Droits) posées sur une petite ville inventée. Aucune dépendance, aucun serveur : ouvrir `index.html`.

Projet indépendant, sans lien avec le gouvernement du Québec. Information éducative seulement : ni diagnostic, ni conseil financier ou juridique.

## Où en sont les cartes

| Carte | État |
| --- | --- |
| Municipalité | Ici, à la racine. Neuf lieux et deux terrains libres. Lieux révisés : immeuble, maison, pharmacie, école, coopérative et HLM. À réviser : campus, garderie, résidence, centre communautaire. |
| Finance, Santé | Dans la municipalité même : les 72 fiches, avec « Tout lire » (textes, schémas, tableaux, sources). |
| Logement | Dans la municipalité même. Une fiche peut avoir une suite, « Tout lire », ouverte dans le même panneau : HLM, coopératives, allocation-logement, Tribunal, déménager, assurance, copropriété, notaire. À faire : hôtel de ville, maison de rang, grands enjeux. |
| Éducation, Droits | Fiches courtes dans `donnees/`. |

Tout se lit dans la municipalité : aucun bouton n'ouvre une autre carte. Seules les sources officielles sont des liens externes.

## Organisation

| Dossier | Rôle |
| --- | --- |
| `finance/`, `sante/` | Anciennes cartes autonomes, sans lien depuis la municipalité. Gardées le temps de reprendre leurs outils (cartes par champ, glossaire, parcours, « Où consulter »). Ne plus y corriger de contenu : la version à jour est dans `donnees/`. |
| `donnees/` | Le contenu seulement. `couches.js` est le registre des couches, `objets.js` dit où chaque sujet se passe dans chaque lieu. |
| `noyau/registre.js` | Relie couches, sujets, lieux, objets et gares. |
| `noyau/calques.js` | L'état des couches (visibilité, opacité, sous-catégories, filtre, isolement, favoris). Mémorisé dans le navigateur. Seul endroit qui le modifie. |
| `carte/dessin.js` | Le dessin des lieux en SVG. |
| `carte/quebec.js` | L'échelle du Québec : 17 régions colorées par une couche, ou une feuille par couche. |
| `carte/carte.js` | Caméra, superposition, étiquettes, repères, trajet. |
| `interface/` | Panneau des couches et légende, panneau des propriétés, recherche. |
| `app.js` | Adresses (`#lieu-maison`, `#lieu-maison--toit`, `#d-vice-cache`, `#finance`, `#finance-1`, `#quebec`, `#region-06`…), gestes, mise en place. |

Les données ne connaissent pas l'interface, la carte ne connaît pas les panneaux, et les panneaux passent par `Calques` pour tout changement.

## Mettre à jour les chiffres des régions

`donnees/quebec.js` est fabriqué par `outils/regions.py` à partir de fichiers de Données Québec (CC-BY 4.0) ; `donnees/indicateurs.js` décrit chaque chiffre, son calcul et ses limites.

## Ajouter un lieu

1. `donnees/lieux.js` : sa case, sa phrase, ses liens (`gares`) et ses autres sujets (`plus`). Une case libre se trouve dans `RESEAU.terrains`.
2. `donnees/objets.js` : les endroits visibles du dessin, et pourquoi chaque sujet s'y trouve.
3. `carte/dessin.js` : son dessin. `carte/carte.js` : sa hauteur (`HAUT`).
4. `node outils/verifier.mjs`

## Écrire « Tout lire »

Dans la fiche, ajouter `complet` : `etapes`, `exemple` (inventé, et présenté comme tel), `confondre` et `mots` (paires titre, texte). Pour Finance et Santé, la suite est dans `donnees/fiches-finance.js` et `donnees/fiches-sante.js`. Les sections s'affichent dans l'ordre des clés ; `interface/schemas.js` liste les sections et les types de schémas possibles.

## Ajouter une couche

1. Créer `donnees/ma-couche.js` (nom, statut, resume, lignes, stations) et le charger dans `index.html`.
2. Ajouter une entrée dans `donnees/couches.js`.
3. Facultatif : un indicateur régional dans `donnees/indicateurs.js` et `outils/regions.py`.
4. Placer ses sujets : `donnees/lieux.js` (quel lieu) et `donnees/objets.js` (quel objet).
5. `node outils/verifier.mjs`

## Règles de contenu

Information éducative seulement. Un fait vient d'une page officielle, avec sa date de vérification. Un délai n'est écrit que si la page le donne. Aucune statistique réelle sur la ville inventée. Un sujet non rédigé porte la mention « prévue ».
