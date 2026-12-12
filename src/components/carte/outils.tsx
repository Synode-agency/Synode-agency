import type { CSSProperties, SVGProps } from "react";

/** Le rang d'un élément dans l'arrivée échelonnée de la page (60 ms chacun). */
export const rang = (n: number) => ({ "--cv-rang": n }) as CSSProperties;

/**
 * L'icône LinkedIn, au trait comme les icônes lucide : la version 1 de
 * lucide a retiré les logos de marques.
 */
export function IconeLinkedIn(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <rect x="3" y="3" width="18" height="18" rx="3.5" />
      <path d="M8 10.5V16.5" />
      <path d="M8 7.6V7.7" strokeWidth={2.2} />
      <path d="M11.5 16.5V10.5" />
      <path d="M11.5 13.2C11.5 11.6 12.6 10.4 14.1 10.4C15.6 10.4 16.5 11.4 16.5 13V16.5" />
    </svg>
  );
}

/** Le petit message qui confirme une action (« Lien copié »…). */
export function Toast({ texte, visible }: { texte: string; visible: boolean }) {
  return (
    <div className="cv-toast" role="status" aria-live="polite" data-visible={visible}>
      {texte}
    </div>
  );
}
