import { achievements } from "../data/achievements";
import { el, mustFind } from "../utils/dom";

/** Fills the Achievements section with one tinted card per achievement. */
export function renderAchievementsSection(): void {
  const list = mustFind("#achievement-list");
  for (const item of achievements) {
    const cardClass = item.highlight ? "achievement-card achievement-card--highlight" : "achievement-card";
    const card = el("article", { class: cardClass }, [
      el("span", { class: "achievement-icon", "aria-hidden": "true" }, [item.icon]),
      el("div", { class: "achievement-text" }, [
        el("h3", {}, [item.title]),
        el("p", {}, [item.detail]),
        item.link && el("a", { class: "achievement-link", href: item.link.href }, [item.link.label]),
      ]),
      el("span", { class: "achievement-year" }, [item.year]),
    ]);
    card.style.setProperty("--tint", item.tint);
    list.append(card);
  }
}
