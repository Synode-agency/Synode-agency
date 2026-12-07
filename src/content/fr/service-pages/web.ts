import type { ServicePageContent } from "../../service-page-types";

/**
 * LA PAGE « SITES WEB & APPLICATIONS MOBILES » (`/services/web`,
 * 28/11/2026, fiche d'Antonino). Ordre : le hero, ce qu'on crée, le texte
 * centré qui s'éclaire, ce que ça change, puis en bleu nuit la refonte et
 * la méthode, l'appel final et la FAQ.
 */
export const web = {
  key: "web",
  metaTitle: "Création de sites web et d’applications mobiles · Synode Agency",
  metaDescription:
    "Création de sites web et d’applications iPhone et Android à Bruxelles : soignés, rapides et reliés à vos outils. Appel gratuit de 30 min.",
  hero: {
    ariane: { libelle: "Fil d’Ariane", services: "Services", nom: "Sites web & applications mobiles" },
    lignes: [["Sites web et", "applications mobiles"], ["*à votre image.*"]],
    texte: "Des sites et des applications iPhone et Android soignés, pensés pour vos clients et construits pour durer.",
    photo: "/images/services/service-web.webp",
    focus: "64% 45%",
    fond: {
      ordinateur: "/images/services/hero-web-vitre-ordinateur.webp",
      telephone: "/images/services/hero-web-vitre-telephone.webp",
      cadrage: { ordinateur: "70% 50%", telephone: "60% 75%" },
      zoneSujet: { ordinateur: "26% 32% at 80% 50%", telephone: "60% 26% at 62% 72%" },
    },
  },
  sections: [
    {
      type: "liste",
      id: "cree",
      titre: {
        prefix: "On crée des",
        rotating: ["sites vitrines.", "espaces clients.", "applications mobiles.", "sites de réservation."],
        full: "On crée des sites vitrines, des espaces clients, des applications mobiles et des sites de réservation.",
        fullEnd: "sites vitrines, des espaces clients, des applications mobiles et des sites de réservation.",
      },
      etiquette: "Ce qu’on crée",
      lignes: [
        {
          titre: "Sites vitrines",
          texte: "Ce que vous faites, expliqué clairement, avec une prise de contact simple.",
          pour: ["Pour", "les indépendants et les entreprises de services"],
        },
        {
          titre: "Boutiques en ligne",
          texte: "Vos produits en ligne, avec le paiement, les stocks et les livraisons.",
          pour: ["Pour", "les commerces et les marques qui vendent en ligne"],
        },
        {
          titre: "Réservation et paiement en ligne",
          texte: "Rendez-vous, réservations ou ventes, sans échange d’e-mails.",
          pour: ["Pour", "les commerces, cabinets et prestataires"],
        },
        {
          titre: "Espaces clients",
          texte: "Documents, commandes et suivi, accessibles par chaque client.",
          pour: ["Pour", "les entreprises qui suivent leurs clients dans la durée"],
        },
        {
          titre: "Applications pour vos clients",
          texte: "Commandes, réservations, fidélité, suivi : votre service dans leur poche.",
          pour: ["Pour", "les marques et les services utilisés souvent"],
        },
        {
          titre: "Applications pour vos équipes",
          texte: "Interventions, photos, signatures et rapports sur le terrain, même sans connexion.",
          pour: ["Pour", "les équipes qui travaillent hors du bureau"],
        },
      ],
      note: "Toujours inclus : le français et l’anglais, vitesse de chargement, accessibilité, RGPD, statistiques de visite, et pour les applications iPhone et Android, la publication sur les stores.",
      exemples: {
        titre: "Exemples",
        tout: "Toutes nos réalisations",
        items: [
          {
            nom: "Nos sites clients",
            categorie: "Sites web",
            texte: "Bâtisseurs d’Espoir, BEHYBRID Run Club, Baert Antiquités et Group Cleaning & Services : une association, une communauté, un commerce et une entreprise.",
            lien: "Voir nos sites clients",
            cible: "sites",
          },
        ],
      },
    },
    {
      type: "revele",
      id: "premiere-impression",
      taille: "xl",
      centre: true,
      texte:
        "Un site ou une application, c’est souvent la première chose que vos clients voient de vous. On les conçoit pour qu’on les *comprenne* en quelques secondes, qu’on les *utilise* sans effort et qu’ils *travaillent* pour vous, jour et nuit.",
    },
    {
      type: "changement",
      id: "ce-que-ca-change",
      titre: {
        prefix: "Ce que ça change",
        rotating: ["pour vos clients.", "pour votre équipe.", "pour votre image."],
        full: "Ce que ça change pour vos clients, pour votre équipe et pour votre image.",
        fullEnd: "pour vos clients, pour votre équipe et pour votre image.",
      },
      cases: [
        {
          titre: "Plus de *demandes.*",
          texte:
            "Un parcours clair, des formulaires courts et une réponse rapide : vos visiteurs passent plus facilement à l’action.",
        },
        {
          titre: "Moins *d’administratif.*",
          texte: "Réservations, paiements et documents se gèrent en ligne au lieu d’arriver par téléphone et par e-mail.",
        },
        {
          titre: "Des informations *au bon endroit.*",
          texte: "Chaque demande, commande ou inscription arrive directement dans vos outils, sans ressaisie.",
        },
        {
          titre: "Une image *à la hauteur.*",
          texte: "Un site ou une app soignés inspirent confiance avant même le premier échange.",
        },
      ],
    },
  ],
  nuit: [
    {
      type: "refonte",
      id: "refonte",
      etiquette: "Refonte",
      titre: "Votre site ou votre app ne vous *ressemble plus ?*",
      texte:
        "On les reconstruit sans perdre ce qui fonctionne : vos anciennes adresses sont redirigées, vos utilisateurs retrouvent leurs comptes.",
      garde: {
        etiquette: "Ce qu’on garde",
        lignes: ["Vos contenus qui fonctionnent", "Votre place sur Google", "Les comptes de vos utilisateurs"],
      },
      change: {
        etiquette: "Ce qu’on change",
        lignes: ["Le design", "La vitesse", "Le parcours de vos visiteurs", "Les liens avec vos outils"],
      },
    },
    {
      type: "etapes",
      id: "methode",
      titre: "De l’idée à *la mise en ligne.*",
      phrase: "Vous validez chaque étape avant de passer à la suivante.",
      etapes: [
        { titre: "Cadrage", texte: "Payant puis déduit du projet : vos objectifs, vos utilisateurs, les pages ou les écrans, fixés par écrit avec le prix." },
        { titre: "Maquettes", texte: "Vous voyez chaque écran avant le développement et vous le validez." },
        {
          titre: "Développement",
          texte: "Le site ou l’application prend forme, et vous le testez au fur et à mesure.",
        },
        {
          titre: "Lancement",
          texte: "Mise en ligne du site ou publication sur les stores, redirections et prise en main.",
        },
        { titre: "Suivi", texte: "Mises à jour par abonnement de maintenance ; chaque nouvelle page ou fonctionnalité fait l’objet d’un devis." },
      ],
    },
  ],
  appel: {
    titreAvant: "Quel site ou quelle app voulez\u2011vous",
    accent: "lancer",
    titreApres: " ?",
    texte:
      "Un nouveau site, une refonte ou une application : décrivez votre projet en une phrase, on vous dit en 30 minutes comment on s’y prendrait.",
  },
  faq: {
    title: "Questions fréquentes",
    accent: "fréquentes",
    more: "Une autre question ?",
    items: [
      {
        q: "Combien de temps faut-il pour un site ou une application ?",
        a: "Cela dépend du nombre de pages ou d’écrans, des fonctionnalités et des contenus disponibles. Le calendrier est fixé par écrit avant le démarrage.",
      },
      {
        q: "Faut-il deux applications pour iPhone et Android ?",
        a: "Non. On développe une seule base pour les deux, ce qui réduit le coût et facilite les mises à jour.",
      },
      {
        q: "Combien coûte la publication sur les stores ?",
        a: "Apple demande un abonnement annuel d’environ 100 € et Google un paiement unique d’environ 25 €. Le compte est à votre nom, et on s’occupe de la publication.",
      },
      {
        q: "Mon site sera-t-il visible sur Google dès sa mise en ligne ?",
        a: "Il est construit pour être bien référencé, mais la visibilité se construit dans le temps, avec des contenus utiles et régulièrement mis à jour.",
      },
      {
        q: "Qui s’occupe de l’hébergement et des mises à jour ?",
        a: "Les mises à jour passent par un abonnement mensuel de maintenance, chiffré dès le devis. L’hébergement est un abonnement à part : on le gère pour vous, ou on travaille avec votre hébergeur actuel.",
      },
    ],
  },
} as const satisfies ServicePageContent;
