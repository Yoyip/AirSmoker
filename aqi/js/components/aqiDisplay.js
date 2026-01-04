import { createEl, formatNumber, getCssVar } from "../utils/helpers.js";

function getMetric(components, key, unit) {
  const v = components?.[key];
  if (typeof v !== "number" || Number.isNaN(v)) return null;
  return { key, value: v, unit };
}

function metricLabel(key) {
  switch (key) {
    case "pm2_5":
      return "PM2.5";
    case "pm10":
      return "PM10";
    case "no2":
      return "NO₂";
    case "o3":
      return "O₃";
    case "co":
      return "CO";
    default:
      return key.toUpperCase();
  }
}

export function renderLoading(target) {
  const skeleton = createEl("div", { className: "skeleton", attrs: { "aria-busy": "true" } });
  skeleton.append(
    createEl("div", { className: "skeleton__line", attrs: { style: "width: 40%" } }),
    createEl("div", { className: "skeleton__line", attrs: { style: "width: 85%" } }),
    createEl("div", { className: "skeleton__line", attrs: { style: "width: 65%" } }),
  );
  target.replaceChildren(skeleton);
}

export function renderEmpty(target) {
  const card = createEl("div", { className: "card" });
  card.append(
    createEl("h3", { text: "Start by searching for a city" }),
    createEl("p", { text: "Type a city name above to see PM2.5, AQI, and cigarette-equivalent exposure." }),
  );
  target.replaceChildren(card);
}

export function renderError(target, { message, onRetry } = {}) {
  const alert = createEl("div", { className: "alert shake", attrs: { role: "alert" } });
  alert.append(
    createEl("div", { className: "alert__title", text: "Couldn’t load air quality data" }),
    createEl("div", { text: message || "Please check your connection and try again." }),
  );

  if (typeof onRetry === "function") {
    const btn = createEl("button", {
      className: "btn btn--primary",
      text: "Retry",
      attrs: { type: "button", "aria-label": "Retry" },
    });
    btn.addEventListener("click", onRetry);
    alert.append(btn);
  }

  target.replaceChildren(alert);
}

export function renderResult(target, { cityName, aqiIndex, cigarettesPerDay, pm25, level, components } = {}) {
  const card = createEl("article", {
    className: "card card--hover aqi-card reveal",
    attrs: {
      "data-level": level?.key ?? "moderate",
      role: "region",
      "aria-label": `Air quality result for ${cityName}`,
    },
  });

  const accent = createEl("div", { className: "aqi-card__accent", attrs: { "aria-hidden": "true" } });

  const badge = createEl("div", { className: "badge" });
  const badgeDot = createEl("span", {
    attrs: {
      "aria-hidden": "true",
      style: `width:10px;height:10px;border-radius:999px;display:inline-block;background:${getCssVar(level.colorVar)}`,
    },
  });
  badge.append(badgeDot, createEl("span", { text: level.label }));

  const title = createEl("div", { className: "stack" });
  title.append(
    createEl("div", { className: "hero__kicker", text: cityName }),
    badge,
    createEl("div", {
      className: "aqi-card__value",
      text: `≈ ${formatNumber(cigarettesPerDay, { maximumFractionDigits: 1 })} cigarettes/day`,
    }),
  );

  const sub = createEl("div", { className: "aqi-card__sub" });
  sub.append(
    createEl("span", { text: `AQI: ${formatNumber(aqiIndex, { maximumFractionDigits: 0 })}` }),
    createEl("span", { text: `PM2.5: ${formatNumber(pm25, { maximumFractionDigits: 1 })} µg/m³` }),
  );
  title.append(sub);

  const meta = createEl("div", { className: "aqi-card__meta" });

  const metrics = [
    getMetric(components, "pm10", "µg/m³"),
    getMetric(components, "no2", "µg/m³"),
    getMetric(components, "o3", "µg/m³"),
  ].filter(Boolean);

  for (const m of metrics) {
    const metric = createEl("div", { className: "metric" });
    metric.append(
      createEl("div", { className: "metric__label", text: metricLabel(m.key) }),
      createEl("div", {
        className: "metric__value",
        text: `${formatNumber(m.value, { maximumFractionDigits: 1 })} ${m.unit}`,
      }),
    );
    meta.append(metric);
  }

  const shareRow = createEl("div", { className: "aqi-card__sub" });
  const shareBtn = createEl("button", {
    className: "btn",
    text: "Share",
    attrs: { type: "button", "aria-label": "Share this result" },
  });

  shareBtn.addEventListener("click", async () => {
    const text = `${cityName}: ≈ ${formatNumber(cigarettesPerDay, { maximumFractionDigits: 1 })} cigarettes/day (AQI ${formatNumber(aqiIndex, { maximumFractionDigits: 0 })})`;
    try {
      if (navigator.share) {
        await navigator.share({ text, title: "AirSmoker" });
        return;
      }
      await navigator.clipboard.writeText(text);
      shareBtn.textContent = "Copied";
      window.setTimeout(() => (shareBtn.textContent = "Share"), 1200);
    } catch {
      shareBtn.textContent = "Share";
    }
  });

  shareRow.append(shareBtn);

  const grid = createEl("div", { className: "aqi-card__grid" });
  grid.append(title, meta);

  card.append(accent, grid, shareRow);

  target.replaceChildren(card);
  window.requestAnimationFrame(() => card.classList.add("is-visible"));
}
