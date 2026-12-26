import { initNavigation } from './components/navigation.js';

const WHATSAPP_NUMBER = '5595991192528';
const WHATSAPP_DISPLAY = '(95) 99119-2528';
const HERO_VIDEO_ENABLED = false; // Troque para true quando colocar institucional.mp4 em assets/media/video/

function initHeroVideoFallback() {
  const mediaCard = document.querySelector('[data-hero-media]');
  if (!mediaCard) return;

  const video = mediaCard.querySelector('video');
  mediaCard.classList.add('is-fallback');

  if (!HERO_VIDEO_ENABLED || !video || typeof video.canPlayType !== 'function') {
    return;
  }

  const mp4Source = document.createElement('source');
  mp4Source.src = './assets/media/video/institucional.mp4';
  mp4Source.type = 'video/mp4';

  const webmSource = document.createElement('source');
  webmSource.src = './assets/media/video/institucional.webm';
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

    const text = [
      `Olá, Peace Contabilidade! Meu nome é ${name}.`,
      company ? `Empresa: ${company}.` : '',
      topic ? `Assunto: ${topic}.` : '',
      `Mensagem: ${message}`
    ]
      .filter(Boolean)
      .join(' ');

    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

    const link = document.createElement('a');
    link.href = waUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.style.textDecoration = 'underline';
    link.style.fontWeight = '700';
    link.textContent = `Clique aqui para abrir no WhatsApp (${WHATSAPP_DISPLAY})`;

    feedback.hidden = false;
    feedback.replaceChildren(document.createTextNode('Mensagem preparada com sucesso. '), link, document.createTextNode('.'));

    window.open(waUrl, '_blank', 'noopener,noreferrer');
  });
}

initNavigation();
initHeroVideoFallback();
initContactForm();
