# Guide de contribution

[Retour à la présentation](../README.md) · [Voir le site](https://hippync.github.io/reseau-carte/)

Le site est fait de fichiers simples : aucune dépendance, aucun serveur, aucune étape de construction. On modifie un fichier, on ouvre `index.html`, on regarde.

- [L’idée : trois gestes](#lidée--trois-gestes)
- [Règles de contenu](#règles-de-contenu)
- [Écrire une fiche](#écrire-une-fiche)
- [Écrire une station essentielle](#écrire-une-station-essentielle)
- [Placer une station](#placer-une-station)
- [Vérifier et publier](#vérifier-et-publier)
- [Organisation des fichiers](#organisation-des-fichiers)
- [Règles de design](#règles-de-design)

## L’idée : trois gestes

1. **L’accueil** : un immeuble fermé, un étage par carte. Viser un étage l’ouvre : son plancher est la vraie carte, vue en biais. On entre, et ce plancher se redresse pour devenir la carte. Le bouton « Immeuble », ou dézoomer jusqu’au bout, fait le chemin inverse. D’une carte à l’autre, on prend l’ascenseur, dans l’ordre des étages.
2. **La carte** : six lignes, une station par sujet. Au repos, seuls les noms des lignes et des stations essentielles sont écrits. Les autres apparaissent en zoomant, en choisissant une ligne ou en survolant un point. Un trait blanc bordé de noir est une correspondance : on change de ligne. Au téléphone, on arrive sur la liste des sujets ; « Voir la carte » montre la carte.
3. **La fiche** : la réponse courte, le délai et à qui parler, « Quoi faire », puis « Tout lire ». Une station essentielle montre des chapitres à la place. Le coût, les papiers à garder, les sujets liés et les sources sont repliés en bas.

L’accueil répond à trois besoins, un bloc par besoin :

- **Demander** : la recherche (« Quelle est votre question ? »), puis « Ça vous arrive ? », qui mène à cinq situations courantes ;
- **Trouver près de moi** : une ville ou un code postal. Une réponse sûre ouvre tout de suite les résultats ; sinon, l’écran « Près de moi » montre les choix ;
- **Comprendre un sujet** : les trois gestes en trois dessins, l’immeuble et les cinq thèmes.

Sur un ordinateur, tout tient sans défiler. Sous 1240 pixels de large, l’immeuble disparaît et les situations deviennent une liste. Au téléphone, les blocs se suivent dans cet ordre.

Le retour à l’accueil est le même partout : le logo et « Accueil » dans le menu, ou le bouton « ‹ Accueil » quand l’écran est trop étroit pour le menu complet. On retrouve l’accueil où on l’avait laissé. D’un écran à l’autre, le nouveau recouvre l’ancien dans le sens du menu : un onglet plus à droite arrive de la droite. « Près de moi » a sa couleur, le rose, dans `style.css` (`.moi`).

**« Sources et limites »** se lit en quatre temps : trois chiffres, ce que le site fait et ne fait pas, quatre questions repliées, puis la recherche dans les pages citées. Les chiffres et la liste sont calculés à partir des fiches (`pages()` dans `interface/pages.js`) : il n’y a rien à mettre à jour à la main, sauf « décembre 2026 », la date de relecture.

Avant d’ajouter une page, un bouton ou un réglage, se demander s’il tient dans ces trois gestes.

## Règles de contenu

- Un fait vient d’une page officielle ou d’Éducaloi, avec sa date de vérification.
- Une source qu’on n’a pas pu ouvrir soi-même est marquée `relue: false`.
- Un délai n’est écrit que si la page le donne.
- Un exemple est inventé, et présenté comme tel.
- Les phrases sont courtes. Un mot difficile est expliqué dans `mots`.
- Un sujet non rédigé porte la mention « prévue » et apparaît en pointillé.

## Écrire une fiche

Les sujets sont dans `donnees/<carte>.js`. Pour remplir « Tout lire », ajouter `complet` :

| Champ | Contenu |
| --- | --- |
| `etapes` | Quoi faire, dans l’ordre. Si la plupart commencent par un verbe à l’infinitif (« Lire l’avis »), elles s’affichent sous « Quoi faire », hors de « Tout lire ». Sinon, elles expliquent un mécanisme et restent dedans. |
| `exemple` | Une petite histoire inventée |
| `confondre` | Des paires : ce qu’on mélange souvent, et la différence |
| `mots` | Des paires : le mot, puis son explication |

Pour Finance et Santé, cette suite est dans `donnees/fiches-finance.js` et `donnees/fiches-sante.js`. `interface/schemas.js` liste les sections et les schémas possibles.

## Écrire une station essentielle

Une station essentielle a `chapitres` et `mots`, dans `complet` ou, pour Finance et Santé, dans le fichier de fiches. La carte la reconnaît seule : plus gros point, nom en gras. Il y en a cinq par carte.

Un chapitre a un `titre` et un `sous` (une courte phrase). Le reste est au besoin :

| Champ | Contenu |
| --- | --- |
| `texte` | L’explication |
| `avantages` | Ce qu’on y gagne |
| `faire` | Quoi faire, dans l’ordre |
| `pieges` | Ce qui peut mal tourner |
| `schemas` | Un tableau, un chemin ou un exemple chiffré |
| `paires` | Un titre, puis son texte |
| `liens` | D’autres fiches à lire |
| `dabord: true` | Les schémas et les paires passent avant les conseils |

Le modèle à suivre est `credit`, dans `donnees/fiches-finance.js`.

## Placer une station

Un sujet a sa ligne (`ligne`), sa position (`x`, `y`, dans un monde d’environ 1690 sur 985) et le côté préféré de son nom (`cote` : `d` droite, `g` gauche, `h` haut, `b` bas).

Un lien s’écrit `[un, autre, raison]`. La raison s’affiche dans la fiche. Avec un `1` à la fin, `[un, autre, raison, 1]`, il devient une correspondance dessinée. Elle relie deux lignes différentes, et chaque ligne en a au moins une.

À la fin de `donnees/couches.js`, `plusLoin` nomme les lignes moins utiles tous les jours. Elles sont plus pâles sur la carte et passent sous « Pour aller plus loin » dans la liste.

## Vérifier et publier

```bash
node outils/verifier.mjs
```

La commande dit si tout est cohérent. Regarder ensuite la page sur ordinateur et sur téléphone. Ce qui est fusionné dans `main` est mis en ligne automatiquement, en quelques minutes.

## Mettre à jour « Près de moi »

```bash
node outils/lieux.mjs ../sources-lieux
```

La commande télécharge les fichiers officiels dans le dossier donné (environ 200 Mo, à garder hors du dépôt), puis réécrit `donnees/pres/`. Pour des données plus récentes, vider d’abord ce dossier. Elle s’arrête si une urgence n’a pas d’adresse. Augmenter ensuite `VERSION` dans `pres/pres.js`, pour que les navigateurs relisent les fichiers.

| Donnée | Source |
| --- | --- |
| CLSC, urgences, Aires ouvertes | [Installations M02](https://www.donneesquebec.ca/recherche/dataset/fichiers-cartographiques-m02-des-installations-et-etablissements), ministère de la Santé, CC-BY 4.0 |
| Quels hôpitaux ont une urgence | [Relevé horaire des urgences](https://www.donneesquebec.ca/recherche/dataset/fichier-horaire-des-donnees-de-la-situation-a-l-urgence), ministère de la Santé, CC-BY 4.0 |
| Le CLSC d’un code postal | Codes postaux et territoires, Institut de la statistique du Québec, CC-BY 4.0 |
| Écoles, cégeps, universités, centres de services scolaires | [Localisation des établissements d’enseignement](https://www.donneesquebec.ca/recherche/dataset/localisation-des-etablissements-d-enseignement-du-reseau-scolaire-au-quebec), ministère de l’Éducation et ministère de l’Enseignement supérieur, CC-BY 4.0 |
| Territoires des centres de services scolaires | [Territoires des commissions scolaires](https://www.donneesquebec.ca/recherche/dataset/territoires-des-commissions-scolaires-du-quebec), ministère de l’Éducation, CC-BY 4.0 |
| Le centre de services scolaire d’un code postal | Codes postaux, Institut de la statistique du Québec, CC-BY 4.0 |
| Fond de carte | [OpenFreeMap](https://openfreemap.org), données OpenStreetMap |

Les fichiers de la santé ne donnent ni les heures ni les téléphones : le site le dit, et n’invente rien. Aucun fichier ne dit quelle école va avec une adresse : le site montre d’abord le centre de services scolaire, qui répond à cette question.

Les écoles en prison ou dans un hôpital, l’enseignement à distance et les bureaux administratifs ne sont pas montrés. Pour les métiers et les adultes, seule l’adresse principale du centre est montrée. Sans fond de carte ou sans carte, la liste marche quand même.

## Organisation des fichiers

| Fichier | Rôle |
| --- | --- |
| `donnees/` | Le contenu seulement. `couches.js` liste les cartes, dans l’ordre des étages. `portes.js` remplit « Où consulter ? ». `questions.js` contient les cinq situations de l’accueil et les synonymes de la recherche (« job » vaut « emploi »). `sources.js` liste les sources. |
| `noyau/registre.js` | Relie les sujets, les lignes et les correspondances. |
| `noyau/glossaire.js` | Souligne et explique les mots difficiles dans les fiches. |
| `carte/dessin.js`, `carte/etages.js` | Les formes en relief, puis l’immeuble de l’accueil. Ses planchers viennent de `champ.js` : modifier une carte change son étage. |
| `carte/champ.js`, `carte/carte.js` | Le dessin d’une carte et le placement des noms, puis la caméra. |
| `interface/` | La fiche, les pages « Où consulter ? » et « Sources », les schémas, la recherche, le confort de lecture. |
| `pres/` | L’écran « Près de moi ». `pres.js` : la recherche, la liste et le détail d’un lieu. `carte.js` : la carte géographique. `ville.js` : la petite ville dessinée de l’accueil, qui s’agrandit pour devenir la carte. `maplibre/` : la bibliothèque de carte, chargée seulement sur cet écran. |
| `donnees/pres/` | Les lieux, les territoires, les villes et les codes postaux. Fichiers produits par `outils/lieux.mjs` : ne pas les modifier à la main. |
| `app.js` | Les adresses et les gestes. |
| `icone.svg`, `icone-48.png`, `icone-180.png` | L’icône de l’onglet et de l’écran d’accueil du téléphone. Le logo est un Q pour Québec et une épingle de carte pour repère ; ses cinq couleurs sont celles des thèmes. |
| `outils/verifier.mjs` | La vérification du contenu et des lieux. |
| `outils/lieux.mjs` | La mise à jour des lieux de « Près de moi ». `outils/ecoles.mjs` : la partie sur les écoles. |
| `finance/`, `sante/` | Redirections des anciennes adresses. |

Les adresses : `#finance` (une carte, ou sa liste au téléphone), `#finance-carte` (la carte, même au téléphone), `#finance-liste` (la liste), `#finance-2` (une ligne), `#f-budget` (un sujet), `#pres-de-moi` (la carte des services), `#pres-de-moi/clsc-12345678` (un lieu).

## Règles de design

**Simple pour tous, dès 16 ans.** On doit pouvoir se servir du site en lisant très peu. Un bouton important a un mot, pas seulement un dessin. Une chose a un seul nom à l’écran, dans des mots courants :

| À l’écran | Dans le code et ce guide |
| --- | --- |
| thème, carte | couche, étage |
| rond, sujet | station |
| sujets liés | correspondance |
| Accueil | immeuble |

**Pas d’appel par erreur.** Un numéro de téléphone s’écrit en texte. Il n’est jamais un lien : une touche de trop pourrait appeler le 911.

**Lisible.** Chaque carte a une couleur, un nom et un pictogramme, les mêmes partout. Sur l’accueil, les noms sont une liste à côté du dessin, jamais posés dessus. Le site reste clair même sur un appareil en mode sombre : toute nouvelle fenêtre doit avoir sa couleur de fond.

**Accessible.** Tout se fait au clavier : la carte suit la station choisie. « Affichage » offre un texte plus grand, un contraste plus fort et « Sans animation ».

**Calme.** Un mouvement dit d’où vient une chose ou ce qui vient de changer. Il n’est jamais un décor et ne fait jamais attendre. Si l’appareil demande moins d’animations, tout déplacement devient un fondu, et « Sans animation » retire aussi le fondu. Pas de confettis, de secousses ni de reflets : on lit ici des sujets sérieux.

La version d’avant (ville dessinée, régions, parcours) est dans l’historique, au commit `e599acd`.
