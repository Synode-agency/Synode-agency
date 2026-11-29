import type { SiteContent } from "../types";

export const about = {
  metaTitle: "About · Synode, Brussels agency",
  metaDescription: "Two founding developers, one point of contact. See how we work.",

  hero: {
    eyebrow: "About",
    title: "Two developers, one point of contact",
    accents: ["one point of contact"],
    text: "Synode is a software development and AI agency in Brussels, founded by Antonino Lo Bianco and Killian Schoebben. We design, build and maintain every solution ourselves.",
  },

  founders: {
    title: "The founders",
    people: [
      {
        first: "Antonino", last: "Lo Bianco", photo: "/equipe/AntoEquipe.webp", role: "Co-founder · AI agents, integrations & software",
        text: "Antonino designs AI agents, connects your tools and builds the software your teams need. He starts with your processes and delivers a solution integrated into your environment.",
      },
      {
        first: "Killian", last: "Schoebben", photo: "/equipe/KillianEquipe.webp", role: "Co-founder · AI agents, automation & data",
        text: "Killian designs AI agents, automates repetitive tasks and puts your data to work in useful dashboards. He turns your scoped requirements into a tested solution tailored to your business.",
      },
    ],
  },

  values: {
    title: "How we work",
    items: [
      { strong: "We build on what you have.", rest: " Your tools stay at the centre." },
      { strong: "You stay in control.", rest: " You decide what AI does on its own." },
      { strong: "We stay on after launch.", rest: " Documentation, training and support." },
    ],
  },

  method: {
    title: "How we work, step by step",
    details: [
      "You tell us about the task, the tools and the people involved. We tell you honestly whether we can help, and how.",
      "We study your tools, your data and your rules. You get a document setting out what we’ll build, the timeline and the price, for you to approve before we start.",
      "We install the solution in your tools, train your team and hand over the documentation. After that, we stay reachable, and support can continue under contract.",
    ],
  },
} as const satisfies SiteContent["about"];
