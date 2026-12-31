import { useId, useState } from 'preact/hooks';
import {
  PHI,
  clampNormalized,
  computeApertureBlades,
} from '../../lib/sacred-geometry';

interface OpticsCameraObscuraArtProps {
  readonly className?: string;
  readonly interactive?: boolean;
  readonly ariaLabel?: string;
}

const APERTURE_STOPS = [
  { fStop: 'f/1.4', innerRatio: 0.43, rotation: 10, glowOpacity: 0.5 },
  { fStop: 'f/2.8', innerRatio: 0.32, rotation: 26, glowOpacity: 0.36 },
  { fStop: 'f/5.6', innerRatio: 0.22, rotation: 44, glowOpacity: 0.25 },
  { fStop: 'f/8.0', innerRatio: 0.14, rotation: 60, glowOpacity: 0.18 },
] as const;

/**
 * Plate I — "Camera Obscura & Chiaroscuro Aperture"
 * Inspired by Leonardo da Vinci's Codex optical studies & Caravaggio tenebrism.
 */
export function OpticsCameraObscuraArt({
  className = 'w-full h-full',
  interactive = true,
  ariaLabel = 'Interactive geometric optical aperture artwork',
}: OpticsCameraObscuraArtProps) {
  const uid = useId();
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [stopIndex, setStopIndex] = useState(0);

  const stop = APERTURE_STOPS[stopIndex];
  const width = 1600;
  const height = 900;
  const baseCx = Math.round(width / PHI); // ~989
  const baseCy = Math.round(height * 0.46); // 414

  const shiftX = pointer.x * 24;
  const shiftY = pointer.y * 16;
  const cx = baseCx + shiftX;
  const cy = baseCy + shiftY;

  const outerRadius = 282;
  const dynamicInner = outerRadius * (stop.innerRatio + pointer.x * 0.02);
  const rotation = stop.rotation + pointer.x * 14 + pointer.y * 6;
  const blades = computeApertureBlades(
    cx,
    cy,
    outerRadius,
    dynamicInner,
    12,
    rotation,
  );

  const ticks = Array.from({ length: 72 }, (_, i) => {
    const angle = (i * 5 * Math.PI) / 180;
    const isMajor = i % 6 === 0;
    const r0 = 330;
    const r1 = isMajor ? 348 : 339;
    return {
      x1: cx + Math.cos(angle) * r0,
      y1: cy + Math.sin(angle) * r0,
      x2: cx + Math.cos(angle) * r1,
      y2: cy + Math.sin(angle) * r1,
      major: isMajor,
    };
  });

  const handlePointerMove = (e: PointerEvent) => {
    const target = e.currentTarget as HTMLElement | null;
    if (!target) return;
    const rect = target.getBoundingClientRect();
    setPointer({
      x: clampNormalized(((e.clientX - rect.left) / rect.width) * 2 - 1),
      y: clampNormalized(((e.clientY - rect.top) / rect.height) * 2 - 1),
    });
  };

  const cycleStop = () => {
    if (!interactive) return;
    setStopIndex((prev) => (prev + 1) % APERTURE_STOPS.length);
  };

  return (
    <div
      class={`relative overflow-hidden select-none bg-[#08080A] ${className}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setPointer({ x: 0, y: 0 })}
      onClick={interactive ? cycleStop : undefined}
      onKeyDown={
        interactive
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                cycleStop();
              }
            }
          : undefined
      }
      role={interactive ? 'button' : undefined}
      tabIndex={interactive ? 0 : undefined}
      aria-label={
        interactive
          ? `${ariaLabel}. Current aperture ${stop.fStop}. Activate to adjust iris.`
          : undefined
      }
      data-art-id="optics-camera-obscura"
      data-aperture={stop.fStop}
    >
      <svg
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="xMidYMid slice"
        role={interactive ? 'presentation' : 'img'}
        aria-label={interactive ? undefined : ariaLabel}
        class="w-full h-full block"
      >
        <defs>
          <radialGradient
            id={`${uid}-bg`}
            cx={`${((cx / width) * 100).toFixed(1)}%`}
            cy={`${((cy / height) * 100).toFixed(1)}%`}
            r="72%"
          >
            <stop offset="0%" stop-color="#281E12" />
            <stop offset="32%" stop-color="#121110" />
            <stop offset="72%" stop-color="#09090B" />
            <stop offset="100%" stop-color="#050506" />
          </radialGradient>

          <radialGradient id={`${uid}-core`} cx="45%" cy="42%" r="55%">
            <stop offset="0%" stop-color="#FEF3C7" stop-opacity={stop.glowOpacity * 0.9} />
            <stop offset="36%" stop-color="#D97706" stop-opacity={stop.glowOpacity * 0.55} />
            <stop offset="74%" stop-color="#78350F" stop-opacity="0.22" />
            <stop offset="100%" stop-color="#09090B" stop-opacity="0.95" />
          </radialGradient>

          <linearGradient id={`${uid}-gold`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#F7DC88" stop-opacity="0.9" />
            <stop offset="50%" stop-color="#C89B3C" stop-opacity="0.6" />
            <stop offset="100%" stop-color="#6B4F1D" stop-opacity="0.28" />
          </linearGradient>

          <linearGradient id={`${uid}-caustic`} x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stop-color="#F59E0B" stop-opacity="0" />
            <stop offset="50%" stop-color="#FDE68A" stop-opacity="0.24" />
            <stop offset="100%" stop-color="#F59E0B" stop-opacity="0" />
          </linearGradient>
        </defs>

        {/* Chiaroscuro tenebrist ground */}
        <rect width={width} height={height} fill={`url(#${uid}-bg)`} />

        {/* Golden-ratio silverpoint architectural proportion grid */}
        <g stroke="#E5E5E5" stroke-opacity="0.065" stroke-width="0.9">
          <line x1={baseCx} y1="0" x2={baseCx} y2={height} />
          <line x1="0" y1={baseCy} x2={width} y2={baseCy} />
          <line x1={width - baseCx} y1="0" x2={width - baseCx} y2={height} />
          <rect
            x={cx - 386}
            y={cy - 386}
            width="772"
            height="772"
            fill="none"
            stroke-opacity="0.08"
          />
        </g>

        {/* Converging optical caustic rays */}
        <g stroke={`url(#${uid}-caustic)`} stroke-width="1.1">
          <line x1="0" y1={cy - 210 + shiftY * 0.4} x2={width} y2={cy + 135 - shiftY * 0.4} />
          <line x1="0" y1={cy + 200 - shiftY * 0.4} x2={width} y2={cy - 125 + shiftY * 0.4} />
          <line x1="0" y1={cy - 76} x2={width} y2={cy + 48} stroke-opacity="0.55" />
          <line x1="0" y1={cy + 80} x2={width} y2={cy - 44} stroke-opacity="0.55" />
        </g>

        {/* Renaissance astrolabe meridian rings & inscribed rotated square */}
        <g fill="none">
          <circle
            cx={cx - shiftX * 0.22}
            cy={cy - shiftY * 0.22}
            r="460"
            stroke="#D4AF37"
            stroke-opacity="0.14"
            stroke-width="0.8"
            stroke-dasharray="2 8"
          />
          <circle
            cx={cx}
            cy={cy}
            r="386"
            stroke={`url(#${uid}-gold)`}
            stroke-opacity="0.36"
            stroke-width="1.05"
          />
          <circle
            cx={cx}
            cy={cy}
            r="328"
            stroke="#E5E5E5"
            stroke-opacity="0.16"
            stroke-width="0.8"
          />
          <rect
            x={cx - 273}
            y={cy - 273}
            width="546"
            height="546"
            stroke="#D4AF37"
            stroke-opacity="0.16"
            stroke-width="0.85"
            transform={`rotate(${(45 + pointer.x * 4).toFixed(2)} ${cx} ${cy})`}
          />
          {/* Subtle golden-ratio spiral quarter-arc framing */}
          <path
            d={`M ${cx - 386} ${cy} A 386 386 0 0 1 ${cx} ${cy - 386} A 238 238 0 0 1 ${cx + 238} ${cy - 148}`}
            stroke="#F5D076"
            stroke-opacity="0.22"
            stroke-width="0.9"
          />
        </g>

        {/* Graduated Vernier ticks & Roman astrolabe cardinal numerals */}
        <g>
          {ticks.map((t, idx) => (
            <line
              key={idx}
              x1={t.x1}
              y1={t.y1}
              x2={t.x2}
              y2={t.y2}
              stroke={t.major ? '#E8C468' : '#A3A3A3'}
              stroke-opacity={t.major ? 0.56 : 0.2}
              stroke-width={t.major ? 1.15 : 0.7}
            />
          ))}
        </g>
        <g
          fill="#E5C068"
          fill-opacity="0.52"
          font-family="serif"
          font-size="11"
          letter-spacing="1.5"
          text-anchor="middle"
        >
          <text x={cx} y={cy - 360}>XII</text>
          <text x={cx + 368} y={cy + 4}>III</text>
          <text x={cx} y={cy + 370}>VI</text>
          <text x={cx - 368} y={cy + 4}>IX</text>
        </g>

        {/* Luminous sfumato lens core behind the iris */}
        <circle cx={cx} cy={cy} r={dynamicInner + 18} fill={`url(#${uid}-core)`} />

        {/* Tightly interlocked 12-blade chiaroscuro iris (zero gaps) */}
        <g>
          {blades.map((blade) => {
            const tone = Math.round(14 + blade.shade * 18);
            const warmR = Math.round(tone * 1.12);
            const warmG = Math.round(tone * 1.03);
            const warmB = Math.round(tone * 0.94);
            return (
              <g key={blade.index}>
                <path
                  d={blade.path}
                  fill={`rgb(${warmR}, ${warmG}, ${warmB})`}
                  stroke="#3B3328"
                  stroke-width="0.9"
                />
                <path
                  d={blade.highlightPath}
                  stroke="#F5D076"
                  stroke-opacity={0.28 + blade.shade * 0.42}
                  stroke-width="1"
                />
              </g>
            );
          })}
        </g>

        {/* Outer bevel ring sealing the blade perimeter cleanly */}
        <circle
          cx={cx}
          cy={cy}
          r={outerRadius}
          fill="none"
          stroke={`url(#${uid}-gold)`}
          stroke-width="1.5"
        />

        {/* Inner optical crystal reflection rings */}
        <g fill="none">
          <circle
            cx={cx}
            cy={cy}
            r={dynamicInner}
            stroke="#F7DC88"
            stroke-opacity="0.82"
            stroke-width="1.35"
          />
          <circle
            cx={cx + shiftX * 0.3}
            cy={cy + shiftY * 0.3}
            r={Math.max(12, dynamicInner * 0.618)}
            stroke="#FDE68A"
            stroke-opacity="0.34"
            stroke-width="0.9"
          />
          <circle
            cx={cx - shiftX * 0.16}
            cy={cy - shiftY * 0.16}
            r={Math.max(5, dynamicInner * 0.22)}
            fill="#FEF3C7"
            fill-opacity="0.28"
          />
        </g>

        {/* Quiet archival plate mark */}
        <g
          fill="#D4AF37"
          fill-opacity="0.62"
          font-family="monospace"
          font-size="11"
          letter-spacing="2.2"
        >
          <text x={width - 72} y="64" text-anchor="end">
            PLATE I · {stop.fStop.toUpperCase()}
          </text>
          <text
            x={width - 72}
            y="82"
            text-anchor="end"
            fill="#A3A3A3"
            fill-opacity="0.48"
            font-size="9.5"
          >
            PHI 1.618 · CAMERA OBSCURA
          </text>
        </g>
      </svg>
    </div>
  );
}
