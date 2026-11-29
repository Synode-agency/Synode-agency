/**
 * LA PAGE CONTACT (29/11/2026, fiche « Page Contact de Synode »
 * d'Antonino, maquette `maquette-contact.dc.html`) : l'agenda dans le hero,
 * puis l'e-mail et le formulaire, puis ce qui se passe ensuite. Les textes
 * de la fiche, mot pour mot. Un passage entre astérisques est en couleur.
 */
const N = " ";

export const contact = {
  metaTitle: "Contact · Synode, agence de développement logiciel & IA à Bruxelles",
  metaDescription:
    "30 minutes en visio pour comprendre votre besoin et voir si nous pouvons vous aider. Gratuit et sans engagement.",

  hero: {
    /** Les deux lignes du titre ; la seconde, tout en couleur. */
    lignes: ["Parlons de", "*votre projet.*"],
    text: "30 minutes en visio pour comprendre votre besoin et voir si nous pouvons vous aider. Gratuit et sans engagement.",
    faits: [
      { titre: "30 minutes en visio", detail: "Au moment qui vous arrange." },
      { titre: "Gratuit, sans engagement", detail: "Vous ne nous devez rien." },
      { titre: "En français ou en anglais", detail: "Avec les deux fondateurs." },
    ],
  },

  booking: {
    title: "Réserver un appel de 30 minutes",
    /** Le bandeau de la carte de l'agenda. */
    bandeau: "Appel découverte · 30 min",
    /* L'outil de visio de l'événement Cal.com (Google Meet, lu sur sa page
       de réservation le 29/11/2026). */
    visio: "Visio · Google Meet",
    openLabel: "Afficher les créneaux",
    loading: "Chargement de l’agenda…",
    /** Sur ordinateur, l'agenda ouvert prend tout le hero : de quoi revenir au texte. */
    reduire: "Réduire",
    agrandir: "Agrandir",
    /* Notre calendrier (29/11/2026) : le mois, les heures, puis le
       formulaire de Cal.com pour le créneau choisi. */
    chargementCreneaux: "Recherche des créneaux libres…",
    moisPrecedent: "Mois précédent",
    moisSuivant: "Mois suivant",
    aucunJour: "Aucun créneau ce mois-ci",
    voirMoisSuivant: "Voir le mois suivant",
    fuseau: "Fuseau horaire",
    /** « Mardi 1 décembre à 08:00 ». */
    a: "à",
    changer: "Changer de créneau",
    votreCreneau: "Votre créneau",
    chargementFormulaire: "Chargement du formulaire…",
    closedTitle: "Choisissez votre créneau",
    closedText: "Les disponibilités s’affichent dès que vous ouvrez l’agenda.",
    /* La phrase qui fait du clic un choix éclairé : voir `Booking`. */
    closedNote: "Les créneaux et la réservation sont gérés par Cal.com. Son formulaire n’est chargé qu’à votre demande et peut alors utiliser ses propres cookies.",
    closedNoteLink: "En savoir plus",
    direct: "Ouvrir sur Cal.com",
    /* La phrase écrite dans l'appel final de l'accueil, rappelée ici et
       transmise à Cal.com (26/11/2026). */
    projetLabel: "Votre projet",
  },

  write: {
    /** Le titre sur deux lignes ; la seconde, tout en couleur. */
    lignes: ["Vous préférez", `*écrire${N}?*`],
    text: `Décrivez votre projet en quelques lignes${N}: on vous répond par e-mail. Un exemple concret vaut mieux qu’une description générale.`,
    rgpd: "Vos informations servent uniquement à traiter votre demande et sont conservées 12 mois après le dernier échange. Responsables : Antonino Lo Bianco et Killian Schoebben (Synode). Pas de newsletter, pas de revente.",
    rgpdLien: "Comment nous traitons vos données",
  },

  next: {
    title: "Ce qui se passe *ensuite.*",
    phrase: `Pas de discours commercial${N}: une vraie conversation sur votre projet.`,
    items: [
      {
        titre: "On écoute votre projet.",
        texte: "Votre activité, vos outils, ce qui vous fait perdre du temps et ce que vous aimeriez construire.",
      },
      {
        titre: "On vous répond franchement.",
        texte: "Si nous pouvons vous aider, on vous explique comment. Sinon, on vous le dit tout aussi clairement.",
      },
      {
        titre: "On vous propose un cadrage.",
        texte: "Ce qu’on construit, le délai et le prix, fixés par écrit. Vous décidez ensuite, à votre rythme.",
      },
    ],
  },

  /* Trois champs (brief, 6.5) : nom, e-mail, message. */
  form: {
    fields: {
      name: { label: "Nom", placeholder: "Votre nom" },
      email: { label: "E-mail", placeholder: "vous@entreprise.be" },
      need: {
        label: "Votre message",
        placeholder: "Par exemple : nos devis sont faits sur Excel, puis recopiés dans notre outil de facturation…",
        hint: "Un exemple concret vaut mieux qu’une description générale.",
      },
    },
    /** La petite phrase à côté du bouton d'envoi. */
    pied: "Réponse par e-mail, en français ou en anglais.",
    submit: "Envoyer mon message",
    sending: "Envoi en cours…",
    privacyNote: "Vos informations servent uniquement à traiter votre demande et sont conservées 12 mois après le dernier échange. Responsables : Antonino Lo Bianco et Killian Schoebben (Synode). Pas de newsletter, pas de revente.",
    privacyLink: "Comment nous traitons vos données",
    errors: {
      name: "Indiquez votre nom.",
      email: "Indiquez une adresse e-mail.",
      emailInvalid: "Cette adresse e-mail semble incorrecte.",
      need: "Décrivez votre besoin en quelques mots (10 caractères minimum).",
      tooLong: "Ce champ est trop long.",
      rateLimited: "Vous venez d’envoyer une demande. Patientez un instant avant de recommencer.",
      server: "Nous n’avons pas pu enregistrer votre demande. Votre texte est conservé : réessayez dans un instant.",
      notConfigured:
        "L’envoi de messages n’est pas encore activé sur cette version du site. Votre texte est conservé ci-dessous ; écrivez-nous directement à contact@synode-agency.com en attendant.",
    },
  },
} as const;
