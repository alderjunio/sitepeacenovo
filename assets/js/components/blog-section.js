/**
 * Comportamento do Blog estático:
 * - Mostra o artigo completo em HTML quando ?artigo=<slug> está na URL
 * - Filtra os cards HTML existentes por categoria (data-category)
 */
export function initBlogPage() {
  const filtersContainer = document.querySelector('[data-blog-filters]');
  const listContainer = document.querySelector('[data-blog-list]');
  const readers = Array.from(document.querySelectorAll('[data-article-slug]'));

  const params = new URLSearchParams(window.location.search);
  const selectedSlug = params.get('artigo');

  if (selectedSlug && readers.length > 0) {
    readers.forEach((reader) => {
      reader.hidden = reader.getAttribute('data-article-slug') !== selectedSlug;
    });
  }

  if (!filtersContainer || !listContainer) return;

  const cards = Array.from(listContainer.querySelectorAll('[data-category]'));
  const buttons = Array.from(filtersContainer.querySelectorAll('[data-filter]'));

  filtersContainer.addEventListener('click', (event) => {
    const button = event.target.closest('[data-filter]');
    if (!button) return;

    const category = button.getAttribute('data-filter') ?? 'Todas';
    buttons.forEach((pill) => pill.classList.toggle('is-active', pill === button));

    cards.forEach((card) => {
      const cardCategory = card.getAttribute('data-category');
      card.hidden = category !== 'Todas' && cardCategory !== category;
    });
  });
}
