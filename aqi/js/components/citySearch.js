const CitySearch = {
  inputElement: null,
  listElement: null,
  onCitySelect: null,

  init(inputId, listId, onCitySelectCallback) {
    this.inputElement = document.getElementById(inputId);
    this.listElement = document.getElementById(listId);
    this.onCitySelect = onCitySelectCallback;

    if (!this.inputElement || !this.listElement) {
      console.error('City search elements not found');
      return;
    }

    this.setupEventListeners();
    this.addAccessibility();
  },

  setupEventListeners() {
    const debouncedSearch = Helpers.debounce(
      (query) => this.handleSearch(query),
      CONFIG.SEARCH_DEBOUNCE
    );

    this.inputElement.addEventListener('input', (e) => {
      debouncedSearch(e.target.value);
    });

    this.inputElement.addEventListener('focus', () => {
      if (this.inputElement.value) {
        this.handleSearch(this.inputElement.value);
      }
    });

    this.addKeyboardNavigation();
  },

  handleSearch(query) {
    const cities = Helpers.filterCities(query, CITY_DATA);
    this.renderCityList(cities);
  },

  renderCityList(cities) {
    Helpers.empty(this.listElement);

    if (cities.length === 0) {
      Helpers.hide(this.listElement);
      return;
    }

    cities.forEach((city, index) => {
      const cityItem = this.createCityItem(city, index);
      this.listElement.appendChild(cityItem);
    });

    Helpers.show(this.listElement);
    this.listElement.setAttribute('role', 'listbox');
  },

  createCityItem(city, index) {
    const div = Helpers.createElement('div', 'city-item', city.name);
    div.setAttribute('role', 'option');
    div.setAttribute('tabindex', '0');
    div.setAttribute('data-index', index);
    
    div.addEventListener('click', () => this.selectCity(city));
    div.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        this.selectCity(city);
      }
    });

    return div;
  },

  selectCity(city) {
    this.inputElement.value = city.name;
    Helpers.hide(this.listElement);
    Helpers.empty(this.listElement);
    
    if (this.onCitySelect) {
      this.onCitySelect(city);
    }
  },

  addKeyboardNavigation() {
    this.inputElement.addEventListener('keydown', (e) => {
      const items = this.listElement.querySelectorAll('.city-item');
      if (items.length === 0) return;

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        items[0].focus();
      } else if (e.key === 'Escape') {
        Helpers.hide(this.listElement);
      }
    });

    this.listElement.addEventListener('keydown', (e) => {
      const items = Array.from(this.listElement.querySelectorAll('.city-item'));
      const currentIndex = items.findIndex(item => item === document.activeElement);

      if (e.key === 'ArrowDown' && currentIndex < items.length - 1) {
        e.preventDefault();
        items[currentIndex + 1].focus();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (currentIndex > 0) {
          items[currentIndex - 1].focus();
        } else {
          this.inputElement.focus();
        }
      } else if (e.key === 'Escape') {
        Helpers.hide(this.listElement);
        this.inputElement.focus();
      }
    });
  },

  addAccessibility() {
    this.inputElement.setAttribute('role', 'combobox');
    this.inputElement.setAttribute('aria-autocomplete', 'list');
    this.inputElement.setAttribute('aria-controls', this.listElement.id);
    this.inputElement.setAttribute('aria-expanded', 'false');
    this.inputElement.setAttribute('aria-label', 'Search for a city');
  },

  clear() {
    this.inputElement.value = '';
    Helpers.hide(this.listElement);
    Helpers.empty(this.listElement);
  }
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = CitySearch;
}
