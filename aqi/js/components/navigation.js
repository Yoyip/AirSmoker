const Navigation = {
  init() {
    const hamburger = document.getElementById('hamburger');
    const menu = document.getElementById('menu');

    if (!hamburger || !menu) return;

    hamburger.addEventListener('click', (e) => {
      e.stopPropagation();
      this.toggleMenu(menu);
    });

    Helpers.handleClickOutside(menu, () => {
      if (menu.style.display === 'block') {
        this.closeMenu(menu);
      }
    });

    this.addKeyboardSupport(hamburger, menu);
  },

  toggleMenu(menu) {
    if (menu.style.display === 'block') {
      this.closeMenu(menu);
    } else {
      this.openMenu(menu);
    }
  },

  openMenu(menu) {
    menu.style.display = 'block';
    menu.setAttribute('aria-expanded', 'true');
    Helpers.fadeIn(menu, 200);
  },

  closeMenu(menu) {
    menu.style.display = 'none';
    menu.setAttribute('aria-expanded', 'false');
  },

  addKeyboardSupport(hamburger, menu) {
    hamburger.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        this.toggleMenu(menu);
      }
      if (e.key === 'Escape') {
        this.closeMenu(menu);
      }
    });

    menu.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        this.closeMenu(menu);
        hamburger.focus();
      }
    });
  }
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = Navigation;
}
