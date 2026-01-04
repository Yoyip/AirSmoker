import { createEl } from "../utils/helpers.js";

export function renderFooter({ mountSelector = "#site-footer" } = {}) {
  const mount = document.querySelector(mountSelector);
  if (!mount) return;

  const footer = createEl("footer", { className: "site-footer" });
  const container = createEl("div", { className: "container" });

  const grid = createEl("div", { className: "footer-grid" });

  const col1 = createEl("div");
  col1.append(createEl("div", { className: "footer-title", text: "AirSmoker" }));
  col1.append(
    createEl("p", {
      text: "A simple way to translate PM2.5 into something your brain understands — cigarette-equivalent exposure.",
    }),
  );

  const col2 = createEl("div");
  col2.append(createEl("div", { className: "footer-title", text: "Explore" }));
  const links = createEl("div", { className: "footer-list" });
  links.append(
    createEl("a", { className: "link", text: "Home", attrs: { href: "index.html" } }),
    createEl("a", { className: "link", text: "Check AQI", attrs: { href: "aqi.html" } }),
    createEl("a", { className: "link", text: "Awareness", attrs: { href: "health.html" } }),
  );
  col2.append(links);

  const col3 = createEl("div");
  col3.append(createEl("div", { className: "footer-title", text: "Notes" }));
  col3.append(
    createEl("p", {
      text: "Data: OpenWeatherMap Air Pollution API. Results are approximate and for awareness only — not medical advice.",
    }),
  );

  grid.append(col1, col2, col3);

  const bottom = createEl("div", { className: "footer-bottom" });
  bottom.append(
    createEl("span", { text: `© ${new Date().getFullYear()} AirSmoker` }),
    createEl("a", {
      className: "link",
      text: "GitHub: @Yoyip",
      attrs: { href: "https://github.com/Yoyip", target: "_blank", rel: "noopener noreferrer" },
    }),
  );

  container.append(grid, bottom);
  footer.append(container);

  mount.replaceChildren(footer);
}
