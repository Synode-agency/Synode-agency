import type { CSSProperties } from "react";
import { getImageProps } from "next/image";

/**
 * UNE IMAGE QUI FAIT TOUT LE FOND D'UN HERO (28/11/2026, essai sur la page
 * IA), une version par forme d'écran : l'horizontale sur un écran en
 * paysage (ordinateur, tablette couchée), la verticale sur un écran en
 * portrait (téléphone, tablette debout). Un `<picture>`, comme l'indique la
 * documentation de Next (« Art Direction ») : seule la bonne version est
 * téléchargée, en priorité (`fetchPriority`, et non `preload`, qui les
 * chargerait toutes les deux). Décorative.
 */
export function ImageDeFond({
  paysage,
  portrait,
  cadrage,
}: {
  paysage: string;
  portrait: string;
  /** Le point gardé quand l'écran rogne l'image (`object-position`), pour chaque version. */
  cadrage: { paysage: string; portrait: string };
}) {
  const commun = { alt: "", sizes: "100vw", fetchPriority: "high" as const };
  const {
    props: { srcSet: srcPaysage },
  } = getImageProps({ ...commun, src: paysage, width: 1536, height: 1024 });
  const {
    props: { srcSet: srcPortrait, ...reste },
  } = getImageProps({ ...commun, src: portrait, width: 1024, height: 1536 });

  return (
    <picture
      style={
        {
          "--cadrage-paysage": cadrage.paysage,
          "--cadrage-portrait": cadrage.portrait,
        } as CSSProperties
      }
    >
      <source media="(min-aspect-ratio: 1/1)" srcSet={srcPaysage} />
      {/* L'`<img>` de la documentation de Next pour ce cas : `Image` ne sait
          pas changer d'image selon l'écran. */}
      <img {...reste} src={reste.src} srcSet={srcPortrait} alt="" />
    </picture>
  );
}
