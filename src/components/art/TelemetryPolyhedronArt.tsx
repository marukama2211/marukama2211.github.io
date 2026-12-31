import { useId, useState } from 'preact/hooks';
import {
  clampNormalized,
  projectDualPolyhedron,
} from '../../lib/sacred-geometry';

interface TelemetryPolyhedronArtProps {
  readonly className?: string;
}

const RESONANCE_MODES = [
  { label: 'EQUILIBRIUM', baseRx: 0.44, baseRy: 0.62, scale: 118 },
  { label: 'ISOMETRIC', baseRx: 0.615, baseRy: 0.785, scale: 122 },
  { label: 'MERIDIAN', baseRx: 0.24, baseRy: 1.18, scale: 116 },
] as const;

/**
 * Plate IV — "Harmonia Mundi — Isometric Polyhedral Lattice"
 * Inspired by Leonardo da Vinci's woodcuts for Luca Pacioli's De Divina
 * Proportione (1509), with luminous faceted Venetian lapis planes and
 * armillary meridian rings cleanly framed with generous museum margin.
 */
export function TelemetryPolyhedronArt({
  className = 'w-full h-full',
}: TelemetryPolyhedronArtProps) {
  const uid = useId();
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [modeIndex, setModeIndex] = useState(0);

  const mode = RESONANCE_MODES[modeIndex];
  const width = 800;
  const height = 600;
  const cx = width / 2;
  const cy = height / 2 + 8;

  const rotX = mode.baseRx + pointer.y * 0.48;
  const rotY = mode.baseRy + pointer.x * 0.75;
  const poly = projectDualPolyhedron(rotX, rotY, cx, cy, mode.scale);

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
      class={`relative overflow-hidden select-none bg-[#F8FAFC] cursor-pointer ${className}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setPointer({ x: 0, y: 0 })}
      onClick={() => setModeIndex((prev) => (prev + 1) % RESONANCE_MODES.length)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setModeIndex((prev) => (prev + 1) % RESONANCE_MODES.length);
        }
      }}
      role="button"
      tabIndex={0}
      aria-label={`Harmonia Mundi polyhedral lattice study in ${mode.label} projection. Move pointer to rotate or activate to switch projection.`}
      data-art-id="telemetry-polyhedron"
      data-projection={mode.label}
    >
      <svg
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="xMidYMid slice"
        role="presentation"
        class="w-full h-full block"
      >
        <defs>
          <radialGradient id={`${uid}-lapis-halo`} cx="50%" cy="50%" r="52%">
            <stop offset="0%" stop-color="#DBEAFE" stop-opacity="0.82" />
            <stop offset="52%" stop-color="#EFF6FF" stop-opacity="0.38" />
            <stop offset="100%" stop-color="#F8FAFC" stop-opacity="0" />
          </radialGradient>

          <pattern
            id={`${uid}-draft-grid`}
            width="40"
            height="40"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 40 0 L 0 0 0 40"
              fill="none"
              stroke="#CBD5E1"
              stroke-opacity="0.36"
              stroke-width="0.75"
            />
          </pattern>
        </defs>

        {/* Crisp drafting ground */}
        <rect width={width} height={height} fill="#F8FAFC" />
        <rect width={width} height={height} fill={`url(#${uid}-draft-grid)`} />
        <rect width={width} height={height} fill={`url(#${uid}-lapis-halo)`} />

        {/* Engraved Renaissance folio margin frame */}
        <rect
          x="22"
          y="20"
          width={width - 44}
          height={height - 40}
          fill="none"
          stroke="#CBD5E1"
          stroke-width="0.9"
        />

        {/* Celestial armillary sphere meridian circles */}
        <g fill="none">
          <circle
            cx={cx}
            cy={cy}
            r="214"
            stroke="#94A3B8"
            stroke-opacity="0.46"
            stroke-width="0.9"
            stroke-dasharray="3 6"
          />
          <ellipse
            cx={cx}
            cy={cy}
            rx="214"
            ry="66"
            stroke="#2563EB"
            stroke-opacity="0.18"
            stroke-width="0.95"
            transform={`rotate(${(-18 + pointer.x * 8).toFixed(1)} ${cx} ${cy})`}
          />
          <ellipse
            cx={cx}
            cy={cy}
            rx="214"
            ry="66"
            stroke="#0F172A"
            stroke-opacity="0.12"
            stroke-width="0.85"
            transform={`rotate(${(68 + pointer.y * 8).toFixed(1)} ${cx} ${cy})`}
          />
          <ellipse
            cx={cx}
            cy={cy + 168}
            rx="156"
            ry="24"
            stroke="#2563EB"
            stroke-opacity="0.22"
            stroke-width="0.9"
          />
          <line
            x1={cx}
            y1="44"
            x2={cx}
            y2={height - 40}
            stroke="#94A3B8"
            stroke-opacity="0.28"
            stroke-width="0.8"
          />
          <line
            x1="44"
            y1={cy}
            x2={width - 44}
            y2={cy}
            stroke="#94A3B8"
            stroke-opacity="0.28"
            stroke-width="0.8"
          />
        </g>

        {/* Translucent faceted Venetian lapis crystal faces (Pacioli / Leonardo study) */}
        <g>
          {poly.faces.map((face, idx) => (
            <polygon
              key={`f-${idx}`}
              points={face.points}
              fill={`rgba(37, 99, 235, ${(0.06 + face.shade * 0.14).toFixed(3)})`}
              stroke="none"
            />
          ))}
        </g>

        {/* Depth-sorted 3D Platonic compound edges */}
        <g stroke-linecap="round">
          {poly.edges.map((edge, idx) => {
            const clampedDepth = Math.max(0.15, Math.min(1, edge.depth));
            if (edge.group === 'inner') {
              return (
                <line
                  key={idx}
                  x1={edge.x1}
                  y1={edge.y1}
                  x2={edge.x2}
                  y2={edge.y2}
                  stroke="#1D4ED8"
                  stroke-opacity={0.42 + clampedDepth * 0.56}
                  stroke-width={1.1 + clampedDepth * 1.1}
                />
              );
            }
            if (edge.group === 'bridge') {
              return (
                <line
                  key={idx}
                  x1={edge.x1}
                  y1={edge.y1}
                  x2={edge.x2}
                  y2={edge.y2}
                  stroke="#2563EB"
                  stroke-opacity={0.14 + clampedDepth * 0.24}
                  stroke-width="0.8"
                  stroke-dasharray="3 4"
                />
              );
            }
            return (
              <line
                key={idx}
                x1={edge.x1}
                y1={edge.y1}
                x2={edge.x2}
                y2={edge.y2}
                stroke="#0F172A"
                stroke-opacity={0.24 + clampedDepth * 0.66}
                stroke-width={0.9 + clampedDepth * 0.9}
              />
            );
          })}
        </g>

        {/* Depth-sorted vertices */}
        <g>
          {poly.vertices.map((v, idx) => {
            const clampedDepth = Math.max(0.2, Math.min(1, v.depth));
            const isInner = v.group === 'inner';
            return (
              <circle
                key={idx}
                cx={v.x}
                cy={v.y}
                r={isInner ? 3.2 + clampedDepth * 1.6 : 2.3 + clampedDepth * 1.2}
                fill={isInner ? '#1D4ED8' : '#FFFFFF'}
                stroke={isInner ? '#FFFFFF' : '#0F172A'}
                stroke-width="1.35"
                opacity={0.45 + clampedDepth * 0.55}
              />
            );
          })}
        </g>

        {/* Quiet archival drafting header */}
        <g font-family="monospace" font-size="11" letter-spacing="1.8">
          <text x="38" y="46" fill="#334155">
            PLATE IV · HARMONIA MUNDI
          </text>
          <text x={width - 38} y="46" text-anchor="end" fill="#1D4ED8">
            {mode.label}
          </text>
        </g>
      </svg>
    </div>
  );
}
