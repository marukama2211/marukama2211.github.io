import type { Article } from '../data/articles';

export type NavId = 'home' | 'index' | 'about';

export type RouteState =
  | { readonly view: 'home' }
  | { readonly view: 'index' }
  | { readonly view: 'about' }
  | { readonly view: 'article'; readonly articleId: string };

export function parseHashToRoute(
  hash: string,
  articles: readonly Article[],
): RouteState {
  const cleaned = hash.replace(/^#\/?/, '').trim();
  if (!cleaned) {
    return { view: 'home' };
  }

  const [segment, param] = cleaned.split('/');

  if (segment === 'index') {
    return { view: 'index' };
  }

  if (segment === 'about') {
    return { view: 'about' };
  }

  if (segment === 'article' && param) {
    const matched = articles.find((a) => a.id === param);
    return {
      view: 'article',
      articleId: matched ? matched.id : articles[0].id,
    };
  }

  return { view: 'home' };
}

export function routeToHash(route: RouteState): string {
  switch (route.view) {
    case 'home':
      return '#/';
    case 'index':
      return '#/index';
    case 'about':
      return '#/about';
    case 'article':
      return `#/article/${route.articleId}`;
  }
}

export function getActiveNavId(route: RouteState): NavId {
  if (route.view === 'article') {
    return 'index';
  }
  return route.view;
}

export function getArticleById(
  articleId: string,
  articles: readonly Article[],
): Article {
  return articles.find((a) => a.id === articleId) ?? articles[0];
}

export function getNextArticle(
  articleId: string,
  articles: readonly Article[],
): Article {
  const index = articles.findIndex((a) => a.id === articleId);
  if (index === -1) {
    return articles[0];
  }
  return articles[(index + 1) % articles.length];
}
