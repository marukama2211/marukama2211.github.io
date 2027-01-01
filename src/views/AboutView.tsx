import type { RouteState } from '../lib/router';

interface AboutViewProps {
  readonly onNavigate: (route: RouteState) => void;
}

export function AboutView({ onNavigate }: AboutViewProps) {
  return (
    <div class="view-animate max-w-4xl mx-auto px-6 md:px-12 pt-20 pb-32">
      <p class="font-mono text-xs tracking-[0.2em] text-muted uppercase mb-6">
        Editorial Philosophy
      </p>
      <h1 class="text-3xl md:text-4xl font-light tracking-tight leading-snug mb-12 text-ink">
        静かな入口と、
        <br />
        深い没入のためのアーキテクチャ。
      </h1>
      <div class="space-y-8 text-sm md:text-base text-muted leading-[2.0] border-t border-hairline pt-10">
        <p>
          現代のデジタルメディアは、過剰なバナー、自動再生動画、絶え間ない通知によって読者の思考を分断しています。MaruKamaは、その対極にある「静謐な読書と鑑賞の体験」を追求しています。
        </p>
        <p>
          トップページと一覧ページでは装飾を極限まで削ぎ落とし、目的の記録へ迷いなく辿り着ける明快な動線を確保。一方で、個別の論考やモノグラフを開いた瞬間には、その主題に最もふさわしいタイポグラフィ・色彩・データ構造へと空間全体が切り替わります。
        </p>
        <p>
          当アーカイブは広告掲載や営利目的のトラッキングを一切行わず、すべての論考と図版を無償で公開する非営利の独立デジタル・パブリッシャーとして運営しています。
        </p>
      </div>
      <div class="pt-12 mt-12 border-t border-hairline">
        <button
          type="button"
          onClick={() => onNavigate({ view: 'index' })}
          class="font-mono text-xs tracking-[0.18em] uppercase text-ink hover:opacity-70 transition-opacity"
        >
          Browse Archive Index &rarr;
        </button>
      </div>
    </div>
  );
}
