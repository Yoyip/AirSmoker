document.addEventListener('DOMContentLoaded', () => {
  Navigation.init();

  AQIDisplay.init('result');
  
  CitySearch.init('cityInput', 'aqlist', async (city) => {
    AQIDisplay.showLoading();
    
    const result = await WeatherService.getAQIForCity(city);
    
    if (result.success) {
      AQIDisplay.showSimpleResult(result.city, result.aqi);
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
    AQIDisplay.showSimpleResult(result.city, result.aqi);
  } else {
    AQIDisplay.showError(result.error, city);
  }
};
