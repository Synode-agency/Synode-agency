/* LES CALQUES DES FONDS DES HEROS (28/11/2026), un par lueur : voir `fond-voile.tsx`.
 * `origine` : le coin vers lequel la lueur glisse ; `echelle` : la taille de départ du calque, qui
 * donne ce glissement (90 à 120px sur 1440 × 900) ; `teinte`, `intensite`, `opacite` : sa couleur
 * de départ (quelques degrés de teinte, un peu plus vive ou plus pâle). */
export const VOILES = {
  accueil: {
    position: "68% 42%",
    calques: [
      { src: "/fonds/calques/accueil-1.svg", origine: "0% 100%", echelle: 1.1033, teinte: "14deg", intensite: 1.35, opacite: 1 },
      { src: "/fonds/calques/accueil-2.svg", origine: "100% 0%", echelle: 1.0633, teinte: "-22deg", intensite: 1, opacite: 0.4 },
      { src: "/fonds/calques/accueil-3.svg", origine: "100% 100%", echelle: 1.0966, teinte: "26deg", intensite: 1.45, opacite: 0.75 },
      { src: "/fonds/calques/accueil-4.svg", origine: "0% 0%", echelle: 1.0616, teinte: "0deg", intensite: 1, opacite: 0.35 },
    ],
  },
  services: {
    position: "17% 10%",
    calques: [
      { src: "/fonds/calques/services-1.svg", origine: "100% 100%", echelle: 1.0755, teinte: "14deg", intensite: 1.35, opacite: 1 },
      { src: "/fonds/calques/services-2.svg", origine: "0% 0%", echelle: 1.0622, teinte: "-22deg", intensite: 1, opacite: 0.4 },
      { src: "/fonds/calques/services-3.svg", origine: "0% 100%", echelle: 1.0911, teinte: "26deg", intensite: 1.45, opacite: 0.75 },
      { src: "/fonds/calques/services-4.svg", origine: "100% 0%", echelle: 1.0600, teinte: "0deg", intensite: 1, opacite: 0.35 },
    ],
  },
  software: {
    position: "30% 40%",
    calques: [
      { src: "/fonds/calques/software-1.svg", origine: "100% 100%", echelle: 1.0953, teinte: "14deg", intensite: 1.35, opacite: 1 },
      { src: "/fonds/calques/software-2.svg", origine: "100% 0%", echelle: 1.0595, teinte: "-22deg", intensite: 1, opacite: 0.4 },
      { src: "/fonds/calques/software-3.svg", origine: "0% 0%", echelle: 1.1124, teinte: "26deg", intensite: 1.45, opacite: 0.75 },
      { src: "/fonds/calques/software-4.svg", origine: "100% 100%", echelle: 1.0608, teinte: "0deg", intensite: 1, opacite: 0.35 },
    ],
  },
  ai: {
    position: "25% 70%",
    calques: [
      { src: "/fonds/calques/ai-1.svg", origine: "100% 0%", echelle: 1.0818, teinte: "14deg", intensite: 1.35, opacite: 1 },
      { src: "/fonds/calques/ai-2.svg", origine: "100% 100%", echelle: 1.0755, teinte: "26deg", intensite: 1.45, opacite: 0.75 },
      { src: "/fonds/calques/ai-3.svg", origine: "0% 0%", echelle: 1.1241, teinte: "-22deg", intensite: 1, opacite: 0.4 },
      { src: "/fonds/calques/ai-4.svg", origine: "100% 100%", echelle: 1.0631, teinte: "0deg", intensite: 1, opacite: 0.35 },
    ],
  },
  connect: {
    position: "40% 90%",
    calques: [
      { src: "/fonds/calques/connect-1.svg", origine: "100% 0%", echelle: 1.0822, teinte: "14deg", intensite: 1.35, opacite: 1 },
      { src: "/fonds/calques/connect-2.svg", origine: "100% 100%", echelle: 1.0623, teinte: "-22deg", intensite: 1, opacite: 0.4 },
      { src: "/fonds/calques/connect-3.svg", origine: "100% 100%", echelle: 1.1114, teinte: "26deg", intensite: 1.45, opacite: 0.75 },
      { src: "/fonds/calques/connect-4.svg", origine: "100% 100%", echelle: 1.0695, teinte: "0deg", intensite: 1, opacite: 0.35 },
    ],
  },
  web: {
    position: "40% 40%",
    calques: [
      { src: "/fonds/calques/web-1.svg", origine: "100% 100%", echelle: 1.1166, teinte: "14deg", intensite: 1.35, opacite: 1 },
      { src: "/fonds/calques/web-2.svg", origine: "100% 100%", echelle: 1.0598, teinte: "26deg", intensite: 1.45, opacite: 0.75 },
      { src: "/fonds/calques/web-3.svg", origine: "100% 0%", echelle: 1.0824, teinte: "-22deg", intensite: 1, opacite: 0.4 },
      { src: "/fonds/calques/web-4.svg", origine: "0% 0%", echelle: 1.0716, teinte: "0deg", intensite: 1, opacite: 0.35 },
    ],
  },
} as const;

export type NomVoile = keyof typeof VOILES;
