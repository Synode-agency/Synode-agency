/* LES CALQUES DES FONDS DES HEROS (28/11/2026), un par lueur : voir `fond-voile.tsx`.
 * Chaque lueur respire sans fin, très lentement : `origine`, le coin dont elle s'éloigne ;
 * `echelle`, l'agrandissement qui la fait glisser (40 à 60px sur 1440 × 900) ; `opacite`, son
 * intensité au plus loin ; `duree`, la durée d'un aller (le retour dure autant). */
export const VOILES = {
  accueil: {
    position: "68% 42%",
    calques: [
      { src: "/fonds/calques/accueil-1.svg", origine: "0% 100%", echelle: 1.0469, opacite: 0.7, duree: "19s" },
      { src: "/fonds/calques/accueil-2.svg", origine: "100% 0%", echelle: 1.0281, opacite: 0.6, duree: "25s" },
      { src: "/fonds/calques/accueil-3.svg", origine: "100% 100%", echelle: 1.0483, opacite: 0.65, duree: "22s" },
      { src: "/fonds/calques/accueil-4.svg", origine: "0% 0%", echelle: 1.0277, opacite: 0.82, duree: "28s" },
    ],
  },
  services: {
    position: "17% 10%",
    calques: [
      { src: "/fonds/calques/services-1.svg", origine: "100% 100%", echelle: 1.0343, opacite: 0.7, duree: "19s" },
      { src: "/fonds/calques/services-2.svg", origine: "0% 0%", echelle: 1.0276, opacite: 0.6, duree: "25s" },
      { src: "/fonds/calques/services-3.svg", origine: "0% 100%", echelle: 1.0456, opacite: 0.65, duree: "22s" },
      { src: "/fonds/calques/services-4.svg", origine: "100% 0%", echelle: 1.0270, opacite: 0.82, duree: "28s" },
    ],
  },
  software: {
    position: "30% 40%",
    calques: [
      { src: "/fonds/calques/software-1.svg", origine: "100% 100%", echelle: 1.0433, opacite: 0.7, duree: "19s" },
      { src: "/fonds/calques/software-2.svg", origine: "100% 0%", echelle: 1.0264, opacite: 0.6, duree: "25s" },
      { src: "/fonds/calques/software-3.svg", origine: "0% 0%", echelle: 1.0562, opacite: 0.65, duree: "22s" },
      { src: "/fonds/calques/software-4.svg", origine: "100% 100%", echelle: 1.0274, opacite: 0.82, duree: "28s" },
    ],
  },
  ai: {
    position: "25% 70%",
    calques: [
      { src: "/fonds/calques/ai-1.svg", origine: "100% 0%", echelle: 1.0372, opacite: 0.7, duree: "19s" },
      { src: "/fonds/calques/ai-2.svg", origine: "100% 100%", echelle: 1.0336, opacite: 0.65, duree: "25s" },
      { src: "/fonds/calques/ai-3.svg", origine: "0% 0%", echelle: 1.0621, opacite: 0.6, duree: "22s" },
      { src: "/fonds/calques/ai-4.svg", origine: "100% 100%", echelle: 1.0284, opacite: 0.82, duree: "28s" },
    ],
  },
  connect: {
    position: "40% 90%",
    calques: [
      { src: "/fonds/calques/connect-1.svg", origine: "100% 0%", echelle: 1.0373, opacite: 0.7, duree: "19s" },
      { src: "/fonds/calques/connect-2.svg", origine: "100% 100%", echelle: 1.0277, opacite: 0.6, duree: "25s" },
      { src: "/fonds/calques/connect-3.svg", origine: "100% 100%", echelle: 1.0557, opacite: 0.65, duree: "22s" },
      { src: "/fonds/calques/connect-4.svg", origine: "100% 100%", echelle: 1.0313, opacite: 0.82, duree: "28s" },
    ],
  },
  web: {
    position: "40% 40%",
    calques: [
      { src: "/fonds/calques/web-1.svg", origine: "100% 100%", echelle: 1.0530, opacite: 0.7, duree: "19s" },
      { src: "/fonds/calques/web-2.svg", origine: "100% 100%", echelle: 1.0266, opacite: 0.65, duree: "25s" },
      { src: "/fonds/calques/web-3.svg", origine: "100% 0%", echelle: 1.0412, opacite: 0.6, duree: "22s" },
      { src: "/fonds/calques/web-4.svg", origine: "0% 0%", echelle: 1.0322, opacite: 0.82, duree: "28s" },
    ],
  },
} as const;

export type NomVoile = keyof typeof VOILES;
