import {
  TELEMETRY_REGIONS,
  type Article,
  type ArticleCategory,
  type TelemetryRegionData,
  type TelemetryRegionId,
} from '../data/articles';

export const ALL_CATEGORY = 'ALL' as const;
export type FilterCategory = typeof ALL_CATEGORY | ArticleCategory;

export function getFilterCategories(
  articles: readonly Article[],
): readonly FilterCategory[] {
  const unique: ArticleCategory[] = [];
  for (const article of articles) {
    if (!unique.includes(article.category)) {
      unique.push(article.category);
    }
  }
  return [ALL_CATEGORY, ...unique];
}

export function filterArticlesByCategory(
  articles: readonly Article[],
  category: FilterCategory,
): readonly Article[] {
  if (category === ALL_CATEGORY) {
    return articles;
  }
  return articles.filter((article) => article.category === category);
}

export function getTelemetryRegion(
  regionId: TelemetryRegionId,
): TelemetryRegionData {
  return TELEMETRY_REGIONS[regionId];
}
