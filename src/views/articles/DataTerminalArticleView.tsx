import { useState } from 'preact/hooks';
import type { Article, TelemetryRegionId } from '../../data/articles';
import { getTelemetryRegion } from '../../lib/catalog';
import type { RouteState } from '../../lib/router';
import { GeometricArtwork } from '../../components/art/GeometricArtwork';

interface ArticleDetailProps {
  readonly article: Article;
  readonly nextArticle: Article;
  readonly onNavigate: (route: RouteState) => void;
}

export function DataTerminalArticleView({
  article,
  nextArticle,
  onNavigate,
}: ArticleDetailProps) {
  const [regionId, setRegionId] = useState<TelemetryRegionId>('tokyo');
  const [selectedIndex, setSelectedIndex] = useState<number>(3);

  const region = getTelemetryRegion(regionId);
  const activePoint = region.points[selectedIndex] ?? region.points[0];

  const regionBtnClass = (id: TelemetryRegionId) =>
    [
      'px-3.5 py-1.5 rounded-sm transition-colors duration-200 whitespace-nowrap shrink-0',
      regionId === id
        ? 'bg-neutral-950 text-white'
        : 'bg-white border border-neutral-300 text-neutral-700 hover:bg-neutral-100',
    ].join(' ');

  return (
    <article class="view-animate max-w-7xl mx-auto px-6 md:px-12 pt-14 pb-32">
      {/* ニュース・データヘッダー */}
      <div class="border-b-4 border-neutral-950 pb-8 mb-10">
        <div class="flex items-center gap-3 font-mono text-xs font-semibold text-blue-700 uppercase tracking-wider mb-3">
          <span>{article.category}</span>
          <span aria-hidden="true" class="text-neutral-400">
            /
          </span>
          <span class="text-neutral-600 tabular-nums">{article.year}</span>
          <span aria-hidden="true" class="text-neutral-400">
            /
          </span>
          <span class="text-neutral-600 tabular-nums">{article.readTime}</span>
        </div>
        <h1 class="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-neutral-950 leading-[1.15] max-w-4xl mb-5">
          {article.title}
        </h1>
        <p class="text-base md:text-lg text-neutral-600 max-w-3xl leading-relaxed">
          {article.subtitle}
        </p>
      </div>

      {/* インタラクティブ・テレメトリーダッシュボード */}
      <section
        aria-labelledby="telemetry-heading"
        class="bg-neutral-50 border border-neutral-200 p-6 md:p-8 rounded-sm mb-14"
      >
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h2
              id="telemetry-heading"
              class="font-mono text-xs font-bold uppercase tracking-wider text-neutral-900"
            >
              GRID LOAD &amp; COMPUTE ROUTING TELEMETRY (24H)
            </h2>
            <p class="text-xs text-neutral-600 mt-1">
              スポット電力価格の変動に応じた計算クラスターの動的シフト実績
            </p>
          </div>
          <div
            role="group"
            aria-label="Select grid telemetry region"
            class="flex items-center gap-2 font-mono text-xs"
          >
            <button
              type="button"
              aria-pressed={regionId === 'tokyo'}
              onClick={() => setRegionId('tokyo')}
              class={regionBtnClass('tokyo')}
            >
              TOKYO-EAST
            </button>
            <button
              type="button"
              aria-pressed={regionId === 'hokkaido'}
              onClick={() => setRegionId('hokkaido')}
              class={regionBtnClass('hokkaido')}
            >
              HOKKAIDO-NORTH
            </button>
          </div>
        </div>

        {/* KPI メトリクスカード */}
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div class="bg-white p-4 border border-neutral-200">
            <div class="font-mono text-[11px] text-neutral-600 uppercase">
              Power Usage Effectiveness
            </div>
            <div
              data-testid="metric-pue"
              class="font-mono tabular-nums text-2xl font-bold text-neutral-950 mt-1"
            >
              {region.pue}
            </div>
            <div class="font-mono tabular-nums text-[11px] text-emerald-700 mt-1">
              {region.pueDelta}
            </div>
          </div>
          <div class="bg-white p-4 border border-neutral-200">
            <div class="font-mono text-[11px] text-neutral-600 uppercase">
              Renewable Ratio
            </div>
            <div
              data-testid="metric-renew"
              class="font-mono tabular-nums text-2xl font-bold text-blue-700 mt-1"
            >
              {region.renewableRatio}
            </div>
            <div class="font-mono text-[11px] text-neutral-600 mt-1">
              {region.renewableNote}
            </div>
          </div>
          <div class="bg-white p-4 border border-neutral-200">
            <div class="font-mono text-[11px] text-neutral-600 uppercase">
              Peak Curtailment
            </div>
            <div
              data-testid="metric-curtail"
              class="font-mono tabular-nums text-2xl font-bold text-neutral-950 mt-1"
            >
              {region.peakCurtailment}
            </div>
            <div class="font-mono tabular-nums text-[11px] text-neutral-600 mt-1">
              {region.curtailNote}
            </div>
          </div>
          <div class="bg-white p-4 border border-neutral-200">
            <div class="font-mono text-[11px] text-neutral-600 uppercase">
              Spot Cost Reduction
            </div>
            <div
              data-testid="metric-cost"
              class="font-mono tabular-nums text-2xl font-bold text-emerald-700 mt-1"
            >
              {region.spotCostReduction}
            </div>
            <div class="font-mono text-[11px] text-neutral-600 mt-1">
              {region.costNote}
            </div>
          </div>
        </div>

        {/* SVG チャート */}
        <div class="bg-white p-4 border border-neutral-200">
          <div class="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-neutral-100 font-mono text-[11px] text-neutral-600">
            <span>
              ACTIVE CLUSTER:{' '}
              <strong class="text-neutral-950">{region.label}</strong>
            </span>
            <span class="tabular-nums">
              SAMPLE {activePoint.time} &middot;{' '}
              <strong class="text-blue-700">{activePoint.loadMw} MW</strong>
            </span>
          </div>

          <svg
            viewBox="0 0 800 220"
            role="img"
            aria-label={`${region.label} 24-hour compute grid load chart`}
            class="w-full h-auto"
          >
            <line x1="40" y1="30" x2="780" y2="30" stroke="#f0f0f0" />
            <line x1="40" y1="67.5" x2="780" y2="67.5" stroke="#f0f0f0" />
            <line x1="40" y1="105" x2="780" y2="105" stroke="#f0f0f0" />
            <line x1="40" y1="142.5" x2="780" y2="142.5" stroke="#f0f0f0" />
            <line x1="40" y1="180" x2="780" y2="180" stroke="#d4d4d4" />

            <text
              x="4"
              y="34"
              font-size="10"
              font-family="monospace"
              fill="#525252"
            >
              100MW
            </text>
            <text
              x="10"
              y="71.5"
              font-size="10"
              font-family="monospace"
              fill="#525252"
            >
              75MW
            </text>
            <text
              x="10"
              y="109"
              font-size="10"
              font-family="monospace"
              fill="#525252"
            >
              50MW
            </text>
            <text
              x="10"
              y="146.5"
              font-size="10"
              font-family="monospace"
              fill="#525252"
            >
              25MW
            </text>
            <text
              x="16"
              y="184"
              font-size="10"
              font-family="monospace"
              fill="#525252"
            >
              0MW
            </text>

            <path d={region.areaPath} fill="rgba(37, 99, 235, 0.08)" />
            <path
              d={region.linePath}
              fill="none"
              stroke="#2563eb"
              stroke-width="2.5"
            />

            {/* アクティブガイド線とデータノード */}
            <line
              x1={activePoint.x}
              y1="30"
              x2={activePoint.x}
              y2="180"
              stroke="#93c5fd"
              stroke-dasharray="3 3"
            />
            {region.points.map((point, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <circle
                  key={point.time}
                  cx={point.x}
                  cy={point.y}
                  r={isSelected ? 5 : 3.5}
                  fill={isSelected ? '#1d4ed8' : '#ffffff'}
                  stroke="#2563eb"
                  stroke-width="2"
                  class="cursor-pointer"
                  onMouseEnter={() => setSelectedIndex(idx)}
                  onClick={() => setSelectedIndex(idx)}
                />
              );
            })}

            <text
              x="40"
              y="202"
              font-size="10"
              font-family="monospace"
              fill="#525252"
            >
              00:00
            </text>
            <text
              x="240"
              y="202"
              font-size="10"
              font-family="monospace"
              fill="#525252"
            >
              06:00
            </text>
            <text
              x="440"
              y="202"
              font-size="10"
              font-family="monospace"
              fill="#525252"
            >
              12:00
            </text>
            <text
              x="640"
              y="202"
              font-size="10"
              font-family="monospace"
              fill="#525252"
            >
              18:00
            </text>
            <text
              x="745"
              y="202"
              font-size="10"
              font-family="monospace"
              fill="#525252"
            >
              23:59
            </text>
          </svg>
        </div>
      </section>

      {/* 本文レポート */}
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div class="lg:col-span-8 space-y-6 text-neutral-800 leading-[1.85] text-base">
          <h2 class="text-xl font-bold text-neutral-950">
            計算負荷を「動かせる電力需要」として再定義する
          </h2>
          <p>
            大規模モデルの学習やバッチ推論ジョブは、ミリ秒単位の即時性が求められるインタラクティブ処理とは異なり、数時間単位の実行タイミング調整が可能です。我々はこの特性に着目し、電力卸売市場のスポット価格と再生可能エネルギーの出力予測を直接オーケストレーターに統合しました。
          </p>
          <p>
            日中、太陽光発電の出力余剰が発生するリージョンへ学習ジョブを自動的にマイグレーションし、夕方以降の電力逼迫時間帯にはチェックポイントを保存して計算密度を抑制します。これにより、系統全体の安定化に貢献しながら運用コストを劇的に圧縮しています。
          </p>
        </div>
        <figure class="lg:col-span-4">
          <div class="overflow-hidden rounded-sm border border-neutral-200 aspect-[4/3] bg-[#F8FAFC] mb-3">
            <GeometricArtwork
              artId={article.heroArt}
              className="w-full h-full"
            />
          </div>
          <figcaption class="font-mono text-xs text-neutral-600 leading-relaxed">
            液浸冷却ラックと高密度光インターコネクトの実装環境。
          </figcaption>
        </figure>
      </div>

      <div class="pt-12 mt-16 border-t border-neutral-200 flex flex-wrap justify-between items-center gap-4">
        <button
          type="button"
          onClick={() => onNavigate({ view: 'index' })}
          class="font-mono text-xs tracking-widest uppercase text-neutral-600 hover:text-neutral-950 transition-colors py-1"
        >
          &larr; Back to Index
        </button>
        <button
          type="button"
          onClick={() =>
            onNavigate({ view: 'article', articleId: nextArticle.id })
          }
          class="font-mono text-xs tracking-widest uppercase text-blue-700 hover:underline py-1"
        >
          {article.nextLabel} &rarr;
        </button>
      </div>
    </article>
  );
}
