import { buildWhatsAppUrl } from '../config/site.config.js';
import { getServices } from '../services/content.service.js';
import { escapeHtml } from './layout.js';

const SERVICE_ICONS = {
  'shield-check':
    '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 3l7 3v6c0 5-3.5 8-7 9-3.5-1-7-4-7-9V6l7-3z"/><path d="M9 12l2 2 4-4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  'users-check':
    '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M16 11l2 2 4-4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  'building-plus':
    '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-4"/><path d="M9 9v.01M9 13v.01M9 17v.01" stroke-linecap="round"/></svg>',
  'map-pin':
    '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 1 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
  briefcase:
    '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/><path d="M2 12h20"/></svg>',
  'file-chart':
    '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 17v-3M12 17v-5M16 17v-2" stroke-linecap="round"/></svg>'
};

export async function renderServicesSection(containerSelector = '[data-services-grid]') {
  const container = document.querySelector(containerSelector);
  if (!container) return;

  const services = await getServices();

  container.innerHTML = services
    .map((service) => {
      const iconMarkup = SERVICE_ICONS[service.icon] ?? SERVICE_ICONS.briefcase;
      const ctaHref = buildWhatsAppUrl(service.whatsappMessage);
      const highlightsMarkup = service.highlights
        .map((item) => `<li>${escapeHtml(item)}</li>`)
        .join('');

      return `
        <article class="card service-card" id="servico-${escapeHtml(service.id)}">
          <div class="service-card__icon">${iconMarkup}</div>
          <h3 class="service-card__title">${escapeHtml(service.title)}</h3>
          <p class="service-card__summary">${escapeHtml(service.summary)}</p>
          <ul class="service-card__list">${highlightsMarkup}</ul>
          <a
            class="btn btn--outline-dark service-card__cta"
            href="${escapeHtml(ctaHref)}"
            target="_blank"
            rel="noopener noreferrer"
          >
            ${escapeHtml(service.ctaLabel)}
          </a>
        </article>
      `;
    })
    .join('');
}
