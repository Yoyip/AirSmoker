import { AQI_LEVELS } from "../config.js";
import { clamp } from "../utils/helpers.js";

export function pm25ToAqiIndex(pm25) {
  const breakpoints = [
    { cLow: 0.0, cHigh: 12.0, aLow: 0, aHigh: 50 },
    { cLow: 12.1, cHigh: 35.4, aLow: 51, aHigh: 100 },
    { cLow: 35.5, cHigh: 55.4, aLow: 101, aHigh: 150 },
    { cLow: 55.5, cHigh: 150.4, aLow: 151, aHigh: 200 },
    { cLow: 150.5, cHigh: 250.4, aLow: 201, aHigh: 300 },
    { cLow: 250.5, cHigh: 350.4, aLow: 301, aHigh: 400 },
    { cLow: 350.5, cHigh: 500.4, aLow: 401, aHigh: 500 },
  ];

  const pm = clamp(pm25, 0, 500.4);

  for (const bp of breakpoints) {
    if (pm >= bp.cLow && pm <= bp.cHigh) {
      return Math.round(
        ((bp.aHigh - bp.aLow) / (bp.cHigh - bp.cLow)) * (pm - bp.cLow) + bp.aLow
      );
    }
  }

  return 500;
}

export function pm25ToCigarettes(pm25) {
  const pm = Math.max(0, pm25);
  return pm / 22;
}

export function getAqiLevel(aqiIndex) {
  const idx = clamp(aqiIndex, 0, 500);
  return (
    AQI_LEVELS.find((lvl) => idx >= lvl.min && idx <= lvl.max) ??
    AQI_LEVELS[AQI_LEVELS.length - 1]
  );
}
