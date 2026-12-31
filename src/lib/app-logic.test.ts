import test from 'node:test';
import assert from 'node:assert/strict';
import { ARTICLES, CONTACT_EMAIL } from '../data/articles';
import {
  getActiveNavId,
  getArticleById,
  getNextArticle,
  parseHashToRoute,
  routeToHash,
} from './router';
import { resolveThemeForRoute } from './themes';
import {
  ALL_CATEGORY,
  filterArticlesByCategory,
  getFilterCategories,
  getTelemetryRegion,
} from './catalog';

test('parseHashToRoute resolves home, index, about, and article routes', () => {
  assert.deepEqual(parseHashToRoute('', ARTICLES), { view: 'home' });
  assert.deepEqual(parseHashToRoute('#/', ARTICLES), { view: 'home' });
  assert.deepEqual(parseHashToRoute('#/index', ARTICLES), { view: 'index' });
  assert.deepEqual(parseHashToRoute('#/about', ARTICLES), { view: 'about' });
  assert.deepEqual(
    parseHashToRoute('#/article/compute-grid-telemetry', ARTICLES),
    { view: 'article', articleId: 'compute-grid-telemetry' },
  );
});

test('parseHashToRoute gracefully falls back for unknown slugs and routes', () => {
  assert.deepEqual(parseHashToRoute('#/article/non-existent', ARTICLES), {
    view: 'article',
    articleId: ARTICLES[0].id,
  });
  assert.deepEqual(parseHashToRoute('#/unknown-path', ARTICLES), {
    view: 'home',
  });
});

test('routeToHash serializes routes consistently for round-trip navigation', () => {
  const routes = [
    { view: 'home' as const },
    { view: 'index' as const },
    { view: 'about' as const },
    { view: 'article' as const, articleId: 'minimal-acoustics-craft' },
  ];

  for (const route of routes) {
    const hash = routeToHash(route);
    assert.deepEqual(parseHashToRoute(hash, ARTICLES), route);
  }
});

test('getActiveNavId maps article views to index nav highlight', () => {
  assert.equal(getActiveNavId({ view: 'home' }), 'home');
  assert.equal(getActiveNavId({ view: 'index' }), 'index');
  assert.equal(getActiveNavId({ view: 'about' }), 'about');
  assert.equal(
    getActiveNavId({ view: 'article', articleId: 'optics-medium-format' }),
    'index',
  );
});

test('getNextArticle cycles cleanly through all monographs', () => {
  assert.equal(
    getNextArticle('optics-medium-format', ARTICLES).id,
    'sovereign-debt-architecture',
  );
  assert.equal(
    getNextArticle('sovereign-debt-architecture', ARTICLES).id,
    'compute-grid-telemetry',
  );
  assert.equal(
    getNextArticle('compute-grid-telemetry', ARTICLES).id,
    'minimal-acoustics-craft',
  );
  assert.equal(
    getNextArticle('minimal-acoustics-craft', ARTICLES).id,
    'optics-medium-format',
  );
  assert.equal(getArticleById('missing', ARTICLES).id, 'optics-medium-format');
});

test('filterArticlesByCategory filters accurately and extracts ordered categories', () => {
  const categories = getFilterCategories(ARTICLES);
  assert.deepEqual(categories, [
    'ALL',
    'PRODUCT / OPTICS',
    'ESSAY / MACROECONOMICS',
    'RESEARCH / DATA',
    'INDUSTRIAL DESIGN',
  ]);

  assert.equal(filterArticlesByCategory(ARTICLES, ALL_CATEGORY).length, 4);
  const dataArticles = filterArticlesByCategory(ARTICLES, 'RESEARCH / DATA');
  assert.equal(dataArticles.length, 1);
  assert.equal(dataArticles[0].id, 'compute-grid-telemetry');
});

test('resolveThemeForRoute returns dedicated theme per article and default for directory views', () => {
  assert.equal(resolveThemeForRoute({ view: 'home' }, ARTICLES).mode, 'default');
  assert.equal(resolveThemeForRoute({ view: 'index' }, ARTICLES).mode, 'default');
  assert.equal(resolveThemeForRoute({ view: 'about' }, ARTICLES).mode, 'default');
  assert.equal(
    resolveThemeForRoute(
      { view: 'article', articleId: 'optics-medium-format' },
      ARTICLES,
    ).mode,
    'dark-luxury',
  );
  assert.equal(
    resolveThemeForRoute(
      { view: 'article', articleId: 'sovereign-debt-architecture' },
      ARTICLES,
    ).mode,
    'editorial-serif',
  );
  assert.equal(
    resolveThemeForRoute(
      { view: 'article', articleId: 'compute-grid-telemetry' },
      ARTICLES,
    ).mode,
    'data-terminal',
  );
  assert.equal(
    resolveThemeForRoute(
      { view: 'article', articleId: 'minimal-acoustics-craft' },
      ARTICLES,
    ).mode,
    'craft-minimal',
  );
});

test('getTelemetryRegion returns distinct KPIs and SVG paths for Tokyo and Hokkaido', () => {
  const tokyo = getTelemetryRegion('tokyo');
  const hokkaido = getTelemetryRegion('hokkaido');

  assert.equal(tokyo.pue, '1.08');
  assert.equal(tokyo.renewableRatio, '84.6%');
  assert.equal(tokyo.peakCurtailment, '42.0 MW');
  assert.equal(tokyo.spotCostReduction, '-28.4%');

  assert.equal(hokkaido.pue, '1.04');
  assert.equal(hokkaido.renewableRatio, '96.2%');
  assert.equal(hokkaido.peakCurtailment, '68.5 MW');
  assert.equal(hokkaido.spotCostReduction, '-39.1%');
  assert.notEqual(tokyo.linePath, hokkaido.linePath);

  for (const dataset of [tokyo, hokkaido]) {
    const expectedLine = dataset.points
      .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x} ${p.y}`)
      .join(' ');
    assert.equal(dataset.linePath, expectedLine);
    for (const pt of dataset.points) {
      const linearY = 180 - (pt.loadMw * 150) / 100;
      assert.equal(pt.y, linearY);
    }
  }
});

test('CONTACT_EMAIL is configured to hiromuhakuba@gmail.com and all themes define mobile drawer classes', () => {
  assert.equal(CONTACT_EMAIL, 'hiromuhakuba@gmail.com');

  const routes = [
    { view: 'home' as const },
    { view: 'article' as const, articleId: 'optics-medium-format' },
    { view: 'article' as const, articleId: 'sovereign-debt-architecture' },
    { view: 'article' as const, articleId: 'compute-grid-telemetry' },
    { view: 'article' as const, articleId: 'minimal-acoustics-craft' },
  ];

  for (const route of routes) {
    const tokens = resolveThemeForRoute(route, ARTICLES);
    assert.ok(tokens.drawerClass.length > 0);
    assert.ok(tokens.drawerDividerClass.length > 0);
  }
});
