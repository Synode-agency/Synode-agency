"use client";

import Image from "next/image";
import { memo, useEffect, useRef, useState, type RefObject } from "react";
import { jakartaFont } from "@/lib/polices";
import { ApercuVisuel, signalerPret, usePremierGeste } from "./apercu-visuel";
import s from "./coory-visuel.module.css";

/**
 * L'ILLUSTRATION ANIMÉE DE COORY (pages Réalisations, 28/11/2026) :
 * l'espace coach sur ordinateur (agenda, puis tâches) et, devant, sur
 * téléphone (comptabilité, puis assistant IA). Deux scénarios sur une
 * même horloge de 26 s qui boucle.
 *
 * Portage fidèle de `coory-visuel.dc.html` : `valeurs(t)` est le
 * `renderVals()` de l'original (mêmes nombres, mêmes clés), le dessin est
 * son HTML, avec les styles fixes dans `coory-visuel.module.css` et ce qui
 * bouge en style inline. Les mouvements fluides restent des transitions
 * CSS, comme dans l'original : l'horloge ne fait que changer les valeurs.
 *
 * Le coût d'une image, à ménager : l'horloge avance environ 30 fois par
 * seconde, et l'illustration figure deux fois sur la page des
 * réalisations. Donc :
 *  - le pointeur et le doigt, qui glissent presque à chaque image, sont
 *    écrits directement dans le DOM, sans passer par React ;
 *  - React ne redessine que si une AUTRE valeur a changé (une lettre
 *    saisie, un clignotement, une page qui s'ouvre) : pendant un simple
 *    glissement du pointeur, il ne fait rien ;
 *  - et alors, seuls les morceaux dont les valeurs ont changé se
 *    redessinent (composants mémorisés, comparaison par contenu) : une
 *    lettre saisie dans l'assistant ne recalcule pas l'agenda.
 *
 * Rendu côté serveur à t = 21,5 s (programme créé, tâche ajoutée) : c'est
 * l'image qu'on voit sans JavaScript, et celle qui reste sous
 * `prefers-reduced-motion`.
 *
 * AVEC `apercu` (l'accueil et `/realisations`, 05/12/2026, audit SEO) : le
 * serveur ne rend que la racine et l'image fixe de cet instant ; la scène
 * ne se monte qu'au premier geste du visiteur (voir `apercu-visuel.tsx`),
 * et Google ne lit plus son texte comme celui de la page.
 */

const L = 26;
const T_FIGE = 21.5;
const SANS_MOUVEMENT = "(prefers-reduced-motion: reduce)";
const LARGEUR = 800;

/* =====================================================================
   LA CHRONOLOGIE : tout l'état visuel est une fonction de t.
   ===================================================================== */

/** Un point de passage du pointeur ou du doigt : [instant, x, y]. */
type Passage = readonly [number, number, number];

const R = "#E0304A",
  V = "#7B7BFA",
  Y = "#FDC254",
  G = "#27C9B5";

const NAV: readonly (readonly [string, string])[] = [
  ["Tableau de bord", "M3 11l9-7 9 7v9H3z"],
  ["Agenda", "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4"],
  ["Sportifs", "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21c0-4 3-6 7-6s7 2 7 6"],
  ["Programmes", "M6 3h9l4 4v14H6zM9 12h7M9 16h7"],
  ["Comptabilité", "M6 3h12v18H6zM9 7h6M9 12h.01M12 12h.01M15 12h.01"],
  ["Bibliothèque", "M4 5h7v15H4zM13 5h7v15h-7z"],
  ["Assistant IA", "M12 3l2 5.5L19.5 10 14 12l-2 6-2-6-5.5-2L10 8.5z"],
  ["Tâches", "M4 7h3M10 7h10M4 12h3M10 12h10M4 17h3M10 17h10"],
];
/* Le menu du téléphone : les six premières entrées du menu de l'ordinateur. */
const PM = NAV.slice(0, 6);

/** Une séance de l'agenda : [nom, heure, couleur, durée en heures, nouvelle]. */
type Evenement = readonly [string, number, string, number?, number?];
const EV: readonly (readonly Evenement[])[] = [
  [["Nadia E.", 7, R], ["Yanis K.", 8.25, R], ["Emma L.", 12.25, V], ["Lucas J.", 15.5, G]],
  [["Inès B.", 7, Y], ["Chloé M.", 8.25, R], ["Thomas P.", 12.25, V], ["Antoine M.", 13.5, R], ["Mehdi O.", 14.75, Y]],
  [["Thomas P.", 9, R, 1, 1], ["Léa V.", 12.25, Y], ["Manon", 15.5, R]],
  [["Nadia E.", 7, R], ["Chloé M.", 8.25, R], ["Thomas P.", 12.25, V], ["Maxime L.", 15, G]],
  [["Mobilité & gainage", 7, R], ["Yanis K.", 8.25, R], ["Emma L.", 12.25, V], ["Lucas J.", 14.5, G]],
  [["Run club", 8.5, V, 1.5], ["Circuit Hyrox", 10, Y, 1.25]],
  [],
];

const TRAJET_POINTEUR: readonly Passage[] = [
  [0, 520, 300], [0.8, 520, 300], [1.9, 40, 118], [2.3, 40, 118], [3.3, 400, 190], [3.7, 400, 190],
  [5.4, 508, 360], [6.5, 508, 360], [7.6, 330, 150], [8.7, 330, 150], [9.4, 40, 98], [10.7, 40, 98],
  [11.2, 40, 287], [11.6, 40, 287], [12.3, 200, 425], [14.8, 200, 425], [15.2, 360, 243], [17.6, 360, 243],
  [18.4, 420, 320], [25.3, 420, 320], [26, 520, 300],
];
const TRAJET_DOIGT: readonly Passage[] = [
  [0, 120, 200], [1.0, 120, 200], [1.5, 22, 47], [1.9, 22, 47], [2.5, 60, 198], [2.9, 60, 198],
  [3.9, 166, 391], [4.5, 166, 391], [5.1, 80, 333], [5.6, 80, 333], [7.2, 98, 395], [10.2, 98, 395],
  [10.5, 22, 47], [10.9, 22, 47], [11.4, 60, 94], [11.8, 60, 94], [12.3, 176, 47], [12.8, 176, 47],
  [13.2, 100, 380], [16.0, 100, 380], [16.3, 170, 392], [16.8, 170, 392], [19.8, 98, 282], [21, 98, 282],
];

const DT = "Coaching force";
const AM = "120";
const LN = "Préparation course";
const TN = "Envoyer le plan de course à Emma";
const UP = "Crée un programme running de 12 semaines pour Emma, avec repères, mesures et allures.";
const BH: readonly (readonly [number, number])[] = [[40, 8], [55, 14], [68, 10], [62, 18]];

const fmt = (h: number) => String(Math.floor(h)).padStart(2, "0") + ":" + String(Math.round((h % 1) * 60)).padStart(2, "0");
const eur = (x: number) => x.toFixed(2).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " €";

/* Les listes qui ne dépendent pas du temps, calculées une fois : la même
   référence d'une image à l'autre, donc rien à comparer. */
const UPCOMING = (
  [
    ["07:00", "Nadia El Amrani · Coaching force", "Musculation", R],
    ["08:15", "Yanis Khelifi · Coaching force", "Musculation", R],
    ["12:15", "Emma Laurent · Renfo coureur", "Running", V],
    ["17:30", "Lucas Janssens · Coaching hybride", "Hybride", G],
    ["19:00", "Small group Hyrox · 2 inscrits", "Hyrox", "#C98A12"],
  ] as const
).map(([h, n, tag, c]) => ({ h, n, tag, c }));
const DAYS = ["Lun|9", "Mar|10", "Mer|11", "Jeu|12", "Ven|13", "Sam|14", "Dim|15"].map((j, i) => {
  const [l, n] = j.split("|");
  return { l, n, c: i === 4 ? "#7C5CFA" : "#4A4D5A" };
});
const HOURS = [...Array(10)].map((_, i) => ({ t: String(8 + i).padStart(2, "0"), top: (i + 1) * 28 - 4 + "px" }));
const M_FIELDS = [
  { l: "Date", v: "11/11/2026" },
  { l: "Heure", v: "09:00" },
  { l: "Durée", v: "60 min" },
];

/**
 * L'état de l'illustration à l'instant `t` (secondes, de 0 à 26) : le
 * `renderVals()` de l'original, clé pour clé. Seules différences : les
 * données fixes sont sorties de la fonction (même contenu), la référence
 * DOM et l'échelle n'en font plus partie (le composant les gère), et
 * `saved`, calculé mais jamais affiché par l'original, a disparu.
 */
function valeurs(t: number) {
  const cl = (x: number) => Math.max(0, Math.min(1, x));
  /* La courbe de l'original : cubique, douce au départ et à l'arrivée. */
  const e = (x: number) => {
    x = cl(x);
    return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  };
  const seg = (a: number, b: number) => e((t - a) / (b - a));
  const inr = (a: number, b: number) => t >= a && t < b;
  /* La position sur un trajet : immobile sur un point, puis glissement
     adouci jusqu'au suivant. */
  const path = (K: readonly Passage[]): readonly [number, number] => {
    if (t <= K[0][0]) return [K[0][1], K[0][2]];
    for (let i = 1; i < K.length; i++) {
      if (t <= K[i][0]) {
        const a = K[i - 1],
          b = K[i],
          p = e((t - a[0]) / (b[0] - a[0]));
        return [a[1] + (b[1] - a[1]) * p, a[2] + (b[2] - a[2]) * p];
      }
    }
    const fin = K[K.length - 1];
    return [fin[1], fin[2]];
  };

  /* ---- L'ordinateur. ---- */
  const agenda = inr(2.15, 9.75),
    modal = inr(3.6, 6.4),
    added = inr(6.5, 9.75),
    glow = inr(6.5, 8.6),
    tasks = inr(11.55, 25.4);
  const [cx, cy] = path(TRAJET_POINTEUR);
  const press =
    inr(2.0, 2.15) || inr(3.4, 3.58) || inr(6.2, 6.38) || inr(9.55, 9.72) || inr(11.35, 11.52) || inr(12.55, 12.72) || inr(15.25, 15.42)
      ? 0.82
      : 1;
  const nD = Math.floor(cl((t - 4.0) / 1.1) * DT.length);
  const on = agenda ? 1 : tasks ? 7 : 0;
  const nav = NAV.map(([n, ic], i) => ({
    t: n,
    ic,
    mt: i === 6 ? "14px" : "0",
    bg: i === on ? "#F1EEFF" : (i === 1 && inr(1.8, 2.15)) || (i === 0 && inr(9.4, 9.75)) || (i === 7 && inr(11.2, 11.55)) ? "#F6F4FF" : "transparent",
    c: i === on ? "#7C5CFA" : "#4A4D5A",
  }));
  const cols = EV.map((list, d) => ({
    bg: d === 4 ? "#F6F3FF" : d % 2 ? "#FAFAFC" : "#FFFFFF",
    slot: d === 2 && inr(3.0, 3.7) ? 1 : 0,
    ev: list.map(([n, h, c, dur, isNew]) => ({
      n,
      time: fmt(h),
      c,
      tc: c === Y ? "#1C1C28" : "#FFFFFF",
      top: (h - 7) * 28 + 2 + "px",
      h: (dur || 1) * 28 - 4 + "px",
      op: isNew && !added ? 0 : 1,
      tf: isNew && !added ? "scale(.9)" : "scale(1)",
      sh: isNew && glow ? "0 0 0 2px #FFFFFF,0 0 0 4px #7C5CFA" : "none",
    })),
  }));

  /* ---- Le téléphone. ---- */
  const menu = inr(1.75, 2.95) || inr(10.8, 11.9),
    compta = inr(2.95, 11.9),
    ai = inr(12.8, 25.4),
    s1 = inr(4.35, 5.5),
    s2 = inr(5.55, 7.75);
  const [px, py] = path(TRAJET_DOIGT);
  const tapP =
    inr(1.55, 1.75) || inr(2.75, 2.95) || inr(4.15, 4.35) || inr(5.3, 5.5) || inr(7.5, 7.7) || inr(10.7, 10.9) || inr(11.6, 11.8) || inr(12.6, 12.8) || inr(16.45, 16.65) || inr(20.55, 20.75)
      ? 0.72
      : 1;
  const nA = Math.floor(cl((t - 6.2) / 0.6) * AM.length);
  const k = seg(8.0, 9.0) * (t < 11.9 ? 1 : 0);
  const pmOn = inr(2.6, 2.95) || inr(10.8, 11.6) ? 4 : 0;
  const bars = BH.map(([h, d]) => ({ h: h + "%", d: d + "%", c: "#CDBFFD" })).concat([{ h: 80 + 18 * k + "%", d: "12%", c: "#7C5CFA" }]);
  /* Une saisie caractère par caractère, de l'instant a à l'instant b. */
  const typ = (texte: string, a: number, b: number) => texte.slice(0, Math.floor(cl((t - a) / (b - a)) * texte.length));
  const blink = Math.floor(t * 3) % 2 === 0 ? 1 : 0;
  const listMade = t >= 14.5,
    taskMade = t >= 17.5;
  const nl = typ(LN, 13.0, 14.1),
    nt = typ(TN, 15.6, 17.1);
  const sent = t >= 16.6,
    ct = typ(UP, 13.3, 16.1);

  const tiles: readonly (readonly [string, number, string, number?])[] = [
    ["Aujourd’hui", 2, "#7C5CFA"],
    ["À venir", 0, "#16161F"],
    ["Toutes", taskMade ? 3 : 2, "#16161F", 1],
    ["Terminées", 0, "#8A8D9A"],
  ];
  const lists: readonly (readonly [string, string, string, number?])[] = [
    ["Programmes", "1", "#7B7BFA"],
    ["Facturation", "1", "#FDC254"],
    ["Fiches sportifs", "0", "#27C9B5"],
    ["Bibliothèque", "0", "#E0304A"],
    ...(listMade ? [[LN, taskMade ? "1" : "0", "#A78BFA", 1] as const] : []),
  ];
  const taskRows: readonly (readonly [string, string, string, string, string, number?])[] = [
    ["Préparer le bloc 2 du programme de Lucas", "LJ", "Lucas Janssens", "#7B7BFA", "Programmes"],
    ["Relancer Sophie pour la facture d’octobre", "SL", "Sophie Lambert", "#FDC254", "Facturation"],
    ...(taskMade ? [[TN, "EL", "Emma Laurent", "#A78BFA", LN, 1] as const] : []),
  ];
  const blocs: readonly (readonly [string, string, string, string, number])[] = [
    ["Sem. 1–4", "Base", "EF 6:00/km", "#27C9B5", 18.2],
    ["Sem. 5–8", "Développement", "Seuil 5:05/km", "#7B7BFA", 18.55],
    ["Sem. 9–12", "Affûtage", "VMA 4:25/km", "#E0304A", 18.9],
  ];

  return {
    path: agenda ? "agenda" : tasks ? "taches" : "",
    nav,
    isDash: !agenda && !tasks,
    isAgenda: agenda,
    isTasks: tasks,
    tkOp: seg(11.55, 11.9),
    tiles: tiles.map(([tt, n, ic, sel]) => ({ t: tt, n: String(n), ic, bg: sel ? "#F4F1FF" : "#FFFFFF", b: sel ? "#9F8BFB" : "#ECECF2" })),
    lists: lists.map(([tt, n, c, isNew]) => ({ t: tt, n, c, bg: isNew && (inr(14.5, 16) || inr(17.5, 19)) ? "#F1EEFF" : "transparent" })),
    liShow: inr(12.75, 14.5),
    liText: nl || "Nom de la liste",
    liC: nl ? "#1C1C28" : "#9A9DAA",
    liCaret: blink,
    tCount: (taskMade ? 3 : 2) + " tâches",
    tasks: taskRows.map(([tt, i, p, c, l, isNew]) => ({ t: tt, i, p, c, l, bg: isNew && inr(17.5, 19.5) ? "#F6F3FF" : "#FFFFFF" })),
    ntText: nt || "Nouvelle tâche",
    ntC: nt ? "#1C1C28" : "#9A9DAA",
    ntCaret: inr(15.4, 17.45) ? blink : 0,
    aiOp: ai ? 1 : 0,
    aiTf: ai ? "translateY(0)" : "translateY(12px)",
    aiEmpty: sent ? 0 : 1,
    ubOp: sent ? 1 : 0,
    ubTf: sent ? "translateY(0)" : "translateY(6px)",
    thOp: inr(16.8, 17.9) ? 1 : 0,
    dots: "•••".slice(0, 1 + (Math.floor(t * 4) % 3)),
    cardOp: t >= 17.9 ? 1 : 0,
    cardTf: t >= 17.9 ? "translateY(0)" : "translateY(8px)",
    blocs: blocs.map(([sem, tt, a, c, at]) => ({ s: sem, t: tt, a, c, op: t >= at ? 1 : 0, tf: t >= at ? "translateX(0)" : "translateX(-6px)" })),
    infoOp: t >= 19.3 ? 1 : 0,
    cpBg: t >= 20.75 ? "#22A45D" : inr(20.55, 20.75) ? "#3A3A48" : "#16161F",
    cpText: t >= 20.75 ? "✓ Programme créé" : "Créer le programme",
    cpTf: inr(20.55, 20.72) ? "scale(.97)" : "scale(1)",
    cmpText: !sent && ct ? ct : "Demande à l’assistant…",
    cmpC: !sent && ct ? "#1C1C28" : "#9A9DAA",
    cmpB: inr(13.1, 16.6) ? "#C9BCFF" : "#ECECF2",
    cmpCaret: inr(13.1, 16.5) ? blink : 0,
    agOp: seg(2.15, 2.5),
    upcoming: UPCOMING,
    days: DAYS,
    hours: HOURS,
    cols,
    nsBg: "#16161F",
    mDim: modal ? 0.32 : 0,
    mOp: modal ? 1 : 0,
    mTf: modal ? "translateY(0) scale(1)" : "translateY(10px) scale(.97)",
    dTitle: nD ? DT.slice(0, nD) : "Ex. : Coaching force",
    dTitleC: nD ? "#1C1C28" : "#9A9DAA",
    dTitleB: inr(3.8, 5.3) ? "#C9BCFF" : "#ECECF2",
    dCaret: inr(3.8, 5.3) && Math.floor(t * 3) % 2 === 0 ? 1 : 0,
    mFields: M_FIELDS,
    dCreateBg: inr(6.2, 6.4) ? "#3A3A48" : "#16161F",
    dCreateTf: inr(6.2, 6.38) ? "scale(.96)" : "scale(1)",
    curTf: `translate(${cx}px,${cy}px) scale(${press})`,
    pTitle: ai ? "Assistant IA" : compta ? "Comptabilité" : "Tableau de bord",
    burgerTf: inr(1.55, 1.75) ? "scale(.9)" : "scale(1)",
    dashOp: compta || ai ? 0 : 1,
    comptaOp: compta ? 1 : 0,
    menuOp: menu ? 1 : 0,
    menuTf: menu ? "translateX(0)" : "translateX(-14px)",
    pmenu: PM.map(([n, ic], i) => ({ t: n, ic, bg: i === pmOn ? "#F1EEFF" : "transparent", c: i === pmOn ? "#7C5CFA" : "#4A4D5A" })),
    result: "+" + eur(3220 + 120 * k),
    resC: inr(8.0, 10) ? "#1F8A4C" : "#1C1C28",
    gained: eur(3825 + 120 * k),
    week: eur(3395 + 120 * k),
    bars,
    fabTf: inr(4.15, 4.35) ? "scale(.9)" : "scale(1)",
    pDim: s1 || s2 ? 0.32 : 0,
    s1Tf: s1 ? "translateY(0)" : "translateY(105%)",
    s2Tf: s2 ? "translateY(0)" : "translateY(105%)",
    npBg: inr(5.3, 5.5) ? "#F1EEFF" : "transparent",
    amt: nA ? AM.slice(0, nA) : "Ex. : 3 000",
    amtC: nA ? "#1C1C28" : "#9A9DAA",
    amtB: inr(6.0, 7.2) ? "#C9BCFF" : "#ECECF2",
    pCaret: inr(6.0, 7.2) && Math.floor(t * 3) % 2 === 0 ? 1 : 0,
    saveBg: inr(7.5, 7.75) ? "#3A3A48" : "#16161F",
    saveTf: inr(7.5, 7.7) ? "scale(.97)" : "scale(1)",
    toastOp: inr(8.0, 10.2) ? 1 : 0,
    toastMt: inr(8.0, 10.2) ? "0px" : "-8px",
    tapTf: `translate(${px}px,${py}px) scale(${tapP})`,
    tapOp: inr(1.1, 7.85) || inr(10.25, 13.3) || inr(16.1, 16.75) || inr(19.9, 20.9) ? 1 : 0,
  };
}

type Valeurs = ReturnType<typeof valeurs>;
/** Tout sauf le pointeur et le doigt : ce que React dessine. */
type Dessin = Omit<Valeurs, "curTf" | "tapTf">;

/** L'image du serveur, et celle qui reste sous `prefers-reduced-motion`. */
const { curTf: POINTEUR_FIGE, tapTf: DOIGT_FIGE, ...DESSIN_FIGE } = valeurs(T_FIGE);

/* =====================================================================
   LE DESSIN
   ===================================================================== */

/** Égalité par contenu (nombres, textes, listes et objets simples). */
function memeContenu(a: unknown, b: unknown): boolean {
  if (Object.is(a, b)) return true;
  if (typeof a !== "object" || typeof b !== "object" || a === null || b === null) return false;
  const cles = Object.keys(a);
  if (cles.length !== Object.keys(b).length) return false;
  return cles.every((c) => memeContenu((a as Record<string, unknown>)[c], (b as Record<string, unknown>)[c]));
}

/** Une icône au trait, comme dans les menus de l'application. */
function Icone({ trace, taille }: { trace: string; taille: number }) {
  return (
    <svg width={taille} height={taille} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d={trace} />
    </svg>
  );
}

/* ---- L'ordinateur. ---- */

const Menu = memo(function Menu({ nav }: Pick<Valeurs, "nav">) {
  return (
    <div className={s.menu}>
      <div className={s.menuLogo}>
        {/* L'image d'origine (280 × 67), sans passer par l'optimiseur : la
            scène est agrandie jusqu'à 1,6 fois dans le héros, et les
            versions réduites de `next/image` y seraient floues. */}
        <Image src="/images/realisations/coory-logo-light.png" alt="Coory" width={63} height={15} unoptimized style={{ height: "15px", width: "63px", display: "block" }} />
      </div>
      {nav.map((n, i) => (
        <div key={i} className={s.menuLien} style={{ background: n.bg, color: n.c, marginTop: n.mt }}>
          <Icone trace={n.ic} taille={12} />
          {n.t}
        </div>
      ))}
    </div>
  );
}, memeContenu);

const TableauDeBord = memo(function TableauDeBord({ upcoming }: Pick<Valeurs, "upcoming">) {
  return (
    <>
      <div className={s.entete}>
        <span className={s.enteteTitre}>Tableau de bord</span>
        <span className={s.boutonIa}>✦ Assistant IA</span>
        <span className={s.boutonNoir}>+ Créer</span>
      </div>
      <div className={s.cartes}>
        <div className={`${s.carte} ${s.carteViolette}`}>
          <div className={s.etiquette}>PROCHAINE SÉANCE</div>
          <div className={s.heure}>08:30</div>
          <div className={s.carteTitre}>Run club du samedi</div>
          <div className={s.carteDetail}>Collective · 3 inscrits · 90 min</div>
        </div>
        <div className={s.carte}>
          <div className={s.carteTete}>
            Tâches
            <span className={s.compteur}>2</span>
          </div>
          <div className={s.tache}>
            <span className={s.rond} />
            <span>Préparer le bloc 2 du programme de Lucas</span>
          </div>
          <div className={`${s.tache} ${s.tacheSuivante}`}>
            <span className={s.rond} />
            <span>Relancer Sophie pour la facture</span>
          </div>
        </div>
        <div className={s.carte}>
          <div className={s.etiquette}>ENCAISSÉS CETTE SEMAINE</div>
          <div className={s.montant}>3 395,00 €</div>
          <div className={s.carteNote}>6 paiements</div>
          <span className={s.prevus}>715,00 € prévus</span>
        </div>
      </div>
      <div className={s.aVenir}>
        <div className={s.carteTete}>
          Séances à venir
          <span className={s.voirTout}>Voir tout</span>
        </div>
        <div className={s.seances}>
          {upcoming.map((u, i) => (
            <div key={i} className={s.seance}>
              <span className={s.point} style={{ background: u.c }} />
              <b className={s.gras}>{u.h}</b>
              <span className={s.seanceNom}>{u.n}</span>
              <span className={s.seanceType} style={{ color: u.c }}>
                {u.tag}
              </span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}, memeContenu);

const Agenda = memo(function Agenda({ nsBg, agOp, days, hours, cols }: Pick<Valeurs, "nsBg" | "agOp" | "days" | "hours" | "cols">) {
  return (
    <>
      <div className={`${s.entete} ${s.enteteAgenda}`}>
        <span className={s.choix}>Aujourd’hui</span>
        <span className={s.fleches}>‹ ›</span>
        <span className={s.enteteTitre}>Novembre 2026</span>
        <span className={s.choix}>Semaine ⌄</span>
        <span className={s.boutonIa}>✦ Assistant IA</span>
        <span className={s.boutonSeance} style={{ background: nsBg }}>
          + Nouvelle séance
        </span>
      </div>
      <div className={s.agenda} style={{ opacity: agOp }}>
        <div className={s.jours}>
          <span />
          {days.map((d, i) => (
            <span key={i} className={s.jour} style={{ color: d.c }}>
              {d.l}
              <br />
              <b className={s.jourNumero}>{d.n}</b>
            </span>
          ))}
        </div>
        <div className={s.grille}>
          <div className={s.heures}>
            {hours.map((h, i) => (
              <span key={i} className={s.heureLigne} style={{ top: h.top }}>
                {h.t}
              </span>
            ))}
          </div>
          {cols.map((col, i) => (
            <div key={i} className={s.colonne} style={{ background: col.bg }}>
              <div className={s.creneau} style={{ opacity: col.slot }} />
              {col.ev.map((ev, j) => (
                <div
                  key={j}
                  className={s.evenement}
                  style={{ color: ev.tc, background: ev.c, top: ev.top, height: ev.h, opacity: ev.op, transform: ev.tf, boxShadow: ev.sh }}
                >
                  <b className={s.evenementNom}>{ev.n}</b>
                  {ev.time}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}, memeContenu);

const Taches = memo(function Taches(
  v: Pick<Valeurs, "tkOp" | "tiles" | "lists" | "liShow" | "liText" | "liC" | "liCaret" | "tCount" | "tasks" | "ntText" | "ntC" | "ntCaret">,
) {
  return (
    <>
      <div className={s.entete}>
        <span className={s.enteteTitre}>Tâches</span>
        <span className={s.boutonIa}>✦ Assistant IA</span>
        <span className={s.boutonNoir}>+ Nouvelle tâche</span>
      </div>
      <div className={s.taches} style={{ opacity: v.tkOp }}>
        <div className={s.tachesGauche}>
          <div className={s.tuiles}>
            {v.tiles.map((k, i) => (
              <div key={i} className={s.tuile} style={{ background: k.bg, border: `1px solid ${k.b}` }}>
                <div className={s.tuileTete}>
                  <span className={s.tuileIcone} style={{ background: k.ic }} />
                  <b className={s.tuileNombre}>{k.n}</b>
                </div>
                <div className={s.tuileNom}>{k.t}</div>
              </div>
            ))}
          </div>
          <div className={s.mesListes}>MES LISTES</div>
          {v.lists.map((l, i) => (
            <div key={i} className={s.liste} style={{ background: l.bg }}>
              <span className={s.listeIcone} style={{ background: l.c }}>
                ≡
              </span>
              <span className={s.listeNom}>{l.t}</span>
              <span className={s.listeNombre}>{l.n}</span>
            </div>
          ))}
          {v.liShow && (
            <div className={s.nouvelleListe}>
              <span className={s.rondGris} />
              <span className={s.saisie} style={{ color: v.liC }}>
                {v.liText}
              </span>
              <span className={s.caretListe} style={{ opacity: v.liCaret }} />
            </div>
          )}
          <div className={s.ajoutListe}>+ Nouvelle liste</div>
        </div>
        <div className={s.minLargeur}>
          <div className={s.tachesTete}>
            <span className={s.tachesTitre}>Toutes</span>
            <span className={s.tachesCompte}>{v.tCount}</span>
          </div>
          {v.tasks.map((r, i) => (
            <div key={i} className={s.tacheLigne} style={{ background: r.bg }}>
              <span className={s.rondTache} />
              <div className={s.minLargeur}>
                <div className={s.tacheTitre}>{r.t}</div>
                <div className={s.tacheMeta}>
                  <span className={s.initiales}>{r.i}</span>
                  {r.p}
                  <span className={s.tachePoint} style={{ color: r.c }}>
                    ●
                  </span>
                  <span className={s.encre}>{r.l}</span>
                </div>
              </div>
            </div>
          ))}
          <div className={s.nouvelleTache}>
            <span className={s.rondTache} />
            <span className={s.nouvelleTacheTexte} style={{ color: v.ntC }}>
              {v.ntText}
            </span>
            <span className={s.caretTache} style={{ opacity: v.ntCaret }} />
          </div>
        </div>
      </div>
    </>
  );
}, memeContenu);

const Modale = memo(function Modale(
  v: Pick<Valeurs, "mOp" | "mTf" | "dTitle" | "dTitleC" | "dTitleB" | "dCaret" | "mFields" | "dCreateBg" | "dCreateTf">,
) {
  return (
    <div className={s.modale} style={{ opacity: v.mOp, transform: v.mTf }}>
      <div className={s.modaleTete}>
        <div>
          <div className={s.modaleTitre}>Nouvelle séance</div>
          <div className={s.modaleSousTitre}>Elle apparaît tout de suite dans l’agenda.</div>
        </div>
        <span className={s.fermer}>✕</span>
      </div>
      <div className={`${s.libelle} ${s.libellePremier}`}>Type de séance</div>
      <div className={s.segments}>
        <span className={s.segmentActif}>Individuelle</span>
        <span className={s.segment}>Collective</span>
      </div>
      <div className={s.libelle}>Titre</div>
      <div className={s.champSaisi} style={{ border: `1px solid ${v.dTitleB}`, color: v.dTitleC }}>
        {v.dTitle}
        <span className={s.caretModale} style={{ opacity: v.dCaret }} />
      </div>
      <div className={s.champs}>
        {v.mFields.map((f, i) => (
          <div key={i}>
            <div className={s.champNom}>{f.l}</div>
            <div className={s.champ}>{f.v}</div>
          </div>
        ))}
      </div>
      <div className={s.libelle}>Sportif</div>
      <div className={`${s.champ} ${s.champListe}`}>
        Thomas Petit
        <span className={s.grisClair}>⌄</span>
      </div>
      <div className={s.modaleActions}>
        <span className={s.annuler}>Annuler</span>
        <span className={s.creer} style={{ background: v.dCreateBg, transform: v.dCreateTf }}>
          Créer la séance
        </span>
      </div>
    </div>
  );
}, memeContenu);

/* ---- Le téléphone. ---- */

const EnTeteTel = memo(function EnTeteTel({ burgerTf, pTitle }: Pick<Valeurs, "burgerTf" | "pTitle">) {
  return (
    <>
      <div className={s.encoche} />
      <div className={s.statut}>
        <span>9:41</span>
        <span className={s.batterie} />
      </div>
      <div className={s.telTete}>
        <span className={s.burger} style={{ transform: burgerTf }}>
          ☰
        </span>
        <span className={s.telTitre}>{pTitle}</span>
        <span className={s.telIa}>✦</span>
      </div>
    </>
  );
}, memeContenu);

const AccueilTel = memo(function AccueilTel({ dashOp }: Pick<Valeurs, "dashOp">) {
  return (
    <div className={s.telPage} style={{ opacity: dashOp }}>
      <div className={s.telCartes}>
        <div className={`${s.telCarte} ${s.telCarteViolette}`}>
          <div className={s.telEtiquette}>PROCHAINE SÉANCE</div>
          <div className={s.telHeure}>08:30</div>
          <div className={s.telCarteTitre}>Run club du samedi</div>
          <div className={s.telCarteDetail}>Collective · 3 inscrits</div>
        </div>
        <div className={s.telCarte}>
          <div className={s.telCarteNom}>Tâches</div>
          <div className={s.telTache}>○ Préparer le bloc 2…</div>
          <div className={`${s.telTache} ${s.telTacheSuivante}`}>○ Relancer Sophie…</div>
        </div>
      </div>
      <div className={s.telBloc}>
        <div className={s.telCarteNom}>Séances à venir</div>
        <div className={s.telSeanceActive}>
          <b>08:30</b> · Run club du samedi
        </div>
        <div className={s.telSeance}>
          <b>10:00</b> · Circuit Hyrox du samedi
        </div>
      </div>
      <div className={`${s.telBloc} ${s.telBlocBas}`}>
        <div className={s.telEncaisses}>ENCAISSÉS CETTE SEMAINE</div>
        <div className={s.telMontant}>3 395,00 €</div>
      </div>
    </div>
  );
}, memeContenu);

const ComptaTel = memo(function ComptaTel({ comptaOp, result, resC, gained, week, bars }: Pick<Valeurs, "comptaOp" | "result" | "resC" | "gained" | "week" | "bars">) {
  return (
    <div className={s.telPage} style={{ opacity: comptaOp }}>
      <div className={s.periodes}>
        <span className={s.periode}>Semaine</span>
        <span className={s.periodeActive}>Mois</span>
        <span className={s.periode}>Année</span>
      </div>
      <div className={s.resultat}>
        <div className={s.resultatNom}>Résultat · Novembre 2026</div>
        <div className={s.resultatValeur} style={{ color: resC }}>
          {result}
        </div>
        <div className={s.resultatNote}>Gagné – dépensé</div>
        <div className={s.cases}>
          <div className={s.case}>
            <div className={s.caseNom}>
              <span className={s.violet}>●</span> Gagné
            </div>
            <div className={`${s.caseValeur} ${s.uneLigne}`}>{gained}</div>
          </div>
          <div className={s.case}>
            <div className={s.caseNom}>
              <span className={s.orange}>●</span> Dépensé
            </div>
            <div className={s.caseValeur}>605,00 €</div>
          </div>
          <div className={`${s.case} ${s.caseLarge}`}>
            <div className={s.caseNom}>
              <span className={s.gris}>●</span> Gagné cette semaine
            </div>
            <div className={`${s.caseValeur} ${s.uneLigne}`}>{week}</div>
          </div>
        </div>
      </div>
      <div className={s.graphique}>
        <div className={s.graphiqueTete}>
          Gagné et dépensé
          <span className={s.legende}>
            <span className={s.violet}>●</span> Gagné <span className={s.orange}>●</span> Dépensé
          </span>
        </div>
        <div className={s.barres}>
          {bars.map((b, i) => (
            <div key={i} className={s.barresMois}>
              <span className={s.barreGagne} style={{ background: b.c, height: b.h }} />
              <span className={s.barreDepense} style={{ height: b.d }} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}, memeContenu);

const MenuTel = memo(function MenuTel({ menuOp, menuTf, pmenu }: Pick<Valeurs, "menuOp" | "menuTf" | "pmenu">) {
  return (
    <div className={s.telMenu} style={{ opacity: menuOp, transform: menuTf }}>
      <div className={s.telMenuNom}>PRINCIPAL</div>
      {pmenu.map((m, i) => (
        <div key={i} className={s.telMenuLien} style={{ background: m.bg, color: m.c }}>
          <Icone trace={m.ic} taille={11} />
          {m.t}
        </div>
      ))}
    </div>
  );
}, memeContenu);

const CarteProgramme = memo(function CarteProgramme(v: Pick<Valeurs, "cardOp" | "cardTf" | "blocs" | "infoOp" | "cpBg" | "cpText" | "cpTf">) {
  return (
    <div className={s.programme} style={{ opacity: v.cardOp, transform: v.cardTf }}>
      <div className={s.programmeTete}>
        <div className={s.programmeTitre}>
          <span className={s.violet}>✦</span>
          Running · 12 semaines
        </div>
        <div className={s.programmeSousTitre}>Emma Laurent · objectif 10 km</div>
      </div>
      {v.blocs.map((b, i) => (
        <div key={i} className={s.phase} style={{ opacity: b.op, transform: b.tf }}>
          <span className={s.phaseTrait} style={{ background: b.c }} />
          <b className={s.gras}>{b.s}</b>
          <span className={s.gris}>{b.t}</span>
          <span className={s.phaseAllure} style={{ color: b.c }}>
            {b.a}
          </span>
        </div>
      ))}
      <div className={s.reperes} style={{ opacity: v.infoOp }}>
        <div>
          <b className={s.gras}>Repères</b> <span className={s.gris}>test 5 km · sem. 4, 8 et 12</span>
        </div>
        <div>
          <b className={s.gras}>Mesures</b> <span className={s.gris}>FC repos · VMA · temps au km</span>
        </div>
      </div>
      <div className={s.creerProgramme} style={{ background: v.cpBg, opacity: v.infoOp, transform: v.cpTf }}>
        {v.cpText}
      </div>
    </div>
  );
}, memeContenu);

const FeuilleAjouter = memo(function FeuilleAjouter({ s1Tf, npBg }: Pick<Valeurs, "s1Tf" | "npBg">) {
  return (
    <div className={`${s.feuille} ${s.feuilleAjouter}`} style={{ transform: s1Tf }}>
      <div className={s.poignee} />
      <div className={s.feuilleTitre}>Ajouter</div>
      <div className={s.option} style={{ background: npBg }}>
        <span className={s.optionIcone}>+</span>
        <div>
          <div className={s.optionNom}>Nouveau paiement</div>
          <div className={s.optionAide}>Un sportif t’a payé</div>
        </div>
      </div>
      <div className={s.optionSuivante}>
        <span className={`${s.optionIcone} ${s.optionIconeDepense}`}>−</span>
        <div>
          <div className={s.optionNom}>Nouvelle dépense</div>
          <div className={s.optionAide}>Salle, matériel, abonnement…</div>
        </div>
      </div>
    </div>
  );
}, memeContenu);

const FeuillePaiement = memo(function FeuillePaiement(v: Pick<Valeurs, "s2Tf" | "amt" | "amtC" | "amtB" | "pCaret" | "saveBg" | "saveTf">) {
  return (
    <div className={`${s.feuille} ${s.feuillePaiement}`} style={{ transform: v.s2Tf }}>
      <div className={s.poignee} />
      <div className={s.feuilleTitre}>Nouveau paiement</div>
      <div className={s.feuilleAide}>L’argent reçu d’un sportif.</div>
      <div className={`${s.formNom} ${s.formNomPremier}`}>Sportif</div>
      <div className={`${s.formChamp} ${s.champListe}`}>
        Sophie Lambert
        <span className={s.grisClair}>⌄</span>
      </div>
      <div className={s.formNom}>Montant reçu</div>
      <div className={s.formChampSaisi} style={{ border: `1px solid ${v.amtB}`, color: v.amtC }}>
        {v.amt}
        <span className={s.caretMontant} style={{ opacity: v.pCaret }} />
        <span className={s.euro}>€</span>
      </div>
      <div className={s.formAide}>ⓘ Le montant que tu as reçu, sans TVA.</div>
      <div className={s.formNom}>Reçu le</div>
      <div className={s.formChamp}>13/11/2026</div>
      <div className={s.formNom}>
        Libellé <span className={s.leger}>(facultatif)</span>
      </div>
      <div className={s.formChamp}>Facture d’octobre</div>
      <div className={s.enregistrer} style={{ background: v.saveBg, transform: v.saveTf }}>
        Enregistrer le paiement
      </div>
    </div>
  );
}, memeContenu);

/* =====================================================================
   LE COMPOSANT
   ===================================================================== */

/**
 * L'illustration Coory, à la largeur de son conteneur (hauteur : 16/10).
 * `label` décrit l'image aux lecteurs d'écran ; le dessin lui-même leur
 * est caché.
 */
export function CooryVisuel({
  label,
  className,
  adaptable = false,
  apercu,
}: {
  label: string;
  className?: string;
  /** Sur un écran étroit, la disposition téléphone, comme Nexus (le hero de
   *  l'étude de cas, 29/11/2026) ; sans, la scène reste telle quelle (les
   *  cartes de `/realisations`). */
  adaptable?: boolean;
  /** La description de l'image fixe montrée avant l'animation (la
   *  façade) ; sans, la scène est rendue tout de suite, dès le serveur. */
  apercu?: string;
}) {
  const racine = useRef<HTMLDivElement>(null);
  const geste = usePremierGeste();
  const anime = !apercu || geste;
  const [pret, setPret] = useState(false);
  return (
    <div ref={racine} role="img" aria-label={label} className={[s.racine, adaptable ? s.adaptable : null, jakartaFont.variable, className].filter(Boolean).join(" ")}>
      {anime ? <Scene racine={racine} onPret={apercu ? setPret : undefined} /> : null}
      {apercu ? <ApercuVisuel visuel="coory" alt={apercu} pret={pret} /> : null}
    </div>
  );
}

/** La scène animée, dans la racine de `CooryVisuel`. */
function Scene({ racine, onPret }: { racine: RefObject<HTMLDivElement | null>; onPret?: (v: boolean) => void }) {
  const scene = useRef<HTMLDivElement>(null);
  const pointeur = useRef<HTMLDivElement>(null);
  const doigt = useRef<HTMLDivElement>(null);
  /* Le premier rendu du navigateur doit être celui du serveur : 21,5 s. */
  const [v, setV] = useState<Dessin>(DESSIN_FIGE);

  /* Avec une image fixe : elle s'efface une fois la scène peinte. */
  useEffect(() => (onPret ? signalerPret(onPret) : undefined), [onPret]);

  /* L'ÉCHELLE : la feuille de style la donne déjà (voir `.scene`) ; on
     pose ici la même valeur, mesurée, pour les navigateurs qui ne
     comprendraient pas sa formule. Écrite directement sur la scène : un
     redimensionnement ne redessine rien. */
  useEffect(() => {
    const el = racine.current;
    const sc = scene.current;
    if (!el || !sc) return;
    const ro = new ResizeObserver(([entree]) => {
      const largeur = entree.contentRect.width;
      if (largeur) sc.style.transform = `scale(${largeur / LARGEUR})`;
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [racine]);

  /* L'HORLOGE, comme celle de l'original : requestAnimationFrame, pas
     borné à 0,1 s (un onglet repris ne fait pas sauter l'histoire), un
     nouvel état au plus toutes les 30 ms (≈ 30 images/s). Hors de l'écran,
     la boucle est ARRÊTÉE, pas seulement muette, et repart où elle en
     était. Sous `prefers-reduced-motion`, rien ne tourne : l'image reste
     figée sur 21,5 s, et la préférence est suivie si elle change. */
  useEffect(() => {
    const el = racine.current;
    const pt = pointeur.current;
    const dg = doigt.current;
    if (!el || !pt || !dg) return;
    const reduit = window.matchMedia(SANS_MOUVEMENT);
    let horloge = T_FIGE;
    let visible = false;
    let premiereVue = true;
    let raf = 0;
    let precedente = -1;
    let peinte = 0;
    let dessin: Dessin = DESSIN_FIGE;
    let posPointeur = POINTEUR_FIGE;
    let posDoigt = DOIGT_FIGE;

    /* Montre l'instant h : pointeur et doigt dans le DOM, le reste par
       React, et seulement s'il a changé depuis la dernière fois. */
    const afficher = (h: number) => {
      const { curTf, tapTf, ...reste } = valeurs(h);
      if (curTf !== posPointeur) {
        posPointeur = curTf;
        pt.style.transform = curTf;
      }
      if (tapTf !== posDoigt) {
        posDoigt = tapTf;
        dg.style.transform = tapTf;
      }
      if (!memeContenu(reste, dessin)) {
        dessin = reste;
        setV(reste);
      }
    };

    const image = (n: number) => {
      raf = requestAnimationFrame(image);
      /* La première image après un départ ne fait que noter l'heure : le
         temps passé hors de l'écran ne compte pas. */
      if (precedente < 0) {
        precedente = n;
        return;
      }
      horloge = (horloge + Math.min((n - precedente) / 1000, 0.1)) % L;
      precedente = n;
      if (n - peinte > 30) {
        peinte = n;
        afficher(horloge);
      }
    };
    const demarrer = () => {
      if (raf || !visible || reduit.matches) return;
      precedente = -1;
      raf = requestAnimationFrame(image);
    };
    const arreter = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    const io = new IntersectionObserver(([entree]) => {
      visible = entree.isIntersecting;
      /* Une illustration déjà à l'écran au chargement continue depuis
         l'image du serveur, sans saut. Une illustration plus bas dans la
         page repart du début, invisible : quand on y arrive, l'histoire
         commence par le commencement. */
      if (premiereVue) {
        premiereVue = false;
        if (!visible && !reduit.matches) {
          horloge = 0;
          afficher(0);
        }
      }
      if (visible) demarrer();
      else arreter();
    });
    io.observe(el);

    const surPreference = () => {
      if (reduit.matches) {
        arreter();
        horloge = T_FIGE;
        afficher(T_FIGE);
      } else demarrer();
    };
    reduit.addEventListener("change", surPreference);

    return () => {
      arreter();
      io.disconnect();
      reduit.removeEventListener("change", surPreference);
    };
  }, [racine]);

  return (
    <div ref={scene} className={s.scene} aria-hidden="true">
      <div className={s.bureau}>
        <div className={s.ecran}>
          <div className={s.barre}>
            <span className={s.feu} />
            <span className={s.feu} />
            <span className={s.feu} />
            <span className={s.adresse}>app.coory.be/coach/{v.path}</span>
          </div>
          <Menu nav={v.nav} />
          <div className={s.contenu}>
            {v.isDash && <TableauDeBord upcoming={v.upcoming} />}
            {v.isAgenda && <Agenda nsBg={v.nsBg} agOp={v.agOp} days={v.days} hours={v.hours} cols={v.cols} />}
            {v.isTasks && (
              <Taches
                tkOp={v.tkOp}
                tiles={v.tiles}
                lists={v.lists}
                liShow={v.liShow}
                liText={v.liText}
                liC={v.liC}
                liCaret={v.liCaret}
                tCount={v.tCount}
                tasks={v.tasks}
                ntText={v.ntText}
                ntC={v.ntC}
                ntCaret={v.ntCaret}
              />
            )}
          </div>
          <div className={s.voile} style={{ opacity: v.mDim }} />
          <Modale
            mOp={v.mOp}
            mTf={v.mTf}
            dTitle={v.dTitle}
            dTitleC={v.dTitleC}
            dTitleB={v.dTitleB}
            dCaret={v.dCaret}
            mFields={v.mFields}
            dCreateBg={v.dCreateBg}
            dCreateTf={v.dCreateTf}
          />
          {/* Rendu par React une seule fois, à 21,5 s : ensuite, c'est
              l'horloge qui le déplace (`afficher`). */}
          <div ref={pointeur} className={s.pointeur} style={{ transform: POINTEUR_FIGE }}>
            <svg width="18" height="22" viewBox="0 0 18 22" className={s.pointeurDessin}>
              <path d="M1 1l15 9.5-6.6 1.4 3.9 7.4-2.8 1.5-3.9-7.5L1 18z" fill="#16161F" stroke="#FFFFFF" strokeWidth="1.4" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
      </div>

      <div className={s.telephone}>
        <EnTeteTel burgerTf={v.burgerTf} pTitle={v.pTitle} />
        <AccueilTel dashOp={v.dashOp} />
        <ComptaTel comptaOp={v.comptaOp} result={v.result} resC={v.resC} gained={v.gained} week={v.week} bars={v.bars} />
        <div className={s.plus} style={{ transform: v.fabTf }}>
          +
        </div>
        <MenuTel menuOp={v.menuOp} menuTf={v.menuTf} pmenu={v.pmenu} />
        <div className={s.assistant} style={{ opacity: v.aiOp, transform: v.aiTf }}>
          <div className={s.assistantVide} style={{ opacity: v.aiEmpty }}>
            <div className={s.assistantIcone}>✦</div>
            <div className={s.assistantQuestion}>Que veux-tu préparer ?</div>
            <div className={s.assistantAide}>Programmes, séances, relances…</div>
          </div>
          <div className={s.bulle} style={{ opacity: v.ubOp, transform: v.ubTf }}>
            {UP}
          </div>
          <div className={s.reflexion} style={{ opacity: v.thOp }}>
            <span className={s.points}>{v.dots}</span>
            Coory prépare le programme
          </div>
          <CarteProgramme cardOp={v.cardOp} cardTf={v.cardTf} blocs={v.blocs} infoOp={v.infoOp} cpBg={v.cpBg} cpText={v.cpText} cpTf={v.cpTf} />
          <div className={s.composeur} style={{ border: `1px solid ${v.cmpB}`, color: v.cmpC }}>
            <span>
              {v.cmpText}
              <span className={s.caretComposeur} style={{ opacity: v.cmpCaret }} />
            </span>
            <span className={s.envoyer}>↑</span>
          </div>
        </div>
        <div className={s.voile} style={{ opacity: v.pDim }} />
        <FeuilleAjouter s1Tf={v.s1Tf} npBg={v.npBg} />
        <FeuillePaiement s2Tf={v.s2Tf} amt={v.amt} amtC={v.amtC} amtB={v.amtB} pCaret={v.pCaret} saveBg={v.saveBg} saveTf={v.saveTf} />
        <div className={s.toast} style={{ opacity: v.toastOp, marginTop: v.toastMt }}>
          <span className={s.toastCoche}>✓</span>
          Paiement enregistré
        </div>
        {/* Comme le pointeur : position par l'horloge, opacité par React. */}
        <div ref={doigt} className={s.doigt} style={{ transform: DOIGT_FIGE, opacity: v.tapOp }} />
      </div>
    </div>
  );
}
