import { API_KEY, FETCH_TIMEOUT_MS } from "../config.js";

const cache = new Map();
const CACHE_TTL_MS = 5 * 60 * 1000;

function cacheKey(lat, lon) {
  return `${lat.toFixed(4)},${lon.toFixed(4)}`;
}

async function fetchWithTimeout(url, timeoutMs) {
  const controller = new AbortController();
  const t = window.setTimeout(() => controller.abort(), timeoutMs);

  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) {
      throw new Error(`Request failed (${res.status})`);
    }
    return await res.json();
  } finally {
    window.clearTimeout(t);
  }
}

export async function fetchAirQuality(lat, lon) {
  const key = cacheKey(lat, lon);
  const cached = cache.get(key);

  if (cached && Date.now() - cached.time < CACHE_TTL_MS) {
    return cached.data;
  }

  const url = new URL("https://api.openweathermap.org/data/2.5/air_pollution");
  url.searchParams.set("lat", String(lat));
  url.searchParams.set("lon", String(lon));
  url.searchParams.set("appid", API_KEY);

  const data = await fetchWithTimeout(url.toString(), FETCH_TIMEOUT_MS);

  const first = data?.list?.[0];
  if (!first?.components) {
    throw new Error("No air quality data available");
  }

  const normalized = {
    dt: first.dt,
    components: first.components,
  };

  cache.set(key, { time: Date.now(), data: normalized });
  return normalized;
}
