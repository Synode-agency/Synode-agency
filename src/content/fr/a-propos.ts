import type { PageAPropos } from "../a-propos-types";

/**
 * LA PAGE À PROPOS EN FRANÇAIS (29/11/2026, fiche « Page À propos de
 * Synode » d'Antonino) : les textes de la fiche, mot pour mot. Un passage
 * entre astérisques est en couleur.
 */
const N = " ";

export const aPropos: PageAPropos = {
  meta: {
    title: "À propos · Développement logiciel & IA à Bruxelles · Synode Agency",
    description:
      "Agence de développement logiciel et d’IA fondée à Bruxelles par deux développeurs. Nous concevons, construisons et maintenons nous-mêmes chaque solution.",
  },
  hero: {
    lignes: ["Des neurones connectés", "*au service de vos projets.*"],
    texte:
      "Synode est une agence de développement logiciel et d’IA fondée en 2026 à Bruxelles par deux développeurs passionnés. Nous concevons, construisons et maintenons nous-mêmes chaque solution. Nous travaillons en français et en anglais, et nous nous déplaçons chez vous pour comprendre votre activité.",
  },
  histoire: {
    etiquette: "Notre histoire",
    date: ["Fondée en 2026", "à Bruxelles"],
    texte: `Tout est parti d’une discussion entre deux amis, tous deux développeurs. En parlant de technologie et de nos métiers, un constat s’est imposé${N}: beaucoup d’entreprises ont les mêmes problèmes. Des outils qui ne sont pas connectés, pas de logiciel dédié, des processus faits à la main et un site qui ne leur ressemble pas. C’est là qu’est née l’idée de rassembler nos *neurones* et de former un *nœud solide*${N}: Synode, le mélange de *synapse* et de *node.*`,
  },
  fondateurs: {
    titre: "Ceux qui construisent *vos outils.*",
    phrase:
      "Du premier appel au suivi, vous parlez directement aux deux fondateurs. Ce sont eux qui conçoivent et développent votre projet.",
    personnes: [
      {
        prenom: "Antonino",
        nom: "Lo Bianco",
        photo: { src: "/equipe/AntoEquipe.webp", largeur: 1100, hauteur: 1100, position: "50% 18%" },
        alt: "Antonino Lo Bianco, cofondateur de Synode",
        role: "Cofondateur · Développeur logiciel, applications mobiles & sites web",
        texte:
          "Antonino développe les logiciels, les applications mobiles et les sites web de nos clients. Il part de vos processus pour livrer une solution intégrée à votre environnement.",
      },
      {
        prenom: "Killian",
        nom: "Schoebben",
        photo: { src: "/equipe/KillianEquipe.webp", largeur: 1100, hauteur: 971, position: "50% 12%" },
        alt: "Killian Schoebben, cofondateur de Synode",
        role: "Cofondateur · Développeur logiciel, agents IA, automatisation & data",
        texte:
          "Killian développe des logiciels, conçoit les agents IA, automatise les tâches répétitives et exploite vos données pour en tirer des tableaux de bord utiles. Il transforme le besoin cadré en une solution testée et adaptée à votre activité.",
      },
    ],
  },
  principes: {
    titre: ["Ce qui guide", "*chaque projet.*"],
    texte: "Quatre principes qu’on applique du premier appel au suivi, quelle que soit la taille du projet.",
    items: [
      {
        titre: "On part de votre activité.",
        sousTitre: "Pas d’une solution toute faite.",
        texte: `Logiciel, IA, outils connectés ou site web${N}: on commence par comprendre votre métier, vos outils et vos clients, puis on choisit ce qui vous sert vraiment.`,
      },
      {
        titre: "Du sur-mesure, construit pour durer.",
        sousTitre: "Solide, sécurisé et prêt à évoluer.",
        texte: "Chaque logiciel, application ou site est pensé pour grandir avec vous, avec des choix techniques expliqués simplement.",
      },
      {
        titre: "Tout est écrit avant de commencer.",
        sousTitre: "Ce qu’on construit, le délai, le prix.",
        texte:
          "Le cadrage, payant puis déduit du projet, fixe tout par écrit. Vous le validez avant la première ligne de code, et chaque changement est chiffré à part.",
      },
      {
        titre: "On reste là après.",
        sousTitre: "Mise en ligne, formation et suivi.",
        texte:
          "Nous installons la solution, formons votre équipe et restons joignables. La maintenance continue par abonnement, et chaque nouvelle fonctionnalité fait l’objet d’un nouveau devis.",
      },
    ],
  },
  metiers: {
    titre: {
      prefix: "Quatre métiers pour",
      rotating: ["vos logiciels.", "votre IA.", "vos outils.", "votre site."],
      full: "Quatre métiers pour vos logiciels, votre IA, vos outils et votre site.",
      fullEnd: "vos logiciels, votre IA, vos outils et votre site.",
    },
    etiquette: "Ce que nous faisons",
    lien: "Découvrir",
    items: [
      { service: "software", titre: "Développement logiciel", texte: "Des logiciels sur mesure, sur ordinateur, sur le web ou en SaaS." },
      {
        service: "ai",
        titre: "Intelligence artificielle & automatisation",
        texte: "Des agents IA qui trient, rédigent et répondent, avec un accès limité et une validation humaine, au niveau que vous choisissez.",
      },
      {
        service: "connect",
        titre: "Intégration & systèmes connectés",
        texte: `Vos outils reliés entre eux${N}: CRM, ERP, facturation, avec des flux documentés.`,
      },
      {
        service: "web",
        titre: "Sites web & applications mobiles",
        texte: "Des sites et des applications iPhone et Android soignés, construits pour durer.",
      },
    ],
  },
  engagement: `Quand vous appelez Synode, vous parlez à *ceux qui construisent.* Pas d’intermédiaire entre vous et le code${N}: les deux fondateurs suivent votre projet du premier appel à la mise en ligne, et *après.*`,
  confiance: "Ils nous font confiance",
  appel: {
    titreAvant: "Et si on construisait",
    accent: "votre prochain projet",
    titreApres: `${N}?`,
    texte: `Un logiciel, une application, un site web ou de l’IA${N}: décrivez votre projet en une phrase, on en parle pendant 30${N}minutes.`,
  },
};
