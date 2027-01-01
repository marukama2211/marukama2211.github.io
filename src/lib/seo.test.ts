import test from 'node:test';
import assert from 'node:assert/strict';
import { ARTICLES, CONTACT_EMAIL } from '../data/articles';
import {
  OG_IMAGE_URL,
  SITE_CANONICAL_URL,
  buildSeoMetadata,
  formatIsoDateFromArticleYear,
} from './seo';

test('formatIsoDateFromArticleYear converts YYYY.MM strings into ISO-8601 dates', () => {
  assert.equal(formatIsoDateFromArticleYear('2026.11'), '2026-11-01');
  assert.equal(formatIsoDateFromArticleYear('2026.5'), '2026-05-01');
  assert.equal(formatIsoDateFromArticleYear('invalid'), '2026-01-01');
});

test('home SEO metadata is branded for MaruKama, non-profit, and free of commercial Offer schema', () => {
  const meta = buildSeoMetadata({ view: 'home' }, ARTICLES);
  assert.match(meta.title, /MaruKama/);
  assert.match(meta.title, /非営利/);
  assert.ok(meta.description.length >= 60);
  assert.equal(meta.ogType, 'website');
  assert.equal(meta.canonicalUrl, SITE_CANONICAL_URL);
  assert.equal(meta.ogImage, OG_IMAGE_URL);
  assert.equal(meta.themeColor, '#FAFAFA');

  const serialized = JSON.stringify(meta.jsonLd);
  assert.ok(serialized.includes('"isAccessibleForFree":true'));
  assert.ok(serialized.includes(`mailto:${CONTACT_EMAIL}`));
  assert.ok(!serialized.includes('"@type":"Offer"'));
  assert.ok(!serialized.includes('"@type":"Product"'));
  assert.ok(serialized.includes('"@type":"CollectionPage"'));
  assert.ok(serialized.includes('"@type":"ItemList"'));
});

test('article SEO metadata emits Article + BreadcrumbList JSON-LD and theme-matched themeColor', () => {
  const meta = buildSeoMetadata(
    { view: 'article', articleId: 'optics-medium-format' },
    ARTICLES,
  );
  assert.equal(meta.ogType, 'article');
  assert.equal(meta.themeColor, '#0B0B0C');
  assert.match(meta.title, /中判デジタルバック設計思想/);
  assert.match(meta.canonicalUrl, /#\/article\/optics-medium-format$/);

  const graph = meta.jsonLd['@graph'] as Record<string, unknown>[];
  const articleNode = graph.find((node) => node['@type'] === 'Article');
  const breadcrumbNode = graph.find(
    (node) => node['@type'] === 'BreadcrumbList',
  );
  assert.ok(articleNode);
  assert.equal(articleNode.isAccessibleForFree, true);
  assert.equal(articleNode.datePublished, '2026-11-01');
  assert.equal(articleNode.inLanguage, 'ja');
  assert.ok(breadcrumbNode);
});

test('index and about routes produce dedicated CollectionPage and AboutPage structured data', () => {
  const indexMeta = buildSeoMetadata({ view: 'index' }, ARTICLES);
  const aboutMeta = buildSeoMetadata({ view: 'about' }, ARTICLES);

  assert.match(indexMeta.title, /Archive Index/);
  assert.match(aboutMeta.title, /Editorial Policy/);

  const indexTypes = (indexMeta.jsonLd['@graph'] as Record<string, unknown>[]).map(
    (n) => n['@type'],
  );
  const aboutTypes = (aboutMeta.jsonLd['@graph'] as Record<string, unknown>[]).map(
    (n) => n['@type'],
  );

  assert.ok(indexTypes.includes('CollectionPage'));
  assert.ok(indexTypes.includes('BreadcrumbList'));
  assert.ok(aboutTypes.includes('AboutPage'));
  assert.ok(aboutTypes.includes('BreadcrumbList'));
});
