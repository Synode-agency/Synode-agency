# Prompt Claude Code : page À propos de Synode (pixel perfect)

> Lis ce document en entier avant d'écrire la moindre ligne. La maquette source est jointe : `maquette-a-propos.dc.html`. C'est la référence pour toutes les valeurs exactes, avec les styles en ligne. En cas de différence, **les textes de ce document priment**.

## 0. Mission et règles absolues

Tu travailles sur le site Next.js de Synode (preview `refonte-simple--synode-agency.netlify.app`). L'accueil, `/services`, les 4 pages de service, `/realisations` et les études de cas sont déjà redesignés. Ce sont tes **références visuelles, techniques et d'animation**.

**Ta mission : recoder entièrement la page `/a-propos` au pixel près**, selon la maquette et ce document. La route existe déjà. Tu en **remplaces tout le contenu** et tu ne gardes aucune ancienne section :
- le titre « Deux développeurs, un seul interlocuteur » ;
- les deux blocs fondateurs actuels ;
- les trois principes « Notre façon de travailler » ;
- les étapes numérotées 01 / 02 / 03 ;
- l'ancien CTA « Une tâche vous fait perdre du temps ? ».

**Tu ne touches PAS à :**
- la **navbar** : logo, liens, menu déroulant « Services », sélecteur FR/EN, bouton Contact et **menu hamburger mobile**. Elle est identique à l'accueil. Seul l'état actif du lien « À propos » s'allume, **si la navbar gère déjà un état actif**. Sinon ne change rien et signale-le ;
- le **footer** : identique, inchangé ;
- l'accueil, les autres pages et leurs composants. Tu les **réutilises**. Si un composant doit accepter un nouveau contenu, ajoute une prop optionnelle **sans changer son rendu actuel** ;
- les tokens globaux : couleurs, polices, `--fond-nuit`, `--lueur-nuit`, `--grain-nuit`, échelles typographiques, conteneur `.col`.

**Interdits :**
- icônes décoratives ;
- numéros d'étape (01, 02…) ;
- pastilles ou tags ;
- cartes grises derrière les visuels ou les textes ;
- un mot seul sur la dernière ligne d'un paragraphe.

## 1. Méthode obligatoire avant de coder

1. **Lis le code existant** de l'accueil, de `/services`, des pages de service et de `/realisations`. Dresse la liste des composants et mécanismes réutilisables :
   - le **héro sombre** (`.studio-hero.home-dark-band.home-hero-dark`, halo `--lueur-nuit`, grain `--grain-nuit`) et l'animation des lignes du H1 ;
   - les **titres à mot tournant** (`.titre-anime`, `.titre-anime-fente`, `.titre-anime-traits`) ;
   - le **texte qui s'illumine mot par mot au scroll** (`.approach-word` et la section méthode de l'accueil) ;
   - la section **« titre fixe à gauche, contenu qui défile à droite »**, avec le bloc actif mis en avant, déjà utilisée sur la page Intégration ;
   - le **changement de fond blanc → bleu nuit au scroll** (`home-dark-band` / variables / observer) ;
   - le **bandeau de logos défilant du héro de l'accueil** (`.proof-strip`, `.logo-marquee`, `.logo-marquee-viewport`, `.logo-marquee-track`, animation `logo-marquee` 60s) ;
   - la section **« Ce qu'en disent nos clients »** de l'accueil, avec son slider de témoignages ;
   - le **CTA** « Qu'aimeriez-vous construire ? » (`tTOVXa_*`) ;
   - les wrappers `band band--base rf-section`, `.section-heading`, le lien `.go` (flèche qui glisse) et `.btn.btn--primary` ;
   - les lignes de liste avec hover (`.row-h`) et les reveals au scroll.
2. **Réutilise-les tels quels.** Marges latérales (`.col`, environ 80px à 1440px), espacements verticaux entre sections, tailles H1/H2, hauteur et padding du héro : **strictement identiques au reste du site**. Les valeurs en px de ce document sont mesurées à **1440px de large**. Quand l'accueil utilise un token ou un `clamp()`, utilise-le.
3. Mets le contenu de la page (textes, listes) dans un fichier de contenu (`content/a-propos.fr.ts` ou le système i18n existant), pas en dur dans le JSX.
4. Ouvre la maquette jointe pour vérifier chaque valeur avant de coder.

## 2. Direction artistique (rappel, déjà dans le code)

| Rôle | Valeur |
|---|---|
| Fond sombre | `#090F1F` + halo radial + grain (bruit SVG 220px, opacité ≈ .18) |
| Fond clair | `#FFFFFF` |
| Encre | `#0B1424` ; texte secondaire `#5A6272` ; texte courant `#3B4352` |
| Accent | `#4A78C8` sur blanc ; `#8FAEE6` sur sombre ; petits liens `#3A64AE` |
| Texte sur sombre | `#FFFFFF`, `#E3E8F0`, `#C9D1DE`, `#B9C5D8`, `#8C97AA` |
| Filets | `#E3E7EE` sur blanc ; `rgba(201,209,222,.16)` à `.28` sur sombre |
| Traits de progression | 12×3px `#D5D9E0` / actif 36×3px `#4A78C8`, radius 2px, gap 6px |
| Polices | Manrope (titres en 500) ; **accent = Instrument Serif italique 400** |
| Rayons | photos 18px ; boutons pilule 999px |
| Courbe | `cubic-bezier(.2,.8,.2,1)` |

**Typographie à 1440px :**
- **H1** : 70px / lh 1.04 / ls −2.1px / 500 ;
- **H2** : token H2 de l'accueil, ≈ 52px / lh 1.04 / ls −2.8px / 500 ;
- lead sombre : 19.36px / lh 1.6 / `#B9C5D8`.

**Conventions :**
- Un texte entre `*astérisques*` est un **mot accent** : Instrument Serif italique, `#4A78C8` sur blanc, `#8FAEE6` sur sombre, ls ≈ −0.8px.
- Tous les paragraphes ont `text-wrap: pretty`.
- Les phrases courtes placées à droite d'un titre ont `text-wrap: balance`.

## 3. Animations (même comportement que le reste du site)

### 3.1 Reveals au scroll

Utilise le système de reveal existant, ou crée un hook unique `useReveal` / `<Reveal variant>` :
- **un seul** `IntersectionObserver` partagé (`threshold .15`, `rootMargin "0px 0px -8% 0px"`), déclenché une seule fois ;
- transition opacity + transform de .9s en `cubic-bezier(.2,.8,.2,1)`.

| Variante | Départ | Usage sur cette page |
|---|---|---|
| `up` | `opacity:0; translateY(28px)` | titres H2, paragraphes d'en-tête, phrase à droite des titres, bandeau « Ils nous font confiance » |
| `left` | `opacity:0; translateX(-40px)` | bloc de **gauche** d'une composition à 2 blocs : colonne « Notre histoire », photo d'Antonino |
| `right` | `opacity:0; translateX(40px)` | bloc de **droite** : photo de Killian (+120ms) |
| `stagger` | enfants en `left` (−24px), +70ms chacun | les 4 lignes de « Quatre métiers » |

**Règle :** deux blocs côte à côte arrivent **chacun de son côté**. Les listes apparaissent **l'une après l'autre**. Les images viennent du côté où elles sont placées.

### 3.2 Héro

- Les lignes du H1 montent dans un masque (`translateY(105%) → 0`, 1.1s, 2e ligne +0.14s) : c'est l'animation existante de l'accueil.
- Le lead et le bouton apparaissent en fondu (1s, délai .45s).

### 3.3 Texte qui s'illumine au scroll

Mécanisme existant de l'accueil, sur « Notre histoire » et sur la déclaration de la bande sombre :
- chaque mot est un `<span>` dont l'opacité passe de 0.16 à 1 selon la progression du scroll ;
- formule : `p = clamp((innerHeight·0.8 − top) / (height + innerHeight·0.15))` ; le mot i est allumé si `(i+0.5)/n ≤ p` ; transition .35s ;
- les mots accent sont en Instrument Serif italique.

### 3.4 Titre fixe à gauche, contenu qui défile à droite

Section « Ce qui guide chaque projet ». C'est le même mécanisme que sur la page Intégration :
- la colonne de gauche est en `position: sticky; top: 120px` ;
- à droite, le bloc le plus proche du milieu de l'écran (celui dont le haut passe sous 55% de la hauteur de fenêtre) est à **opacité 1**, les autres à **0.35** (transition .6s).

### 3.5 Passage du blanc au bleu nuit

À partir de la section « Engagement », la page passe au bleu nuit avec **le même changement de fond animé au scroll que sur l'accueil**. Ce n'est **pas** une section sombre posée sous une section blanche :
- le fond passe de `#FFFFFF` à `#090F1F` ;
- le halo et le grain apparaissent et le texte passe en clair ;
- l'inverse se produit en remontant.

Les sections sombres consécutives (Engagement, Ils nous font confiance, Ce qu'en disent nos clients, CTA) partagent **un seul fond continu, sans couture**, jusqu'au footer.

### 3.6 Autres animations

- **Mot tournant** : mécanisme existant (le mot glisse verticalement, avec les traits de progression dessous).
- **Bandeau de logos** : le composant du héro de l'accueil (défilement horizontal infini, 60s, linéaire).
- **Slider de témoignages** : le composant de l'accueil (§4.8).
- **Hovers** : `.go` (flèche +5px), `.row-h` (fond `#F8F9FB` + padding horizontal 16px).

### 3.7 Mouvements réduits

Avec `prefers-reduced-motion: reduce` :
- aucun mouvement, tout est visible ;
- les mots sont tous allumés ;
- le bandeau de logos est figé ;
- le slider ne défile pas tout seul, mais les flèches restent utilisables.

## 4. Contenu et mise en page, section par section

### 4.1 Héro (sombre)

**Taille et règles strictement identiques aux autres héros du site** : même composant, même hauteur et padding que l'accueil, `/services`, les 4 services et `/realisations`.

- **Fond** : même base `#090F1F`, même grain, même animation que les autres héros. **Seuls la lueur et le dégradé sont placés ailleurs**, pour que ce héro soit différent des autres :
  ```
  radial-gradient(ellipse 65% 70% at 50% 120%, #4a597778 0%, #26324e4d 45%, transparent 75%),
  radial-gradient(ellipse 30% 40% at 8% 10%, #4a597738 0%, transparent 70%)
  ```
  On obtient une lumière qui monte du bas au centre, avec une lueur discrète en haut à gauche. Vérifie que ce dégradé ne ressemble à aucun autre héro du site.
- **Pas** de fil d'Ariane, **pas** de kicker, **pas** de photo et **pas** de barre de chiffres.
- H1 (max-width 1100px), sur 2 lignes :
  - ligne 1 : « Des neurones connectés » ;
  - ligne 2, entièrement en accent : « *au service de vos projets.* »
- Lead (margin-top 32px, max-width 660px) : « Synode est une agence de développement logiciel et d'IA fondée en 2026 à Bruxelles par deux développeurs passionnés. Nous concevons, construisons et maintenons nous-mêmes chaque solution. Nous travaillons en français et en anglais, et nous nous déplaçons chez vous pour comprendre votre activité. »
- Bouton primaire (margin-top 40px) : « Réserver un appel de 30 min → » vers `/contact#reserver`. C'est le composant existant.

### 4.2 Notre histoire (blanc, padding ≈ 150px haut / 160px bas)

Grille 12 colonnes, gap 24px :
- **colonne 1→3** (padding-top 10px, reveal `left`) :
  - étiquette « Notre histoire » (13px/500) ;
  - dessous (margin-top 18px), 14px / lh 1.6 `#5A6272` : « Fondée en 2026 » `<br>` « à Bruxelles ».
- **colonne 4→12** : **texte qui s'illumine au scroll** (§3.3), 38px / lh 1.22 / ls −1.2px / 500, encre :
  > Tout est parti d'une discussion entre deux amis, tous deux développeurs. En parlant de technologie et de nos métiers, un constat s'est imposé : beaucoup d'entreprises ont les mêmes problèmes. Des outils qui ne sont pas connectés, pas de logiciel dédié, des processus faits à la main et un site qui ne leur ressemble pas. C'est là qu'est née l'idée de rassembler nos *neurones* et de former un *nœud solide* : Synode, le mélange de *synapse* et de *node.*

Il n'y a **pas** de section séparée sur l'origine du nom, et **aucun** encadré ni équation « Synapse + Node ».

### 4.3 Les fondateurs (blanc, padding bas ≈ 160px)

- **En-tête** en flex (`space-between`, `align-items:flex-end`, gap 40px, padding-bottom 64px) :
  - à gauche, H2 (max-width 760px) : « Ceux qui construisent *vos outils.* » ;
  - à droite, phrase 16px / lh 1.6 `#5A6272`, max-width 380px, `balance` : « Du premier appel au suivi, vous parlez directement aux deux fondateurs. Ce sont eux qui conçoivent et développent votre projet. »
- **Grille 12 colonnes** : Antonino en colonnes 1→5, Killian en colonnes 7→11, **décalé de 64px vers le bas**.
- **Chaque fondateur** :
  - **Photo** : **reprends exactement les photos actuelles du site**, `/equipe/AntoEquipe.webp` et `/equipe/KillianEquipe.webp`, via `next/image`.
    - Cadre **carré** (`aspect-ratio: 1/1`), **max-width 460px**, radius 18px.
    - Fond `linear-gradient(180deg,#EEF2F8 0%,#E2E8F1 100%)`.
    - Image en `object-fit: cover` avec `mix-blend-mode: multiply`, pour que le fond blanc de la photo prenne la teinte du cadre. `object-position` : Antonino `50% 18%`, Killian `50% 12%`.
    - `alt` : « Antonino Lo Bianco, cofondateur de Synode » / « Killian Schoebben, cofondateur de Synode ».
  - **Nom** (margin-top 28px) : 34px / lh 1.1 / ls −1.2px / 500, avec le prénom en encre et le nom de famille en accent. Exemple : « Antonino *Lo Bianco* ».
  - **Rôle** (margin-top 10px) : 14px/500 `#3A64AE`.
  - **Texte** (margin-top 18px) : 17px / lh 1.65 `#5A6272`, max-width 520px.

| | Rôle | Texte |
|---|---|---|
| **Antonino** *Lo Bianco* | Cofondateur · Développeur logiciel, applications mobiles & sites web | Antonino développe les logiciels, les applications mobiles et les sites web de nos clients. Il part de vos processus pour livrer une solution intégrée à votre environnement. |
| **Killian** *Schoebben* | Cofondateur · Développeur logiciel, agents IA, automatisation & data | Killian développe des logiciels, conçoit les agents IA, automatise les tâches répétitives et exploite vos données pour en tirer des tableaux de bord utiles. Il transforme le besoin cadré en une solution testée et adaptée à votre activité. |

Reveals : Antonino en `left`, Killian en `right` (+120ms).

### 4.4 Ce qui guide chaque projet (blanc, padding bas ≈ 150px)

Mécanisme « titre fixe, contenu qui défile » (§3.4). Grille 12 colonnes :
- **colonne 1→5**, en `position: sticky; top: 120px` :
  - H2 sur 2 lignes : « Ce qui guide » `<br>` « *chaque projet.* » ;
  - dessous (margin-top 24px), 17px / lh 1.6 `#5A6272`, max-width 420px : « Quatre principes qu'on applique du premier appel au suivi, quelle que soit la taille du projet. »
- **colonne 7→12** : 4 blocs. Chaque bloc a un `min-height` de 260px, un padding de 30px en haut et 56px en bas, un filet haut `#E3E7EE` et une opacité de 1 (actif) ou 0.35 (les autres). Il contient :
  - un titre 34px / lh 1.1 / ls −1.2px / 500 ;
  - un sous-titre 17px/500 `#4A78C8` (margin-top 16px) ;
  - un texte 17px / 1.6 `#5A6272` (margin-top 12px, max-width 520px).

| Titre | Sous-titre | Texte |
|---|---|---|
| On part de votre activité. | Pas d'une solution toute faite. | Logiciel, IA, outils connectés ou site web : on commence par comprendre votre métier, vos outils et vos clients, puis on choisit ce qui vous sert vraiment. |
| Du sur-mesure, construit pour durer. | Solide, sécurisé et prêt à évoluer. | Chaque logiciel, application ou site est pensé pour grandir avec vous, avec des choix techniques expliqués simplement. |
| Tout est écrit avant de commencer. | Ce qu'on construit, le délai, le prix. | Le cadrage fixe le projet par écrit. Vous le validez avant la première ligne de code, et chaque changement est chiffré à part. |
| On reste là après. | Mise en ligne, formation et suivi. | Nous installons la solution, formons votre équipe et restons joignables. Les évolutions et le suivi peuvent continuer par contrat. |

### 4.5 Quatre métiers (blanc, padding bas ≈ 150px)

- **En-tête** en flex `space-between` (padding-bottom 56px) :
  - à gauche, **H2 à mot tournant** (composant existant) : « Quatre métiers pour » suivi de *vos logiciels. / votre IA. / vos outils. / votre site.*, avec les traits de progression dessous ;
  - à droite, étiquette « Ce que nous faisons » (13px/500, margin-top 12px).
- **Liste** : filet haut. Chaque ligne est un **lien** vers la page du service, avec `.row-h` et `.go`. Grille 12 colonnes, `align-items: baseline`, padding 30px 0, filet bas :
  - titre 26px / lh 1.15 / ls −0.7px / 500 (colonnes 1→5) ;
  - description 17px / 1.6 `#5A6272` (colonnes 6→10) ;
  - « Découvrir → » 14px/600 `#3A64AE` (colonnes 11→12, aligné à droite).
- Reveal : `stagger` depuis la gauche.

| Titre | Description | Lien |
|---|---|---|
| Développement logiciel | Des logiciels sur mesure, sur ordinateur, sur le web ou en SaaS. | `/services/developpement-logiciel` |
| Intelligence artificielle & automatisation | Des assistants qui trient, rédigent et répondent, avec un accès limité et une validation humaine. | `/services/ia-automatisation` |
| Intégration & systèmes connectés | Vos outils reliés entre eux : CRM, ERP, facturation, avec des flux documentés. | `/services/integration-systemes-connectes` |
| Sites web & applications mobiles | Des sites et des applications iPhone et Android soignés, construits pour durer. | `/services/site-web-application-mobile` |

Utilise les routes réelles des services du site si elles diffèrent.

### 4.6 Engagement (début du bleu nuit, §3.5)

Padding ≈ 150px haut / 90px bas. **Texte qui s'illumine au scroll** (§3.3), max-width 1120px, 44px / lh 1.18 / ls −1.4px / 500, blanc, accents `#8FAEE6` :
> Quand vous appelez Synode, vous parlez à *ceux qui construisent.* Pas d'intermédiaire entre vous et le code : les deux fondateurs suivent votre projet du premier appel à la mise en ligne, et *après.*

### 4.7 Ils nous font confiance (sombre)

- Padding-top ≈ 130px, sans padding latéral pour le bandeau, qui va d'un bord à l'autre de la fenêtre.
- Mention au-dessus, alignée sur la marge de la page (padding 0 80px, margin-bottom 36px) : « Ils nous font confiance », 13px/500 `#8C97AA`, reveal `up`.
- Dessous, **exactement le bandeau de logos du héro de l'accueil**. C'est le même composant (`.proof-strip` / `.logo-marquee`) avec :
  - les mêmes 7 logos blancs (`/clients/behybrid.png`, `betapro.png`, `baert.png`, `picarle.png`, `group-cleaning.png`, `glb-coaching.png`, `batisseurs-espoir.png`) ;
  - les mêmes hauteurs, la même opacité (.72), le même espacement et la même animation (60s, infinie, liste dupliquée) ;
  - le même masque en fondu sur les bords.
- Seuls **l'emplacement** et **la mention au-dessus** changent. Si le composant est figé dans le héro, extrais-le en composant réutilisable **sans changer son rendu sur l'accueil**.

### 4.8 Ce qu'en disent nos clients (sombre)

**Exactement la même section que sur l'accueil** : même composant, même design, même animation et même slider. Rappel de ce qu'elle affiche (padding ≈ 170px haut / 110px bas) :
- **En-tête** : H2 « Ce qu'en disent nos *clients* » (sans point final), avec dessous les traits de progression, un par témoignage. L'actif mesure 36px et passe en `#4A78C8`.
- **Chaque témoignage** (≈ 110px sous l'en-tête), sur une grille 12 colonnes centrée verticalement :
  - colonnes 1→3 : logo du client en blanc (BetaPro ≈ 36px de haut, BEHYBRID ≈ 14px, Bâtisseurs d'espoir ≈ 28px), puis le nom (18px/600 blanc, margin-top 22px), puis la fonction (15px `#8C97AA`, margin-top 8px) ;
  - colonnes 4→12 : un **filet vertical** 1px `rgba(201,209,222,.2)`, puis à 48px la citation (≈ 38px / lh 1.24 / ls −1.2px / 400 blanc, max-width ≈ 680px), avec le passage clé en Instrument Serif italique `#8FAEE6`.
- **Navigation** en bas à droite (≈ 120px sous la citation) : le compteur « 1 / 3 » (14px/500 `#C9D1DE`), puis deux boutons ronds de 48px (bordure 1px `rgba(201,209,222,.3)`, flèches ← →). Au survol, la bordure passe en `#8FAEE6` avec un halo `0 0 0 3px rgba(74,120,200,.45)`.
- **Animation** : un nouvel avis **glisse de droite à gauche toutes les 4 secondes**. Le logo et le nom partent en premier, puis la citation avec un léger décalage (≈ 820ms, `cubic-bezier(.77,0,.175,1)`). Le défilement se met en pause au survol. Les flèches font avancer ou reculer.
- **Contenu** : les 3 mêmes avis que sur l'accueil.
  1. Salvatore B., Entrepreneur, BetaPro : « Synode a pris le temps de comprendre notre métier avant de proposer quoi que ce soit. Nos devis et nos chantiers sont enfin suivis *au même endroit*. »
  2. Clara C., Manager, BEHYBRID : « Du site à la newsletter, tout est pensé pour nos membres. Synode a compris *l'esprit du club* et l'a traduit en outils simples, qu'on utilise chaque semaine. »
  3. Paolo L., Fondateur, Bâtisseurs d'espoir : « Pour une ASBL comme la nôtre, *chaque heure compte*. Synode nous a aidés à automatiser ce qui nous prenait du temps, sans jamais nous compliquer la vie. »

**Réutilise le composant et les données de l'accueil** (même source de données). Ne recrée pas un second slider.

### 4.9 CTA (sombre, padding-top ≈ 170px)

C'est le composant CTA de l'accueil. Seuls le titre et le texte changent :
- H2 : « Et si on construisait *votre prochain projet* ? »
- Texte : « Un logiciel, une application, un site web ou de l'IA : décrivez votre projet en une phrase, on en parle pendant 30 minutes. »
- Champ « Votre projet en une phrase » + bouton « Réserver un appel de 30 min → » (inchangés).

Le footer vient ensuite, inchangé.

## 5. Responsive

Reprends les breakpoints de l'accueil.

**≤ 1024px :**
- Histoire : l'étiquette passe au-dessus du texte, qui occupe toute la largeur.
- Fondateurs : 2 colonnes égales, sans décalage vertical, photos à 100% de leur colonne.
- Principes : le titre n'est plus fixe, il passe au-dessus ; tous les blocs sont à opacité 1.
- Métiers : le titre est au-dessus de la description, avec « Découvrir » dessous.
- Témoignage : le logo, le nom et la fonction passent au-dessus de la citation, sans filet vertical ; citation à ≈ 30px.

**≤ 640px :**
- Tout passe en une colonne : les fondateurs sont empilés, avec une photo carrée pleine largeur (max 420px).
- H1 et H2 suivent les `clamp()` de l'accueil ; citation à ≈ 24px.
- Les flèches du slider restent en bas à droite.
- **Aucun débordement horizontal à 375px**, bandeau de logos compris.

## 6. Accessibilité, SEO, i18n

- Un seul `<h1>`, des H2 par section, des H3 pour les principes, les métiers et les noms des fondateurs.
- Bandeau de logos : la liste dupliquée est en `aria-hidden`, et les logos de la première liste ont un `alt` avec le nom du client.
- Slider : `aria-roledescription="carousel"`, boutons avec `aria-label` (« Témoignage précédent » / « Témoignage suivant »), compteur en `aria-live="polite"`.
- Les mots du texte qui s'illumine doivent rester lisibles par les lecteurs d'écran, sans découpage étrange.
- Contraste ≥ 4.5:1 pour les petits textes.
- Metadata :
  - `<title>` « À propos · Synode, agence de développement logiciel & IA à Bruxelles » ;
  - meta description reprenant le lead ;
  - Open Graph ;
  - JSON-LD `AboutPage` + `Organization` (`foundingDate` 2026, `founder` × 2, adresse Bruxelles).
- Version **EN** (`/en/about` ou la route EN existante) : traduis tous les textes avec le système existant.

## 7. Vérification attendue

1. Build et lint sans erreur.
2. Captures à 1440×900 de chaque section, comparées à la maquette et à l'accueil :
   - même navbar et même footer ;
   - même hauteur de héro ;
   - mêmes marges, espacements entre sections et tailles de titres.
3. Héro : mêmes fond, grain et animation que les autres pages, avec une lueur placée différemment. Mets côte à côte tous les héros du site : aucun ne doit avoir le même dégradé.
4. Scroll complet :
   - les reveals arrivent de leur côté et les listes en cascade ;
   - l'histoire et l'engagement s'illuminent mot par mot ;
   - le titre « Ce qui guide chaque projet » reste fixe et le bloc actif s'allume ;
   - le mot tourne dans « Quatre métiers » ;
   - le fond passe du blanc au bleu nuit sans couture ;
   - le bandeau de logos est identique à celui de l'accueil ;
   - le slider est identique à celui de l'accueil, avec avance auto, pause au survol et flèches.
5. Tests à 1024px et 375px, puis avec `prefers-reduced-motion`.
6. `git diff` : navbar, menu hamburger, footer, accueil et autres pages **strictement inchangés**, sauf l'extraction éventuelle du bandeau de logos en composant, sans changement de rendu.
