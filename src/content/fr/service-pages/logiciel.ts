import type { ServicePageContent } from "../../service-page-types";

/**
 * LA PAGE « DÉVELOPPEMENT LOGICIEL » (`/services/logiciel`, 28/11/2026,
 * fiche d'Antonino). Ordre : le hero, ce qu'on construit, le texte et nos
 * conseils, puis en bleu nuit ce qui est compris et le déroulement, l'appel
 * final et la FAQ.
 */
export const logiciel = {
  key: "software",
  metaTitle: "Développement de logiciels à Bruxelles · Synode Agency",
  metaDescription:
    "Outil interne, portail client ou plateforme SaaS : Synode développe le logiciel que vous imaginez, solide, sécurisé et fait pour durer. Appel gratuit de 30 min.",
  hero: {
    ariane: { libelle: "Fil d’Ariane", services: "Services", nom: "Développement logiciel" },
    lignes: [["Des logiciels pensés"], ["pour *ceux qui les utilisent.*"]],
    texte:
      "Pour votre équipe, vos clients ou tout un marché : outil interne, portail ou plateforme SaaS, on développe le logiciel que vous imaginez, solide, sécurisé et fait pour durer.",
    photo: "/images/services/service-logiciel.webp",
    focus: "60% 50%",
    fond: {
      ordinateur: "/images/services/hero-logiciel-blocs-ordinateur.webp",
      telephone: "/images/services/hero-logiciel-blocs-telephone.webp",
      cadrage: { ordinateur: "70% 55%", telephone: "55% 75%" },
      zoneSujet: { ordinateur: "26% 44% at 79% 57%", telephone: "60% 32% at 55% 72%" },
    },
  },
  sections: [
    {
      type: "liste",
      id: "construit",
      titre: {
        prefix: "On construit des",
        rotating: ["plateformes SaaS.", "outils internes.", "portails clients.", "MVP."],
        full: "On construit des plateformes SaaS, des outils internes, des portails clients et des MVP.",
        fullEnd: "plateformes SaaS, des outils internes, des portails clients et des MVP.",
      },
      etiquette: "Ce qu’on construit",
      lignes: [
        {
          titre: "Plateformes SaaS",
          texte:
            "Un logiciel que vous vendez sur abonnement à vos propres clients : comptes, paiements, espaces séparés par client et administration.",
          pour: ["Pour", "les porteurs de projet et les entreprises qui lancent un produit"],
        },
        {
          titre: "Applications web métier",
          texte:
            "Le logiciel qui remplace vos fichiers Excel, vos e-mails et vos outils bricolés, construit autour de votre façon de travailler.",
          pour: ["Pour", "les entreprises et les indépendants"],
        },
        {
          titre: "Logiciels de bureau",
          texte: "Un logiciel installé sur les ordinateurs de votre équipe, qui fonctionne même sans connexion et se relie à vos autres outils.",
          pour: ["Pour", "les entreprises qui travaillent sur ordinateur au quotidien"],
        },
        {
          titre: "Outils internes et back-office",
          texte:
            "Planning, interventions, stocks, devis, facturation : un seul outil pour votre équipe, avec les bons accès pour chacun.",
          pour: ["Pour", "les équipes de quelques personnes à plusieurs centaines"],
        },
        {
          titre: "Portails clients",
          texte: "Un espace en ligne où vos clients suivent leurs dossiers, déposent leurs documents et retrouvent leurs factures.",
          pour: ["Pour", "les entreprises de services et les indépendants"],
        },
        {
          titre: "MVP",
          texte: "Une première version solide de votre idée, testée par de vrais utilisateurs et pensée pour grandir ensuite.",
          pour: ["Pour", "les porteurs de projet et les startups"],
        },
        {
          titre: "Reprise d’un logiciel existant",
          texte:
            "Votre outil a été développé par quelqu’un qui n’est plus là : on le reprend, on le stabilise et on le fait évoluer.",
          pour: ["Pour", "ceux qui ne veulent pas tout recommencer"],
        },
      ],
      exemples: {
        titre: "Exemples",
        tout: "Toutes nos réalisations",
        items: [
          {
            nom: "Coory",
            categorie: "Plateforme · Espace coach",
            texte: "La plateforme que nous développons pour GLB Coaching : sportifs, programmes, agenda et paiements, au même endroit.",
            lien: "Voir l’étude de cas Coory",
            cible: "coory",
          },
          {
            nom: "Nexus",
            categorie: "Notre outil interne · Prospection B2B",
            texte: "Notre propre logiciel de prospection, construit autour de notre façon de travailler, de la recherche d’entreprises au premier contact.",
            lien: "Voir l’étude de cas Nexus",
            cible: "nexus",
          },
        ],
      },
    },
    {
      type: "conseil",
      id: "conseil",
      texte:
        "Un logiciel sur mesure est un investissement. Pour la facturation, l’agenda ou l’e-mailing, un *outil du marché* fait souvent l’affaire. Si vos outils ne se parlent pas, une *intégration* suffit parfois. Le *sur mesure* se justifie quand votre méthode de travail vous est propre, et une *plateforme SaaS* quand vous voulez vendre votre logiciel à d’autres. On vous le dit dès le premier appel.",
      etiquette: "Notre conseil, selon votre besoin",
      conseils: [
        { besoin: "Facturation, agenda, e-mailing", reponse: "Un outil du marché" },
        { besoin: "Des outils qui ne se parlent pas", reponse: "Une intégration" },
        { besoin: "Une méthode de travail qui vous est propre", reponse: "Un logiciel sur mesure" },
        { besoin: "Un produit à vendre sur abonnement", reponse: "Une plateforme SaaS" },
      ],
    },
  ],
  nuit: [
    {
      type: "compris",
      id: "compris",
      titre: "Ce qui est compris *dans chaque logiciel.*",
      items: [
        {
          titre: "Des accès adaptés à chaque personne",
          texte:
            "Un employé, un responsable et un client ne voient pas les mêmes informations. Vous décidez qui peut consulter, modifier ou supprimer quoi.",
        },
        { titre: "Des sauvegardes automatiques", texte: "Vos données sont copiées chaque jour. En cas de problème, elles peuvent être restaurées." },
        {
          titre: "Un historique des modifications",
          texte: "Vous savez qui a changé quoi, et quand. Une erreur se retrouve et se corrige facilement.",
        },
        {
          titre: "Une connexion sécurisée",
          texte: "Mots de passe protégés, double authentification si besoin et échanges chiffrés.",
        },
        { titre: "Des tests avant chaque mise à jour", texte: "Une nouvelle version ne casse pas ce qui fonctionnait déjà." },
        {
          titre: "Un code clair et documenté",
          texte: "Un autre développeur peut reprendre votre logiciel sans tout réapprendre.",
        },
      ],
      apres:
        "Une fois le projet payé, le code vous *appartient.* Si un jour vous changez de prestataire, vous repartez avec tout : le code, les données et la documentation.",
    },
    {
      type: "etapes",
      id: "deroulement",
      titre: "Comment se déroule *un projet logiciel.*",
      phrase: "Vous savez à chaque moment où en est votre logiciel, et rien n’est développé sans votre accord.",
      etapes: [
        {
          titre: "Cadrage",
          texte: "Payant puis déduit du projet : on comprend votre activité et on écrit ensemble ce que le logiciel doit faire, en combien de temps et pour quel prix.",
        },
        { titre: "Maquettes", texte: "Vous voyez les écrans avant le développement et vous les validez avec votre équipe." },
        {
          titre: "Développement",
          texte: "On avance par étapes et vous testez chaque partie au fur et à mesure, sur vos vrais cas.",
        },
        {
          titre: "Mise en ligne",
          texte: "On installe le logiciel, on importe vos données et on forme les personnes qui vont l’utiliser.",
        },
        { titre: "Évolutions", texte: "Le logiciel grandit avec vous : maintenance et mises à jour par abonnement, nouvelles fonctionnalités sur devis." },
      ],
    },
  ],
  appel: {
    titreAvant: "Quel logiciel aimeriez\u2011vous",
    accent: "construire",
    titreApres: " ?",
    texte:
      "Un outil pour votre équipe, un portail pour vos clients ou une plateforme à vendre : décrivez-le en une phrase, on vous dit en 30 minutes par où commencer.",
  },
  faq: {
    title: "Questions fréquentes",
    accent: "fréquentes",
    more: "Une autre question ?",
    items: [
      {
        q: "Le code nous appartient-il ?",
        a: "Oui, une fois le projet payé. Le code, les données et la documentation vous appartiennent. Vous pouvez changer de prestataire sans repartir de zéro.",
      },
      {
        q: "Combien coûte un logiciel sur mesure ?",
        a: "Cela dépend du périmètre. Le cadrage écrit, payant puis déduit du projet, fixe ce qu’on construit, en combien de temps et pour quel prix, avant le moindre développement.",
      },
      {
        q: "Peut-on commencer petit ?",
        a: "Oui. On peut démarrer par une première version limitée à l’essentiel, puis ajouter des fonctionnalités une fois l’outil adopté.",
      },
      {
        q: "Pouvez-vous reprendre un logiciel développé par quelqu’un d’autre ?",
        a: "Oui. On analyse d’abord le code existant et on vous dit honnêtement s’il vaut mieux le faire évoluer ou repartir sur de bonnes bases.",
      },
      {
        q: "Existe-t-il des aides pour financer un logiciel ?",
        a: "Selon votre région et votre projet, des aides publiques à la digitalisation peuvent couvrir une partie du coût. On vous indique lesquelles vérifier pendant le cadrage.",
      },
      {
        q: "Que se passe-t-il après la livraison ?",
        a: "La maintenance et les mises à jour de sécurité passent par un abonnement mensuel, chiffré dès le devis. Chaque nouvelle fonctionnalité fait l’objet d’un nouveau devis.",
      },
    ],
  },
} as const satisfies ServicePageContent;
