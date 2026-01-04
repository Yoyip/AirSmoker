import { debounce, createEl, setText } from "../utils/helpers.js";

export function initCitySearch({
  input,
  list,
  cities,
  onSelect,
  maxResults = 12,
  debounceMs = 300,
} = {}) {
  if (!input || !list) return;

  let activeIndex = -1;
  let currentResults = [];

  const live = createEl("div", {
    className: "visually-hidden",
    attrs: { "aria-live": "polite", "aria-atomic": "true" },
  });
  list.parentElement?.append(live);

  input.setAttribute("role", "combobox");
  input.setAttribute("aria-autocomplete", "list");
  input.setAttribute("aria-expanded", "false");
  input.setAttribute("aria-controls", list.id);

  list.setAttribute("role", "listbox");

  function openList() {
    list.setAttribute("data-open", "true");
    input.setAttribute("aria-expanded", "true");
  }

  function closeList() {
    list.setAttribute("data-open", "false");
    input.setAttribute("aria-expanded", "false");
    activeIndex = -1;
    input.removeAttribute("aria-activedescendant");
  }

  function render(results) {
    currentResults = results;
    list.innerHTML = "";

    if (!results.length) {
      closeList();
      setText(live, "No matching cities.");
      return;
    }

    const frag = document.createDocumentFragment();
    results.forEach((city, idx) => {
      const id = `${list.id}-opt-${idx}`;
      const opt = createEl("div", {
        className: "search__item",
        text: city.name,
        attrs: {
          id,
          role: "option",
          "aria-selected": "false",
          tabindex: "-1",
        },
      });
      opt.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        select(city);
      });
      frag.append(opt);
    });
    list.append(frag);

    setText(live, `${results.length} cities available.`);
    openList();
  }

  function setActive(nextIdx) {
    const options = Array.from(list.querySelectorAll("[role='option']"));
    options.forEach((o) => o.setAttribute("aria-selected", "false"));

    if (nextIdx < 0 || nextIdx >= options.length) {
      activeIndex = -1;
      input.removeAttribute("aria-activedescendant");
      return;
    }

    activeIndex = nextIdx;
    const active = options[activeIndex];
    active.setAttribute("aria-selected", "true");
    input.setAttribute("aria-activedescendant", active.id);
    active.scrollIntoView({ block: "nearest" });
  }

  function filterCities(query) {
    const q = query.trim().toLowerCase();
    if (!q) {
      closeList();
      list.innerHTML = "";
      setText(live, "Start typing a city name.");
      return;
    }

    const results = cities
      .filter((c) => c.name.toLowerCase().startsWith(q))
      .slice(0, maxResults);

    render(results);
  }

  const debouncedFilter = debounce(filterCities, debounceMs);

  function select(city) {
    input.value = city.name;
    closeList();
    list.innerHTML = "";
    onSelect?.(city);
  }

  input.addEventListener("input", () => debouncedFilter(input.value));

  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (list.getAttribute("data-open") !== "true") filterCities(input.value);
      setActive(activeIndex + 1);
    }

    if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive(activeIndex - 1);
    }

    if (e.key === "Enter") {
      if (activeIndex >= 0 && currentResults[activeIndex]) {
        e.preventDefault();
        select(currentResults[activeIndex]);
      }
    }

    if (e.key === "Escape") {
      closeList();
    }
  });

  document.addEventListener("click", (e) => {
    if (input.contains(e.target)) return;
    if (list.contains(e.target)) return;
    closeList();
  });

  return {
    close: closeList,
  };
}
