/**
 * Interações acessíveis de navegação:
 * - Drawer mobile-first ancorado dinamicamente abaixo da altura real do header
 * - Troca de ícone hambúrguer/fechar, trava de scroll e fechamento por Escape ou clique
 * - Dropdown "Links Úteis" acessível via clique, teclado e clique externo
 */
export function initNavigation() {
  const header = document.querySelector('#site-header');
  if (!header) return;

  const navToggle = header.querySelector('[data-nav-toggle]');
  const navMenu = header.querySelector('[data-nav-menu]');
  const dropdown = header.querySelector('[data-dropdown]');
  const dropdownTrigger = header.querySelector('[data-dropdown-trigger]');

  const syncHeaderHeight = () => {
    const rect = header.getBoundingClientRect();
    const bottomEdge = Math.max(0, Math.round(rect.bottom));
    if (bottomEdge > 0) {
      document.documentElement.style.setProperty('--header-height', `${bottomEdge}px`);
    }
  };

  const closeDropdown = () => {
    if (!dropdown || !dropdownTrigger) return;
    dropdown.classList.remove('is-open');
    dropdownTrigger.setAttribute('aria-expanded', 'false');
  };

  const closeMobileMenu = () => {
    if (!navMenu || !navToggle) return;
    navMenu.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Abrir menu de navegação');
    document.body.style.overflow = '';
  };

  syncHeaderHeight();

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', (event) => {
      event.stopPropagation();
      syncHeaderHeight();
      const willOpen = !navMenu.classList.contains('is-open');
      navMenu.classList.toggle('is-open', willOpen);
      navToggle.setAttribute('aria-expanded', String(willOpen));
      navToggle.setAttribute(
        'aria-label',
        willOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'
      );
      document.body.style.overflow = willOpen ? 'hidden' : '';
      if (!willOpen) {
        closeDropdown();
      }
    });

    navMenu
      .querySelectorAll('a.nav-link, .dropdown-item, .nav-actions a')
      .forEach((link) => {
        link.addEventListener('click', () => {
          closeMobileMenu();
          closeDropdown();
        });
      });
  }

  if (dropdown && dropdownTrigger) {
    dropdownTrigger.addEventListener('click', (event) => {
      event.stopPropagation();
      const willOpen = !dropdown.classList.contains('is-open');
      dropdown.classList.toggle('is-open', willOpen);
      dropdownTrigger.setAttribute('aria-expanded', String(willOpen));
    });

    document.addEventListener('click', (event) => {
      if (!dropdown.contains(event.target)) {
        closeDropdown();
      }
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeDropdown();
      closeMobileMenu();
    }
  });

  window.addEventListener('resize', () => {
    syncHeaderHeight();
    if (window.innerWidth >= 1024) {
      closeMobileMenu();
    }
  });
}
