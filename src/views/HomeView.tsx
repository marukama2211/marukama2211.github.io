import type { Article } from '../data/articles';
import type { RouteState } from '../lib/router';
import { GeometricArtwork } from '../components/art/GeometricArtwork';

interface HomeViewProps {
  readonly articles: readonly Article[];
  readonly onNavigate: (route: RouteState) => void;
}

export function HomeView({ articles, onNavigate }: HomeViewProps) {
  const featured = articles[0];
  const selectedWorks = articles.slice(0, 3);
  const formattedCount = String(articles.length).padStart(2, '0');

  return (
    <div class="view-animate">
      {/* 圧倒的な余白と静かなタイポグラフィによるヒーローセクション */}
      <section class="max-w-7xl mx-auto px-6 md:px-12 pt-20 pb-24 md:pt-32 md:pb-36">
        <div class="max-w-3xl">
          <p class="font-mono text-xs tracking-[0.2em] text-muted uppercase mb-8">
            Independent Publishing &amp; Design Monograph
          </p>
          <h1 class="text-3xl sm:text-5xl md:text-6xl font-light tracking-tight leading-[1.22] text-ink mb-10">
            ノイズを削ぎ落とし、
            <br />
            本質的な構造と美意識を
            <br />
            深く記録する。
          </h1>
          <p class="text-sm sm:text-base text-muted leading-relaxed max-w-xl font-normal mb-12">
            MaruKamaは、プロダクト設計、マクロ経済、計算インフラストラクチャの交差点を探求するデジタル・パブリッシャーです。
          </p>
          <div class="flex items-center">
            <button
              type="button"
              onClick={() => onNavigate({ view: 'index' })}
              class="group inline-flex items-center text-xs tracking-[0.18em] uppercase font-medium pb-1.5 border-b border-ink hover:opacity-70 transition-opacity whitespace-nowrap"
            >
              <span>Explore Index ({formattedCount})</span>
              <span
                aria-hidden="true"
                class="ml-3 transition-transform duration-300 group-hover:translate-x-1"
              >
                &rarr;
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* 象徴的な1枚の幾何学アートワーク（控えめで上質なフレーミング） */}
      <section class="max-w-7xl mx-auto px-6 md:px-12 pb-28">
        <button
          type="button"
          onClick={() =>
            onNavigate({ view: 'article', articleId: featured.id })
          }
          class="relative block w-full text-left overflow-hidden bg-obsidian aspect-[16/9] md:aspect-[21/9] rounded-sm group"
        >
          <GeometricArtwork
            artId={featured.heroArt}
            interactive={false}
            ariaLabel={`${featured.title} — ${featured.artTitle}`}
            className="w-full h-full"
          />
          <div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent group-hover:from-black/60 transition-colors duration-500" />
          <div class="pointer-events-none absolute bottom-6 left-6 right-6 md:bottom-10 md:left-10 md:right-10 text-white">
            <span class="font-mono text-[11px] tracking-[0.2em] uppercase block mb-2 opacity-90">
              Featured Monograph — {featured.number}
            </span>
            <p class="text-lg md:text-2xl font-light tracking-wide">
              {featured.title}
            </p>
          </div>
        </button>
      </section>

      {/* 最新の抜粋（極めて静かな3行リスト） */}
      <section class="max-w-7xl mx-auto px-6 md:px-12 pb-32">
        <div class="border-t border-hairline pt-12 flex flex-col md:flex-row justify-between gap-12">
          <div class="md:w-1/4">
            <h2 class="font-mono text-xs tracking-[0.18em] uppercase text-muted">
              Selected Works
            </h2>
          </div>
          <ul class="md:w-3/4 divide-y divide-hairline">
            {selectedWorks.map((item) => (
              <li key={item.id} class="first:[&>button]:pt-0">
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({ view: 'article', articleId: item.id })
                  }
                  class="w-full text-left py-6 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 group"
                >
                  <div class="flex items-baseline gap-6">
                    <span class="font-mono tabular-nums text-xs text-muted shrink-0">
                      {item.number}
                    </span>
                    <span class="text-base md:text-lg font-normal text-ink quiet-link">
                      {item.title}
                    </span>
                  </div>
                  <div class="flex items-center gap-6 text-xs font-mono tabular-nums text-muted pl-10 sm:pl-0 shrink-0">
                    <span>{item.category}</span>
                    <span>{item.year}</span>
                  </div>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
