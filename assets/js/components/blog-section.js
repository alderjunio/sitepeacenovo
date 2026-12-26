import {
  getBlogCategories,
  getBlogPostBySlug,
  getBlogPosts
} from '../services/content.service.js';
import { escapeHtml } from './layout.js';

function formatDatePtBr(isoDate) {
  const parsed = new Date(`${isoDate}T12:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  }).format(parsed);
}

function renderBlogCard(post, { basePath }) {
  const articleUrl = `${basePath}blog/?artigo=${encodeURIComponent(post.slug)}`;
  const imgSrc = `${basePath}${post.image}`;

  return `
    <article class="card blog-card">
      <div class="blog-card__media">
        <img
          class="blog-card__img"
          src="${escapeHtml(imgSrc)}"
          alt="${escapeHtml(post.imageAlt)}"
          width="640"
          height="360"
          loading="lazy"
          decoding="async"
        />
      </div>
      <div class="blog-card__body">
        <div class="blog-card__meta">
          <span class="blog-card__badge">${escapeHtml(post.category)}</span>
          <time datetime="${escapeHtml(post.publishedAt)}">${escapeHtml(
    formatDatePtBr(post.publishedAt)
  )}</time>
          <span>${escapeHtml(post.readTime)}</span>
        </div>
        <h3 class="blog-card__title">${escapeHtml(post.title)}</h3>
        <p class="blog-card__excerpt">${escapeHtml(post.excerpt)}</p>
        <a class="blog-card__link" href="${escapeHtml(articleUrl)}">
          <span>Ler artigo</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </a>
      </div>
    </article>
  `;
}

export async function renderBlogPreview({
  containerSelector = '[data-blog-preview]',
  basePath = './',
  limit = 3
} = {}) {
  const container = document.querySelector(containerSelector);
  if (!container) return;

  const posts = (await getBlogPosts({ featuredOnly: true })).slice(0, limit);
  container.innerHTML = posts.map((post) => renderBlogCard(post, { basePath })).join('');
}

export async function initBlogPage({ basePath = '../' } = {}) {
  const listContainer = document.querySelector('[data-blog-list]');
  const filtersContainer = document.querySelector('[data-blog-filters]');
  const readerContainer = document.querySelector('[data-blog-reader]');
  if (!listContainer) return;

  let activeCategory = 'Todas';

  const renderReader = async (slug) => {
    if (!readerContainer) return;
    if (!slug) {
      readerContainer.hidden = true;
      readerContainer.innerHTML = '';
      return;
    }

    const post = await getBlogPostBySlug(slug);
    if (!post) {
      readerContainer.hidden = true;
      readerContainer.innerHTML = '';
      return;
    }

    readerContainer.hidden = false;
    readerContainer.innerHTML = `
      <div class="blog-card__meta">
        <span class="blog-card__badge">${escapeHtml(post.category)}</span>
        <time datetime="${escapeHtml(post.publishedAt)}">${escapeHtml(
      formatDatePtBr(post.publishedAt)
    )}</time>
        <span>${escapeHtml(post.readTime)}</span>
        <span>Por ${escapeHtml(post.author)}</span>
      </div>
      <h2 class="section-title" style="margin-top: 0.75rem;">${escapeHtml(post.title)}</h2>
      <div class="article-reader__body">
        ${post.content.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join('')}
      </div>
    `;
  };

  const renderPosts = async () => {
    const posts = await getBlogPosts({ category: activeCategory });
    listContainer.innerHTML = posts.map((post) => renderBlogCard(post, { basePath })).join('');
  };

  if (filtersContainer) {
    const categories = getBlogCategories();
    filtersContainer.innerHTML = categories
      .map(
        (category) => `
          <button
            type="button"
            class="filter-pill${category === activeCategory ? ' is-active' : ''}"
            data-category="${escapeHtml(category)}"
          >
            ${escapeHtml(category)}
          </button>
        `
      )
      .join('');

    filtersContainer.addEventListener('click', async (event) => {
      const btn = event.target.closest('[data-category]');
      if (!btn) return;
      activeCategory = btn.getAttribute('data-category') ?? 'Todas';

      filtersContainer.querySelectorAll('.filter-pill').forEach((pill) => {
        pill.classList.toggle('is-active', pill === btn);
      });

      await renderPosts();
    });
  }

  const params = new URLSearchParams(window.location.search);
  const selectedSlug = params.get('artigo');

  await Promise.all([renderReader(selectedSlug), renderPosts()]);
}
