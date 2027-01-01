import { CONTACT_EMAIL, type Article } from '../data/articles';
import { getArticleById, routeToHash, type RouteState } from './router';
import { resolveThemeForRoute, type ThemeMode } from './themes';

export const SITE_CANONICAL_ORIGIN = 'https://marukama2211.github.io';
export const SITE_CANONICAL_URL = `${SITE_CANONICAL_ORIGIN}/`;
export const SITE_NAME = 'MaruKama';
export const SITE_ALTERNATE_NAMES = ['マルカーマ', 'MaruKāma'] as const;
export const SITE_DEFAULT_TITLE =
  'MaruKama（マルカーマ）— 非営利デジタル・パブリッシャー＆作品アーカイブ';
export const SITE_DEFAULT_DESCRIPTION =
  '広告や営利トラッキングを排した非営利の独立デジタル・パブリッシャー＆アーカイブ。光学設計、マクロ経済、計算インフラ、音響造形の論考とインタラクティブ幾何学アートを静謐な読書体験で公開しています。';
export const OG_IMAGE_URL = `${SITE_CANONICAL_ORIGIN}/og-card.png`;
export const OG_IMAGE_ALT =
  'MaruKama — 非営利デジタル・パブリッシャー＆作品アーカイブのソーシャル共有カード';

export const THEME_COLOR_MAP: Record<ThemeMode, string> = {
  default: '#FAFAFA',
  'craft-minimal': '#FAFAFA',
  'dark-luxury': '#0B0B0C',
  'editorial-serif': '#F6F4EF',
  'data-terminal': '#FFFFFF',
};

export interface SeoMetadata {
  readonly title: string;
  readonly description: string;
  readonly canonicalUrl: string;
  readonly ogUrl: string;
  readonly ogType: 'website' | 'article';
  readonly ogImage: string;
  readonly ogImageAlt: string;
  readonly robots: string;
  readonly themeColor: string;
  readonly jsonLd: Record<string, unknown>;
}

/**
 * Converts editorial year format ("2026.11") into ISO 8601 date ("2026-11-01").
 */
export function formatIsoDateFromArticleYear(year: string): string {
  const match = /^(\d{4})\.(\d{1,2})$/.exec(year.trim());
  if (!match) {
    return '2026-01-01';
  }
  const yyyy = match[1];
  const mm = match[2].padStart(2, '0');
  return `${yyyy}-${mm}-01`;
}

function resolveBaseUrl(runtimeBaseUrl?: string): string {
  if (
    runtimeBaseUrl &&
    /^https?:\/\//.test(runtimeBaseUrl) &&
    !runtimeBaseUrl.includes('localhost') &&
    !runtimeBaseUrl.includes('127.0.0.1')
  ) {
    return runtimeBaseUrl.endsWith('/') ? runtimeBaseUrl : `${runtimeBaseUrl}/`;
  }
  return SITE_CANONICAL_URL;
}

function buildRouteUrl(baseUrl: string, route: RouteState): string {
  if (route.view === 'home') {
    return baseUrl;
  }
  return `${baseUrl}${routeToHash(route)}`;
}

function buildOrganizationNode(): Record<string, unknown> {
  return {
    '@type': 'Organization',
    '@id': `${SITE_CANONICAL_URL}#organization`,
    name: SITE_NAME,
    alternateName: [...SITE_ALTERNATE_NAMES],
    url: SITE_CANONICAL_URL,
    email: `mailto:${CONTACT_EMAIL}`,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_CANONICAL_ORIGIN}/favicon.svg`,
    },
    description:
      '広告・営利目的のトラッキングを行わず、プロダクト設計・マクロ経済・計算インフラ・音響造形の記録を無償公開する非営利の独立デジタル・パブリッシャー。',
  };
}

function buildWebSiteNode(): Record<string, unknown> {
  return {
    '@type': 'WebSite',
    '@id': `${SITE_CANONICAL_URL}#website`,
    name: SITE_DEFAULT_TITLE,
    alternateName: [...SITE_ALTERNATE_NAMES],
    url: SITE_CANONICAL_URL,
    description: SITE_DEFAULT_DESCRIPTION,
    inLanguage: 'ja',
    isAccessibleForFree: true,
    publisher: { '@id': `${SITE_CANONICAL_URL}#organization` },
  };
}

function buildMonographItemList(
  articles: readonly Article[],
): Record<string, unknown> {
  return {
    '@type': 'ItemList',
    name: 'MaruKama 公開モノグラフ一覧',
    numberOfItems: articles.length,
    itemListElement: articles.map((article, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: article.title,
      url: buildRouteUrl(SITE_CANONICAL_URL, {
        view: 'article',
        articleId: article.id,
      }),
    })),
  };
}

export function buildSeoMetadata(
  route: RouteState,
  articles: readonly Article[],
  runtimeBaseUrl?: string,
): SeoMetadata {
  const baseUrl = resolveBaseUrl(runtimeBaseUrl);
  const theme = resolveThemeForRoute(route, articles);
  const themeColor = THEME_COLOR_MAP[theme.mode] ?? THEME_COLOR_MAP.default;
  const organization = buildOrganizationNode();
  const website = buildWebSiteNode();

  if (route.view === 'article') {
    const article = getArticleById(route.articleId, articles);
    const articleUrl = buildRouteUrl(SITE_CANONICAL_URL, route);
    const ogUrl = buildRouteUrl(baseUrl, route);
    const isoDate = formatIsoDateFromArticleYear(article.year);

    return {
      title: `${article.title} — ${SITE_NAME}`,
      description: `${article.subtitle} ${article.summary}`,
      canonicalUrl: articleUrl,
      ogUrl,
      ogType: 'article',
      ogImage: OG_IMAGE_URL,
      ogImageAlt: `${article.title} — ${SITE_NAME}`,
      robots:
        'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
      themeColor,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          organization,
          website,
          {
            '@type': 'Article',
            '@id': `${articleUrl}#article`,
            headline: article.title,
            description: `${article.subtitle} ${article.summary}`,
            articleSection: article.category,
            datePublished: isoDate,
            dateModified: isoDate,
            inLanguage: 'ja',
            isAccessibleForFree: true,
            url: articleUrl,
            image: OG_IMAGE_URL,
            author: { '@id': `${SITE_CANONICAL_URL}#organization` },
            publisher: { '@id': `${SITE_CANONICAL_URL}#organization` },
            mainEntityOfPage: {
              '@type': 'WebPage',
              '@id': articleUrl,
            },
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                name: 'Overview',
                item: SITE_CANONICAL_URL,
              },
              {
                '@type': 'ListItem',
                position: 2,
                name: 'Index',
                item: buildRouteUrl(SITE_CANONICAL_URL, { view: 'index' }),
              },
              {
                '@type': 'ListItem',
                position: 3,
                name: article.title,
                item: articleUrl,
              },
            ],
          },
        ],
      },
    };
  }

  if (route.view === 'index') {
    const indexUrl = buildRouteUrl(SITE_CANONICAL_URL, route);
    return {
      title: `Archive Index（作品・論考一覧）— ${SITE_NAME}`,
      description:
        'MaruKama（非営利）が公開する全モノグラフ・論考アーカイブ一覧。光学設計、マクロ経済、データセンター電力網解析、音響プロダクト造形をカテゴリ別に無償閲覧できます。',
      canonicalUrl: indexUrl,
      ogUrl: buildRouteUrl(baseUrl, route),
      ogType: 'website',
      ogImage: OG_IMAGE_URL,
      ogImageAlt: OG_IMAGE_ALT,
      robots:
        'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
      themeColor,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          organization,
          website,
          {
            '@type': 'CollectionPage',
            '@id': `${indexUrl}#webpage`,
            name: `Archive Index — ${SITE_NAME}`,
            url: indexUrl,
            inLanguage: 'ja',
            isAccessibleForFree: true,
            isPartOf: { '@id': `${SITE_CANONICAL_URL}#website` },
            mainEntity: buildMonographItemList(articles),
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                name: 'Overview',
                item: SITE_CANONICAL_URL,
              },
              {
                '@type': 'ListItem',
                position: 2,
                name: 'Archive Index',
                item: indexUrl,
              },
            ],
          },
        ],
      },
    };
  }

  if (route.view === 'about') {
    const aboutUrl = buildRouteUrl(SITE_CANONICAL_URL, route);
    return {
      title: `Editorial Policy（非営利・編集方針）— ${SITE_NAME}`,
      description:
        '広告や過剰なトラッキングを排し、静謐な読書と鑑賞体験を無償で届ける非営利デジタル・パブリッシャー MaruKama（マルカーマ）の編集方針とアーキテクチャ思想。',
      canonicalUrl: aboutUrl,
      ogUrl: buildRouteUrl(baseUrl, route),
      ogType: 'website',
      ogImage: OG_IMAGE_URL,
      ogImageAlt: OG_IMAGE_ALT,
      robots:
        'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
      themeColor,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          organization,
          website,
          {
            '@type': 'AboutPage',
            '@id': `${aboutUrl}#webpage`,
            name: `Editorial Policy — ${SITE_NAME}`,
            url: aboutUrl,
            inLanguage: 'ja',
            isAccessibleForFree: true,
            isPartOf: { '@id': `${SITE_CANONICAL_URL}#website` },
            about: { '@id': `${SITE_CANONICAL_URL}#organization` },
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                name: 'Overview',
                item: SITE_CANONICAL_URL,
              },
              {
                '@type': 'ListItem',
                position: 2,
                name: 'Editorial Policy',
                item: aboutUrl,
              },
            ],
          },
        ],
      },
    };
  }

  return {
    title: SITE_DEFAULT_TITLE,
    description: SITE_DEFAULT_DESCRIPTION,
    canonicalUrl: SITE_CANONICAL_URL,
    ogUrl: baseUrl,
    ogType: 'website',
    ogImage: OG_IMAGE_URL,
    ogImageAlt: OG_IMAGE_ALT,
    robots:
      'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    themeColor,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        organization,
        website,
        {
          '@type': 'CollectionPage',
          '@id': `${SITE_CANONICAL_URL}#webpage`,
          name: SITE_DEFAULT_TITLE,
          description: SITE_DEFAULT_DESCRIPTION,
          url: SITE_CANONICAL_URL,
          inLanguage: 'ja',
          isAccessibleForFree: true,
          isPartOf: { '@id': `${SITE_CANONICAL_URL}#website` },
          mainEntity: buildMonographItemList(articles),
        },
      ],
    },
  };
}

function upsertMeta(
  attrName: 'name' | 'property',
  attrValue: string,
  content: string,
): void {
  let el = document.head.querySelector<HTMLMetaElement>(
    `meta[${attrName}="${attrValue}"]`,
  );
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string): void {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function applySeoToDocument(meta: SeoMetadata): void {
  document.title = meta.title;
  upsertMeta('name', 'description', meta.description);
  upsertMeta('name', 'robots', meta.robots);
  upsertMeta('name', 'theme-color', meta.themeColor);

  upsertMeta('property', 'og:type', meta.ogType);
  upsertMeta('property', 'og:site_name', SITE_NAME);
  upsertMeta('property', 'og:locale', 'ja_JP');
  upsertMeta('property', 'og:title', meta.title);
  upsertMeta('property', 'og:description', meta.description);
  upsertMeta('property', 'og:url', meta.ogUrl);
  upsertMeta('property', 'og:image', meta.ogImage);
  upsertMeta('property', 'og:image:alt', meta.ogImageAlt);

  upsertMeta('name', 'twitter:card', 'summary_large_image');
  upsertMeta('name', 'twitter:title', meta.title);
  upsertMeta('name', 'twitter:description', meta.description);
  upsertMeta('name', 'twitter:image', meta.ogImage);
  upsertMeta('name', 'twitter:image:alt', meta.ogImageAlt);

  upsertLink('canonical', meta.canonicalUrl);

  let scriptEl = document.getElementById(
    'marukama-jsonld',
  ) as HTMLScriptElement | null;
  if (!scriptEl) {
    scriptEl = document.createElement('script');
    scriptEl.id = 'marukama-jsonld';
    scriptEl.type = 'application/ld+json';
    document.head.appendChild(scriptEl);
  }
  scriptEl.textContent = JSON.stringify(meta.jsonLd);
}
