import type { Article } from '../data/articles';
import {
  filterArticlesByCategory,
  getFilterCategories,
  type FilterCategory,
} from '../lib/catalog';
import type { RouteState } from '../lib/router';

interface IndexViewProps {
  readonly articles: readonly Article[];
  readonly selectedCategory: FilterCategory;
  readonly onSelectCategory: (category: FilterCategory) => void;
  readonly onNavigate: (route: RouteState) => void;
}

export function IndexView({
  articles,
  selectedCategory,
  onSelectCategory,
  onNavigate,
}: IndexViewProps) {
  const categories = getFilterCategories(articles);
  const filtered = filterArticlesByCategory(articles, selectedCategory);

  return (
    <div class="view-animate max-w-7xl mx-auto px-6 md:px-12 pt-16 pb-32">
      {/* ヘッダー部：簡潔なタイトルとフィルターのみ */}
      <div class="flex flex-col md:flex-row md:items-end justify-between pb-10 border-b border-hairline gap-6">
        <div>
          <p class="font-mono text-xs tracking-[0.18em] text-muted uppercase mb-3">
            Archive Directory
          </p>
          <h1 class="text-2xl md:text-3xl font-light tracking-tight">Index</h1>
        </div>

        {/* ノイズレスなテキストフィルター */}
        <div
          role="group"
          aria-label="Filter monographs by discipline"
          class="flex flex-wrap gap-x-6 gap-y-2 text-xs font-mono"
        >
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={isActive}
                onClick={() => onSelectCategory(cat)}
                class={[
                  'transition-colors duration-200 pb-1.5 whitespace-nowrap shrink-0',
                  isActive
                    ? 'text-ink font-semibold border-b border-ink'
                    : 'text-muted hover:text-ink',
                ].join(' ')}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* テーブルヘッダー（デスクトップのみ） */}
      <div
        aria-hidden="true"
        class="hidden md:grid grid-cols-12 py-4 border-b border-hairline font-mono text-[11px] tracking-widest uppercase text-muted"
      >
        <div class="col-span-1">No.</div>
        <div class="col-span-2">Date</div>
        <div class="col-span-3">Discipline</div>
        <div class="col-span-5">Title &amp; Abstract</div>
        <div class="col-span-1 text-right">Read</div>
      </div>

      {/* 超軽量・高視認性リスト */}
      <ul class="divide-y divide-hairline" data-testid="index-article-list">
        {filtered.map((article) => (
          <li key={article.id}>
            <button
              type="button"
              onClick={() =>
                onNavigate({ view: 'article', articleId: article.id })
              }
              class="w-full text-left py-7 md:py-8 grid grid-cols-1 md:grid-cols-12 items-baseline gap-y-2 group hover:bg-neutral-100/70 transition-colors duration-200 px-2 -mx-2 rounded-sm"
            >
              <span class="md:col-span-1 font-mono tabular-nums text-xs text-muted">
                {article.number}
              </span>
              <span class="md:col-span-2 font-mono tabular-nums text-xs text-muted">
                {article.year}
              </span>
              <span class="md:col-span-3 font-mono text-[11px] tracking-wider text-muted uppercase">
                {article.category}
              </span>
              <span class="md:col-span-5 pr-4 block">
                <span class="text-lg font-medium text-ink mb-1.5 quiet-link">
                  {article.title}
                </span>
                <span class="block text-xs text-muted leading-relaxed line-clamp-1 mt-1">
                  {article.summary}
                </span>
              </span>
              <span
                aria-hidden="true"
                class="md:col-span-1 text-left md:text-right font-mono text-xs text-muted group-hover:text-ink transition-colors"
              >
                &rarr;
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
