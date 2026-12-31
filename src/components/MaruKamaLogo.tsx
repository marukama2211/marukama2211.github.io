import {
  LOGO_METRICS,
  MARUKAMA_GLYPHS,
  SUSTAIN_BEAM_PATH,
  SUSTAIN_MARK,
} from '../lib/marukama-logo';

interface MaruKamaLogoProps {
  readonly className?: string;
}

/**
 * Original pure-monochrome vector logo for "MaruKama" (pronounced "MaruKāma"):
 * Subtle forward-italic (-10 deg) bespoke Swiss-Japanese geometric wordmark
 * built from circular "Maru" bowls, a high-waisted architectural 'M', a
 * kigumi-joined detached-chevron 'K', and a bespoke non-font "Maru-Chōon"
 * sustain mark (circular Maru onset node + kigumi joinery gap + subtly
 * aero-beveled sustain beam) aligned above the first 'a' of "Kama" so it reads
 * naturally as "マルカーマ" with kinetic poise.
 */
export function MaruKamaLogo({
  className = 'h-[22px] sm:h-[25px] w-auto',
}: MaruKamaLogoProps) {
  const { viewBoxWidth, viewBoxHeight, wordOriginX, baselineY, slantDeg } =
    LOGO_METRICS;
  const wordTransform = `translate(${wordOriginX}, ${baselineY}) skewX(${slantDeg}) translate(0, ${-baselineY})`;

  return (
    <svg
      viewBox={`0 0 ${viewBoxWidth} ${viewBoxHeight}`}
      class={`block overflow-visible select-none ${className}`}
      role="img"
      aria-label="MaruKama"
      data-brand-logo="marukama"
    >
      <g transform={wordTransform} fill="currentColor">
        {/* Subtle Forward-Italic Bespoke Geometric Wordmark ("MaruKama") */}
        {MARUKAMA_GLYPHS.map((glyph) => (
          <path
            key={glyph.id}
            d={glyph.path}
            transform={`translate(${glyph.x}, 0)`}
            fill-rule="evenodd"
          />
        ))}

        {/* Bespoke Non-Font "Maru-Chōon" Sustain Mark (● ━) above "a" in "Kama" */}
        <circle
          cx={SUSTAIN_MARK.dotCx}
          cy={SUSTAIN_MARK.dotCy}
          r={SUSTAIN_MARK.dotRadius}
        />
        <path
          d={SUSTAIN_BEAM_PATH}
          class="transition-transform duration-200 ease-out group-hover:translate-x-[1.5px]"
        />
      </g>
    </svg>
  );
}
