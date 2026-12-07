import type { ServicePageContent } from "../../service-page-types";

/**
 * LA PAGE « INTÉGRATION & SYSTÈMES CONNECTÉS » (`/services/integration`,
 * 28/11/2026, fiche d'Antonino). Ordre : le hero, ce qu'on relie, le texte
 * qui s'éclaire, Peppol, les flux à côté d'une photo qui reste à l'écran,
 * puis en bleu nuit les outils et la démarche, l'appel final et la FAQ.
 *
 * ⚠ Les outils des deux rangées (`outils`) sont À VALIDER par Synode : ne
 * garder que ceux réellement intégrés (fiche, point 11).
 */
export const integration = {
  key: "connect",
  metaTitle: "Intégration de logiciels, API et Peppol à Bruxelles · Synode Agency",
  metaDescription:
    "Synode relie HubSpot, Teamleader, Odoo, Exact, Yuki ou Shopify pour qu’une information saisie une fois soit juste partout, et votre facturation à Peppol.",
  hero: {
    ariane: { libelle: "Fil d’Ariane", services: "Services", nom: "Intégration & systèmes connectés" },
    lignes: [["Intégration de", "logiciels : des outils"], ["qui *se parlent enfin.*"]],
    texte:
      "CRM, comptabilité, boutique, agenda : on relie vos logiciels pour qu’une information saisie une fois soit juste partout, sans ressaisie ni export.",
    photo: "/images/services/service-integration.webp",
    focus: "50% 50%",
    fond: {
      ordinateur: "/images/services/hero-integration-fibres-ordinateur.webp",
      telephone: "/images/services/hero-integration-fibres-telephone.webp",
      cadrage: { ordinateur: "70% 55%", telephone: "55% 75%" },
      zoneSujet: { ordinateur: "24% 38% at 79% 53%", telephone: "60% 30% at 55% 74%" },
    },
  },
  sections: [
    {
      type: "liste",
      id: "relie",
      titre: {
        prefix: "On relie votre",
        rotating: ["CRM.", "comptabilité.", "boutique en ligne.", "agenda."],
        full: "On relie votre CRM, votre comptabilité, votre boutique en ligne et votre agenda.",
        fullEnd: "CRM, votre comptabilité, votre boutique en ligne et votre agenda.",
      },
      etiquette: "Ce qu’on relie",
      lignes: [
        {
          titre: "CRM et ventes",
          texte: "Les contacts, les demandes et les opportunités arrivent seuls dans votre CRM, sans copier-coller.",
          pour: ["Par exemple", "HubSpot, Pipedrive, Teamleader"],
        },
        {
          titre: "Facturation et comptabilité",
          texte: "Devis, factures et paiements synchronisés avec votre comptabilité, sans double encodage.",
          pour: ["Par exemple", "Odoo, Exact Online, Yuki"],
        },
        {
          titre: "Boutique et paiements",
          texte: "Commandes, stocks et paiements à jour partout, du site jusqu’à la facture.",
          pour: ["Par exemple", "Shopify, WooCommerce, Stripe, Mollie"],
        },
        {
          titre: "Agenda, e-mail et documents",
          texte: "Rendez-vous, e-mails et fichiers rangés au bon endroit et partagés avec les bonnes personnes.",
          pour: ["Par exemple", "Google Workspace, Microsoft 365"],
        },
        {
          titre: "Logiciels sans connexion prévue",
          texte: "Quand un outil n’offre pas de connexion standard, on construit le pont qui manque.",
          pour: ["Par exemple", "un logiciel métier, une base de données interne"],
        },
      ],
    },
    {
      type: "revele",
      id: "systeme",
      taille: "l",
      texte:
        "Chaque entreprise travaille avec plusieurs logiciels : un CRM, une comptabilité, une boutique, un agenda, parfois un outil métier. Notre rôle est de les faire *travailler ensemble,* pour que l’information circule seule, au bon endroit et au bon moment, et que vos outils forment *un seul système* au lieu de garder chacun une partie de vos données.",
    },
    {
      type: "peppol",
      id: "peppol",
      surtitre: "Obligatoire en Belgique depuis le 1er janvier 2026",
      titre: "Facturation électronique *Peppol.*",
      texte:
        "Entre entreprises belges, une facture PDF ne suffit plus : elle doit être envoyée et reçue en format structuré via le réseau Peppol. On relie votre facturation et votre comptabilité à Peppol, sans changer votre façon de travailler.",
      etiquette: "Ce qu’on met en place",
      lignes: [
        "L’envoi et la réception de vos factures via Peppol, depuis vos outils actuels",
        "La synchronisation automatique avec votre comptabilité",
        "Le contrôle des factures reçues avant paiement",
        "Des bases prêtes pour l’e-reporting prévu en 2028",
      ],
    },
    {
      type: "flux",
      id: "flux",
      titre: "Des flux qui *tiennent dans le temps.*",
      texte:
        "Relier deux outils prend une heure. Faire en sorte que ça fonctionne encore dans un an, avec des erreurs gérées et des doublons évités, c’est notre travail.",
      blocs: [
        {
          titre: "Une demande qui circule seule",
          chaine: "Formulaire du site → fiche dans le CRM → attribuée à la bonne personne → réponse suivie",
          texte:
            "Plus aucune demande oubliée dans une boîte mail : chacune est enregistrée, attribuée et suivie jusqu’à la réponse.",
        },
        {
          titre: "Un nouveau client accueilli sans oubli",
          chaine: "Contrat signé → dossier créé → documents demandés → équipe prévenue",
          texte: "Chaque nouveau client suit le même parcours, quelle que soit la personne qui s’en occupe.",
        },
        {
          titre: "Des factures relancées au bon moment",
          chaine: "Facture émise → relance avec lien de paiement → alerte si un appel est nécessaire",
          texte: "Les relances partent seules, et votre équipe n’intervient que quand c’est vraiment nécessaire.",
        },
      ],
    },
  ],
  nuit: [
    {
      type: "outils",
      id: "outils",
      titre: {
        prefix: "Vos outils,",
        rotating: ["reliés.", "synchronisés.", "documentés."],
        full: "Vos outils, reliés, synchronisés et documentés.",
        fullEnd: "reliés, synchronisés et documentés.",
      },
      libelle: "Des outils que nous relions",
      rangees: [
        ["HubSpot", "Pipedrive", "Teamleader", "Odoo", "Exact Online", "Yuki", "Stripe", "Mollie", "Shopify", "WooCommerce"],
        ["Google Workspace", "Microsoft 365", "Outlook", "Gmail", "Notion", "Airtable", "Slack", "Calendly", "Excel", "Votre site web"],
      ],
    },
    {
      type: "etapes",
      id: "demarche",
      titre: "Comment se déroule *une intégration.*",
      phrase: "Avant de connecter quoi que ce soit, on comprend ce qui circule chez vous, et pourquoi.",
      etapes: [
        {
          titre: "Cadrage",
          texte: "Payant puis déduit du projet : on liste vos logiciels, ce que chacun contient et ce que votre équipe recopie à la main.",
        },
        { titre: "Plan des flux", texte: "Pour chaque donnée, on définit l’outil de référence et le chemin qu’elle doit suivre." },
        {
          titre: "Connexion et tests",
          texte:
            "On relie vos outils et on teste chaque flux sur vos vraies données, y compris les cas qui posent problème.",
        },
        { titre: "Mise en service", texte: "Les flux sont activés un par un, puis suivis dans la durée." },
      ],
    },
  ],
  appel: {
    titreAvant: "Quels outils voulez\u2011vous",
    accent: "relier",
    titreApres: " ?",
    texte:
      "Listez vos logiciels et ce que vous recopiez aujourd’hui : on vous dit en 30 minutes ce qui peut circuler tout seul.",
  },
  faq: {
    title: "Questions fréquentes",
    accent: "fréquentes",
    more: "Une autre question ?",
    items: [
      {
        q: "Notre logiciel de facturation est-il prêt pour Peppol ?",
        a: "Pas toujours. On vérifie ce que votre outil permet, et on le relie à Peppol ou on vous conseille la solution la plus simple.",
      },
      {
        q: "Notre activité est-elle interrompue pendant la mise en place ?",
        a: "Non. Chaque flux est testé à part, puis activé quand il est prêt. Votre équipe continue de travailler comme d’habitude.",
      },
      {
        q: "Combien de temps prend une intégration ?",
        a: "Cela dépend du nombre d’outils et de la qualité des données. Le calendrier est fixé par écrit à la fin du cadrage.",
      },
      {
        q: "Qui s’occupe des connexions dans la durée ?",
        a: "Les éditeurs font évoluer leurs outils. Un abonnement de maintenance, chiffré dès le devis, garde vos connexions à jour.",
      },
    ],
  },
} as const satisfies ServicePageContent;
