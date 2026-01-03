document.addEventListener('DOMContentLoaded', () => {
  Navigation.init();

  AQIDisplay.init('calc-output', 'aqi-info');
  
  CitySearch.init('city-input', 'city-list', async (city) => {
    AQIDisplay.showLoading();
    
    const result = await WeatherService.getAQIForCity(city);
    
    if (result.success) {
      AQIDisplay.showResult(result);
    } else {
      AQIDisplay.showError(result.error, city);
    }
  });
});

window.retryFetch = async function(cityName, lat, lon) {
  const city = { name: cityName, lat, lon };
  AQIDisplay.showLoading();
  
  const result = await WeatherService.getAQIForCity(city);
  
  if (result.success) {
    AQIDisplay.showResult(result);
  } else {
    AQIDisplay.showError(result.error, city);
  }
};
