# Prompt Claude Code : page Contact de Synode (pixel perfect)

> Lis ce document en entier avant d'écrire la moindre ligne. La maquette source est jointe : `maquette-contact.dc.html`. C'est la référence pour toutes les valeurs exactes, avec les styles en ligne. En cas de différence, **les textes de ce document priment**.

## 0. Mission et règles absolues

Tu travailles sur le site Next.js de Synode (preview `refonte-simple--synode-agency.netlify.app`). L'accueil, `/services`, les 4 pages de service, `/realisations`, les études de cas et `/a-propos` sont déjà redesignés. Ce sont tes **références visuelles, techniques et d'animation**.

**Ta mission : recoder entièrement l'affichage de la page `/contact` au pixel près**, selon la maquette et ce document. La route existe déjà. Tu en **remplaces toute la mise en page** et tu ne gardes aucune ancienne section visuelle :
- le kicker « CONTACT » ;
- la carte blanche étroite qui contient l'agenda Cal.com dans le héro ;
- l'ancien bloc « Vous préférez écrire ? » et son formulaire ;
- les étapes numérotées 01 / 02 / 03 de « Ce qui se passe ensuite ».

**Tu gardes en revanche toute la logique existante**, sans la réécrire :
- l'**intégration Cal.com** (lien de réservation, namespace, chargement uniquement à la demande pour les cookies, lien « En savoir plus ») ;
- le **formulaire** : envoi (route API / action / service actuel), validation, champ piège anti-spam « Laisser vide », messages de succès et d'erreur, noms des champs ;
- l'ancre **`#reserver`**, déjà utilisée par les CTA des autres pages. Elle doit pointer sur l'agenda.

**Tu ne touches PAS à :**
- la **navbar** : logo, liens, menu déroulant « Services », sélecteur FR/EN, bouton Contact et **menu hamburger mobile**. Elle est identique à l'accueil. Si la navbar gère déjà un état actif pour le bouton Contact, utilise-le ; sinon ne change rien et signale-le ;
- le **footer** : identique, inchangé. Seul l'état actif du lien « Contact » s'allume, **si le footer gère déjà un état actif** ;
- l'accueil, les autres pages et leurs composants. Tu les **réutilises**. Si un composant doit accepter un nouveau contenu, ajoute une prop optionnelle **sans changer son rendu actuel** ;
- les tokens globaux : couleurs, polices, `--fond-nuit`, `--lueur-nuit`, `--grain-nuit`, échelles typographiques, conteneur `.col`.

**Interdits :**
- icônes décoratives ;
- numéros d'étape (01, 02…) ;
- pastilles ou tags ;
- cartes grises derrière les visuels ou les textes ;
- un mot seul sur la dernière ligne d'un paragraphe.

## 1. Méthode obligatoire avant de coder

1. **Lis le code existant** de l'accueil, des pages de service, de `/a-propos` et de l'actuelle page `/contact`. Dresse la liste des composants et mécanismes réutilisables :
   - le **héro sombre** (`.studio-hero.home-dark-band.home-hero-dark`, halo `--lueur-nuit`, grain `--grain-nuit`) et l'animation des lignes du H1 ;
   - le **changement de fond blanc → bleu nuit au scroll** (`home-dark-band` / variables / observer), déjà utilisé sur l'accueil et `/a-propos` ;
   - les **reveals au scroll** (`up`, `left`, `right`, `stagger`), tels que codés pour `/a-propos` ;
   - les wrappers `band band--base rf-section`, le lien `.go` (flèche qui glisse) et `.btn.btn--primary` ;
   - les flèches discrètes entre colonnes d'étapes des pages de service ;
   - le composant / hook **Cal.com** actuel et le **formulaire** actuel de `/contact` (logique à garder).
2. **Réutilise-les tels quels.** Marges latérales (`.col`, environ 80px à 1440px), espacements verticaux entre sections, tailles H1/H2, padding du héro : **strictement identiques au reste du site**. Les valeurs en px de ce document sont mesurées à **1440px de large**. Quand l'accueil utilise un token ou un `clamp()`, utilise-le.
3. Mets les textes de la page dans un fichier de contenu (`content/contact.fr.ts` ou le système i18n existant), pas en dur dans le JSX.
4. Ouvre la maquette jointe pour vérifier chaque valeur avant de coder.

## 2. Direction artistique (rappel, déjà dans le code)

| Rôle | Valeur |
|---|---|
| Fond sombre | `#090F1F` + halo radial + grain (bruit SVG 220px, opacité ≈ .18) |
| Fond clair | `#FFFFFF` |
| Encre | `#0B1424` ; texte secondaire `#5A6272` |
| Accent | `#4A78C8` sur blanc ; `#8FAEE6` sur sombre ; petits liens `#3A64AE` |
| Texte sur sombre | `#FFFFFF`, `#C9D1DE`, `#B9C5D8`, `#8C97AA` |
| Filets | `#E3E7EE` sur blanc ; `rgba(201,209,222,.16)` à `.28` sur sombre |
| Polices | Manrope (titres en 500) ; **accent = Instrument Serif italique 400** |
| Rayons | carte agenda 20px ; boutons pilule 999px |
| Courbe | `cubic-bezier(.2,.8,.2,1)` |

**Typographie à 1440px :**
- **H1** : 70px / lh 1.04 / ls −2.1px / 500 ;
- **H2** : token H2 de l'accueil, ≈ 52px / lh 1.04 / ls −2.8px / 500 ;
- lead sombre : 19.36px / lh 1.6 / `#B9C5D8`.

**Conventions :**
- Un texte entre `*astérisques*` est un **mot accent** : Instrument Serif italique, `#4A78C8` sur blanc, `#8FAEE6` sur sombre.
- Tous les paragraphes ont `text-wrap: pretty`.
- Les phrases courtes placées à droite d'un titre ont `text-wrap: balance`.

## 3. Animations (même comportement que le reste du site)

### 3.1 Reveals au scroll

Utilise le système de reveal existant (celui de `/a-propos`) :
- **un seul** `IntersectionObserver` partagé (`threshold .15`, `rootMargin "0px 0px -8% 0px"`), déclenché une seule fois ;
- transition opacity + transform de .9s en `cubic-bezier(.2,.8,.2,1)`.

| Variante | Départ | Usage sur cette page |
|---|---|---|
| `up` | `opacity:0; translateY(28px)` | H2 « Ce qui se passe ensuite » et la phrase à sa droite |
| `left` | `opacity:0; translateX(-40px)` | colonne de **gauche** de « Vous préférez écrire ? » (titre, texte, e-mail, mention RGPD) |
| `right` | `opacity:0; translateX(40px)` | le **formulaire**, à droite (+120ms) |
| `stagger` | enfants en `left` (−24px), +70ms chacun | les 3 colonnes de « Ce qui se passe ensuite » |

**Règle :** deux blocs côte à côte arrivent **chacun de son côté**. Les listes apparaissent **l'une après l'autre**.

### 3.2 Héro

- Les lignes du H1 montent dans un masque (`translateY(105%) → 0`, 1.1s, 2e ligne +0.14s) : c'est l'animation existante de l'accueil.
- Le lead, la liste des 3 lignes et la carte agenda apparaissent en fondu (1s, délai .45s), comme le lead des autres héros.

### 3.3 Passage du blanc au bleu nuit

À partir de la section « Ce qui se passe ensuite », la page passe au bleu nuit avec **le même changement de fond animé au scroll que sur l'accueil et `/a-propos`**. Ce n'est **pas** une section sombre posée sous une section blanche :
- le fond passe de `#FFFFFF` à `#090F1F` ;
- le halo (centré à `50% 20%`) et le grain apparaissent et le texte passe en clair ;
- l'inverse se produit en remontant.

### 3.4 Autres animations

- **Hovers** : `.go` (flèche +5px) sur le lien e-mail, « Ouvrir sur Cal.com ↗ » et le bouton d'envoi ; bouton d'envoi `#4A78C8` → `#3A64AE`.
- **Champs du formulaire** : au focus, le filet du bas passe de `#C9D0DB` à `#4A78C8` (transition .25s).

### 3.5 Mouvements réduits

Avec `prefers-reduced-motion: reduce` : aucun mouvement, tout est visible, le fond change sans transition.

## 4. Contenu et mise en page, section par section

### 4.1 Héro (sombre)

**Mêmes règles que les autres héros du site** : même composant, même padding haut que l'accueil et les autres pages (≈ 90px sous la navbar, ≈ 130px en bas). La hauteur suit le contenu, car l'agenda est plus haut qu'un simple texte.

- **Fond** : même base `#090F1F`, même grain, même animation que les autres héros. **Seule la lueur est placée ailleurs**, derrière l'agenda, pour que ce héro soit différent des autres :
  ```
  radial-gradient(ellipse 55% 75% at 82% 55%, #4a597775 0%, #26324e4d 45%, transparent 75%),
  radial-gradient(ellipse 35% 45% at 10% 100%, #4a597736 0%, transparent 70%)
  ```
  Vérifie que ce dégradé ne ressemble à aucun autre héro du site (accueil, services, réalisations, à propos).
- **Pas** de fil d'Ariane, **pas** de kicker « CONTACT ».
- **Grille 12 colonnes**, gap 24px, `align-items: center`.

**Colonne 1→5 (texte) :**
- H1 sur 2 lignes :
  - ligne 1 : « Parlons de » ;
  - ligne 2, entièrement en accent : « *votre projet.* »
- Lead (margin-top 32px, max-width 470px) : « 30 minutes en visio pour comprendre votre besoin et voir si nous pouvons vous aider. Gratuit et sans engagement. »
- Liste de 3 lignes (margin-top 44px), filet haut et filet bas `rgba(201,209,222,.16)` sur chaque ligne. Chaque ligne est en flex `space-between`, `align-items: baseline`, padding 18px 0 :
  - à gauche, 16px/500 blanc ;
  - à droite, 13px `#8C97AA`, aligné à droite.

| Gauche | Droite |
|---|---|
| 30 minutes en visio | Au moment qui vous arrange. |
| Gratuit, sans engagement | Vous ne nous devez rien. |
| En français ou en anglais | Avec les deux fondateurs. |

**Colonne 7→12 (agenda, `id="reserver"`) :** voir §5 pour Cal.com.
- **Carte** : fond `#0E1730`, bordure 1px `rgba(201,209,222,.16)`, radius 20px, `overflow: hidden`, ombre `0 40px 90px -30px rgba(3,8,28,.7)`.
- **Bandeau du haut** (HTML du site, pas Cal.com) : flex `space-between`, padding 18px 24px, filet bas `rgba(201,209,222,.16)` :
  - à gauche, les deux photos actuelles du site (`/equipe/AntoEquipe.webp`, `/equipe/KillianEquipe.webp`) en ronds de 30px qui se chevauchent (−20px, bordure 2px `#0E1730`), puis « Appel découverte · 30 min » 14px/600 blanc ;
  - à droite, « Visio » 12px `#8C97AA`, suivi de l'outil de visio réellement configuré dans l'événement Cal.com (ex. « Visio · Google Meet »). Si tu ne le trouves pas dans le code, écris seulement « Visio » et signale-le.
- **Dessous, l'agenda Cal.com en ligne** (`inline`), habillé aux couleurs du site (§5). La maquette montre le rendu visé : vue mois, jours disponibles sur fond `#1A2643`, jour choisi en `#4A78C8`, colonne des créneaux à droite avec boutons bordés, fuseau « Europe/Brussels ».
- **Sous la carte** (margin-top 16px), flex `space-between`, `align-items: baseline` :
  - à gauche (max-width 440px), 12px / lh 1.6 `#8C97AA` : « L'agenda est fourni par Cal.com. Il n'est chargé qu'à votre demande et peut alors utiliser ses propres cookies. » + lien « En savoir plus » (`#C9D1DE`, souligné, même cible qu'aujourd'hui) ;
  - à droite, lien `.go` 13px/500 `#C9D1DE` : « Ouvrir sur Cal.com ↗ » vers la page de réservation Cal.com actuelle (`target="_blank" rel="noopener"`).

### 4.2 Vous préférez écrire ? (blanc, padding ≈ 150px haut / 160px bas)

Grille 12 colonnes, gap 24px, `align-items: start`.

**Colonne 1→5** (reveal `left`) :
- H2 sur 2 lignes : « Vous préférez » `<br>` « *écrire ?* »
- Texte (margin-top 28px, max-width 420px), 17px / lh 1.6 `#5A6272` : « Décrivez votre projet en quelques lignes : on vous répond par e-mail. Un exemple concret vaut mieux qu'une description générale. »
- Lien `.go` (margin-top 36px), 22px / ls −0.4px / 500 encre, flèche `#4A78C8` : « contact@synode-agency.com → » (`mailto:`).
- Mention RGPD (margin-top 48px, padding-top 20px, filet haut `#E3E7EE`, max-width 420px), 13px / lh 1.65 `#5A6272`, **texte complet obligatoire** : « Vos informations servent uniquement à traiter votre demande et sont conservées 12 mois après le dernier échange. Responsables : Antonino Lo Bianco et Killian Schoebben (Synode). Pas de newsletter, pas de revente. » + lien « Comment nous traitons vos données » (`#3A64AE`, même cible qu'aujourd'hui).

**Colonne 7→12 : le formulaire** (reveal `right`, flex colonne, gap 30px). **Garde la logique actuelle**, change uniquement l'apparence :
- **Ligne 1** : grille 2 colonnes, gap 24px, avec « Nom * » et « E-mail * ».
- **Ligne 2** : « Votre message * » (textarea, 5 lignes, redimensionnable verticalement).
- **Labels** : 13px/500 encre, astérisque `#4A78C8`, 10px au-dessus du champ.
- **Champs** sans cadre ni fond, **seulement un filet bas** 1px `#C9D0DB` (focus `#4A78C8`) ; hauteur 52px, padding horizontal 2px, 17px encre, police du site. Textarea : padding 14px 2px, lh 1.6.
- **Placeholders** (`#5A6272` à 70% environ) : « Votre nom », « vous@entreprise.be », « Par exemple : nos devis sont faits sur Excel, puis recopiés dans notre outil de facturation… ».
- **Champ piège** « Laisser vide » : garde-le, invisible comme aujourd'hui.
- **Ligne du bas**, flex `space-between`, `align-items: center` :
  - à gauche, 13px `#5A6272` : « Réponse par e-mail, en français ou en anglais. » ;
  - à droite, bouton pilule `#4A78C8`, hauteur 52px, padding 0 26px, 15px/600 blanc : « Envoyer mon message → » (flèche `.go`).
- **États** (textes actuels conservés) :
  - erreur sur un champ : filet bas et message sous le champ dans la couleur d'erreur existante du site, 13px ;
  - envoi en cours : bouton désactivé, opacité .7 ;
  - succès : le formulaire est remplacé par le message de succès actuel, 22px/500 encre, avec la même hauteur minimale pour éviter un saut de page.

### 4.3 Ce qui se passe ensuite (début du bleu nuit, §3.3)

Padding ≈ 150px haut / 160px bas. **Pas de numéros.**
- **En-tête** en flex `space-between`, `align-items: flex-end`, gap 40px (reveal `up`) :
  - à gauche, H2 (max-width 720px) : « Ce qui se passe *ensuite.* » ;
  - à droite, phrase 16px / lh 1.6 `#B9C5D8`, max-width 380px, `balance` : « Pas de discours commercial : une vraie conversation sur votre projet. »
- **3 colonnes** (margin-top 64px, grille 3 colonnes égales, gap 24px, reveal `stagger`). Chaque colonne :
  - padding-top 26px, filet haut 1px `rgba(201,209,222,.28)` ;
  - entre la colonne 1 et 2 et entre la 2 et 3 : une petite flèche « → » 14px `#8FAEE6` posée sur le filet, à cheval sur l'espace entre les colonnes (`position:absolute; right:-19px; top:-10px`), comme sur les pages de service ;
  - titre H3 22px / lh 1.25 / ls −0.4px / 500 blanc ;
  - texte (margin-top 12px, max-width 340px), 15px / lh 1.6 `#B9C5D8`.

| Titre | Texte |
|---|---|
| On écoute votre projet. | Votre activité, vos outils, ce qui vous fait perdre du temps et ce que vous aimeriez construire. |
| On vous répond franchement. | Si nous pouvons vous aider, on vous explique comment. Sinon, on vous le dit tout aussi clairement. |
| On vous propose un cadrage. | Ce qu'on construit, le délai et le prix, fixés par écrit. Vous décidez ensuite, à votre rythme. |

**Pas de CTA** après cette section : la page entière est déjà l'appel à l'action. Le footer vient directement ensuite, inchangé.

## 5. Agenda Cal.com : habillage

**Garde le mécanisme actuel** (`@calcom/embed-react` / `getCalApi`, ou le script existant) et le **même lien de réservation**. Change seulement l'affichage et les options ci-dessous.

### 5.1 Chargement à la demande (vie privée)

Aujourd'hui, Cal.com n'est chargé qu'après un clic. **Garde ce comportement**, avec un état d'attente redessiné :
- **Avant le clic** : la même carte (§4.1), à la même taille finale (`min-height` ≈ 560px, pour éviter un saut), avec le bandeau du haut. Au centre, sur fond `#0E1730` :
  - « Choisissez votre créneau », 22px/500 blanc ;
  - dessous (margin-top 10px), 15px `#B9C5D8` : « Les disponibilités s'affichent dès que vous ouvrez l'agenda. » ;
  - bouton primaire du site (margin-top 28px) : « Afficher les créneaux → ».
  
  **Pas de faux calendrier** avec de fausses disponibilités.
- **Après le clic** : Cal.com se charge dans la carte, à la place de ce contenu, avec un fondu de .4s. Si l'utilisateur a déjà accepté (mémorisé par le mécanisme actuel), l'agenda se charge directement.

### 5.2 Configuration à appliquer

```ts
const cal = await getCalApi({ namespace: "decouverte" }); // garde le namespace existant

cal("ui", {
  theme: "dark",
  hideEventTypeDetails: true, // le bandeau du site remplace le panneau de gauche de Cal.com
  layout: "month_view",
  cssVarsPerTheme: {
    dark: {
      "cal-brand": "#4A78C8",
      "cal-brand-emphasis": "#3A64AE",
      "cal-brand-text": "#FFFFFF",
      "cal-bg": "#0E1730",
      "cal-bg-emphasis": "#1A2643",   // jours disponibles, survols
      "cal-bg-subtle": "#131E3A",
      "cal-bg-muted": "#0B1329",
      "cal-text": "#C9D1DE",
      "cal-text-emphasis": "#FFFFFF", // titre du mois
      "cal-text-subtle": "#8C97AA",   // LUN. MAR. …
      "cal-text-muted": "#4E5A73",    // jours indisponibles
      "cal-border": "rgba(201,209,222,.16)",
      "cal-border-subtle": "rgba(201,209,222,.16)",
      "cal-border-booker": "rgba(201,209,222,.16)",
      "cal-border-booker-width": "1px",
      "radius": "10px",
    },
  },
});
```

Et pour l'affichage en ligne :

```tsx
<Cal
  namespace="decouverte"
  calLink="…" // lien actuel
  style={{ width: "100%", height: "100%", overflow: "scroll" }}
  config={{ layout: "month_view", theme: "dark" }}
/>
```

**Limites connues de Cal.com, à ne pas contourner :**
- la police de l'agenda reste celle de Cal.com, elle **ne peut pas** passer en Manrope ;
- n'injecte pas de CSS dans l'iframe et ne copie pas le calendrier en HTML maison ;
- si une variable ne s'applique pas (version de Cal.com), signale-le plutôt que de bricoler.

### 5.3 Responsive de l'agenda

- **≤ 1024px** : l'agenda passe sous le texte, en pleine largeur. Garde `month_view` ; Cal.com bascule tout seul sur sa mise en page compacte.
- **≤ 640px** : la carte va jusqu'aux marges de la page, radius 16px ; le bandeau du haut garde les photos et le titre, et « Visio » passe dessous.

## 6. Responsive général

Reprends les breakpoints de l'accueil.

**≤ 1024px :**
- Héro : le texte en haut, l'agenda dessous (margin-top 56px), tous deux en pleine largeur.
- Écrire : la colonne de texte passe au-dessus du formulaire.
- Ensuite : en-tête empilé (phrase sous le titre), colonnes empilées. Chaque colonne garde son filet haut, et les flèches « → » disparaissent.

**≤ 640px :**
- Tout passe en une colonne ; Nom et E-mail sont empilés.
- Le bouton « Envoyer mon message » passe en pleine largeur, sous la petite phrase.
- H1 et H2 suivent les `clamp()` de l'accueil.
- **Aucun débordement horizontal à 375px**, agenda compris.

## 7. Accessibilité, SEO, i18n

- Un seul `<h1>`, des H2 par section, des H3 pour les 3 étapes.
- Chaque champ a un vrai `<label for>`, `aria-invalid` et `aria-describedby` vers son message d'erreur ; succès et erreur annoncés en `aria-live="polite"`.
- Le bouton « Afficher les créneaux » déplace le focus sur l'agenda une fois chargé.
- Photos du bandeau : `alt=""` (décoratives, le texte suffit).
- Contraste ≥ 4.5:1 pour les petits textes.
- Metadata :
  - `<title>` « Contact · Synode, agence de développement logiciel & IA à Bruxelles » ;
  - meta description reprenant le lead ;
  - Open Graph ;
  - JSON-LD `ContactPage` + `Organization` (e-mail `contact@synode-agency.com`, adresse Bruxelles).
- Version **EN** (route EN existante) : traduis tous les textes avec le système existant. Passe la langue à Cal.com si le mécanisme actuel le fait déjà.

## 8. Vérification attendue

1. Build et lint sans erreur.
2. Captures à 1440×900 de chaque section, comparées à la maquette et à l'accueil :
   - même navbar et même footer ;
   - même padding de héro ;
   - mêmes marges, espacements entre sections et tailles de titres.
3. Héro : mêmes fond, grain et animation que les autres pages, avec une lueur placée derrière l'agenda. Mets côte à côte tous les héros du site : aucun ne doit avoir le même dégradé.
4. Agenda :
   - rien n'est chargé depuis Cal.com avant le clic (vérifie l'onglet réseau) ;
   - après le clic, l'agenda prend les couleurs du §5.2 sans saut de mise en page ;
   - une réservation de test aboutit ;
   - `/contact#reserver` fait défiler jusqu'à l'agenda.
5. Formulaire : envoi réel réussi, erreurs de validation affichées, champ piège toujours actif, message de succès affiché.
6. Scroll complet :
   - « Vous préférez écrire ? » : le texte arrive de la gauche, le formulaire de la droite ;
   - le fond passe du blanc au bleu nuit sans couture ;
   - les 3 étapes arrivent en cascade.
7. Tests à 1024px et 375px, puis avec `prefers-reduced-motion`.
8. `git diff` : navbar, menu hamburger, footer, accueil, autres pages, logique d'envoi du formulaire et intégration Cal.com **strictement inchangés**, sauf l'habillage décrit ici.
