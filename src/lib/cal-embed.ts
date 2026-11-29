/**
 * LE SCRIPT D'INTÉGRATION OFFICIEL DE CAL.COM (29/11/2026, page Contact) :
 * l'extrait que Cal.com donne pour intégrer un agenda, réécrit en
 * TypeScript. Il ne fait RIEN tant qu'on ne l'appelle pas : la page Contact
 * ne l'appelle qu'au clic sur « Afficher les créneaux » (les cookies de
 * Cal.com, voir `AgendaContact`). Il pose alors `window.Cal`, une file
 * d'attente des commandes, et charge `embed.js` depuis Cal.com, qui les
 * exécute une fois arrivé.
 *
 * Contrairement à la page de réservation affichée telle quelle dans un
 * cadre, l'agenda intégré par ce script accepte le thème et les couleurs
 * du site (`cssVarsPerTheme`), réglés depuis notre page, quel que soit le
 * plan du compte Cal.com.
 */

/** Une commande de Cal.com : `("inline", {...})`, `("ui", {...})`, `("on", {...})`. */
export type CommandeCal = (action: string, options?: unknown) => void;

type Cal = ((...args: unknown[]) => void) & {
  loaded?: boolean;
  ns: Record<string, CommandeCal & { q?: unknown[] }>;
  q?: unknown[];
};

const SCRIPT = "https://app.cal.com/embed/embed.js";
export const ORIGINE_CAL = "https://cal.com";

/** Installe `window.Cal` (une seule fois) et renvoie l'agenda de l'espace de noms donné. */
export function agendaCal(espace: string): CommandeCal {
  const w = window as unknown as { Cal?: Cal };
  if (!w.Cal) {
    const pousser = (cible: { q?: unknown[] }, args: unknown) => {
      (cible.q = cible.q || []).push(args);
    };
    const cal = function (...args: unknown[]) {
      const c = w.Cal as Cal;
      if (!c.loaded) {
        c.ns = c.ns || {};
        c.q = c.q || [];
        const script = document.createElement("script");
        script.src = SCRIPT;
        script.async = true;
        document.head.appendChild(script);
        c.loaded = true;
      }
      if (args[0] === "init") {
        const api = function (...a: unknown[]) {
          pousser(api, a);
        } as CommandeCal & { q?: unknown[] };
        const nom = args[1];
        if (typeof nom === "string") {
          c.ns[nom] = c.ns[nom] || api;
          pousser(c.ns[nom], args);
          pousser(c, ["initNamespace", nom]);
        } else {
          pousser(c, args);
        }
        return;
      }
      pousser(c, args);
    } as unknown as Cal;
    cal.ns = {};
    w.Cal = cal;
  }
  const cal = w.Cal as Cal;
  if (!cal.ns[espace]) cal("init", espace, { origin: ORIGINE_CAL });
  return cal.ns[espace];
}
