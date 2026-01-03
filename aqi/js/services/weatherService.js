const WeatherService = {
  async fetchAirQuality(lat, lon) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), CONFIG.API_TIMEOUT);

    try {
      const url = `https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${CONFIG.API_KEY}`;
      const response = await fetch(url, { signal: controller.signal });
      
      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }

      const data = await response.json();
      
      if (!data.list || !data.list[0] || !data.list[0].components) {
        throw new Error('Invalid API response structure');
      }

      return {
        success: true,
        data: data.list[0]
      };
    } catch (error) {
      clearTimeout(timeoutId);
      
      if (error.name === 'AbortError') {
        return {
          success: false,
          error: 'Request timeout. Please try again.'
        };
      }
      
      return {
        success: false,
        error: error.message || 'Failed to fetch air quality data.'
      };
    }
  },

  async getAQIForCity(city) {
    const result = await this.fetchAirQuality(city.lat, city.lon);
    
    if (!result.success) {
      return result;
    }

    const pm25 = result.data.components.pm2_5;
    const pm10 = result.data.components.pm10;
    const no2 = result.data.components.no2;
    const o3 = result.data.components.o3;
    
    const aqi = AQIService.pm25ToAQI(pm25);
    const cigarettes = AQIService.pm25ToCigarettes(pm25);
    const aqiLevel = AQIService.getAQILevel(aqi);

    return {
      success: true,
      city: city.name,
      pm25: pm25.toFixed(1),
      pm10: pm10 ? pm10.toFixed(1) : 'N/A',
      no2: no2 ? no2.toFixed(1) : 'N/A',
      o3: o3 ? o3.toFixed(1) : 'N/A',
      aqi,
      cigarettes,
      aqiLevel,
      recommendation: AQIService.getHealthRecommendation(aqiLevel)
    };
  }
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = WeatherService;
}
