import type { Article } from '../../data/articles';
import type { RouteState } from '../../lib/router';
import { GeometricArtwork } from '../../components/art/GeometricArtwork';

interface ArticleDetailProps {
  readonly article: Article;
  readonly nextArticle: Article;
  readonly onNavigate: (route: RouteState) => void;
}

export function MacroEssayArticleView({
  article,
  nextArticle,
  onNavigate,
}: ArticleDetailProps) {
  return (
    <article class="view-animate max-w-5xl mx-auto px-6 md:px-12 pt-16 pb-32">
      {/* エディトリアル・ヘッダー */}
      <header class="border-b-2 border-[#181818] pb-10 mb-12">
        <div class="flex flex-wrap items-center justify-between gap-4 font-mono text-xs tracking-[0.15em] text-[#5C5850] uppercase mb-6">
          <span>{article.category}</span>
          <span class="tabular-nums">
            PUBLISHED: {article.year} &bull; {article.readTime}
          </span>
        </div>
        <h1 class="font-serif text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.28] text-[#181818] mb-6">
          {article.title}
        </h1>
        <p class="font-serif text-lg md:text-xl text-[#4A4740] leading-relaxed">
          {article.subtitle}
        </p>
      </header>

      {/* 著者・要約メタカラム ＋ セリフ体本文 */}
      <div class="grid grid-cols-1 md:grid-cols-12 gap-12">
        <aside class="md:col-span-4 font-sans text-xs space-y-8 border-b md:border-b-0 md:border-r border-[#DCD7CD] pb-8 md:pb-0 md:pr-8">
          <div>
            <div class="font-mono uppercase tracking-widest text-[#5C5850] mb-2">
              Author
            </div>
            <div class="font-semibold text-sm text-[#181818]">
              KENJI TAKAHASHI
            </div>
            <div class="text-[#5C5850] mt-1 leading-relaxed">
              Senior Fellow in Global Political Economy &amp; Capital Markets.
            </div>
          </div>

          <div class="bg-[#ECE8DF] p-5 rounded-sm border border-[#DCD7CD]">
            <div class="font-mono uppercase tracking-widest text-[#8B2635] font-semibold mb-3">
              Key Takeaways
            </div>
            <ul class="space-y-3 text-[#2C2A26] leading-relaxed list-disc pl-4">
              <li>
                過去30年間の低インフレ・超低金利環境を前提としたサプライチェーン最適化の終焉。
              </li>
              <li>
                国家安全保障と産業政策の融合による「冗長性への投資」の本格化。
              </li>
              <li>
                実質金利の長期的な高止まりが迫る、企業の資本効率（ROIC）の厳格な再評価。
              </li>
            </ul>
          </div>
        </aside>

        <div class="md:col-span-8 font-serif text-[#1E1E1E] text-base md:text-[18px] leading-[2.05] space-y-8">
          <p class="first-letter:text-5xl first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:leading-none first-letter:text-[#8B2635]">
            過去30年間にわたり、世界経済は「効率性の最大化」という単一のアルゴリズムによって駆動されてきた。国境を越えた労働分業とジャストインタイムの物流網は、消費者に安価な財をもたらし、中央銀行には物価安定という果実を与えた。しかし、その均衡を支えていた地政学的・金融的前提は、いま根底から書き換えられつつある。
          </p>

          <blockquote class="border-y border-[#DCD7CD] py-6 my-10 italic text-xl text-[#2C2A26] leading-relaxed">
            「資本のコストがゼロに近づいた時代には、あらゆる将来キャッシュフローが正当化された。だが、金利が再び重力として機能し始めた今、戦略の曖昧さは許されない。」
          </blockquote>

          <h2 class="font-serif text-2xl font-bold text-[#181818] pt-4">
            効率性から戦略的自律性への転換
          </h2>
          <p>
            半導体、蓄電池、重要鉱物といった戦略物資において、市場メカニズムのみに委ねた最適配置は機能しなくなった。各国政府が巨額の補助金と税制優遇を通じて国内回帰（リショアリング）や友好国間連携（フレンドショアリング）を主導する動きは、一時的な保護主義ではなく、新たな産業構造の常態と見るべきである。
          </p>

          <figure class="my-10">
            <div class="overflow-hidden aspect-[16/10] bg-[#E9E4DA] border border-[#DCD7CD]">
              <GeometricArtwork
                artId={article.heroArt}
                className="w-full h-full"
              />
            </div>
            <figcaption class="font-sans text-xs text-[#5C5850] mt-2.5 leading-relaxed">
              都市の金融中枢とインフラ投資の再編。長期資本の向かう先はソフトウェアから物理的アセットへと回帰している。
            </figcaption>
          </figure>

          <p>
            この構造変化は、民間企業の財務戦略にも抜本的な修正を迫る。実質金利がプラス圏で定着する環境下では、負債によるレバレッジ拡大よりも、強固なバランスシートと価格転嫁力を持つ事業の価値が相対的に高まる。次の10年を制するのは、単なる規模の拡大ではなく、供給網のボトルネックを掌握する設計力に他ならない。
          </p>

          <div class="pt-12 mt-12 border-t border-[#DCD7CD] flex flex-wrap justify-between items-center gap-4 font-sans">
            <button
              type="button"
              onClick={() => onNavigate({ view: 'index' })}
              class="font-mono text-xs tracking-widest uppercase text-[#5C5850] hover:text-[#181818] transition-colors py-1"
            >
              &larr; Back to Index
            </button>
            <button
              type="button"
              onClick={() =>
                onNavigate({ view: 'article', articleId: nextArticle.id })
              }
              class="font-mono text-xs tracking-widest uppercase text-[#8B2635] hover:opacity-75 transition-opacity py-1"
            >
              {article.nextLabel} &rarr;
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
