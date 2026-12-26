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
  mediaCard.classList.add('is-fallback');

  if (!SITE_CONFIG.heroVideo?.enabled || !video || typeof video.canPlayType !== 'function') {
    return;
  }

  const mp4Source = document.createElement('source');
  mp4Source.src = SITE_CONFIG.heroVideo.mp4;
  mp4Source.type = 'video/mp4';

  const webmSource = document.createElement('source');
  webmSource.src = SITE_CONFIG.heroVideo.webm;
  webmSource.type = 'video/webm';

  let failedSources = 0;
  const onSourceError = () => {
    failedSources += 1;
    if (failedSources >= 2) {
      mediaCard.classList.add('is-fallback');
    }
  };

  mp4Source.addEventListener('error', onSourceError);
  webmSource.addEventListener('error', onSourceError);

  video.append(mp4Source, webmSource);
  video.addEventListener('loadeddata', () => mediaCard.classList.remove('is-fallback'), { once: true });
  video.addEventListener('canplay', () => mediaCard.classList.remove('is-fallback'), { once: true });
  video.load();
}

function initMapFacade() {
  const mapWrap = document.querySelector('[data-map-wrap]');
  const trigger = document.querySelector('[data-load-map]');
  if (!mapWrap || !trigger) return;

  trigger.addEventListener(
    'click',
    () => {
      const iframe = document.createElement('iframe');
      iframe.className = 'map-iframe';
      iframe.title =
        'Localização da Peace Contabilidade no Google Maps — Alameda Antares, 198, Cidade Satélite, Boa Vista - RR';
      iframe.src = SITE_CONFIG.contact.mapsEmbedUrl;
      iframe.loading = 'lazy';
      iframe.referrerPolicy = 'no-referrer-when-downgrade';
      iframe.allowFullscreen = true;
      mapWrap.replaceChildren(iframe);
    },
    { once: true }
  );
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
  initMapFacade();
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
