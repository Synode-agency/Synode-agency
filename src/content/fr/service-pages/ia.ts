import type { ServicePageContent } from "../../service-page-types";

/**
 * LA PAGE « INTELLIGENCE ARTIFICIELLE & AUTOMATISATION » (`/services/ia`,
 * 28/11/2026, fiche d'Antonino). Ordre : le hero, ce qu'on met en place,
 * les cas d'usage en onglets, le réglage du contrôle, puis en bleu nuit le
 * démarrage et ce qu'on ne fera pas, l'appel final et la FAQ.
 */
export const ia = {
  key: "ai",
  metaTitle: "Agents IA et automatisation à Bruxelles · Synode Agency",
  metaDescription:
    "Des agents IA branchés sur vos outils et vos documents, testés sur vos vrais dossiers. Vous décidez de ce qu’ils font seuls. Appel gratuit de 30 min.",
  hero: {
    ariane: { libelle: "Fil d’Ariane", services: "Services", nom: "Intelligence artificielle & automatisation" },
    lignes: [["Agents IA", "et automatisation :"], ["l’IA au travail", "sur *vos vrais dossiers.*"]],
    texte:
      "Des agents IA branchés sur vos outils et vos documents. Ils préparent, trient et répondent, et c’est vous qui décidez de ce qu’ils peuvent faire seuls.",
    photo: "/images/services/service-ia.webp",
    focus: "42% 45%",
    fond: {
      ordinateur: "/images/services/hero-ia-lumiere-ordinateur.webp",
      telephone: "/images/services/hero-ia-lumiere-telephone.webp",
      cadrage: { ordinateur: "70% 45%", telephone: "55% 75%" },
      zoneSujet: { ordinateur: "36% 42% at 72% 50%", telephone: "70% 28% at 55% 78%" },
    },
  },
  sections: [
    {
      type: "liste",
      id: "mis-en-place",
      titre: {
        prefix: "On met en place des",
        rotating: ["agents IA.", "automatisations.", "analyses et rapports."],
        full: "On met en place des agents IA, des automatisations, des analyses et des rapports.",
        fullEnd: "agents IA, des automatisations, des analyses et des rapports.",
      },
      etiquette: "Ce qu’on met en place",
      lignes: [
        {
          titre: "Agents IA",
          texte:
            "Ils exécutent une tâche du début à la fin dans vos outils, et vous rendent la main quand une décision vous revient. Un agent IA peut aussi travailler en interne : il répond aux questions de votre équipe à partir de vos propres informations.",
          pour: ["Pour", "les équipes débordées par des tâches répétitives ou des recherches"],
        },
        {
          titre: "Automatisations intelligentes",
          texte: "Des enchaînements de tâches où l’IA prend les décisions simples et vous laisse les autres.",
          pour: ["Pour", "les entreprises et les indépendants"],
        },
        {
          titre: "Analyses et rapports",
          texte: "L’IA rassemble vos chiffres et rédige les synthèses que vous préparez encore à la main.",
          pour: ["Pour", "les dirigeants et les responsables"],
        },
        {
          titre: "Formation de vos équipes",
          texte: "Apprendre à utiliser l’IA au quotidien, sur vos propres cas, sans risque pour vos données.",
          pour: ["Pour", "toutes les équipes qui veulent s’y mettre"],
        },
      ],
      exemples: {
        titre: "Exemples",
        tout: "Toutes nos réalisations",
        items: [
          {
            nom: "Nexus",
            categorie: "Notre outil interne · Prospection B2B",
            texte: "L’IA repère et qualifie les entreprises, puis prépare un premier message. Chaque envoi est validé par une personne.",
            lien: "Voir l’étude de cas Nexus",
            cible: "nexus",
          },
          {
            nom: "Coory",
            categorie: "Plateforme · Espace coach",
            texte: "L’assistant IA prépare séances, programmes et tâches à partir d’une simple demande, et le coach valide.",
            lien: "Voir l’étude de cas Coory",
            cible: "coory",
          },
        ],
      },
    },
    {
      type: "onglets",
      id: "cas",
      titre: {
        prefix: "Des agents IA qui",
        rotating: ["préparent vos devis.", "répondent à vos clients.", "connaissent vos documents.", "traitent vos factures."],
        full: "Des agents IA qui préparent vos devis, répondent à vos clients, connaissent vos documents et traitent vos factures.",
        fullEnd: "préparent vos devis, répondent à vos clients, connaissent vos documents et traitent vos factures.",
      },
      texte:
        "Pas des gadgets : des agents qui travaillent dans vos outils, sur des tâches qui comptent pour votre activité. Cliquez sur un cas pour voir ce qu’il implique.",
      libelle: "Cas d’usage",
      etiquettes: { savoirFaire: "Ce qui demande un vrai savoir-faire", exemple: "Par exemple" },
      cas: [
        {
          onglet: "Devis à partir de demandes incomplètes",
          description:
            "Les demandes arrivent par e-mail ou par formulaire, avec un plan, des photos ou trois lignes de texte. L’agent les lit, retrouve le client dans votre CRM, applique votre grille de prix et vos marges, et prépare un devis détaillé. S’il manque une information, il prépare la question à poser au client.",
          savoirFaire:
            "Relier l’agent à vos prix, vos stocks et vos anciens devis, lui apprendre vos règles de calcul, puis tester ses devis sur vos vrais dossiers avant de lui faire confiance.",
          exemple: "Un devis complet prêt à relire, au lieu d’une demi-journée de calcul.",
        },
        {
          onglet: "Service client relié à vos systèmes",
          description:
            "Où en est ma commande ? Quand passe le technicien ? Pourquoi ce montant sur ma facture ? L’agent répond en français, néerlandais ou anglais à partir des vraies données de vos outils, vérifie l’identité du client avant de parler de son dossier et transmet les cas délicats à la bonne personne, avec un résumé.",
          savoirFaire:
            "Une réponse fausse devant un client coûte cher. Il faut limiter ce que l’agent a le droit de dire, mesurer la qualité de ses réponses et corriger son comportement dans le temps.",
          exemple: "Les questions répétitives traitées à toute heure, dans les limites que vous fixez ; votre équipe garde les échanges qui comptent.",
        },
        {
          onglet: "Un agent IA sur toute votre documentation",
          description:
            "Procédures, contrats, fiches techniques, échanges passés : des milliers de documents répartis dans plusieurs outils. L’agent y répond en citant ses sources, se met à jour quand un document change et dit clairement quand il ne sait pas.",
          savoirFaire:
            "Chacun ne doit voir que ce qu’il a le droit de voir : un collaborateur RH, un commercial et un sous-traitant n’ont pas les mêmes accès. C’est ce qui sépare un prototype d’un outil qu’on peut déployer.",
          exemple: "Une réponse sourcée en quelques secondes, sans fuite d’information entre services.",
        },
        {
          onglet: "Factures et documents entrants",
          description:
            "Factures fournisseurs, bons de commande, contrats, formulaires scannés : l’agent lit chaque document, extrait les informations, les compare à la commande et à la livraison, puis les enregistre dans votre comptabilité, dans les limites que vous fixez.",
          savoirFaire:
            "Formats différents, scans de mauvaise qualité, doublons, montants qui ne correspondent pas : l’agent doit repérer les anomalies et mettre de côté les cas douteux pour une vérification humaine.",
          exemple: "Plus de ressaisie, et chaque écart repéré avant le paiement.",
        },
      ],
    },
    {
      type: "controle",
      id: "controle",
      titre: "C’est vous qui fixez *la règle.*",
      phrase: "Pour chaque tâche, vous choisissez jusqu’où l’IA peut aller. Vous pouvez changer ce réglage à tout moment.",
      libelle: "Jusqu’où l’IA peut aller",
      options: [
        {
          bouton: "Vous validez tout",
          texte: "L’IA prépare, vous relisez et validez chaque action avant qu’elle parte. Idéal pour commencer.",
        },
        {
          bouton: "Seulement le sensible",
          texte:
            "L’IA agit seule sur les tâches simples. Tout ce qui touche à un client, un montant ou une donnée sensible attend votre accord.",
        },
        {
          bouton: "L’IA gère",
          texte: "L’IA agit seule sur les tâches maîtrisées. Chaque action est enregistrée et peut être revue à tout moment.",
        },
      ],
      depart: 1,
    },
  ],
  nuit: [
    {
      type: "etapes",
      id: "demarrage",
      titre: "Comment démarre *un projet IA.*",
      phrase: "On commence petit, sur un cas précis, et on mesure le résultat avant d’aller plus loin.",
      etapes: [
        {
          titre: "Cadrage",
          texte: "Payant puis déduit du projet : on analyse vos processus et vos données pour repérer les tâches où l’IA apportera vraiment quelque chose.",
        },
        { titre: "Prototype", texte: "Un premier agent sur un cas précis, pour mesurer sa fiabilité avant d’aller plus loin." },
        { titre: "Intégration", texte: "On le connecte à vos outils, avec les accès, les règles de validation et les alertes." },
        { titre: "Suivi", texte: "On mesure la qualité des résultats dans le temps et on améliore l’agent." },
      ],
      note: "Vos données sont dispersées dans des fichiers, des e-mails et plusieurs outils ? C’est souvent la vraie première étape, et on s’en occupe aussi.",
    },
    {
      type: "refus",
      id: "ce-quon-ne-fera-pas",
      titre: "Ce qu’on *ne fera pas.*",
      texte: "C’est aussi pour ça que chaque projet commence par un cadrage écrit.",
      lignes: [
        "Brancher une IA sur toutes vos données sans limiter ses accès.",
        "Vous promettre qu’elle ne se trompe jamais.",
        "Ajouter de l’IA là où une simple règle suffit.",
      ],
    },
  ],
  appel: {
    titreAvant: "Que voulez\u2011vous",
    accent: "automatiser",
    titreApres: " ?",
    texte:
      "Des devis, des relances, des réponses, des documents à trier : décrivez la tâche en une phrase, on vous dit en 30 minutes si l’IA peut vraiment aider.",
  },
  faq: {
    title: "Questions fréquentes",
    accent: "fréquentes",
    more: "Une autre question ?",
    items: [
      {
        q: "Faut-il des données parfaitement rangées pour commencer ?",
        a: "Non. Le cadrage montre ce qui est utilisable tel quel et ce qu’il faut d’abord organiser. Souvent, c’est par là qu’on commence.",
      },
      {
        q: "Nos données servent-elles à entraîner l’IA ?",
        a: "Non. On utilise des offres professionnelles dont les conditions excluent l’entraînement sur vos données, et on vous le confirme par écrit dans le cadrage.",
      },
      {
        q: "Quels modèles d’IA utilisez-vous ?",
        a: "On choisit le modèle selon la tâche, la langue et vos contraintes de confidentialité, et on peut en changer si un meilleur apparaît.",
      },
      {
        q: "Combien coûte l’IA au quotidien ?",
        a: "Les frais d’usage de l’IA sont séparés du développement dans le devis. Vous savez à l’avance ce que coûte chaque mois de fonctionnement.",
      },
    ],
  },
} as const satisfies ServicePageContent;
