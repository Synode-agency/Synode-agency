# Nexus by Synode : showcase produit animé

Illustration animée de Nexus, en version desktop et mobile, entièrement reconstruite en HTML, CSS et SVG. Elle n'utilise aucune capture d'écran.

Tous les éléments existent dans le DOM : chaque bouton, ligne, champ, interrupteur et compteur. La timeline agit sur ces éléments : vraie navigation, vrai défilement, saisie caractère par caractère, filtrage réel et compteurs mis à jour.

## Fichiers

| Fichier | Rôle |
|---|---|
| `nexus-showcase.js` | Moteur complet en vanilla JS, sans dépendance : icônes Lucide, données fictives, composants, timeline. Expose `window.NexusShowcase`. |
| `nexus-showcase.css` | Styles et variables de design, tous isolés sous `.nxs`. Aucun style global n'est modifié. |
| `assets/nexus-logo-silver.png` | Logo Nexus argenté, le seul asset graphique. |
| `demo.html` | Page de test, avec les boutons Lecture, Pause et Redémarrer. |
| `NexusShowcase.tsx` | Wrapper React / Next.js prêt à l'emploi. |

Le moteur est volontairement écrit sans framework. Il s'intègre aussi bien dans React ou Next.js que dans une page statique, et il ne pèse qu'environ 70 Ko non minifiés, JS et CSS compris.

## Intégration

### HTML

```html
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/nexus/nexus-showcase.css">
<div id="nexus-showcase"></div>
<script src="/nexus/nexus-showcase.js"></script>
<script>
  NexusShowcase.mount(document.getElementById('nexus-showcase'), {
    logo: '/nexus/assets/nexus-logo-silver.png'
  });
</script>
```

### React / Next.js

Voir `NexusShowcase.tsx`. Pour l'utiliser :

- copier `nexus-showcase.js`, `nexus-showcase.css` et le logo dans `public/nexus/` ;
- importer le composant puis l'afficher avec `<NexusShowcase />`.

## Options de `mount(el, options)`

| Option | Défaut | Rôle |
|---|---|---|
| `logo` | `assets/nexus-logo-silver.png` | Chemin du logo. |
| `controls` | `false` | Affiche les boutons Lecture, Pause et Redémarrer, utiles pour les tests. |
| `autoplay` | `true` | Lance l'animation au montage. |
| `layout` | `null` | `(W) => ({ dW, pW, pTop, pLeft, H })` : largeur du desktop et du téléphone, position du téléphone et hauteur totale, en px, selon la largeur du conteneur. |

L'appel renvoie un objet `{ play(), pause(), restart(), destroy(), root }`.

## Comportement

- **Mise en page responsive :**
  - à partir de 480 px de large : desktop sur 86 % de la largeur et téléphone sur 22 %, à droite et en chevauchement ;
  - en dessous : le téléphone est agrandi et décalé vers le bas.
  
  Les deux appareils sont dessinés à taille fixe (fenêtre de 1440×820, téléphone de 417×876) puis mis à l'échelle. Il n'y a jamais de débordement horizontal.
- **Hors écran :** l'animation se met en pause quand l'illustration sort du viewport (IntersectionObserver) et reprend quand elle revient.
- **`prefers-reduced-motion` :** l'illustration reste fixe sur la Vue d'ensemble. Cet état est rendu en code.
- **Données :** toutes fictives et locales (`NexusShowcase.data`). Aucun appel réseau, aucun email, aucune prospection réelle.

## Timeline (en boucle)

Le desktop et le mobile jouent **en même temps**, chacun sur sa propre boucle.

**Desktop (environ 30 s par boucle) :**

1. **Apparition :** fondu et léger glissement vers le haut des deux appareils, avec un comptage des statistiques.
2. **Lancement :** le curseur clique sur « Lancer la prospection », la page Discovery s'ouvre et la file progresse de 0 à 3 jobs.
3. **Ciblage :** défilement réel jusqu'à « Secteurs et communes ». Le curseur sélectionne « Architecte », l'interrupteur s'active (5 → 6 combinaisons) et « Résultats max » passe de 20 à 30.
4. **Leads :** défilement du tableau, puis saisie de « Centre Médical ». Le filtrage est réel et le compteur se met à jour. Le champ est ensuite effacé.
5. **Appels :** clic sur « Intéressé » pour Syndic Les Tilleuls. Les compteurs du jour se mettent à jour et une confirmation s'affiche.
6. **Retour :** retour sur la Vue d'ensemble, puis réinitialisation des données.

**Mobile (environ 14 s par boucle, avec un indicateur tactile) :**

- défilement du tableau de bord ;
- ouverture du menu, choix de « Leads » et défilement de la liste ;
- ouverture du menu, puis retour sur « Vue d'ensemble ».

Les séquences sont des fonctions `async` dans `nexus-showcase.js` :

- desktop : `seqLaunch`, `seqTargeting`, `seqLeads`, `seqCalls`, `seqReturn` ;
- mobile : `mobileCycle`.

Les deux boucles sont lancées en parallèle dans `loop()`. Toutes les attentes passent par `wait()` et `tween()`, ce qui permet à la pause de les figer.

## Structure du code

Le code est organisé en sections :

1. Icônes (`P`).
2. Données (`DATA`).
3. Fond à points : un SVG généré par bruit de valeur.
4. Composants :
   - desktop : `Sidebar`, `Dashboard`, `Discovery`, `SelPanel`, `Leads`, `Calls` ;
   - mobile : `MDash`, `MLeads`, `Mobile`.
5. Moteur : layout, horloge, curseur, tactile, navigation, états métier.
6. Timeline.

Pour ajouter une étape, il suffit d'écrire une nouvelle fonction `seqXxx()` et de l'appeler dans la boucle desktop de `loop()`, ou d'ajouter l'étape dans `mobileCycle()`.
