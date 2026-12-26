import { SITE_CONFIG } from '../config/site.config.js';
import { SERVICES_DATA } from '../data/services.data.js';
import { BLOG_POSTS_DATA } from '../data/blog.data.js';

/**
 * Camada de acesso a conteúdo desacoplada de banco de dados.
 * No MVP 2027 retorna os dados locais estáticos/mockados.
 * Em evolução futura, basta ativar SITE_CONFIG.api.mode = 'remote'
 * para consumir endpoints REST (ex.: Java Spring Boot ou PHP/MySQL).
 */

async function fetchJson(endpoint) {
  const response = await fetch(`${SITE_CONFIG.api.baseUrl}${endpoint}`, {
    headers: { Accept: 'application/json' }
  });
  if (!response.ok) {
    throw new Error(`Erro ao consultar API (${response.status})`);
  }
  return response.json();
}

export async function getServices() {
  if (SITE_CONFIG.api.mode === 'remote') {
    try {
      return await fetchJson('/services');
    } catch (error) {
      console.warn('Fallback para catálogo estático de serviços:', error);
    }
  }
  return SERVICES_DATA;
}

export async function getBlogPosts({ featuredOnly = false, category = 'Todas' } = {}) {
  let posts = BLOG_POSTS_DATA;

  if (SITE_CONFIG.api.mode === 'remote') {
    try {
      posts = await fetchJson('/posts');
    } catch (error) {
      console.warn('Fallback para artigos mockados locais:', error);
    }
  }

  const sorted = [...posts].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );

  return sorted.filter((post) => {
    const matchesFeatured = featuredOnly ? Boolean(post.featured) : true;
    const matchesCategory =
      !category || category === 'Todas' ? true : post.category === category;
    return matchesFeatured && matchesCategory;
  });
}

export async function getBlogPostBySlug(slug) {
  const posts = await getBlogPosts();
  return posts.find((post) => post.slug === slug) ?? null;
}

export function getBlogCategories() {
  const unique = new Set(BLOG_POSTS_DATA.map((post) => post.category));
  return ['Todas', ...unique];
}
