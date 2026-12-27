# La municipalité

Cinq cartes éducatives sur la vie au Québec : Finance, Éducation, Santé, Logement, Droits. Aucune dépendance, aucun serveur : ouvrir `index.html`.

Projet indépendant, sans lien avec le gouvernement du Québec. Information éducative seulement : ni diagnostic, ni conseil financier ou juridique.

## Trois gestes, pas plus

1. **L'accueil** : un immeuble fermé, un étage par carte. Viser un étage l'ouvre : son plancher est la vraie carte, vue en biais. On entre, et ce même plancher se redresse pour devenir la carte. Le bouton « Immeuble », ou dézoomer jusqu'au bout, fait le chemin inverse. D'une carte à l'autre, on prend l'ascenseur : vers le bas ou vers le haut, dans l'ordre des étages.
2. **La carte** : six lignes, une station par sujet. Un trait blanc bordé de noir est une correspondance : on change de ligne.
3. **La fiche** : la réponse courte, puis « Tout lire » pour qui veut la suite. Une station majeure montre des chapitres à la place : on ouvre celui dont on a besoin.

La recherche mène partout. Avant d'ajouter une page, un bouton ou un réglage, se demander s'il tient dans ces trois gestes.

La version d'avant (ville dessinée, panneau des couches, régions, parcours, glossaire en page) est entière dans git, au commit `e599acd`.

Sur l'accueil, les noms sont une liste ordinaire à côté du dessin, jamais posés dessus : rien ne peut se chevaucher.

## Pour tout le monde

- Chaque carte a une couleur, un nom et un pictogramme, les mêmes partout : façade, liste, menu.
- « Affichage » : texte plus grand, contraste plus fort, sans animation. Le choix reste dans le navigateur.
- Le site reste clair même sur un appareil en mode sombre. Toute nouvelle fenêtre doit avoir sa couleur de fond.
- Tout se fait au clavier : la carte suit la station choisie.

## Le mouvement

Un mouvement dit d'où vient une chose ou ce qui vient de changer. Il n'est jamais un décor et ne fait jamais attendre.

- Une station touchée émet une onde, la carte glisse vers elle, la fiche arrive et repart par le même côté.
- Une fenêtre sort du coin de son bouton. Une case se coche d'un trait.
- Si l'appareil demande moins d'animations, tout déplacement devient un fondu. « Sans animation », dans « Affichage », retire aussi le fondu.
- Pas de confettis, de secousses ni de reflets : on lit ici des sujets sérieux.

## Où en sont les fiches

| Carte | Fiches écrites |
| --- | --- |
| Finance | 37 sur 37 |
| Santé | 36 sur 36 |
| Logement | 35 sur 35 |
| Éducation | 36 sur 36 |
| Droits | 26 sur 26 |

Un sujet sans fiche est en pointillé, « prévue ».

## Organisation

| Fichier | Rôle |
| --- | --- |
| `donnees/` | Le contenu seulement. `couches.js` liste les cartes, dans l'ordre des étages. `portes.js` remplit « Où consulter ? ». |
| `noyau/registre.js` | Relie les sujets, les lignes et les correspondances. |
| `noyau/glossaire.js` | Souligne et explique les mots difficiles dans les fiches. |
| `carte/dessin.js`, `carte/etages.js` | Les formes isométriques, puis l'immeuble de l'accueil. Les planchers viennent de `champ.js` : modifier une carte change son étage. |
| `carte/champ.js`, `carte/carte.js` | Le dessin d'une carte et le placement des noms, puis la caméra. |
| `interface/` | La fiche, les deux pages (`consulter`, `sources`), les schémas, la recherche, le confort de lecture. |
| `app.js` | Adresses et gestes : `#finance`, `#finance-2` (une ligne), `#finance-liste`, `#f-budget` (un sujet). |
| `finance/`, `sante/` | Redirections des anciennes adresses. |

## Placer un sujet, relier deux lignes

Dans `donnees/<carte>.js`, un sujet a sa ligne (`ligne`), sa position (`x`, `y`, dans un monde d'environ 1690 sur 985) et le côté préféré de son nom (`cote` : d, g, h, b…).

Un lien s'écrit `[un, autre, raison]`. Avec un `1` à la fin, il devient une correspondance dessinée : `[un, autre, raison, 1]`. Elle relie deux lignes différentes, et chaque ligne en a au moins une. La raison s'affiche dans la fiche.

Ensuite : `node outils/verifier.mjs`

## Écrire « Tout lire »

Dans la fiche, ajouter `complet` : `etapes`, `exemple` (inventé, et présenté comme tel), `confondre` et `mots` (paires titre, texte). Pour Finance et Santé, la suite est dans `donnees/fiches-finance.js` et `donnees/fiches-sante.js`. `interface/schemas.js` liste les sections et les schémas possibles.

Une station majeure a `chapitres` et `mots`, dans `complet` ou, pour Finance et Santé, dans le fichier de fiches. Un chapitre a un `titre`, un `sous` (une courte phrase), puis, au besoin : `texte`, `avantages`, `faire`, `pieges`, `schemas` (dont un exemple chiffré), `paires` et `liens` (vers d'autres fiches). Avec `dabord: true`, les schémas et les paires passent avant les conseils. Le premier modèle est `credit`, dans `donnees/fiches-finance.js`. Sur la carte, une station qui a des chapitres reçoit d'elle-même un plus gros point et un nom en gras : il y en a cinq par carte.

## Règles de contenu

Un fait vient d'une page officielle, avec sa date de vérification. Un délai n'est écrit que si la page le donne. Un sujet non rédigé porte la mention « prévue ».
