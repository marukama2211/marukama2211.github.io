import { useId, useState } from 'preact/hooks';
import {
  PHI,
  clampNormalized,
  computeHarmonicRipples,
} from '../../lib/sacred-geometry';

interface CraftAcousticHarmonyArtProps {
  readonly className?: string;
}

const HARMONIC_INTERVALS = [
  { name: 'OCTAVE 2:1', spread: 196, rings: 15 },
  { name: 'FIFTH 3:2', spread: 256, rings: 17 },
  { name: 'GOLDEN φ', spread: 304, rings: 19 },
] as const;

/**
 * Plate V — "Musica Universalis — Golden Acoustic Resonance"
 * Sublime Palladian wave-interference study on brushed SUS304 & warm alabaster,
 * revealing live harmonic moiré resonance directly across the luminous center.
 */
export function CraftAcousticHarmonyArt({
  className = 'w-full h-full',
}: CraftAcousticHarmonyArtProps) {
  const uid = useId();
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [intervalIdx, setIntervalIdx] = useState(0);

  const interval = HARMONIC_INTERVALS[intervalIdx];
  const width = 1600;
  const height = 900;
  const cx = width / 2;
  const cy = height / 2;

  const leftCx = cx - interval.spread + pointer.x * 36;
  const leftCy = cy + pointer.y * 22;

  const rightCx = cx + interval.spread - pointer.x * 64;
  const rightCy = cy - pointer.y * 38;

  const primaryRings = computeHarmonicRipples(interval.rings, 22, 620, 0);
  const secondaryRings = computeHarmonicRipples(interval.rings, 22, 620, 0.28);

  const pavilionR = Math.round(height / (PHI * 2.12)); // ~262
  const innerR = Math.round(pavilionR / PHI); // ~162

  const handlePointerMove = (e: PointerEvent) => {
    const el = e.currentTarget as HTMLElement | null;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setPointer({
      x: clampNormalized(((e.clientX - rect.left) / rect.width) * 2 - 1),
      y: clampNormalized(((e.clientY - rect.top) / rect.height) * 2 - 1),
    });
  };

  return (
    <div
      class={`relative overflow-hidden select-none bg-[#F4F3EF] cursor-pointer ${className}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setPointer({ x: 0, y: 0 })}
      onClick={() => setIntervalIdx((prev) => (prev + 1) % HARMONIC_INTERVALS.length)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setIntervalIdx((prev) => (prev + 1) % HARMONIC_INTERVALS.length);
        }
      }}
      role="button"
      tabIndex={0}
      aria-label={`Musica Universalis acoustic wave interference artwork set to ${interval.name}. Move pointer to shift resonance or activate to change harmonic interval.`}
      data-art-id="craft-acoustic-harmony"
      data-interval={interval.name}
    >
      <svg
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="xMidYMid slice"
        role="presentation"
        class="w-full h-full block"
      >
        <defs>
          <radialGradient id={`${uid}-alabaster`} cx="50%" cy="50%" r="70%">
            <stop offset="0%" stop-color="#FCFBF9" />
            <stop offset="56%" stop-color="#F2F1EC" />
            <stop offset="100%" stop-color="#E5E3DC" />
          </radialGradient>

          <linearGradient id={`${uid}-steel-band`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#D4D4D8" stop-opacity="0" />
            <stop offset="18%" stop-color="#E4E4E7" stop-opacity="0.72" />
            <stop offset="50%" stop-color="#FAFAFA" stop-opacity="0.88" />
            <stop offset="82%" stop-color="#D4D4D8" stop-opacity="0.72" />
            <stop offset="100%" stop-color="#D4D4D8" stop-opacity="0" />
          </linearGradient>

          <linearGradient id={`${uid}-steel-ring`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.95" />
            <stop offset="45%" stop-color="#A1A1AA" stop-opacity="0.85" />
            <stop offset="100%" stop-color="#27272A" stop-opacity="0.75" />
          </linearGradient>

          <pattern
            id={`${uid}-hairline-brush`}
            width="12"
            height="5"
            patternUnits="userSpaceOnUse"
          >
            <line x1="0" y1="2.5" x2="12" y2="2.5" stroke="#18181B" stroke-opacity="0.032" stroke-width="0.6" />
          </pattern>
        </defs>

        {/* Serene alabaster & brushed hairline field */}
        <rect width={width} height={height} fill={`url(#${uid}-alabaster)`} />
        <rect width={width} height={height} fill={`url(#${uid}-hairline-brush)`} />

        {/* Subtle brushed stainless horizontal acoustic datum band */}
        <rect
          x="72"
          y={cy - 18}
          width={width - 144}
          height="36"
          fill={`url(#${uid}-steel-band)`}
        />

        {/* Palladian architectural proportion border & axes */}
        <g stroke="#18181B" stroke-opacity="0.1" stroke-width="0.9" fill="none">
          <rect x="64" y="54" width={width - 128} height={height - 108} />
          <line x1="64" y1={cy} x2={width - 64} y2={cy} />
          <line x1={cx} y1="54" x2={cx} y2={height - 54} />
          {/* Golden section vertical harmonic divisions */}
          <line x1={Math.round(width / PHI)} y1="54" x2={Math.round(width / PHI)} y2={height - 54} stroke-dasharray="3 7" />
          <line x1={Math.round(width - width / PHI)} y1="54" x2={Math.round(width - width / PHI)} y2={height - 54} stroke-dasharray="3 7" />
        </g>

        {/* Live dual-source moiré acoustic interference rings (unobstructed!) */}
        <g fill="none">
          {primaryRings.map((ring, idx) => (
            <circle
              key={`l-${idx}`}
              cx={leftCx}
              cy={leftCy}
              r={ring.r}
              stroke="#18181B"
              stroke-opacity={ring.opacity * 0.85}
              stroke-width={ring.strokeWidth}
            />
          ))}
          {secondaryRings.map((ring, idx) => (
            <circle
              key={`r-${idx}`}
              cx={rightCx}
              cy={rightCy}
              r={ring.r}
              stroke="#52525B"
              stroke-opacity={ring.opacity * 0.82}
              stroke-width={ring.strokeWidth}
            />
          ))}
        </g>

        {/* Sculptural brushed-SUS304 Palladian acoustic sanctuary rings */}
        <g fill="none">
          <circle
            cx={cx}
            cy={cy}
            r={pavilionR}
            stroke={`url(#${uid}-steel-ring)`}
            stroke-width="2.2"
          />
          <circle
            cx={cx}
            cy={cy}
            r={innerR}
            stroke="#18181B"
            stroke-opacity="0.34"
            stroke-width="1"
          />
          {/* Inscribed golden-ratio Chladni standing-wave diamond */}
          <polygon
            points={`${cx},${cy - innerR} ${cx + innerR},${cy} ${cx},${cy + innerR} ${cx - innerR},${cy}`}
            stroke="#18181B"
            stroke-opacity="0.24"
            stroke-width="0.95"
          />
          {/* Twin brushed stainless tuning stelae flanking the harmonic nodes */}
          <line
            x1={cx - 424}
            y1={cy - 170}
            x2={cx - 424}
            y2={cy + 170}
            stroke="#18181B"
            stroke-opacity="0.45"
            stroke-width="1.6"
          />
          <line
            x1={cx + 424}
            y1={cy - 170}
            x2={cx + 424}
            y2={cy + 170}
            stroke="#18181B"
            stroke-opacity="0.45"
            stroke-width="1.6"
          />
        </g>

        {/* Precision milled acoustic emitter nodes */}
        <g>
          <circle cx={leftCx} cy={leftCy} r="10" fill="#FAFAFA" stroke="#18181B" stroke-width="1.4" />
          <circle cx={leftCx} cy={leftCy} r="3.5" fill="#18181B" />

          <circle cx={rightCx} cy={rightCy} r="10" fill="#FAFAFA" stroke="#52525B" stroke-width="1.4" />
          <circle cx={rightCx} cy={rightCy} r="3.5" fill="#52525B" />

          {/* Central harmonic equilibrium medallion */}
          <circle cx={cx} cy={cy} r="5.5" fill="#18181B" />
          <circle cx={cx} cy={cy} r="14" fill="none" stroke="#18181B" stroke-opacity="0.35" stroke-width="0.9" />
        </g>

        {/* Quiet archival inscription */}
        <g font-family="monospace" font-size="11.5" letter-spacing="2.2" fill="#3F3F46">
          <text x="92" y="92">
            PLATE V · MUSICA UNIVERSALIS
          </text>
          <text x={width - 92} y="92" text-anchor="end">
            INTERVAL: {interval.name}
          </text>
        </g>
      </svg>
    </div>
  );
}
