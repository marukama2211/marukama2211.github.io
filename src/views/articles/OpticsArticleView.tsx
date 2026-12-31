import type { Article } from '../../data/articles';
import type { RouteState } from '../../lib/router';
import { GeometricArtwork } from '../../components/art/GeometricArtwork';

interface ArticleDetailProps {
  readonly article: Article;
  readonly nextArticle: Article;
  readonly onNavigate: (route: RouteState) => void;
}

export function OpticsArticleView({
  article,
  nextArticle,
  onNavigate,
}: ArticleDetailProps) {
  return (
    <article class="view-animate pb-32">
      {/* シネマティック・フルブリードヒーロー */}
      <div class="relative w-full h-[72vh] min-h-[520px] overflow-hidden bg-obsidian">
        <GeometricArtwork
          artId={article.heroArt}
          ariaLabel={`${article.title} — ${article.artTitle}`}
          className="w-full h-full cursor-pointer"
        />
        <div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/40 to-transparent" />
        <div class="pointer-events-none absolute bottom-0 left-0 right-0 max-w-7xl mx-auto px-6 md:px-12 pb-16">
          <div class="flex items-center gap-3 font-mono text-xs tracking-[0.2em] text-amber-400 uppercase mb-4">
            <span>MONOGRAPH {article.number}</span>
            <span aria-hidden="true">/</span>
            <span>{article.category}</span>
          </div>
          <h1 class="text-3xl sm:text-5xl md:text-6xl font-light tracking-tight text-white max-w-4xl leading-[1.15] mb-6">
            {article.title}
          </h1>
          <p class="text-neutral-200 text-base md:text-lg max-w-2xl font-light leading-relaxed tracking-[0.01em]">
            {article.subtitle}
          </p>
        </div>
      </div>

      {/* 高密度テクニカルスペックバー */}
      <div class="border-y border-neutral-800 bg-charcoal/60">
        <div class="max-w-7xl mx-auto px-6 md:px-12 py-8 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <div class="font-mono text-[10px] tracking-[0.2em] text-neutral-400 uppercase mb-1">
              Sensor Format
            </div>
            <div class="text-xl md:text-2xl font-light text-white font-mono tabular-nums">
              43.8 &times; 32.9
              <span class="text-xs text-neutral-400 ml-1">mm</span>
            </div>
          </div>
          <div>
            <div class="font-mono text-[10px] tracking-[0.2em] text-neutral-400 uppercase mb-1">
              Effective Resolution
            </div>
            <div class="text-xl md:text-2xl font-light text-white font-mono tabular-nums">
              102.0<span class="text-xs text-neutral-400 ml-1">MP BSI</span>
            </div>
          </div>
          <div>
            <div class="font-mono text-[10px] tracking-[0.2em] text-neutral-400 uppercase mb-1">
              Dynamic Range
            </div>
            <div class="text-xl md:text-2xl font-light text-amber-400 font-mono tabular-nums">
              15+<span class="text-xs text-neutral-400 ml-1">STOPS</span>
            </div>
          </div>
          <div>
            <div class="font-mono text-[10px] tracking-[0.2em] text-neutral-400 uppercase mb-1">
              Color Depth
            </div>
            <div class="text-xl md:text-2xl font-light text-white font-mono tabular-nums">
              16-BIT<span class="text-xs text-neutral-400 ml-1">RAW</span>
            </div>
          </div>
        </div>
      </div>

      {/* 2カラム構成：左にエンジニアノートと光学図解、右に本文 */}
      <div class="max-w-7xl mx-auto px-6 md:px-12 pt-20 grid grid-cols-1 lg:grid-cols-12 gap-16">
        <aside class="lg:col-span-4 space-y-10">
          <div class="p-6 border border-neutral-800 bg-charcoal/40 rounded-sm">
            <h3 class="font-mono text-xs tracking-[0.18em] text-amber-400 uppercase mb-4">
              Engineering Note
            </h3>
            <p class="text-xs text-neutral-300 leading-relaxed mb-4 tracking-[0.01em]">
              筐体全体を高純度アルミニウムの無垢材から5軸CNC加工で削り出すことで、フランジバック精度を&plusmn;0.005mm以内に抑制。気温差による焦点移動を物理レベルで封じ込めています。
            </p>
            <div class="font-mono text-[11px] text-neutral-400 border-t border-neutral-800 pt-3">
              CHASSIS: A6061-T6 ANODIZED MATTE BLACK
            </div>
          </div>

          {/* 光学構成SVGダイアグラム */}
          <div class="p-6 border border-neutral-800 bg-charcoal/40 rounded-sm">
            <div class="font-mono text-[10px] tracking-[0.2em] text-neutral-400 uppercase mb-4">
              Optical Element Cross-Section
            </div>
            <svg
              viewBox="0 0 320 140"
              role="img"
              aria-label="Optical element cross-section showing multi-element lens group aligned to the medium-format sensor plane"
              class="w-full h-auto stroke-amber-400/80 fill-none"
              stroke-width="1.2"
            >
              <line
                x1="10"
                y1="70"
                x2="310"
                y2="70"
                stroke="#404040"
                stroke-dasharray="4 4"
              />
              <path
                d="M 50 25 Q 75 70 50 115 Q 35 70 50 25 Z"
                fill="rgba(251,191,36,0.08)"
              />
              <path
                d="M 95 30 Q 110 70 95 110 L 112 110 Q 102 70 112 30 Z"
                fill="rgba(255,255,255,0.06)"
                stroke="#a3a3a3"
              />
              <path
                d="M 155 35 Q 175 70 155 105 Q 145 70 155 35 Z"
                fill="rgba(251,191,36,0.12)"
              />
              <path
                d="M 210 28 L 225 28 Q 212 70 225 112 L 210 112 Q 200 70 210 28 Z"
                stroke="#a3a3a3"
              />
              <rect
                x="275"
                y="32"
                width="6"
                height="76"
                fill="#f59e0b"
                stroke="none"
              />
              <text
                x="255"
                y="128"
                fill="#a3a3a3"
                stroke="none"
                font-size="9"
                font-family="monospace"
              >
                SENSOR
              </text>
            </svg>
          </div>
        </aside>

        <div class="lg:col-span-8 space-y-10 text-neutral-300 leading-[1.95] text-base md:text-lg font-light tracking-[0.01em]">
          <h2 class="text-2xl font-normal text-white tracking-wide">
            1. 階調の連続性という美学
          </h2>
          <p>
            解像度の向上は、単なるピクセル数の増加を意味しません。真の価値は、ハイライトが白飛びする寸前の微細なグラデーションと、漆黒のシャドウ部に潜む空気の密度を、いかに破綻なく記録できるかにあります。
          </p>
          <p>
            16ビットの色深度は、約65,536段階の階調表現を可能にします。夕暮れの空が群青から深い黒へと溶け込む数分間の変化や、金属表面に反射する鈍い光沢のニュアンスが、デジタル特有の硬さを失い、まるで銀塩フィルムのような有機的な奥行きを帯び始めます。
          </p>

          <figure class="my-12">
            <div class="overflow-hidden rounded-sm border border-neutral-800 aspect-[16/10] bg-charcoal">
              <GeometricArtwork
                artId={article.secondaryArt ?? 'optics-leaf-shutter'}
                className="w-full h-full"
              />
            </div>
            <figcaption class="mt-3 font-mono text-xs text-neutral-400 flex flex-wrap justify-between gap-2">
              <span>FIG 02. LEAF SHUTTER MECHANISM &amp; APERTURE BLADES</span>
              <span class="tabular-nums">1/4000s FLASH SYNC</span>
            </figcaption>
          </figure>

          <h2 class="text-2xl font-normal text-white tracking-wide">
            2. 思考を妨げない物理ダイヤルの復権
          </h2>
          <p>
            撮影者がファインダーを覗き込んだ瞬間、カメラの存在は意識から消えなければなりません。階層化されたタッチメニューを排除し、シャッタースピード、絞り、ISO感度をそれぞれ独立したローレット加工のアルミダイヤルに割り当てました。指先に伝わる明確なクリック感が、視覚に頼らない確実な操作を約束します。
          </p>

          {/* 記事末尾ナビゲーション */}
          <div class="pt-16 mt-16 border-t border-neutral-800 flex flex-wrap justify-between items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate({ view: 'index' })}
              class="font-mono text-xs tracking-widest uppercase text-neutral-400 hover:text-white transition-colors py-1"
            >
              &larr; Back to Index
            </button>
            <button
              type="button"
              onClick={() =>
                onNavigate({ view: 'article', articleId: nextArticle.id })
              }
              class="font-mono text-xs tracking-widest uppercase text-amber-400 hover:text-amber-300 transition-colors py-1"
            >
              {article.nextLabel} &rarr;
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
