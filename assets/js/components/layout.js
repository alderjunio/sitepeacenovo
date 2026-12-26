import { SITE_CONFIG, buildWhatsAppUrl } from '../config/site.config.js';

const SOCIAL_ICONS = {
  facebook:
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.6V4.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H7.5v3h2.8v8h3.2z"/></svg>',
  instagram:
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',
  youtube:
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.6 7.2a2.8 2.8 0 0 0-2-2C17.8 4.7 12 4.7 12 4.7s-5.8 0-7.6.5a2.8 2.8 0 0 0-2 2A29 29 0 0 0 2 12a29 29 0 0 0 .4 4.8 2.8 2.8 0 0 0 2 2c1.8.5 7.6.5 7.6.5s5.8 0 7.6-.5a2.8 2.8 0 0 0 2-2A29 29 0 0 0 22 12a29 29 0 0 0-.4-4.8zM10 15.2V8.8L15.6 12 10 15.2z"/></svg>',
  linkedin:
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.9 8.6a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2zM5 10.2h3.8V20H5v-9.8zm6.2 0h3.6v1.4h.1c.5-.9 1.7-1.8 3.5-1.8 3.7 0 4.4 2.4 4.4 5.6V20H19v-4c0-1 0-2.3-1.4-2.3s-1.6 1.1-1.6 2.2V20h-3.8v-9.8z"/></svg>'
};

export function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function resolveNavHref(item, { basePath, isHome }) {
  if (isHome && item.anchor.startsWith('#')) {
    return item.anchor;
  }
  return `${basePath}${item.path}`;
}

/**
 * Renderiza o Header e o Footer compartilhados em todas as páginas
 * utilizando as logomarcas registradas da pasta logos/ (derivadas em assets/media/logos/).
 */
export function renderSharedLayout({ basePath = './', activePage = 'home' } = {}) {
  const isHome = activePage === 'home';
  const headerEl = document.querySelector('#site-header');
  const footerEl = document.querySelector('#site-footer');

  if (headerEl) {
    const navItemsMarkup = SITE_CONFIG.navigation
      .map((item) => {
        const href = resolveNavHref(item, { basePath, isHome });
        const isCurrent = activePage === 'blog' && item.label === 'Blog';
        return `
          <li>
            <a class="nav-link${isCurrent ? ' is-active' : ''}" href="${escapeHtml(href)}"${
          isCurrent ? ' aria-current="page"' : ''
        }>${escapeHtml(item.label)}</a>
          </li>
        `;
      })
      .join('');

    const usefulLinksMarkup = SITE_CONFIG.usefulLinks
      .map(
        (link) => `
          <li>
            <a class="dropdown-item" href="${escapeHtml(
              link.url
            )}" target="_blank" rel="noopener noreferrer">
              <span class="dropdown-item__title">
                <span>${escapeHtml(link.label)}</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                  <path d="M7 17L17 7M9 7h8v8" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </span>
              <span class="dropdown-item__desc">${escapeHtml(link.description)}</span>
            </a>
          </li>
        `
      )
      .join('');

    const loginHref = SITE_CONFIG.internalLogin.url;
    const headerLogoSrc = `${basePath}${SITE_CONFIG.logos.lightSurface}`;

    headerEl.innerHTML = `
      <div class="container header-bar">
        <a class="brand-link" href="${escapeHtml(basePath)}index.html" aria-label="${escapeHtml(
      SITE_CONFIG.brandName
    )} — Página inicial">
          <img
            class="brand-logo"
            src="${escapeHtml(headerLogoSrc)}"
            alt="${escapeHtml(SITE_CONFIG.brandName)}"
            width="400"
            height="167"
            decoding="async"
            fetchpriority="high"
          />
        </a>

        <button
          class="nav-toggle"
          type="button"
          data-nav-toggle
          aria-expanded="false"
          aria-controls="primary-navigation"
          aria-label="Abrir menu de navegação"
        >
          <svg class="icon-open" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
            <path d="M4 7h16M4 12h16M4 17h16" stroke-linecap="round"/>
          </svg>
          <svg class="icon-close" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" stroke-linecap="round"/>
          </svg>
        </button>

        <nav class="site-nav" id="primary-navigation" data-nav-menu aria-label="Navegação principal">
          <ul class="nav-list">
            ${navItemsMarkup}
            <li class="nav-dropdown" data-dropdown>
              <button
                class="dropdown-trigger"
                type="button"
                data-dropdown-trigger
                aria-expanded="false"
                aria-haspopup="true"
              >
                <span>Links Úteis</span>
                <svg class="dropdown-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
                  <path d="M6 9l6 6 6-6" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </button>
              <ul class="dropdown-menu" aria-label="Links úteis governamentais e locais">
                ${usefulLinksMarkup}
              </ul>
            </li>
          </ul>

          <div class="nav-actions">
            <a
              class="btn btn--primary"
              href="${escapeHtml(loginHref)}"
              target="_blank"
              rel="noopener noreferrer"
              title="${escapeHtml(SITE_CONFIG.internalLogin.title)}"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
                <rect x="4" y="11" width="16" height="10" rx="2"/>
                <path d="M8 11V7a4 4 0 0 1 8 0v4" stroke-linecap="round"/>
              </svg>
              <span>${escapeHtml(SITE_CONFIG.internalLogin.label)}</span>
            </a>
          </div>
        </nav>
      </div>
    `;
  }

  if (footerEl) {
    const whatsappHref = buildWhatsAppUrl();
    const footerLogoSrc = `${basePath}${SITE_CONFIG.logos.darkSurface}`;
    const institutionalLinks = [
      ...SITE_CONFIG.navigation.map((item) => ({
        label: item.label,
        href: resolveNavHref(item, { basePath, isHome }),
        external: false
      })),
      {
        label: SITE_CONFIG.internalLogin.label,
        href: SITE_CONFIG.internalLogin.url,
        external: true
      },
      ...SITE_CONFIG.legalLinks.map((item) => ({
        label: item.label,
        href: `${basePath}${item.path}`,
        external: false
      }))
    ];

    const legalBlocks = [
      SITE_CONFIG.legal.corporateName
        ? { label: 'Razão Social', value: SITE_CONFIG.legal.corporateName }
        : null,
      SITE_CONFIG.legal.cnpj ? { label: 'CNPJ', value: SITE_CONFIG.legal.cnpj } : null,
      SITE_CONFIG.legal.companyCrc
        ? { label: 'CRC da Organização', value: SITE_CONFIG.legal.companyCrc }
        : null,
      {
        label: 'Responsável Técnico',
        value: `${SITE_CONFIG.legal.technicalResponsible.name} • ${SITE_CONFIG.legal.technicalResponsible.category}${
          SITE_CONFIG.legal.technicalResponsible.crc
            ? ` • ${SITE_CONFIG.legal.technicalResponsible.crc}`
            : ''
        }`
      },
      SITE_CONFIG.legal.fullAddress
        ? { label: 'Endereço', value: SITE_CONFIG.legal.fullAddress }
        : null
    ].filter(Boolean);

    footerEl.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <a class="brand-link" href="${escapeHtml(basePath)}index.html" aria-label="${escapeHtml(
      SITE_CONFIG.brandName
    )} — Voltar ao início">
              <img
                class="brand-logo brand-logo--footer"
                src="${escapeHtml(footerLogoSrc)}"
                alt="${escapeHtml(SITE_CONFIG.brandName)}"
                width="400"
                height="167"
                loading="lazy"
                decoding="async"
              />
            </a>
            <p class="footer-slogan">"${escapeHtml(SITE_CONFIG.slogan)}"</p>
            <div class="footer-meta">
              <a href="${escapeHtml(whatsappHref)}" target="_blank" rel="noopener noreferrer">
                WhatsApp / Telefone: ${escapeHtml(SITE_CONFIG.contact.phoneDisplay)}
              </a>
              <span>Atendimento presencial e digital • ${escapeHtml(SITE_CONFIG.location)}</span>
            </div>
          </div>

          <div>
            <h2 class="footer-heading">Institucional</h2>
            <ul class="footer-links">
              ${institutionalLinks
                .map(
                  (link) =>
                    `<li><a href="${escapeHtml(link.href)}"${
                      link.external ? ' target="_blank" rel="noopener noreferrer"' : ''
                    }>${escapeHtml(link.label)}</a></li>`
                )
                .join('')}
            </ul>
          </div>

          <div>
            <h2 class="footer-heading">Links Úteis</h2>
            <ul class="footer-links">
              ${SITE_CONFIG.usefulLinks
                .map(
                  (link) =>
                    `<li><a href="${escapeHtml(
                      link.url
                    )}" target="_blank" rel="noopener noreferrer">${escapeHtml(link.label)}</a></li>`
                )
                .join('')}
            </ul>
          </div>

          <div>
            <h2 class="footer-heading">Redes Sociais</h2>
            <ul class="social-list" aria-label="Redes sociais da Peace Contabilidade">
              ${SITE_CONFIG.socialLinks
                .map(
                  (social) => `
                    <li>
                      <a
                        class="social-link"
                        href="${escapeHtml(social.url)}"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="${escapeHtml(social.label)} da ${escapeHtml(
                    SITE_CONFIG.brandName
                  )}"
                        title="${escapeHtml(social.label)}"
                      >
                        ${SOCIAL_ICONS[social.id] ?? ''}
                      </a>
                    </li>
                  `
                )
                .join('')}
            </ul>
          </div>
        </div>

        <div class="footer-legal-grid" aria-label="Identificação profissional e cadastral">
          ${legalBlocks
            .map(
              (item) => `
                <div class="footer-legal-item">
                  <span>${escapeHtml(item.label)}</span>
                  <strong>${escapeHtml(item.value)}</strong>
                </div>
              `
            )
            .join('')}
        </div>

        <div class="footer-bottom">
          <p>&copy; ${SITE_CONFIG.year} ${escapeHtml(
      SITE_CONFIG.brandName
    )}. Todos os direitos reservados.</p>
          <nav class="footer-bottom-links" aria-label="Documentos legais">
            ${SITE_CONFIG.legalLinks
              .map(
                (item) =>
                  `<a href="${escapeHtml(basePath)}${escapeHtml(item.path)}">${escapeHtml(
                    item.label
                  )}</a>`
              )
              .join('')}
          </nav>
          <p class="footer-credit"><strong>${escapeHtml(SITE_CONFIG.developerCredit)}</strong></p>
        </div>
      </div>
    `;
  }
}
