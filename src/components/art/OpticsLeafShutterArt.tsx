import { useId, useState } from 'preact/hooks';
import {
  PHI,
  clampNormalized,
  computeApertureBlades,
} from '../../lib/sacred-geometry';

interface OpticsLeafShutterArtProps {
  readonly className?: string;
}

/**
 * Plate II — "Vitruvian Leaf Shutter Study (De Divina Proportione)"
 * Interlocked 8-blade brass & obsidian leaf shutter inscribed within a
 * Vitruvian circle-and-square golden proportion frame.
 */
export function OpticsLeafShutterArt({
  className = 'w-full h-full',
}: OpticsLeafShutterArtProps) {
  const uid = useId();
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [closedShutter, setClosedShutter] = useState(false);

  const width = 1200;
  const height = 750;
  const cx = width / 2;
  const cy = height / 2;

  const outerRadius = 232;
  const innerRadius = closedShutter
    ? 18
    : 92 + pointer.x * 18 - Math.abs(pointer.y) * 8;
  const rotation = (closedShutter ? 54 : 18) + pointer.x * 14 + pointer.y * 6;

  const blades = computeApertureBlades(
    cx,
    cy,
    outerRadius,
    innerRadius,
    8,
    rotation,
  );

  const degreeTicks = Array.from({ length: 48 }, (_, i) => {
    const rad = ((i * 7.5 + pointer.x * 5) * Math.PI) / 180;
    const isCardinal = i % 6 === 0;
    const r0 = 264;
    const r1 = isCardinal ? 284 : 273;
    return {
      x1: cx + Math.cos(rad) * r0,
      y1: cy + Math.sin(rad) * r0,
      x2: cx + Math.cos(rad) * r1,
      y2: cy + Math.sin(rad) * r1,
      cardinal: isCardinal,
    };
  });

  const goldenHalfW = Math.round(290 * (PHI / 1.15));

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
      class={`relative overflow-hidden select-none bg-[#0E0E10] cursor-pointer ${className}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setPointer({ x: 0, y: 0 })}
      onClick={() => setClosedShutter((prev) => !prev)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setClosedShutter((prev) => !prev);
        }
      }}
      role="button"
      tabIndex={0}
      aria-pressed={closedShutter}
      aria-label="Vitruvian Leaf Shutter mechanical study. Activate to actuate shutter blades."
      data-art-id="optics-leaf-shutter"
    >
      <svg
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="xMidYMid slice"
        role="presentation"
        class="w-full h-full block"
      >
        <defs>
          <radialGradient id={`${uid}-plate-bg`} cx="50%" cy="48%" r="65%">
            <stop offset="0%" stop-color="#221C14" />
            <stop offset="58%" stop-color="#111113" />
            <stop offset="100%" stop-color="#08080A" />
          </radialGradient>

          <radialGradient id={`${uid}-center-glow`} cx="45%" cy="45%" r="55%">
            <stop
              offset="0%"
              stop-color="#FEF3C7"
              stop-opacity={closedShutter ? 0.16 : 0.48}
            />
            <stop offset="55%" stop-color="#B45309" stop-opacity="0.22" />
            <stop offset="100%" stop-color="#09090B" stop-opacity="0.9" />
          </radialGradient>

          <linearGradient id={`${uid}-ring-gold`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#F7DC88" stop-opacity="0.82" />
            <stop offset="50%" stop-color="#C89B3C" stop-opacity="0.52" />
            <stop offset="100%" stop-color="#6B4F1D" stop-opacity="0.24" />
          </linearGradient>
        </defs>

        <rect width={width} height={height} fill={`url(#${uid}-plate-bg)`} />

        {/* Vitruvian square & golden rectangle framing */}
        <g fill="none" stroke="#E5C068" stroke-opacity="0.2" stroke-width="0.9">
          <rect
            x={cx - goldenHalfW}
            y={cy - 290}
            width={goldenHalfW * 2}
            height="580"
            stroke-opacity="0.12"
          />
          <rect x={cx - 290} y={cy - 290} width="580" height="580" />
          <line x1={cx - goldenHalfW} y1={cy} x2={cx + goldenHalfW} y2={cy} stroke-dasharray="3 6" />
          <line x1={cx} y1="36" x2={cx} y2={height - 36} stroke-dasharray="3 6" />
          <path d={`M ${cx - 436} ${cy - 220} Q ${cx - 332} ${cy} ${cx - 436} ${cy + 220}`} />
          <path d={`M ${cx + 436} ${cy - 220} Q ${cx + 332} ${cy} ${cx + 436} ${cy + 220}`} />
        </g>

        {/* Outer concentric rings */}
        <g fill="none">
          <circle cx={cx} cy={cy} r="290" stroke={`url(#${uid}-ring-gold)`} stroke-width="1.2" />
          <circle cx={cx} cy={cy} r="254" stroke="#A3A3A3" stroke-opacity="0.24" stroke-width="0.85" />
        </g>

        {/* Vernier graduation ring */}
        <g>
          {degreeTicks.map((t, idx) => (
            <line
              key={idx}
              x1={t.x1}
              y1={t.y1}
              x2={t.x2}
              y2={t.y2}
              stroke={t.cardinal ? '#F5D076' : '#A3A3A3'}
              stroke-opacity={t.cardinal ? 0.68 : 0.25}
              stroke-width={t.cardinal ? 1.25 : 0.7}
            />
          ))}
        </g>

        {/* Optical core glow */}
        <circle cx={cx} cy={cy} r={innerRadius + 16} fill={`url(#${uid}-center-glow)`} />

        {/* Tightly interlocked 8-blade leaf shutter */}
        <g>
          {blades.map((b) => {
            const tone = Math.round(18 + b.shade * 22);
            return (
              <g key={b.index}>
                <path
                  d={b.path}
                  fill={`rgb(${Math.round(tone * 1.1)}, ${Math.round(tone * 1.02)}, ${Math.round(tone * 0.92)})`}
                  stroke="#4A4032"
                  stroke-width="1"
                />
                <path
                  d={b.highlightPath}
                  stroke="#F7DC88"
                  stroke-opacity={0.35 + b.shade * 0.45}
                  stroke-width="1.1"
                />
              </g>
            );
          })}
        </g>

        {/* Outer & inner crisp gold aperture rims */}
        <circle
          cx={cx}
          cy={cy}
          r={outerRadius}
          fill="none"
          stroke={`url(#${uid}-ring-gold)`}
          stroke-width="1.4"
        />
        <circle
          cx={cx}
          cy={cy}
          r={innerRadius}
          fill="none"
          stroke="#F7DC88"
          stroke-opacity="0.88"
          stroke-width="1.4"
        />

        {/* Archival inscription */}
        <g font-family="monospace" font-size="11" letter-spacing="2">
          <text x="52" y="54" fill="#D4AF37" fill-opacity="0.68">
            PLATE II · LEAF SHUTTER
          </text>
          <text x={width - 52} y="54" text-anchor="end" fill="#A3A3A3" fill-opacity="0.62">
            {closedShutter
              ? 'STATE: ACTUATED (1/4000s)'
              : 'STATE: OPEN · CLICK TO ACTUATE'}
          </text>
        </g>
      </svg>
    </div>
  );
}
