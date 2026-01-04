import { createEl } from "../utils/helpers.js";

const STORAGE_KEY = "airsmoker-theme";

export function applyStoredTheme() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "dark") document.documentElement.classList.add("theme-dark");
    if (stored === "light") document.documentElement.classList.remove("theme-dark");
  } catch {
    // ignore
  }
}

function toggleTheme() {
  const isDark = document.documentElement.classList.toggle("theme-dark");
  try {
    localStorage.setItem(STORAGE_KEY, isDark ? "dark" : "light");
  } catch {
    // ignore
  }
}

function currentPageFileName() {
  const path = window.location.pathname;
  const file = path.split("/").pop();
  return file || "index.html";
}

export function renderHeader({ mountSelector = "#site-header" } = {}) {
  const mount = document.querySelector(mountSelector);
  if (!mount) return;

  const file = currentPageFileName();

  const header = createEl("header", { className: "site-header" });
  const inner = createEl("div", { className: "container site-header__inner" });

  const brand = createEl("a", {
    className: "brand",
    attrs: { href: "index.html", "aria-label": "AirSmoker — Home" },
  });
  brand.append(createEl("span", { className: "brand__mark", attrs: { "aria-hidden": "true" } }));
  brand.append(createEl("span", { text: "AirSmoker" }));

  const nav = createEl("nav", { className: "nav", attrs: { "aria-label": "Primary" } });
  const links = [
    { href: "index.html", label: "Home" },
    { href: "aqi.html", label: "Check AQI" },
    { href: "health.html", label: "Awareness" },
  ];
  for (const l of links) {
    const a = createEl("a", { text: l.label, attrs: { href: l.href } });
    if (file === l.href) a.setAttribute("aria-current", "page");
    nav.append(a);
  }

  const actions = createEl("div", { className: "header-actions" });

  const themeBtn = createEl("button", {
    className: "icon-btn icon-btn--theme",
    attrs: { type: "button", "aria-label": "Toggle dark mode" },
  });
  themeBtn.innerHTML =
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M21 13.2A7.5 7.5 0 0 1 10.8 3a6.8 6.8 0 1 0 10.2 10.2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  themeBtn.addEventListener("click", toggleTheme);

  const menuBtn = createEl("button", {
    className: "icon-btn icon-btn--menu",
    attrs: {
      type: "button",
      "aria-label": "Open menu",
      "aria-expanded": "false",
      "aria-controls": "mobile-menu",
    },
  });
  menuBtn.innerHTML =
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';

  const mobileMenu = createEl("div", { className: "mobile-menu", attrs: { id: "mobile-menu", "data-open": "false" } });
  for (const l of links) {
    const a = createEl("a", { text: l.label, attrs: { href: l.href } });
    if (file === l.href) a.setAttribute("aria-current", "page");
    mobileMenu.append(a);
  }

  function closeMenu() {
    mobileMenu.setAttribute("data-open", "false");
    menuBtn.setAttribute("aria-expanded", "false");
  }

  function toggleMenu() {
    const isOpen = mobileMenu.getAttribute("data-open") === "true";
    mobileMenu.setAttribute("data-open", isOpen ? "false" : "true");
    menuBtn.setAttribute("aria-expanded", isOpen ? "false" : "true");
  }

  menuBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleMenu();
  });

  document.addEventListener("click", (e) => {
    if (header.contains(e.target)) return;
    closeMenu();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMenu();
  });

  actions.append(themeBtn, menuBtn);

  inner.append(brand, nav, actions);
  header.append(inner, mobileMenu);

  mount.replaceChildren(header);
}
