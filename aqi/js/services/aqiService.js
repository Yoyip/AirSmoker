const AQIService = {
  pm25ToCigarettes(pm25) {
    return (pm25 / 22).toFixed(1);
  },

  pm25ToAQI(pm25) {
    const breakpoints = [
      { cLow: 0.0, cHigh: 12.0, aLow: 0, aHigh: 50 },
      { cLow: 12.1, cHigh: 35.4, aLow: 51, aHigh: 100 },
      { cLow: 35.5, cHigh: 55.4, aLow: 101, aHigh: 150 },
      { cLow: 55.5, cHigh: 150.4, aLow: 151, aHigh: 200 },
      { cLow: 150.5, cHigh: 250.4, aLow: 201, aHigh: 300 },
      { cLow: 250.5, cHigh: 350.4, aLow: 301, aHigh: 400 },
      { cLow: 350.5, cHigh: 500.4, aLow: 401, aHigh: 500 }
    ];

    for (let bp of breakpoints) {
      if (pm25 >= bp.cLow && pm25 <= bp.cHigh) {
        return Math.round(
          ((bp.aHigh - bp.aLow) / (bp.cHigh - bp.cLow)) *
          (pm25 - bp.cLow) +
          bp.aLow
        );
      }
    }

    return 500;
  },

  getAQILevel(aqiValue) {
    const levels = CONFIG.AQI_LEVELS;
    
    if (aqiValue <= levels.GOOD.max) return levels.GOOD;
    if (aqiValue <= levels.MODERATE.max) return levels.MODERATE;
    if (aqiValue <= levels.UNHEALTHY_SENSITIVE.max) return levels.UNHEALTHY_SENSITIVE;
    if (aqiValue <= levels.UNHEALTHY.max) return levels.UNHEALTHY;
    if (aqiValue <= levels.VERY_UNHEALTHY.max) return levels.VERY_UNHEALTHY;
    return levels.HAZARDOUS;
  },

  getHealthRecommendation(aqiLevel) {
    const recommendations = {
      'Good': 'Air quality is satisfactory. Enjoy outdoor activities!',
      'Moderate': 'Sensitive individuals should consider reducing prolonged outdoor activities.',
      'Unhealthy for Sensitive Groups': 'People with respiratory conditions should limit outdoor exertion.',
      'Unhealthy': 'Everyone should reduce prolonged outdoor activities.',
      'Very Unhealthy': 'Health alert: Everyone should avoid outdoor activities.',
      'Hazardous': 'Health warning: Stay indoors and keep windows closed.'
    };
    
    return recommendations[aqiLevel.label] || 'No recommendation available.';
  }
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = AQIService;
}
