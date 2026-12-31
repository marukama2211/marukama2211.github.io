import type { Article } from '../../data/articles';
import type { RouteState } from '../../lib/router';
import { GeometricArtwork } from '../../components/art/GeometricArtwork';

interface ArticleDetailProps {
  readonly article: Article;
  readonly nextArticle: Article;
  readonly onNavigate: (route: RouteState) => void;
}

export function CraftMinimalArticleView({
  article,
  nextArticle,
  onNavigate,
}: ArticleDetailProps) {
  return (
    <article class="view-animate max-w-6xl mx-auto px-6 md:px-12 pt-16 pb-32">
      <div class="max-w-3xl mx-auto text-center mb-16">
        <p class="font-mono text-xs tracking-[0.2em] text-muted uppercase mb-4">
          {article.category}
        </p>
        <h1 class="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight text-ink leading-[1.25] mb-6">
          {article.title}
        </h1>
        <p class="text-sm md:text-base text-muted leading-relaxed">
          {article.subtitle}
        </p>
      </div>

      <div class="mb-20 overflow-hidden rounded-sm aspect-[16/9] bg-[#F3F2EE] border border-hairline">
        <GeometricArtwork artId={article.heroArt} className="w-full h-full" />
      </div>

      <div class="max-w-2xl mx-auto space-y-10 text-ink/90 text-base leading-[2.0] font-light">
        <h2 class="text-xl font-normal text-ink">道具としての誠実さ</h2>
        <p>
          優れた生活道具は、使われていない時間さえも空間の静けさを乱しません。操作ボタンの数を極限まで減らし、LEDインジケーターの輝度さえも日中の自然光と夜間の照明環境に合わせて穏やかに減光する設計を施しました。
        </p>
        <p>
          スピーカーエンクロージャーの継ぎ目を消すため、熟練の職人が1台ずつ手作業でヘアライン研磨を仕上げています。視覚のノイズが消えたとき、初めて音の輪郭が鮮明に立ち上がります。
        </p>

        <dl class="grid grid-cols-1 sm:grid-cols-2 gap-6 py-8 border-y border-hairline font-mono text-xs">
          <div>
            <dt class="text-muted mb-1">MATERIAL</dt>
            <dd class="text-ink">SUS304 Stainless Steel / Acoustic Felt</dd>
          </div>
          <div>
            <dt class="text-muted mb-1">DIMENSIONS</dt>
            <dd class="text-ink tabular-nums">W240 &times; D140 &times; H165 mm</dd>
          </div>
        </dl>

        <div class="pt-8 flex flex-wrap justify-between items-center gap-4">
          <button
            type="button"
            onClick={() => onNavigate({ view: 'index' })}
            class="font-mono text-xs tracking-widest uppercase text-muted hover:text-ink transition-colors py-1"
          >
            &larr; Back to Index
          </button>
          <button
            type="button"
            onClick={() =>
              onNavigate({ view: 'article', articleId: nextArticle.id })
            }
            class="font-mono text-xs tracking-widest uppercase text-ink hover:opacity-70 transition-opacity py-1"
          >
            {article.nextLabel} &rarr;
          </button>
        </div>
      </div>
    </article>
  );
}
