import type { EtudeDeCas, PageRealisations } from "../realisations-types";

/**
 * LES PAGES RÉALISATIONS EN FRANÇAIS (28/11/2026, fiche « Pages
 * Réalisations, Coory et Nexus » d'Antonino) : la page `/realisations`
 * puis les deux études de cas. Les textes sont ceux de la fiche, mot pour
 * mot. Un passage entre astérisques est en couleur.
 */
const N = " ";

export const pageRealisations: PageRealisations = {
  meta: {
    title: "Réalisations · Logiciels, IA et sites web · Synode Agency",
    description:
      "Logiciels, intelligence artificielle et sites web : Nexus, Coory et les sites que Synode a conçus pour ses clients, à Bruxelles.",
  },
  hero: {
    lignes: ["Des outils en production,", "construits pour *un vrai usage.*"],
    texte: `Logiciels, intelligence artificielle et sites web${N}: voici ce que nous avons conçu pour nos clients, à commencer par nous-mêmes.`,
  },
  libelles: {
    fait: `Ce qu’on a fait${N}:`,
    statut: `Statut${N}:`,
    voir: "Voir l’étude de cas",
    ouvrirSite: "Ouvrir le site",
    nouvelOnglet: "(nouvel onglet)",
  },
  projets: [
    {
      slug: "nexus",
      categorie: "Notre outil interne · Prospection B2B",
      nom: "Nexus",
      accroche: "Notre prospection, propulsée par l’IA.",
      description:
        "Notre propre logiciel de prospection. Il repère les entreprises qui correspondent à nos solutions, rassemble les informations utiles, les classe par pertinence et prépare un premier message. Chaque envoi est relu et validé par une personne.",
      fait: "logiciel sur mesure, agent IA, intégration de sources publiques",
      statut: "en production chez Synode",
      note: `Nexus est l’outil que nous utilisons pour notre propre prospection${N}: il n’est pas à vendre. Ce que vous voyez est une démo, avec des entreprises et des personnes fictives.`,
      lienCarte: "Voir l’étude de cas Nexus",
    },
    {
      slug: "coory",
      categorie: "Plateforme · Espace coach",
      nom: "Coory",
      accroche: "Tout le métier de coach, dans un seul outil.",
      description: `Une idée de GLB Coaching, un coach sportif bruxellois, que nous développons pour lui. Coory réunit ses sportifs, ses programmes, son agenda et ses paiements, avec un assistant IA pour l’aider au quotidien. L’espace coach est en bêta${N}: il l’utilise chaque jour et ses retours guident la suite. À terme, GLB Coaching veut proposer Coory à d’autres coachs, à l’international et sur les stores.`,
      fait: "espace coach sur ordinateur et téléphone, assistant IA",
      statut: "espace coach en bêta, en cours de développement",
      lienCarte: "Voir l’étude de cas Coory",
    },
  ],
  sites: {
    titre: {
      prefix: "Des sites pour",
      rotating: ["des associations.", "des commerces.", "des communautés.", "des entreprises."],
      full: "Des sites pour des associations, des commerces, des communautés et des entreprises.",
      fullEnd: "des associations, des commerces, des communautés et des entreprises.",
    },
    items: [
      {
        nom: "Bâtisseurs d’Espoir",
        image: { src: "/images/realisations/batisseursdespoir.png", largeur: 1425, hauteur: 891, alt: "Page d’accueil de Bâtisseurs d’Espoir" },
        categorie: "ASBL · Site associatif",
        domaine: "batisseursdespoir.be",
        url: "https://batisseursdespoir.be/",
        description:
          "Une ASBL qui agit depuis 2008 aux côtés des personnes vulnérables, en Belgique et au Togo. Le site présente ses actions et ses événements, et facilite les dons.",
        fait: "site web en quatre langues, pages projets et événements, parcours de don",
      },
      {
        nom: "BEHYBRID Run Club",
        image: { src: "/images/realisations/behybridrunclub.png", largeur: 1425, hauteur: 891, alt: "Page d’accueil de BEHYBRID Run Club" },
        categorie: "Communauté · Site de club",
        domaine: "behybridrunclub.com",
        url: "https://www.behybridrunclub.com/",
        description:
          "Un run club bruxellois qui réunit des coureurs de tous niveaux chaque semaine. Un site à l’énergie du club, avec le calendrier des sorties.",
        fait: "identité web, site du club, calendrier des événements, newsletter",
      },
      {
        nom: "Baert Antiquités",
        image: { src: "/images/realisations/baert.png", largeur: 1425, hauteur: 891, alt: "Page d’accueil de Baert Antiquités" },
        categorie: "Commerce · Site métier",
        domaine: "baert-antiquites.be",
        url: "https://www.baert-antiquites.be/",
        description:
          "Un antiquaire spécialisé dans l’estimation et l’achat d’antiquités en Belgique. Le site met en avant ses expertises et permet de demander une estimation en ligne.",
        fait: "site bilingue FR/NL, demande d’estimation en ligne, contenus pour Google",
      },
      {
        nom: "Group Cleaning & Services",
        image: { src: "/images/realisations/groupservices.png", largeur: 1425, hauteur: 891, alt: "Page d’accueil de Group Cleaning & Services" },
        categorie: "Entreprise · Site de services",
        domaine: "groupservices.be",
        url: "https://www.groupservices.be/fr/",
        description: `Une entreprise de nettoyage professionnel. Chaque service a sa page et son formulaire de devis détaillé${N}: surface, fréquence et délai.`,
        fait: `tout le site, du design au développement, textes compris${N}: pages de services, formulaires de devis, site multilingue`,
      },
    ],
  },
  declaration: `Derrière chaque projet, il y a une *équipe* qui travaille autrement aujourd’hui. On ne livre pas un fichier et on disparaît${N}: on *installe,* on *explique* et on reste là quand l’outil doit évoluer.`,
  appel: {
    titreAvant: "Et si votre projet était",
    accent: "le prochain",
    titreApres: `${N}?`,
    texte: `Un logiciel, un site, une application, un agent IA ou des outils à relier${N}: décrivez votre projet en une phrase, on en parle pendant 30${N}minutes.`,
  },
};

const ARIANE = { libelle: "Fil d’Ariane", realisations: "Réalisations" };

export const nexus: EtudeDeCas = {
  slug: "nexus",
  nom: "Nexus",
  meta: {
    title: "Nexus, logiciel de prospection commerciale avec IA · Synode Agency",
    description:
      "Nexus, le logiciel de prospection de Synode : veille des entreprises, qualification par l’IA et premier message préparé, chaque envoi validé par une personne.",
  },
  hero: {
    ariane: ARIANE,
    lignes: ["Notre prospection commerciale,", "*propulsée par l’IA.*"],
    texte:
      "Nexus est le logiciel que nous utilisons chaque jour pour trouver de nouveaux clients. Il fait le travail de veille et de qualification, et prépare un premier contact pertinent.",
    illustration: "Démonstration animée de Nexus sur ordinateur et téléphone",
    apercu: "Nexus sur ordinateur et téléphone : la vue d’ensemble de la prospection, avec le nombre d’entreprises repérées, qualifiées et contactées, et leur répartition par statut.",
  },
  contexte: {
    etiquette: "Le contexte",
    texte:
      "Une équipe commerciale passe des heures à chercher des entreprises, à comprendre leur activité et à décider qui contacter. Nous avons construit Nexus pour faire ce travail de *veille* et de *qualification* à notre place, et pour préparer un *premier* *contact* adapté à chaque entreprise.",
  },
  enBref: {
    etiquette: "En bref",
    lignes: [
      { libelle: "Usage", valeur: "Prospection B2B de Synode" },
      { libelle: "Zone", valeur: "Bruxelles et Belgique" },
      { libelle: "Sources", valeur: "Informations professionnelles publiques" },
      { libelle: "Intelligence artificielle", valeur: "Analyse et préparation, envoi validé par une personne" },
    ],
  },
  construit: {
    titre: "Ce qu’on a *construit.*",
    lignes: [
      {
        titre: "Veille des entreprises",
        texte: "Repérer les entreprises dont l’activité correspond à nos solutions, à partir de sources professionnelles publiques.",
      },
      {
        titre: "Qualification par l’IA",
        texte: "Rassembler les informations utiles, comprendre l’activité de chaque entreprise et lui attribuer un score de pertinence.",
      },
      {
        titre: "Préparation du premier contact",
        texte: "Un message personnalisé préparé pour chaque entreprise qualifiée, prêt à être relu.",
      },
      {
        titre: "Suivi de la prospection",
        texte: "Une vue d’ensemble du parcours, de la découverte au premier contact, avec les appels et les relances.",
      },
    ],
  },
  ecrans: {
    principale: {
      image: { src: "/images/realisations/nexus-desk-discovery.png", largeur: 2000, hauteur: 1032, alt: "Écran Discovery de Nexus" },
      titre: "Discovery.",
      texte: "Les recherches se lancent à la main ou selon un planning, et la file de traitement se suit en direct.",
    },
    telephone: {
      etiquette: "Sur téléphone",
      titre: "Le même outil, *partout.*",
      texte: `La prospection se pilote aussi depuis un téléphone${N}: les leads, leur statut et tout le menu restent à portée de main.`,
      legendes: [
        { titre: "Leads.", texte: "Chaque entreprise avec son score et son statut." },
        { titre: "Menu.", texte: "Toutes les étapes, de la découverte aux erreurs." },
      ],
      images: [
        { src: "/images/realisations/nexus-phone-leads.png", largeur: 622, hauteur: 1247, alt: "Leads de Nexus sur téléphone" },
        { src: "/images/realisations/nexus-phone-menu.png", largeur: 622, hauteur: 1247, alt: "Menu de Nexus sur téléphone" },
      ],
    },
    escalier: [
      {
        image: { src: "/images/realisations/nexus-desk-leads.png", largeur: 2000, hauteur: 1036, alt: "Liste des leads dans Nexus" },
        titre: "Leads.",
        texte: "Les entreprises trouvées, leur contact, leur score ICP et leur statut, dans un seul tableau.",
      },
      {
        image: { src: "/images/realisations/nexus-desk-appels.png", largeur: 2000, hauteur: 1031, alt: "Écran Appels de Nexus" },
        titre: "Appels.",
        texte: "Les meilleurs leads d’abord, et un clic enregistre le résultat de l’appel.",
      },
    ],
  },
  demo: {
    etiquette: "Un aperçu en démo",
    titre: "Un outil que nous *gardons pour nous.*",
    texte: `Nexus est notre propre logiciel de prospection${N}: nous l’utilisons pour notre activité et il n’est pas à vendre. La démo le présente avec des entreprises et des personnes fictives, et aucune action n’y est réellement envoyée. Une solution similaire peut en revanche être conçue sur mesure pour votre équipe commerciale.`,
    bouton: "Ouvrir la démo",
    nouvelOnglet: "(nouvel onglet)",
    lien: "https://demo.nexus.synode-agency.tech/",
  },
  ia: {
    lignes: ["L’IA analyse,", "*une personne valide.*"],
    texte:
      "L’IA analyse et synthétise les informations publiques recueillies sur chaque entreprise. Elle aide à comprendre son activité, à repérer des besoins possibles et à préparer le premier message.",
    citation: "La décision de contacter une entreprise et chaque envoi restent toujours validés par une personne.",
  },
  objectifs: {
    titre: "Ce que nous *cherchons à obtenir.*",
    note: `Ce sont des objectifs, pas des résultats mesurés${N}: rien ne sera publié avant d’avoir été mesuré en conditions réelles.`,
    items: [
      "Réduire le temps passé à préparer une prise de contact.",
      "Identifier plus vite les entreprises et les contacts pertinents.",
      "Éviter de contacter des entreprises pour qui notre travail n’a pas de sens.",
    ],
  },
  appel: {
    titreAvant: "Un outil de prospection pour",
    accent: "votre équipe",
    titreApres: `${N}?`,
    texte: `Vos critères, vos sources, votre CRM${N}: décrivez votre façon de prospecter en une phrase, on vous dit en 30${N}minutes ce qu’un outil sur mesure pourrait faire.`,
  },
  suivant: { libelle: "Projet suivant", slug: "coory", nom: "Coory" },
};

export const coory: EtudeDeCas = {
  slug: "coory",
  nom: "Coory",
  meta: {
    title: "Coory, plateforme de coaching sportif avec IA · Synode Agency",
    description:
      "Coory, l’espace coach de GLB Coaching développé par Synode : sportifs, programmes, agenda et paiements réunis, avec un assistant IA validé par le coach.",
  },
  hero: {
    ariane: ARIANE,
    lignes: ["Tout le métier de coach,", `*dans un seul${N}outil.*`],
    texte:
      "Une idée de GLB Coaching, coach sportif à Bruxelles, que nous développons pour lui. L’espace coach réunit ses sportifs, ses programmes, son agenda et ses paiements, avec un assistant IA pour l’aider au quotidien. Il est aujourd’hui en bêta.",
    illustration: "Démonstration animée de Coory sur ordinateur et téléphone",
    apercu: "Coory sur ordinateur et téléphone : la liste des tâches du coach et l’assistant IA qui vient de créer un programme running de 12 semaines.",
  },
  contexte: {
    etiquette: "Le contexte",
    texte:
      "Le coach préparait ses programmes dans des *tableurs,* recopiait à la main les exercices, les allures et les charges, puis exportait chaque programme en PDF. Ses séances, ses sportifs et ses paiements vivaient dans des outils séparés. GLB Coaching a imaginé Coory pour rassembler tout ce travail dans *une* *seule* *application,* avec l’IA pour lui faire gagner du temps.",
  },
  enBref: {
    etiquette: "En bref",
    lignes: [
      { libelle: "Porteur du projet", valeur: "GLB Coaching, Bruxelles" },
      { libelle: "Statut", valeur: "Espace coach en bêta" },
      { libelle: "Disciplines", valeur: "Musculation, running, Hyrox, hybride" },
      { libelle: "Utilisé sur", valeur: "Ordinateur et téléphone" },
      { libelle: "Intelligence artificielle", valeur: "Assistant validé par le coach" },
    ],
  },
  construit: {
    titre: "Ce qu’on a *construit.*",
    lignes: [
      {
        titre: "Fiches des sportifs",
        texte: `Objectifs, disponibilités, repères d’allure et de charge, historique${N}: tout ce qu’il faut savoir sur chaque sportif.`,
      },
      {
        titre: "Programmes d’entraînement",
        texte: "Musculation, running, Hyrox ou hybride, construits à partir de modèles et remis au sportif en PDF.",
      },
      {
        titre: "Agenda du coach",
        texte: "Séances individuelles, séances de groupe et rendez-vous, plusieurs par jour si besoin.",
      },
      {
        titre: "Paiements et comptabilité",
        texte: "Paiements reçus, sommes à encaisser, dépenses et tâches du quotidien, suivis au même endroit.",
      },
    ],
  },
  ecrans: {
    principale: {
      image: { src: "/images/realisations/coory-dashboard.png", largeur: 2000, hauteur: 1038, alt: "Tableau de bord de Coory" },
      titre: "Tableau de bord.",
      texte: "La prochaine séance, les tâches, les paiements de la semaine et les séances à venir, en un coup d’œil.",
    },
    telephone: {
      etiquette: "Sur téléphone",
      titre: "La même application, *dans la poche.*",
      texte: "Entre deux séances, le coach consulte sa semaine et ses comptes sans ouvrir l’ordinateur.",
      legendes: [
        { titre: "Agenda.", texte: "La semaine, séance par séance." },
        { titre: "Comptabilité.", texte: "Gagné, dépensé et résultat du mois." },
      ],
      images: [
        { src: "/images/realisations/coory-phone-agenda.png", largeur: 622, hauteur: 1247, alt: "Agenda de Coory sur téléphone" },
        { src: "/images/realisations/coory-phone-compta.png", largeur: 622, hauteur: 1247, alt: "Comptabilité de Coory sur téléphone" },
      ],
    },
    escalier: [
      {
        image: { src: "/images/realisations/coory-programme.png", largeur: 2000, hauteur: 1039, alt: "Programme d’entraînement dans Coory" },
        titre: "Programmes.",
        texte: "Un programme de 12 semaines organisé en phases, construit séance par séance et exporté en PDF.",
      },
      {
        image: { src: "/images/realisations/coory-assistant.png", largeur: 2000, hauteur: 1038, alt: "Assistant IA de Coory" },
        titre: "Assistant IA.",
        texte: `«${N}Je propose, tu décides${N}»${N}: l’assistant prépare séances, programmes et tâches, le coach valide.`,
      },
    ],
  },
  demo: {
    etiquette: "Démo en ligne",
    titre: "Essayez Coory *vous-même.*",
    texte: `Un compte de démonstration partagé, avec l’assistant IA inclus. N’y mettez aucune donnée réelle${N}: tout est remis à zéro chaque nuit.`,
    bouton: "Ouvrir la démo",
    nouvelOnglet: "(nouvel onglet)",
    lien: "coory",
    identifiants: { adresse: `Adresse${N}:`, motDePasse: `Mot de passe${N}:` },
  },
  ia: {
    lignes: ["Une IA qui propose,", "*le coach décide.*"],
    texte: `L’assistant aide le coach dans ses tâches courantes${N}: ajouter une séance à l’agenda, créer une tâche, retrouver une information ou préparer un brouillon de programme à partir d’une simple demande.`,
    citation: "Chaque action préparée par l’assistant est relue et validée par le coach avant d’être enregistrée.",
  },
  objectifs: {
    titre: "Ce que Coory *change pour le coach.*",
    note: "Coory est une grosse application, encore en développement. GLB Coaching utilise la bêta chaque jour et ses retours guident la suite. Les résultats chiffrés seront publiés une fois mesurés.",
    items: [
      "Moins de temps passé à recopier des programmes et à exporter des PDF.",
      `Toute l’activité au même endroit${N}: sportifs, séances, paiements.`,
      "À terme, une application que GLB Coaching pourra proposer à d’autres coachs, à l’international et sur les stores.",
    ],
  },
  appel: {
    titreAvant: "Une plateforme similaire pour",
    accent: "votre activité",
    titreApres: `${N}?`,
    texte: `Une salle de sport, un club ou une structure de coaching qui veut centraliser son activité${N}: décrivez votre besoin en une phrase, on en parle pendant 30${N}minutes.`,
  },
  suivant: { libelle: "Projet précédent", slug: "nexus", nom: "Nexus" },
};

export const etudes = [nexus, coory] as const;
