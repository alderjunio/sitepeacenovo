import { SITE_CONFIG, buildWhatsAppUrl } from './config/site.config.js';
import { escapeHtml, renderSharedLayout } from './components/layout.js';
import { initNavigation } from './components/navigation.js';
import { renderServicesSection } from './components/services-section.js';
import { renderBlogPreview } from './components/blog-section.js';

function renderMetrics() {
  const container = document.querySelector('[data-metrics-grid]');
  if (!container) return;

  container.innerHTML = SITE_CONFIG.metrics
    .map(
      (metric) => `
        <article class="metric-card">
          <p class="metric-value">
            ${escapeHtml(metric.value)}${metric.suffix ? `<span>${escapeHtml(metric.suffix)}</span>` : ''}
          </p>
          <h3 class="metric-label">${escapeHtml(metric.label)}</h3>
          <p class="metric-detail">${escapeHtml(metric.detail)}</p>
        </article>
      `
    )
    .join('');
}

function renderPrinciples() {
  const container = document.querySelector('[data-principles-grid]');
  if (!container) return;

  container.innerHTML = SITE_CONFIG.principles
    .map(
      (principle) => `
        <div class="principle-item">
          <h3>${escapeHtml(principle.title)}</h3>
          <p>${escapeHtml(principle.description)}</p>
        </div>
      `
    )
    .join('');
}

function initHeroVideoFallback() {
  const mediaCard = document.querySelector('[data-hero-media]');
  if (!mediaCard) return;

  const video = mediaCard.querySelector('video');
  if (!video || typeof video.canPlayType !== 'function') {
    mediaCard.classList.add('is-fallback');
    return;
  }

  // Inicia no fallback visual elegante e ativa o vídeo assim que uma mídia válida carregar
  mediaCard.classList.add('is-fallback');

  const showVideo = () => {
    mediaCard.classList.remove('is-fallback');
  };

  const showFallback = () => {
    mediaCard.classList.add('is-fallback');
  };

  video.addEventListener('loadeddata', showVideo, { once: true });
  video.addEventListener('canplay', showVideo, { once: true });
  video.addEventListener('error', showFallback);

  const sources = Array.from(video.querySelectorAll('source'));
  let failedSources = 0;
  sources.forEach((source) => {
    source.addEventListener('error', () => {
      failedSources += 1;
      if (failedSources >= sources.length) {
        showFallback();
      }
    });
  });
}

function initContactForm() {
  const form = document.querySelector('[data-contact-form]');
  const feedback = document.querySelector('[data-contact-feedback]');
  if (!form || !feedback) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const name = String(formData.get('name') ?? '').trim();
    const company = String(formData.get('company') ?? '').trim();
    const topic = String(formData.get('topic') ?? '').trim();
    const message = String(formData.get('message') ?? '').trim();

    if (!name || !message) {
      feedback.hidden = false;
      feedback.textContent = 'Preencha seu nome e sua mensagem para iniciar o atendimento.';
      return;
    }

    const composed = [
      `Olá, Peace Contabilidade! Meu nome é ${name}.`,
      company ? `Empresa: ${company}.` : '',
      topic ? `Assunto: ${topic}.` : '',
      `Mensagem: ${message}`
    ]
      .filter(Boolean)
      .join(' ');

    const waUrl = buildWhatsAppUrl(composed);
    feedback.hidden = false;
    feedback.innerHTML = `Mensagem preparada com sucesso. <a href="${escapeHtml(
      waUrl
    )}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;font-weight:700;">Clique aqui para abrir no WhatsApp (${escapeHtml(
      SITE_CONFIG.contact.phoneDisplay
    )})</a>.`;

    window.open(waUrl, '_blank', 'noopener,noreferrer');
  });
}

function syncLegalDetails() {
  const { technicalResponsible, fullAddress } = SITE_CONFIG.legal;
  const crcSuffix = technicalResponsible.crc ? ` • ${technicalResponsible.crc}` : '';

  const authorEl = document.querySelector('[data-technical-author]');
  if (authorEl) {
    authorEl.textContent = `— ${technicalResponsible.name} • ${technicalResponsible.category}${crcSuffix} • CEO da ${SITE_CONFIG.brandName}`;
  }

  const contactTechEl = document.querySelector('[data-contact-technical]');
  if (contactTechEl) {
    contactTechEl.textContent = `${technicalResponsible.name} — ${technicalResponsible.category}${crcSuffix}`;
  }

  const contactLocationEl = document.querySelector('[data-contact-location]');
  if (contactLocationEl && fullAddress) {
    contactLocationEl.textContent = fullAddress;
  }
}

async function bootstrapHome() {
  renderSharedLayout({ basePath: './', activePage: 'home' });
  initNavigation();
  initHeroVideoFallback();
  syncLegalDetails();
  renderMetrics();
  renderPrinciples();
  initContactForm();

  await Promise.all([
    renderServicesSection('[data-services-grid]'),
    renderBlogPreview({ containerSelector: '[data-blog-preview]', basePath: './', limit: 3 })
  ]);
}

bootstrapHome();
