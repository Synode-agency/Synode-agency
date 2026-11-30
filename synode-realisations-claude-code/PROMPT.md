# Prompt Claude Code — Pages Réalisations, Coory et Nexus (pixel perfect)

> **À lire en entier avant d’écrire la moindre ligne.** Ce dossier contient tout ce qu’il faut : ce fichier (la spécification), les **maquettes sources** (`maquettes/`), les **images** (`assets/`) et les **deux illustrations animées** (`composants/`).

## 0. Mission et règles absolues

Tu travailles sur le site Next.js de Synode (preview `refonte-simple--synode-agency.netlify.app`). L’accueil, `/services` et les 4 pages de service sont déjà redesignés : ce sont tes **références visuelles, techniques et d’animation**. Ta mission : **recoder au pixel près les 3 pages suivantes**.

| Page | Route | Maquette |
|---|---|---|
| Réalisations | `/realisations` | `maquettes/realisations.dc.html` |
| Étude de cas Nexus | `/realisations/nexus` | `maquettes/cas-nexus.dc.html` |
| Étude de cas Coory | `/realisations/coory` | `maquettes/cas-coory.dc.html` |

Si une page `/realisations` (ou des pages projet) existe déjà, **remplace entièrement son contenu** en gardant la route. Ne garde aucune ancienne section.

**Tu ne touches PAS à :**
- la **navbar** (logo, liens, menu « Services », FR/EN, bouton Contact) ni au **menu hamburger** mobile : identiques à l’accueil. Seul l’état actif du lien « Réalisations » doit s’allumer sur ces 3 pages, **si la navbar gère déjà un état actif** (sinon ne change rien et signale-le) ;
- le **footer** : identique, inchangé ;
- l’accueil, `/services`, les pages de service et leurs composants : tu les **réutilises** (si un composant doit accepter un nouveau contenu, ajoute une prop optionnelle sans changer son rendu existant) ;
- les tokens globaux (couleurs, polices, `--fond-nuit`, `--lueur-nuit`, `--grain-nuit`, échelles typographiques, conteneur `.col`).

**Tout le reste des 3 pages doit être recodé** : héros, sections, cartes, galeries, bandes sombres, CTA, liens, animations.

**Interdits** : icônes décoratives, numéros d’étape (01, 02…), pastilles/tags, cartes grises derrière les visuels, recadrage des captures, un mot seul sur la dernière ligne d’un paragraphe.

## 1. Contenu du dossier

| Chemin | Rôle |
|---|---|
| `PROMPT.md` | Ce document : la spécification complète. |
| `maquettes/*.dc.html` | **Source de vérité** pour les valeurs exactes (styles inline). Format : HTML + trous `{{ x }}` remplis par la logique ; `<sc-for list="{{ l }}" as="i">` = boucle ; `<sc-if value>` = condition ; `data-rv` = reveal ; `data-rvx` = reveal latéral ; `data-words` = texte révélé mot par mot ; `<dc-import name="…">` = illustration animée ; le JSON `PAGE` en bas contient les listes et textes. Les **textes de ce PROMPT.md priment** en cas de différence. |
| `assets/realisations/` | Captures des 4 sites clients (800×500, voir §11). |
| `assets/cases/` | Captures Coory et Nexus (desktop 2000px de large, téléphones 622×1247 **avec leur cadre réel**, fond transparent). |
| `assets/logos/` | Logos Coory (clair) et Nexus (argenté). |
| `composants/nexus-showcase/` | Illustration Nexus animée **prête à intégrer** (JS/CSS vanilla + wrapper React + README). |
| `composants/coory-visuel/coory-visuel.dc.html` | Illustration Coory animée (code de référence à porter en React, §7.2). |

Copie les images dans `public/images/realisations/…` (ou le dossier d’images existant), **converties en WebP/AVIF** via `next/image` (ou le pipeline existant), sans les recadrer. Mets à jour les chemins en conséquence.

## 2. Méthode obligatoire avant de coder

1. Lis le code de l’accueil, de `/services` et des pages de service. Liste les composants réutilisables : héro sombre (`.studio-hero.home-dark-band.home-hero-dark`, halo `--lueur-nuit`, grain `--grain-nuit`), animation des lignes du H1, en-têtes à **mot tournant** (`.titre-anime`, `.titre-anime-fente`, `.titre-anime-traits`), **texte révélé mot par mot** (`.approach-word`), **changement de fond blanc → bleu nuit au scroll** (`home-dark-band` / variables), CTA « Qu’aimeriez-vous construire ? » (`tTOVXa_*`), wrappers `band band--base rf-section`, `.section-heading`, lien `.go` (flèche qui glisse), `.btn.btn--primary`, reveals au scroll, lignes de liste avec hover (`.row-h`).
2. **Réutilise-les.** Marges latérales (`.col`, ≈ 80px à 1440px), espacements entre sections, tailles H1/H2 : **strictement identiques à l’accueil**. Les px de ce document sont mesurés à **1440px** de large ; quand l’accueil utilise un token ou un `clamp()`, utilise-le.
3. Crée **un seul gabarit d’étude de cas** (`CaseStudyPage`) alimenté par deux fichiers de contenu (`nexus.ts`, `coory.ts`) — les deux pages ont exactement la même structure. Crée un composant `ProjectFeature` pour les 2 projets de la page Réalisations et `ClientSiteCard` pour les 4 sites.
4. Ouvre les 3 maquettes dans un navigateur (ou lis leur HTML) pour vérifier chaque valeur avant de coder.

## 3. Direction artistique (rappel, déjà dans le code)

| Rôle | Valeur |
|---|---|
| Fond sombre | `#090F1F` + halo radial + grain (bruit SVG 220px, opacité ≈ .18) |
| Fond clair | `#FFFFFF` |
| Encre | `#0B1424` ; texte secondaire `#5A6272` ; texte courant `#3B4352` |
| Accent | `#4A78C8` sur blanc ; `#8FAEE6` sur sombre ; petits liens `#3A64AE` |
| Texte sur sombre | `#FFFFFF`, `#E3E8F0`, `#C9D1DE`, `#B9C5D8`, `#8C97AA` |
| Filets | `#E3E7EE` sur blanc ; `rgba(201,209,222,.16)` sur sombre |
| Encadré gris | fond `#F8F9FB`, bordure `#E3E7EE`, radius 12–18px |
| Polices | Manrope (titres 500) ; **accent = Instrument Serif italique 400** |
| Courbe | `cubic-bezier(.2,.8,.2,1)` |

Typo à 1440px : **H1 70px** / lh 1.04 / ls −2.1px / 500 · **H2 52px** (token H2 de l’accueil) / lh 1.04 / ls −2.8px / 500 · lead sombre 19.36px / lh 1.6 / `#B9C5D8`.

Convention : un texte entre `*astérisques*` = **mot accent** (Instrument Serif italique, `#4A78C8` sur blanc, `#8FAEE6` sur sombre, ls ≈ −0.8px).

Tous les paragraphes : `text-wrap: pretty` ; phrases courtes à droite d’un titre : `text-wrap: balance`. **Jamais un mot seul sur la dernière ligne** (vérifie à 1440, 1280, 1024 et 375px).

## 4. Système d’animations (à soigner particulièrement)

Crée (ou réutilise) **un hook/composant unique de reveal** (`useReveal` / `<Reveal variant>`) basé sur un seul `IntersectionObserver` partagé : `threshold: .15`, `rootMargin: "0px 0px -8% 0px"`, **une seule fois**, `transition: opacity .9s, transform .9s` en `cubic-bezier(.2,.8,.2,1)`, `will-change` retiré à la fin. Variantes :

| Variante | Départ | Usage |
|---|---|---|
| `up` | `opacity:0; translateY(28px)` | titres H2, paragraphes, encadrés, notes |
| `left` | `opacity:0; translateX(-40px)` | bloc placé **à gauche** d’une composition à 2 blocs, lignes de liste |
| `right` | `opacity:0; translateX(40px)` | bloc placé **à droite** d’une composition à 2 blocs |
| `rise` | `opacity:0; translateY(48px) scale(.98)` | grandes images pleine largeur, téléphones |
| `stagger` | enfants en `up` (ou `left`), délai **+80ms** par enfant | listes, colonnes, légendes |

**Règles de choix (logiques, à appliquer partout) :**
- **Deux blocs côte à côte** → chacun vient **de son côté** : le bloc de gauche en `left`, celui de droite en `right`, lancés ensemble (le second +120ms). Ex. : texte + carte animée sur Réalisations (Nexus : texte gauche/carte droite ; Coory : carte gauche/texte droite) ; « Contexte » + « En bref » ; titre + note des Objectifs.
- **Grille de 2 cartes** (sites clients) → carte de gauche `left`, carte de droite `right`, ligne par ligne.
- **Listes et lignes** (« Ce qu’on a construit », « En bref », légendes) → l’une après l’autre, `stagger` +80ms. Les lignes de « Ce qu’on a construit » viennent de la gauche (`left` + stagger), comme les listes des pages de service.
- **Colonnes** (Objectifs, 3 colonnes) → de gauche à droite, `up` + stagger 100ms.
- **Images** : une capture pleine largeur monte (`rise`) ; dans l’escalier, la capture de gauche vient de la gauche, celle de droite de la droite ; les téléphones montent (`rise`), le second avec +180ms.
- **Héro** : lignes du H1 qui montent dans un masque (`translateY(105%) → 0`, 1.1s, 2e ligne +0.14s — animation existante de l’accueil) ; fil d’Ariane, lead et visuel en fondu montant (1s, délai .45s). Le visuel animé du héro démarre son animation quand il est visible.
- **Titres à mot tournant** : mécanisme existant (mot en Instrument Serif qui glisse verticalement, traits de progression dessous).
- **Textes révélés au scroll** (Contexte, déclaration de la bande sombre) : mécanisme `.approach-word` de l’accueil — chaque mot passe d’opacité 0.16 à 1 selon la progression du scroll (`p = clamp((innerHeight·0.8 − top) / (height + innerHeight·0.15))`, mot i allumé si `(i+0.5)/n ≤ p`, transition .35s) ; mots accent en Instrument Serif.
- **Fond blanc → bleu nuit** : sur les 3 pages, la fin de page passe au bleu nuit. **Ce n’est pas une section sombre posée sous une section blanche** : c’est le **même changement de fond animé au scroll que sur l’accueil** (le fond passe de `#FFFFFF` à `#090F1F` à l’arrivée de la première section sombre, halo et grain apparaissent, le texte passe en clair, et l’inverse quand on remonte). Les sections sombres consécutives partagent **un fond continu, sans couture**. Le retour au blanc (section « Projet suivant » et footer) suit le mécanisme existant.
- **Hovers** : `.go` (flèche +5px), images `.zoom` (scale 1.04 en 1.2s), lignes `.row-h` (fond `#F8F9FB` + padding horizontal 16px), cartes projet : légère montée −6px.
- `prefers-reduced-motion: reduce` : aucun mouvement, tout visible, illustrations figées sur leur état statique.

## 5. Page `/realisations`

### 5.1 Héro (sombre)
- Fond `#090F1F` + grain + halos : `radial-gradient(ellipse 70% 60% at 30% 110%, #4a597770 0%, #26324e48 45%, transparent 75%), radial-gradient(ellipse 35% 45% at 85% 20%, #4a597740 0%, transparent 70%)` (différent de tous les autres héros du site).
- Padding ≈ 130px haut / 140px bas sous la navbar. Pas de fil d’Ariane, pas de bouton, **pas de barre de chiffres**.
- H1 (max-width 1000px), 2 lignes : « Des outils en production, » / « construits pour *un vrai usage.* »
- Lead (margin-top 32px, max-width 640px) : « Logiciels, intelligence artificielle et sites web : voici ce que nous avons conçu pour nos clients. »

### 5.2 Projets phares (blanc, padding 90px haut / 40px bas) — **Nexus d’abord, Coory ensuite**
Chaque projet : `<article>` grille 12 col., `align-items:center`, padding 60px 0, filet haut `#E3E7EE`.
- **Bloc texte** (5 colonnes) : catégorie 13px `#5A6272` · nom H2 52px / ls −2px · phrase d’accroche Instrument Serif italique 26px / lh 1.25 `#4A78C8` (margin 14px) · description 17px / lh 1.65 `#3B4352` (margin 22px) · « Ce qu’on a fait : … » 14px (filet haut, padding-top 18px) · « Statut : … » 14px · [Nexus seulement] encadré note (`#F8F9FB`, bordure, radius 12px, padding 16px 18px, 14px) · bouton pilule contour encre 48px « Voir l’étude de cas → » (hover fond encre / texte blanc).
- **Carte visuelle** (6 colonnes) : lien vers l’étude de cas, radius 20px, `overflow:hidden`, padding 40px 34px, **`aspect-ratio: 10/7` identique pour les deux cartes** (≈ 630×440px), contenu centré verticalement ; **l’illustration animée joue dans la carte**.

| | Nexus (1er) | Coory (2e) |
|---|---|---|
| Disposition | texte col 1→5, carte col 7→12 | carte col 1→6, texte col 8→12 |
| Fond de carte | **clair** : `linear-gradient(160deg,#EEF2F8 0%,#DCE4F0 100%)` + `radial-gradient(ellipse 80% 70% at 75% 0%, #FFFFFF 0%, transparent 70%)`, pas de grain | **sombre** : `#090F1F` + `radial-gradient(ellipse 70% 60% at 20% 0%, #4a597775 0%, #26324e4d 45%, transparent 75%)` + grain |
| Illustration | Nexus Showcase (§7.1) | Coory Visuel (§7.2) |
| Catégorie | Notre outil interne · Prospection B2B | Plateforme · Espace coach |
| Accroche | Notre prospection, propulsée par l’IA. | Tout le métier de coach, dans un seul outil. |
| Description | Notre propre logiciel de prospection. Il repère les entreprises qui correspondent à nos solutions, rassemble les informations utiles, les classe par pertinence et prépare un premier message. Chaque envoi est relu et validé par une personne. | Une idée de GLB Coaching, un coach sportif bruxellois, que nous développons pour lui. Coory réunit ses sportifs, ses programmes, son agenda et ses paiements, avec un assistant IA pour l’aider au quotidien. L’espace coach est en bêta : il l’utilise chaque jour et ses retours guident la suite. À terme, GLB Coaching veut proposer Coory à d’autres coachs, à l’international et sur les stores. |
| Ce qu’on a fait | logiciel sur mesure, agent IA, intégration de sources publiques | espace coach sur ordinateur et téléphone, assistant IA |
| Statut | en production chez Synode | espace coach en bêta, en cours de développement |
| Note | Nexus est l’outil que nous utilisons pour notre propre prospection : il n’est pas à vendre. Ce que vous voyez est une démo, avec des entreprises et des personnes fictives. | — |

Reveals : bloc texte depuis son côté, carte depuis l’autre côté (§4).

### 5.3 Sites web (blanc, padding 80px haut / 150px bas)
- H2 à mot tournant : « Des sites pour » + des associations. / des commerces. / des communautés. / des entreprises. (traits de progression dessous).
- 64px dessous : grille **2 colonnes**, gap 24px, row-gap 72px. Chaque site : **la capture seule** (pas de carte : image `width:100%`, radius 14px, bordure 1px `#E3E7EE`, lien vers le site, `.zoom`) ; dessous (margin-top 24px) en flex `space-between / baseline` : nom 26px / ls −0.7px / 500 **et, sur la même ligne à droite**, le domaine 14px/500 `#3A64AE` suivi de « ↗ » (lien `.go`) ; catégorie 13px `#5A6272` (margin-top 6px) ; description 16px / 1.6 `#3B4352` (max-width 560px, margin-top 12px) ; « Ce qu’on a fait : … » 14px (`#5A6272`, valeur en encre).

  | Nom | Image | Catégorie | Domaine | Description | Ce qu’on a fait |
  |---|---|---|---|---|---|
  | Bâtisseurs d’Espoir | `assets/realisations/batisseurs.png` | ASBL · Site associatif | [batisseursdespoir.be](https://batisseursdespoir.be/) | Une ASBL qui agit depuis 2008 aux côtés des personnes vulnérables, en Belgique et au Togo. Le site présente ses actions et ses événements, et facilite les dons. | site web en quatre langues, pages projets et événements, parcours de don |
  | BEHYBRID Run Club | `assets/realisations/behybrid.png` | Communauté · Site de club | [behybridrunclub.com](https://www.behybridrunclub.com/) | Un run club bruxellois qui réunit des coureurs de tous niveaux chaque semaine. Un site à l’énergie du club, avec le calendrier des sorties. | identité web, site du club, calendrier des événements |
  | Baert Antiquités | `assets/realisations/baert.png` | Commerce · Site métier | [baert-antiquites.be](https://www.baert-antiquites.be/) | Un antiquaire spécialisé dans l’estimation et l’achat d’antiquités en Belgique. Le site met en avant ses expertises et permet de demander une estimation en ligne. | site bilingue FR/NL, demande d’estimation en ligne, contenus pour Google |
  | Group Cleaning & Services | `assets/realisations/groupservices.png` | Entreprise · Site de services | [groupservices.be](https://www.groupservices.be/fr/services/desinfection/) | Une entreprise de nettoyage professionnel. Chaque service a sa page et son formulaire de devis détaillé : surface, fréquence et délai. | pages de services, formulaires de devis, site multilingue |

Liens externes : `target="_blank" rel="noopener"`.

### 5.4 Bande sombre (changement de fond §4)
- Déclaration révélée mot par mot (padding 150px haut / 90px bas, max-width 1120px, 44px / lh 1.18 / ls −1.4px / 500, blanc, accents `#8FAEE6`) :
  > Derrière chaque projet, il y a une *équipe* qui travaille autrement aujourd’hui. On ne livre pas un fichier et on disparaît : on *installe,* on *explique* et on reste là quand l’outil doit évoluer.
- CTA de l’accueil (padding-top 170px) : H2 « Et si votre projet était *le prochain* ? » · texte « Un logiciel, un site, une application, un agent IA ou des outils à relier : décrivez votre projet en une phrase, on en parle pendant 30 minutes. » · champ « Votre projet en une phrase » + bouton « Réserver un appel de 30 min → ».
- Puis footer.

## 6. Gabarit d’étude de cas (`/realisations/nexus` et `/realisations/coory`)

### 6.1 Héro (sombre) + visuel qui **déborde** sur le blanc
- Fond `#090F1F` + grain + halo propre à chaque projet (§8, §9).
- Padding ≈ 100px haut / 80px bas : fil d’Ariane 13px `#8C97AA` « Réalisations / *Nom* » (lien → `/realisations`, nom en `#C9D1DE`) ; H1 2 lignes (margin-top 28px, max-width 1100px), 2e ligne entièrement en accent ; lead (margin-top 32px, max-width 680px).
- **Pas de barre Client / Ce qu’on a fait / Statut.**
- **Visuel** : l’illustration animée, pleine largeur du conteneur (≈ 1280px), **sans carte ni fond derrière** (détourée). Le fond sombre du héro **s’arrête au niveau du premier élément du menu de l’illustration** (Nexus : 165px, Coory : 190px sous le haut du visuel à 1440px) ; le reste du visuel déborde sur la section blanche suivante. Implémentation : `padding-bottom: var(--cut)` sur le héro + `margin-top: calc(-1 * var(--cut))` et `position:relative; z-index:1` sur le visuel (le halo et le grain sont dans un calque absolu limité au héro). Mets `--cut` à l’échelle de la largeur (ex. `calc(var(--cut-1440) * min(100vw, 1440px) / 1440px)`).

### 6.2 Contexte (blanc, padding 150px / 150px)
Grille 12 col. : col 1→7 : étiquette « Le contexte » (13px/500, margin-bottom 28px) + **texte révélé mot par mot** 40px / lh 1.2 / ls −1.3px / 500 encre ; col 9→12 (padding-top 52px) : « EN BREF » (12px, ls 1.2px, majuscules, `#5A6272`) puis lignes (padding 18px 0, filet bas) : libellé 13px gris + valeur 17px/500 encre. Reveals : texte `left`, En bref `right` + stagger.

### 6.3 Ce qu’on a construit (blanc, padding bas 150px)
En-tête flex `space-between` : H2 « Ce qu’on a *construit.* » (max-width 760px) + nom du projet 13px/500 à droite ; 56px dessous, liste filet haut ; chaque ligne grille 12 col. `align-items:baseline`, padding 32px 0, filet bas, `.row-h` : titre 26px / lh 1.15 / ls −0.7px / 500 (col 1→5) + description 17px / 1.6 `#5A6272` (col 6→12). Reveal `left` + stagger.

### 6.4 Écrans (blanc, padding bas 170px)
Galerie en 3 temps : grande capture, bloc « Sur téléphone » avec deux téléphones décalés, deux grandes captures en escalier. Détails et fichiers en §8/§9.

### 6.5 Démo (blanc, padding bas 150px)
Encadré `#F8F9FB`, bordure, radius 18px, padding 56px, grille 12 col. : col 1→7 étiquette + H2 + texte 17px ; col 9→12 infos + bouton pilule encre 52px. Contenu en §8/§9.

### 6.6 Bande sombre (changement de fond §4)
- **IA** (padding 150px / 90px) : H2 sur **2 lignes** (« titre, » `<br>` « *accent.* ») ; **dessous**, empilés (max-width 860px) : paragraphe 20px / 1.6 `#E3E8F0` (margin-top 32px) puis citation Instrument Serif italique 28px / 1.3 `#8FAEE6` avec filet haut sombre (margin-top 28px, padding-top 22px).
- **Objectifs** (padding 170px / 90px) : flex `space-between / flex-end` : H2 (max-width 720px) à gauche, note 16px `#B9C5D8` (max-width 400px, balance) à droite ; 64px dessous, 3 colonnes (gap 24px), filet haut sombre, padding-top 24px, texte 20px / 1.45 / 500 blanc.
- **CTA** (padding-top 170px), composant de l’accueil.

### 6.7 Projet suivant (retour au blanc)
Lien pleine largeur (padding 56px 0, filet bas) : petit libellé 13px gris + nom 52px / ls −2px à gauche, flèche « → » 40px `#4A78C8` à droite (glisse au hover). Puis footer.

## 7. Illustrations animées

### 7.1 Nexus Showcase — `composants/nexus-showcase/` (prêt)
Interface Nexus **entièrement reconstruite en HTML/CSS/SVG** (aucune capture) : desktop + téléphone qui s’animent **en même temps** (desktop ≈ 30s par boucle : lancement de la prospection, file qui progresse, ciblage, recherche filtrée dans Leads, clic « Intéressé » dans Appels ; mobile ≈ 14s par boucle : défilement, menu latéral, liste des leads). Pause hors écran, `prefers-reduced-motion` géré.
- Intègre-le tel quel avec `NexusShowcase.tsx` (lis son `README.md`) : copie `nexus-showcase.js`, `nexus-showcase.css` et `assets/nexus-logo-silver.png` dans `public/nexus/`. Charge le composant côté client uniquement (`dynamic(..., { ssr: false })`).
- Utilisé **deux fois** : héro de `/realisations/nexus` et carte Nexus de `/realisations`. Il s’adapte à la largeur de son conteneur (disposition desktop dès 480px).
- Tu peux le convertir en composant React/TypeScript natif si tu préfères, **à condition de garder un rendu et une timeline identiques**.

### 7.2 Coory Visuel — `composants/coory-visuel/coory-visuel.dc.html` (à porter)
**Si l’accueil contient déjà cette illustration Coory animée** (ordinateur + téléphone), réutilise ce composant existant. Sinon, porte ce fichier en composant React fidèle :
- Le HTML entre `<x-dc>` et `</x-dc>` est le rendu ; la classe `Component` en bas est la logique. `renderVals()` calcule toutes les valeurs à partir d’un temps `t` qui boucle de 0 à **26s** (`L = 26`) ; `{{ x }}` = valeur renvoyée par `renderVals()`, `<sc-for>` = `.map()`, `<sc-if>` = rendu conditionnel.
- Scène fixe de **800×500px** mise à l’échelle de la largeur du conteneur (`transform: scale(largeur/800)`), `aspect-ratio: 16/10`, fond transparent, `overflow: visible`.
- Garde exactement : les positions, couleurs (violet Coory `#7C5CFA`), textes, trajectoires du curseur et du doigt (fonction `path`), timings (`inr`, `seg`), saisies caractère par caractère, et le logo `assets/logos/coory-logo-light.png` (le fichier référence `assets/coory-logo-light.png` : adapte le chemin).
- Implémente la boucle avec `requestAnimationFrame` (≈ 30 fps suffisent), pause hors écran (IntersectionObserver), état figé à `t = 21.5` si `prefers-reduced-motion`.
- Utilisé **deux fois** : héro de `/realisations/coory` et carte Coory de `/realisations`.

## 8. Contenu — `/realisations/nexus` (Nexus)

Gabarit §6. Valeurs propres à cette page :

- **Héro**
  - Halo : `radial-gradient(ellipse 60% 60% at 15% 30%, #4a597770 0%, #26324e48 45%, transparent 75%), radial-gradient(ellipse 40% 50% at 90% 90%, #4a597740 0%, transparent 70%)`
  - Fil d’Ariane : Réalisations / Nexus
  - H1 ligne 1 : « Notre prospection commerciale, » · ligne 2 (accent) : « *propulsée par l’IA.* »
  - Lead : « Nexus est le logiciel que nous utilisons chaque jour pour trouver de nouveaux clients. Il fait le travail de veille et de qualification, et prépare un premier contact pertinent. »
  - Visuel : **Nexus Showcase animé (§7.1)**
  - Le fond du héro s’arrête **165px sous le haut du visuel** (à 1440px ; c’est le niveau du premier élément du menu dans l’illustration).
- **Contexte** (texte révélé mot par mot, mots accent entre astérisques) :
  > Une équipe commerciale passe des heures à chercher des entreprises, à comprendre leur activité et à décider qui contacter. Nous avons construit Nexus pour faire ce travail de *veille* et de *qualification* à notre place, et pour préparer un *premier* *contact* adapté à chaque entreprise.
- **En bref**
  | Libellé | Valeur |
  |---|---|
  | Usage | Prospection B2B de Synode |
  | Zone | Bruxelles et Belgique |
  | Sources | Informations professionnelles publiques |
  | Intelligence artificielle | Analyse et préparation, envoi validé par une personne |
- **Ce qu’on a construit**
  | Titre | Description |
  |---|---|
  | Veille des entreprises | Repérer les entreprises dont l’activité correspond à nos solutions, à partir de sources professionnelles publiques. |
  | Qualification par l’IA | Rassembler les informations utiles, comprendre l’activité de chaque entreprise et lui attribuer un score de pertinence. |
  | Préparation du premier contact | Un message personnalisé préparé pour chaque entreprise qualifiée, prêt à être relu. |
  | Suivi de la prospection | Une vue d’ensemble du parcours, de la découverte au premier contact, avec les appels et les relances. |
- **Écrans** (§6.4)
  1. **Grande capture desktop** pleine largeur : `assets/cases/nexus-desk-discovery.png`, alt « Écran Discovery de Nexus ». Légende : **Discovery.** Les recherches se lancent à la main ou selon un planning, et la file de traitement se suit en direct.
  2. **Bloc « Sur téléphone »** (margin-top 170px) — grille 12 col., `align-items:center` :
     - col 1→4 : étiquette « Sur téléphone » (13px/500) ; H3 38px / lh 1.12 / ls −1.2px / 500, `text-wrap:balance` : « Le même outil, *partout.* » ; texte 17px/1.6 `#5A6272` (margin-top 24px) : « La prospection se pilote aussi depuis un téléphone : les leads, leur statut et tout le menu restent à portée de main. » ; puis 2 lignes de légende (15px, filets haut/bas `#E3E7EE`, padding 16px 0) : **Leads.** Chaque entreprise avec son score et son statut. / **Menu.** Toutes les étapes, de la découverte aux erreurs.
     - col 6→12 : les **deux téléphones côte à côte** (flex centré, gap 56px), chacun **290px de large** (les PNG incluent déjà le vrai cadre du téléphone, fond transparent : ne pas ajouter de cadre), `filter: drop-shadow(0 34px 44px rgba(11,20,36,.2))`. Le **second est décalé de 110px vers le bas** (`margin-top:110px; margin-bottom:-110px`, et `padding-bottom:110px` sur le conteneur). Fichiers : `assets/cases/nexus-phone-leads.png` puis `assets/cases/nexus-phone-menu.png`.
  3. **Deux grandes captures en escalier** (margin-top 170px, grille 12 col., row-gap 96px) :
     - col 1→9 : `assets/cases/nexus-desk-leads.png` — légende **Leads.** Les entreprises trouvées, leur contact, leur score ICP et leur statut, dans un seul tableau.
     - col 4→12 (dessous) : `assets/cases/nexus-desk-appels.png` — légende **Appels.** Les meilleurs leads d’abord, et un clic enregistre le résultat de l’appel.

  Captures desktop : `width:100%; height:auto`, **jamais recadrées**, radius 16px (18px pour la première), bordure 1px `#E3E7EE`, ombre `0 40px 80px -40px rgba(11,20,36,.25)`. Légendes : margin-top 20px, 14px / lh 1.6 `#5A6272`, max-width 560–620px, titre en `#0B1424`/600 suivi d’un point.
- **Démo** (§6.5)
  - Étiquette (13px/600 `#3A64AE`) : « Une démo, pas un produit »
  - H2 : « Un outil que nous *gardons pour nous.* »
  - Texte : « Nexus est notre propre logiciel de prospection : nous l’utilisons pour notre activité et il n’est pas à vendre. La démo le présente avec des entreprises et des personnes fictives, et aucune action n’y est réellement envoyée. Une solution similaire peut en revanche être conçue sur mesure pour votre équipe commerciale. »
  - Bouton noir pilule « Ouvrir la démo ↗ » → `https://demo.nexus.synode-agency.tech/` (`target="_blank" rel="noopener"`).
- **IA** (sombre) : H2 « L’IA analyse, » / « *une personne valide.* » · texte « L’IA analyse et synthétise les informations publiques recueillies sur chaque entreprise. Elle aide à comprendre son activité, à repérer des besoins possibles et à préparer le premier message. » · citation « La décision de contacter une entreprise et chaque envoi restent toujours validés par une personne. »
- **Objectifs** (sombre) : H2 « Ce que nous *cherchons à obtenir.* » · note droite « Ce sont des objectifs, pas des résultats mesurés : rien ne sera publié avant d’avoir été mesuré en conditions réelles. »
  - Réduire le temps passé à préparer une prise de contact.
  - Identifier plus vite les entreprises et les contacts pertinents.
  - Éviter de contacter des entreprises pour qui notre travail n’a pas de sens.
- **CTA** (sombre) : « Un outil de prospection pour *votre équipe* ? » · « Vos critères, vos sources, votre CRM : décrivez votre façon de prospecter en une phrase, on vous dit en 30 minutes ce qu’un outil sur mesure pourrait faire. »
- **Projet suivant** : « Projet suivant » / **Coory** → `/realisations/coory`

## 9. Contenu — `/realisations/coory` (Coory)

Gabarit §6. Valeurs propres à cette page :

- **Héro**
  - Halo : `radial-gradient(ellipse 55% 70% at 85% 35%, #4a597775 0%, #26324e4d 45%, transparent 75%)`
  - Fil d’Ariane : Réalisations / Coory
  - H1 ligne 1 : « Tout le métier de coach, » · ligne 2 (accent) : « *dans un seul outil.* »
  - Lead : « Une idée de GLB Coaching, coach sportif à Bruxelles, que nous développons pour lui. L’espace coach réunit ses sportifs, ses programmes, son agenda et ses paiements, avec un assistant IA pour l’aider au quotidien. Il est aujourd’hui en bêta. »
  - Visuel : **Coory Visuel animé (§7.2)**
  - Le fond du héro s’arrête **190px sous le haut du visuel** (à 1440px ; c’est le niveau du premier élément du menu dans l’illustration).
- **Contexte** (texte révélé mot par mot, mots accent entre astérisques) :
  > Le coach préparait ses programmes dans des *tableurs,* recopiait à la main les exercices, les allures et les charges, puis exportait chaque programme en PDF. Ses séances, ses sportifs et ses paiements vivaient dans des outils séparés. GLB Coaching a imaginé Coory pour rassembler tout ce travail dans *une* *seule* *application,* avec l’IA pour lui faire gagner du temps.
- **En bref**
  | Libellé | Valeur |
  |---|---|
  | Porteur du projet | GLB Coaching, Bruxelles |
  | Statut | Espace coach en bêta |
  | Disciplines | Musculation, running, Hyrox, hybride |
  | Utilisé sur | Ordinateur et téléphone |
  | Intelligence artificielle | Assistant validé par le coach |
- **Ce qu’on a construit**
  | Titre | Description |
  |---|---|
  | Fiches des sportifs | Objectifs, disponibilités, repères d’allure et de charge, historique : tout ce qu’il faut savoir sur chaque sportif. |
  | Programmes d’entraînement | Musculation, running, Hyrox ou hybride, construits à partir de modèles et remis au sportif en PDF. |
  | Agenda du coach | Séances individuelles, séances de groupe et rendez-vous, plusieurs par jour si besoin. |
  | Paiements et comptabilité | Paiements reçus, sommes à encaisser, dépenses et tâches du quotidien, suivis au même endroit. |
- **Écrans** (§6.4)
  1. **Grande capture desktop** pleine largeur : `assets/cases/coory-dashboard.png`, alt « Tableau de bord de Coory ». Légende : **Tableau de bord.** La prochaine séance, les tâches, les paiements de la semaine et les séances à venir, en un coup d’œil.
  2. **Bloc « Sur téléphone »** (margin-top 170px) — grille 12 col., `align-items:center` :
     - col 1→4 : étiquette « Sur téléphone » (13px/500) ; H3 38px / lh 1.12 / ls −1.2px / 500, `text-wrap:balance` : « La même application, *dans la poche.* » ; texte 17px/1.6 `#5A6272` (margin-top 24px) : « Entre deux séances, le coach consulte sa semaine et ses comptes sans ouvrir l’ordinateur. » ; puis 2 lignes de légende (15px, filets haut/bas `#E3E7EE`, padding 16px 0) : **Agenda.** La semaine, séance par séance. / **Comptabilité.** Gagné, dépensé et résultat du mois.
     - col 6→12 : les **deux téléphones côte à côte** (flex centré, gap 56px), chacun **290px de large** (les PNG incluent déjà le vrai cadre du téléphone, fond transparent : ne pas ajouter de cadre), `filter: drop-shadow(0 34px 44px rgba(11,20,36,.2))`. Le **second est décalé de 110px vers le bas** (`margin-top:110px; margin-bottom:-110px`, et `padding-bottom:110px` sur le conteneur). Fichiers : `assets/cases/coory-phone-agenda.png` puis `assets/cases/coory-phone-compta.png`.
  3. **Deux grandes captures en escalier** (margin-top 170px, grille 12 col., row-gap 96px) :
     - col 1→9 : `assets/cases/coory-programme.png` — légende **Programmes.** Un programme de 12 semaines organisé en phases, construit séance par séance et exporté en PDF.
     - col 4→12 (dessous) : `assets/cases/coory-assistant.png` — légende **Assistant IA.** « Je propose, tu décides » : l’assistant prépare séances, programmes et tâches, le coach valide.

  Captures desktop : `width:100%; height:auto`, **jamais recadrées**, radius 16px (18px pour la première), bordure 1px `#E3E7EE`, ombre `0 40px 80px -40px rgba(11,20,36,.25)`. Légendes : margin-top 20px, 14px / lh 1.6 `#5A6272`, max-width 560–620px, titre en `#0B1424`/600 suivi d’un point.
- **Démo** (§6.5)
  - Étiquette (13px/600 `#3A64AE`) : « Démo en ligne »
  - H2 : « Essayez Coory *vous-même.* »
  - Texte : « Un compte de démonstration partagé, avec l’assistant IA inclus. N’y mettez aucune donnée réelle : tout est remis à zéro chaque nuit. »
  - Sous le titre, colonne droite : « Adresse : **demo@synode-agency.com** » et « Mot de passe : **demo-synode** » (14px, lh 1.8, `#5A6272`, valeurs en `#0B1424`/600).
  - Bouton noir pilule « Ouvrir la démo ↗ » → `https://coory-beta.vercel.app/login` (`target="_blank" rel="noopener"`).
- **IA** (sombre) : H2 « Une IA qui propose, » / « *le coach décide.* » · texte « L’assistant aide le coach dans ses tâches courantes : ajouter une séance à l’agenda, créer une tâche, retrouver une information ou préparer un brouillon de programme à partir d’une simple demande. » · citation « Chaque action préparée par l’assistant est relue et validée par le coach avant d’être enregistrée. »
- **Objectifs** (sombre) : H2 « Ce que Coory *change pour le coach.* » · note droite « Coory est une grosse application, encore en développement. GLB Coaching utilise la bêta chaque jour et ses retours guident la suite. Les résultats chiffrés seront publiés une fois mesurés. »
  - Moins de temps passé à recopier des programmes et à exporter des PDF.
  - Toute l’activité au même endroit : sportifs, séances, paiements.
  - À terme, une application que GLB Coaching pourra proposer à d’autres coachs, à l’international et sur les stores.
- **CTA** (sombre) : « Une plateforme similaire pour *votre activité* ? » · « Une salle de sport, un club ou une structure de coaching qui veut centraliser son activité : décrivez votre besoin en une phrase, on en parle pendant 30 minutes. »
- **Projet suivant** : « Projet précédent » / **Nexus** → `/realisations/nexus`


## 10. Responsive

Reprends les breakpoints de l’accueil.
- **≤ 1024px** : projets phares en une colonne (texte puis carte, la carte garde `aspect-ratio:10/7`) ; sites en 1 colonne ; Contexte puis En bref empilés ; « Ce qu’on a construit » : titre au-dessus de la description ; bloc « Sur téléphone » : texte puis téléphones (240px chacun, décalage 60px) ; captures en escalier pleine largeur ; démo en une colonne ; Objectifs en 1 colonne ; `--cut` du héro réduit proportionnellement.
- **≤ 640px** : tout en une colonne ; téléphones 46% de large chacun, décalage 40px ; H1/H2 selon les `clamp()` de l’accueil ; les illustrations animées restent visibles (Nexus bascule en disposition mobile sous 480px). **Aucun débordement horizontal à 375px.**

## 11. Accessibilité, SEO, i18n
- Un seul `<h1>` par page ; H2 par section ; H3 pour les items.
- Illustrations animées : `role="img"` + `aria-label` (« Démonstration animée de Nexus sur ordinateur et téléphone », idem Coory) ; leur contenu interne est `aria-hidden`.
- Images : `alt` donnés ci-dessus ; `width`/`height` renseignés (pas de CLS) ; `loading="lazy"` sauf héro.
- Liens externes `rel="noopener"` ; contrastes ≥ 4.5:1 pour les petits textes.
- Metadata par page : `<title>` (« Réalisations · Synode », « Nexus · Étude de cas · Synode », « Coory · Étude de cas · Synode »), description, Open Graph (image : une capture du projet), JSON-LD `BreadcrumbList` sur les études de cas.
- Version **EN** (`/en/...`) : crée les 3 pages EN avec le système de traduction existant et traduis tous les textes.
- Liens internes : les sections « Réalisations » de l’accueil et des autres pages qui pointent vers des projets doivent mener vers `/realisations`, `/realisations/nexus` et `/realisations/coory` (**signale-moi** les liens que tu modifies).

## 12. Vérification attendue
1. Build et lint sans erreur.
2. Captures à 1440×900 de chaque section des 3 pages, comparées avec les maquettes : mêmes marges, espacements, tailles, couleurs ; mêmes navbar et footer que l’accueil.
3. Scroll complet de chaque page : reveals cohérents avec §4 (blocs qui arrivent de leur côté, listes en cascade), mot tournant, textes qui s’illuminent, **changement de fond blanc → bleu nuit au scroll sans couture**, héro dont le fond s’arrête dans l’illustration.
4. Les deux illustrations jouent dans les héros **et** dans les cartes de `/realisations` ; les cartes Nexus et Coory ont exactement la même taille ; la carte Nexus a son fond clair.
5. Tests à 1024px et 375px, puis avec `prefers-reduced-motion`.
6. `git diff` : navbar, menu hamburger, footer et accueil **strictement inchangés** (hors état actif « Réalisations » si déjà prévu).

## 13. Points à confirmer par Synode (ne bloque pas le développement)
- Orthographe du client Coory : « GLB Coaching » (à confirmer).
- Afficher publiquement les identifiants de la démo Coory (demo@synode-agency.com / demo-synode) ?
- Captures des sites clients en **meilleure résolution** (1600px de large minimum) : les fichiers fournis font 800×500.
- Ce que Synode a réellement réalisé pour Group Cleaning & Services.
