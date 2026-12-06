import type { Achievement } from "../types/content";

/** Hackathons, awards and milestones. */
export const achievements: Achievement[] = [
  {
    title: "Winner — Cerebras x OpenAI Buildathon",
    detail: "Built Evolve, an AI design tool that turns a one-line idea into four live web page designs in about a second.",
    year: "Dec 2026",
    icon: "🥇",
    tint: "#f5b942",
    highlight: true,
    link: { href: "#project-evolve", label: "See the project →" },
  },
  {
    title: "Hackathon Finalist",
    detail: "Google Developer Groups on Campus Hackathon",
    year: "2026",
    icon: "🏆",
    tint: "#3bb4f2",
  },
  {
    title: "Online Round Qualified",
    detail: "Smart India Hackathon (SIH)",
    year: "2026",
    icon: "🚀",
    tint: "#a78bfa",
  },
];
