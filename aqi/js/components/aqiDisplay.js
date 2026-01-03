const AQIDisplay = {
  outputElement: null,
  infoElement: null,

  init(outputId, infoId = null) {
    this.outputElement = document.getElementById(outputId);
    this.infoElement = infoId ? document.getElementById(infoId) : null;

    if (!this.outputElement) {
      console.error('AQI output element not found');
    }
  },

  showLoading() {
    if (!this.outputElement) return;

    this.outputElement.innerHTML = `
      <div class="aqi-loading" role="status" aria-live="polite">
        <div class="loading-skeleton">
          <div class="skeleton-line skeleton-city"></div>
          <div class="skeleton-line skeleton-value"></div>
          <div class="skeleton-line skeleton-meta"></div>
        </div>
        <span class="sr-only">Loading air quality data...</span>
      </div>
    `;
    
    Helpers.show(this.outputElement);
    if (this.infoElement) Helpers.hide(this.infoElement);
  },

  showError(message, city = null) {
    if (!this.outputElement) return;

    this.outputElement.innerHTML = `
      <div class="aqi-error" role="alert">
        <div class="error-icon">⚠️</div>
        <div class="error-message">${message}</div>
        ${city ? `<button class="retry-button" onclick="window.retryFetch('${city.name}', ${city.lat}, ${city.lon})">
          Retry
        </button>` : ''}
      </div>
    `;
    
    Helpers.show(this.outputElement);
    if (this.infoElement) Helpers.hide(this.infoElement);
  },

  showResult(data) {
    if (!this.outputElement) return;

    const level = data.aqiLevel;
    
    this.outputElement.innerHTML = `
      <div class="aqi-result-card" 
           data-aqi-level="${level.label.toLowerCase()}" 
           style="--aqi-color: ${level.color}; --aqi-bg: ${level.bg}; --aqi-border: ${level.borderColor}"
           role="region"
           aria-label="Air quality results">
        <div class="aqi-result-header">
          <div class="aqi-result-city">${data.city}</div>
          <div class="aqi-result-badge" style="background: ${level.bg}; color: ${level.color}">
            ${level.shortLabel}
          </div>
        </div>
        
        <div class="aqi-result-main">
          <div class="cigarette-counter">
            <div class="cigarette-icon">🚬</div>
            <div class="cigarette-value">≈ ${data.cigarettes}</div>
            <div class="cigarette-label">cigarettes/day</div>
          </div>
        </div>

        <div class="aqi-result-details">
          <div class="detail-item">
            <span class="detail-label">AQI Index</span>
            <span class="detail-value" style="color: ${level.color}">${data.aqi}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">PM2.5</span>
            <span class="detail-value">${data.pm25} µg/m³</span>
          </div>
        </div>

        <div class="aqi-result-recommendation">
          <div class="recommendation-icon">💡</div>
          <div class="recommendation-text">${data.recommendation}</div>
        </div>
      </div>
    `;
    
    Helpers.show(this.outputElement);
    Helpers.fadeIn(this.outputElement, 300);

    if (this.infoElement && (data.pm10 !== 'N/A' || data.no2 !== 'N/A')) {
      this.showAdditionalInfo(data);
    }
  },

  showAdditionalInfo(data) {
    if (!this.infoElement) return;

    this.infoElement.innerHTML = `
      <div class="additional-pollutants">
        <h3>Other Pollutants</h3>
        <div class="pollutant-grid">
          ${data.pm10 !== 'N/A' ? `
            <div class="pollutant-item">
              <span class="pollutant-icon">🌫️</span>
              <span class="pollutant-label">PM10</span>
              <span class="pollutant-value">${data.pm10} µg/m³</span>
            </div>
          ` : ''}
          ${data.no2 !== 'N/A' ? `
            <div class="pollutant-item">
              <span class="pollutant-icon">⚠️</span>
              <span class="pollutant-label">NO₂</span>
              <span class="pollutant-value">${data.no2} µg/m³</span>
            </div>
          ` : ''}
          ${data.o3 !== 'N/A' ? `
            <div class="pollutant-item">
              <span class="pollutant-icon">💨</span>
              <span class="pollutant-label">O₃</span>
              <span class="pollutant-value">${data.o3} µg/m³</span>
            </div>
          ` : ''}
        </div>
      </div>
    `;
    
    Helpers.show(this.infoElement);
    Helpers.fadeIn(this.infoElement, 300);
  },

  showSimpleResult(cityName, aqi) {
    if (!this.outputElement) return;

    const aqiLevel = AQIService.getAQILevel(aqi);
    
    this.outputElement.innerHTML = `
      <div class="aqi-simple-result" style="color: ${aqiLevel.color}">
        <strong>${cityName}</strong> — AQI ${aqi}
        <span class="aqi-level-label" style="background: ${aqiLevel.bg}; color: ${aqiLevel.color}; padding: 0.25rem 0.75rem; border-radius: 8px; margin-left: 0.5rem;">
          ${aqiLevel.shortLabel}
        </span>
      </div>
    `;
    
    Helpers.show(this.outputElement);
  },

  clear() {
    if (this.outputElement) {
      Helpers.empty(this.outputElement);
      Helpers.hide(this.outputElement);
    }
    if (this.infoElement) {
      Helpers.empty(this.infoElement);
      Helpers.hide(this.infoElement);
    }
  }
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = AQIDisplay;
}
