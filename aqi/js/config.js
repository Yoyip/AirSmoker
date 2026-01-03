const CONFIG = {
  API_KEY: "3a30090267ec8ca1612c19af43189d68",
  API_TIMEOUT: 5000,
  SEARCH_DEBOUNCE: 300,
  
  AQI_LEVELS: {
    GOOD: {
      min: 0,
      max: 50,
      label: "Good",
      shortLabel: "Good Air Quality",
      color: "#22c55e",
      bg: "#dcfce7",
      borderColor: "#86efac"
    },
    MODERATE: {
      min: 51,
      max: 100,
      label: "Moderate",
      shortLabel: "Moderate Air Quality",
      color: "#eab308",
      bg: "#fef9c3",
      borderColor: "#fde047"
    },
    UNHEALTHY_SENSITIVE: {
      min: 101,
      max: 150,
      label: "Unhealthy for Sensitive Groups",
      shortLabel: "Unhealthy for Sensitive",
      color: "#f97316",
      bg: "#ffedd5",
      borderColor: "#fdba74"
    },
    UNHEALTHY: {
      min: 151,
      max: 200,
      label: "Unhealthy",
      shortLabel: "Unhealthy Air Quality",
      color: "#ef4444",
      bg: "#fee2e2",
      borderColor: "#fca5a5"
    },
    VERY_UNHEALTHY: {
      min: 201,
      max: 300,
      label: "Very Unhealthy",
      shortLabel: "Very Unhealthy",
      color: "#dc2626",
      bg: "#fecaca",
      borderColor: "#f87171"
    },
    HAZARDOUS: {
      min: 301,
      max: 500,
      label: "Hazardous",
      shortLabel: "Hazardous Air Quality",
      color: "#991b1b",
      bg: "#fecaca",
      borderColor: "#dc2626"
    }
  },

  BREAKPOINTS: {
    sm: 640,
    md: 768,
    lg: 1024,
    xl: 1280
  },

  ANIMATION_DURATION: {
    fast: 150,
    normal: 300,
    slow: 500
  }
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = CONFIG;
}
