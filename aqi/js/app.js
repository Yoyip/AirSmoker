import { applyStoredTheme, renderHeader } from "./components/header.js";
import { renderFooter } from "./components/footer.js";
import { initCitySearch } from "./components/citySearch.js";
import { renderEmpty, renderError, renderLoading, renderResult } from "./components/aqiDisplay.js";
import { fetchAirQuality } from "./services/weatherService.js";
import { getAqiLevel, pm25ToAqiIndex, pm25ToCigarettes } from "./services/aqiService.js";
import { CITY_DATA } from "./utils/cityData.js";

document.documentElement.classList.add("js");

function initRevealAnimations() {
  const els = document.querySelectorAll(".reveal");
  if (!els.length) return;

  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add("is-visible");
          io.unobserve(e.target);
        }
      }
    },
    { rootMargin: "0px 0px -10% 0px", threshold: 0.08 },
  );

  els.forEach((el) => io.observe(el));
}

function initAqiTools() {
  const tools = document.querySelectorAll("[data-aqi-tool]");

  tools.forEach((tool) => {
    const input = tool.querySelector("[data-city-input]");
    const list = tool.querySelector("[data-city-list]");
    const result = tool.querySelector("[data-aqi-result]");

    if (!input || !list || !result) return;

    input.setAttribute("aria-label", "Search city");

    let selectedCity = null;

    async function loadCity(city) {
      selectedCity = city;
      renderLoading(result);

      try {
        const { components } = await fetchAirQuality(city.lat, city.lon);
        const pm25 = components.pm2_5;
        const aqiIndex = pm25ToAqiIndex(pm25);
        const level = getAqiLevel(aqiIndex);
        const cigarettesPerDay = pm25ToCigarettes(pm25);

        renderResult(result, {
          cityName: city.name,
          aqiIndex,
          cigarettesPerDay,
          pm25,
          level,
          components,
        });
      } catch (err) {
        renderError(result, {
          message: err instanceof Error ? err.message : "Unknown error",
          onRetry: selectedCity ? () => loadCity(selectedCity) : undefined,
        });
      }
    }

    renderEmpty(result);

    initCitySearch({
      input,
      list,
      cities: CITY_DATA,
      onSelect: loadCity,
    });
  });
}

applyStoredTheme();

document.addEventListener("DOMContentLoaded", () => {
  renderHeader();
  renderFooter();
  initRevealAnimations();
  initAqiTools();
});
