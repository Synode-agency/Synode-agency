/**
 * L'identité de Synode pour les moteurs de recherche.
 *
 * 05/12/2026 : le nom devient « Synode Agency » et « Synode » l'autre nom
 * (voir `SITE_NAME`, `seo.ts`). Avant :
 * Décision du 24/11/2026 : le nom de l'agence est « Synode », comme on dit
 * « Iterates ». « Synode agency » est gardé comme AUTRE nom : c'est celui du
 * domaine, de la page LinkedIn et de la fiche Google, et ce que certains
 * tapent. Il aide Google à relier ces recherches au site, d'autant que
 * « synode » désigne d'abord une assemblée d'Église et d'autres sociétés.
 */
export const organizationName = "Synode Agency";
export const organizationAlternateName = "Synode";

/**
 * Les profils officiels de Synode ailleurs sur le Web (`sameAs`).
 *
 * Ils disent à Google que ces pages et ce site parlent de la même entreprise.
 * N'ajouter que des profils qui existent et qui renvoient eux-mêmes vers
 * synode-agency.com : page LinkedIn de l'entreprise, fiche Google Business
 * Profile, profil Sortlist, etc. Une liste vide n'écrit rien dans la page.
 */
export const organizationProfiles: string[] = [
  "https://www.linkedin.com/company/synode-agency/",
  /* La fiche Google Business Profile « Synode agency » (01/12/2026). Adresse
     stable par son numéro (cid), qui ne change pas quand la fiche est
     modifiée, contrairement aux liens courts de partage. */
  "https://www.google.com/maps?cid=9917984170006258060",
];

/** `sameAs` prêt à étaler dans un objet schema.org, ou rien si la liste est vide. */
export const sameAsField = organizationProfiles.length > 0 ? { sameAs: organizationProfiles } : {};
