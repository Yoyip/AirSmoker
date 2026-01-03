const Helpers = {
  debounce(func, delay) {
    let timeoutId;
    return function (...args) {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => func.apply(this, args), delay);
    };
  },

  filterCities(query, cities) {
    if (!query) return [];
    const lowerQuery = query.toLowerCase().trim();
    return cities
      .filter(city => city.name.toLowerCase().startsWith(lowerQuery))
      .slice(0, 10);
  },

  createElement(tag, className, content) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (content) element.textContent = content;
    return element;
  },

  addClass(element, className) {
    if (element) element.classList.add(className);
  },

  removeClass(element, className) {
    if (element) element.classList.remove(className);
  },

  show(element) {
    if (element) element.style.display = 'block';
  },

  hide(element) {
    if (element) element.style.display = 'none';
  },

  empty(element) {
    if (element) element.innerHTML = '';
  },

  fadeIn(element, duration = 300) {
    if (!element) return;
    element.style.opacity = '0';
    element.style.display = 'block';
    
    let start = null;
    const animate = (timestamp) => {
      if (!start) start = timestamp;
      const progress = timestamp - start;
      element.style.opacity = Math.min(progress / duration, 1);
      if (progress < duration) {
        requestAnimationFrame(animate);
      }
    };
    requestAnimationFrame(animate);
  },

  handleClickOutside(element, callback) {
    const handler = (e) => {
      if (element && !element.contains(e.target)) {
        callback();
      }
    };
    document.addEventListener('click', handler);
    return () => document.removeEventListener('click', handler);
  }
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = Helpers;
}
