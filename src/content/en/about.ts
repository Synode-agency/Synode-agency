import type { SiteContent } from "../types";

export const about = {
  founders: {
    people: [
      { first: "Antonino", last: "Lo Bianco" },
      { first: "Killian", last: "Schoebben" },
    ],
  },
} as const satisfies SiteContent["about"];
