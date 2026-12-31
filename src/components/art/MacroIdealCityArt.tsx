import { useId, useState } from 'preact/hooks';
import {
  clampNormalized,
  computePerspectiveGrid,
} from '../../lib/sacred-geometry';

interface MacroIdealCityArtProps {
  readonly className?: string;
}

/**
 * Plate III — "La Città Ideale — Costruzione Legittima"
 * Homage to the Urbino Ideal City panel (Piero della Francesca / Laurana) and
 * Alberti's De Pictura: recessed loggia colonnades, piano-nobile fenestration,
 * marble stylobate plinth, and interactive red-chalk sanguigna pentimento.
 */
export function MacroIdealCityArt({
  className = 'w-full h-full',
}: MacroIdealCityArtProps) {
  const uid = useId();
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [showPentimento, setShowPentimento] = useState(false);

  const width = 1200;
  const height = 750;
  const vanishX = width / 2 + pointer.x * 52;
  const vanishY = Math.round(height * 0.618) + pointer.y * 20;

  const grid = computePerspectiveGrid(width, height, vanishX, vanishY, 14, 11);
  const bayDepths = [0.06, 0.23, 0.39, 0.54, 0.67];
  const farT = 0.78;

  const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
  const floorHorizonY = vanishY + 6;
  const palazzoOuterBaseY = height - 8;
  const farBotY = lerp(palazzoOuterBaseY, floorHorizonY, farT);

  const renderPalazzoWing = (side: -1 | 1) => {
    const outerX = side === -1 ? 28 : width - 28;
    const roofTopY = 114;
    const baseY = palazzoOuterBaseY;
    const farX = lerp(outerX, vanishX, farT);
    const farTopY = lerp(roofTopY, vanishY - 34, farT);

    // Light falls from upper-left Tuscan sun: left facade luminous, right facade shaded
    const isSunlit = side === -1;
    const archVoidFill = isSunlit ? '#6E6354' : '#4C4337';
    const windowFill = isSunlit ? '#5D5346' : '#3F372D';

    return (
      <g>
        {/* Main palazzo masonry body */}
        <polygon
          points={`${outerX},${roofTopY} ${farX},${farTopY} ${farX},${farBotY} ${outerX},${baseY}`}
          fill={isSunlit ? `url(#${uid}-wall-l)` : `url(#${uid}-wall-r)`}
          stroke="#4A4237"
          stroke-opacity="0.52"
          stroke-width="1"
        />

        {/* Projecting top entablature & frieze band */}
        <polygon
          points={`${outerX},${roofTopY} ${farX},${farTopY} ${farX},${lerp(roofTopY + 34, vanishY - 26, farT)} ${outerX},${roofTopY + 34}`}
          fill={isSunlit ? '#CFC5B3' : '#B5A893'}
          stroke="#3E372E"
          stroke-opacity="0.45"
          stroke-width="0.9"
        />

        {/* Mid-story stringcourse cornice separating piano nobile and ground loggia */}
        <line
          x1={outerX}
          y1={lerp(roofTopY, baseY, 0.49)}
          x2={farX}
          y2={lerp(lerp(roofTopY, baseY, 0.49), vanishY - 8, farT)}
          stroke="#2E2821"
          stroke-opacity="0.55"
          stroke-width="1.35"
        />

        {/* Perspective bays: recessed dark loggia arches + piano nobile windows */}
        {bayDepths.map((t0, idx) => {
          const t1 = bayDepths[idx + 1] ?? farT;
          const pad = (t1 - t0) * 0.16;
          const a0 = t0 + pad;
          const a1 = t1 - pad;
          const aMid = (a0 + a1) / 2;

          const x0 = lerp(outerX, vanishX, a0);
          const x1 = lerp(outerX, vanishX, a1);
          const xMid = lerp(outerX, vanishX, aMid);

          const yBot0 = lerp(baseY, floorHorizonY, a0);
          const yBot1 = lerp(baseY, floorHorizonY, a1);
          const ySpring0 = lerp(lerp(roofTopY, baseY, 0.64), vanishY - 2, a0);
          const ySpring1 = lerp(lerp(roofTopY, baseY, 0.64), vanishY - 2, a1);
          const yCrown = lerp(lerp(roofTopY, baseY, 0.53), vanishY - 7, aMid);

          // Upper piano nobile window coordinates
          const wTop0 = lerp(lerp(roofTopY, baseY, 0.2), vanishY - 23, a0);
          const wTop1 = lerp(lerp(roofTopY, baseY, 0.2), vanishY - 23, a1);
          const wBot0 = lerp(lerp(roofTopY, baseY, 0.42), vanishY - 12, a0);
          const wBot1 = lerp(lerp(roofTopY, baseY, 0.42), vanishY - 12, a1);
          const pedApex = lerp(lerp(roofTopY, baseY, 0.14), vanishY - 26, aMid);

          // Column pier between bays
          const pierX = lerp(outerX, vanishX, t0);
          const pierTop = lerp(roofTopY + 34, vanishY - 26, t0);
          const pierBot = lerp(baseY, floorHorizonY, t0);

          return (
            <g key={`${side}-${idx}`}>
              {/* Ground-floor shadowy recessed loggia arch */}
              <path
                d={`M ${x0} ${yBot0} L ${x0} ${ySpring0} Q ${xMid} ${yCrown} ${x1} ${ySpring1} L ${x1} ${yBot1} Z`}
                fill={archVoidFill}
                fill-opacity={0.78 - t0 * 0.22}
                stroke="#2C261F"
                stroke-opacity="0.45"
                stroke-width="0.85"
              />
              {/* Upper piano-nobile classical window & triangular pediment */}
              <polygon
                points={`${x0},${wTop0} ${x1},${wTop1} ${x1},${wBot1} ${x0},${wBot0}`}
                fill={windowFill}
                fill-opacity={0.62 - t0 * 0.2}
                stroke="#3A332A"
                stroke-opacity="0.4"
                stroke-width="0.8"
              />
              <polyline
                points={`${x0},${wTop0} ${xMid},${pedApex} ${x1},${wTop1}`}
                fill="none"
                stroke="#3A332A"
                stroke-opacity={0.55 - t0 * 0.2}
                stroke-width="0.95"
              />
              {/* Classical pilaster division */}
              <line
                x1={pierX}
                y1={pierTop}
                x2={pierX}
                y2={pierBot}
                stroke="#3A332A"
                stroke-opacity={0.5 - t0 * 0.2}
                stroke-width={Math.max(0.75, 1.5 - t0)}
              />
            </g>
          );
        })}
      </g>
    );
  };

  // Ground the Baptistery stylobate solidly on the piazza plane aligned with the far palazzo corners
  const rotundaCenterX = lerp(width / 2, vanishX, farT);
  const rotundaW = 192;
  const rotundaH = 186;
  const rotundaX = rotundaCenterX - rotundaW / 2;
  const stylobateBottomY = farBotY - 2;
  const rotundaBaseY = stylobateBottomY - 19;
  const rotundaCorniceY = rotundaBaseY - rotundaH;
  const facetW = 32;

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
      class={`relative overflow-hidden select-none bg-[#EFEAE0] cursor-pointer ${className}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setPointer({ x: 0, y: 0 })}
      onClick={() => setShowPentimento((prev) => !prev)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setShowPentimento((prev) => !prev);
        }
      }}
      role="button"
      tabIndex={0}
      aria-pressed={showPentimento}
      aria-label="La Città Ideale linear perspective architectural study. Activate to toggle red-chalk pentimento construction lines."
      data-art-id="macro-ideal-city"
    >
      <svg
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="xMidYMid slice"
        role="presentation"
        class="w-full h-full block"
      >
        <defs>
          <linearGradient id={`${uid}-sky`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#D7CFC0" />
            <stop offset="50%" stop-color="#EAE3D5" />
            <stop offset="100%" stop-color="#F6F2E9" />
          </linearGradient>

          <linearGradient id={`${uid}-floor`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#E7DFD0" />
            <stop offset="100%" stop-color="#D0C5B0" />
          </linearGradient>

          <linearGradient id={`${uid}-wall-l`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#E4DCCB" />
            <stop offset="100%" stop-color="#EFE9DC" />
          </linearGradient>

          <linearGradient id={`${uid}-wall-r`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#CFC4B0" />
            <stop offset="100%" stop-color="#B9AC96" />
          </linearGradient>

          <linearGradient id={`${uid}-dome`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#F2ECE0" />
            <stop offset="52%" stop-color="#D8CEBC" />
            <stop offset="100%" stop-color="#B4A68E" />
          </linearGradient>
        </defs>

        {/* Umbrian fresco sky & sunlit travertine piazza */}
        <rect width={width} height={floorHorizonY} fill={`url(#${uid}-sky)`} />
        <rect
          x="0"
          y={floorHorizonY}
          width={width}
          height={height - floorHorizonY}
          fill={`url(#${uid}-floor)`}
        />

        {/* Soft luminous solar nimbus behind the dome */}
        <circle
          cx={rotundaCenterX}
          cy={rotundaCorniceY - 34}
          r="204"
          fill="#FAF7F0"
          fill-opacity="0.68"
        />

        {/* Subtle travertine pavement bands */}
        {grid.horizontals.map((h, i) => {
          const nextY = grid.horizontals[i + 1]?.y ?? floorHorizonY;
          if (i % 2 === 0) {
            return (
              <rect
                key={`band-${i}`}
                x="0"
                y={nextY}
                width={width}
                height={Math.max(1, h.y - nextY)}
                fill="#C7BA9F"
                fill-opacity="0.16"
              />
            );
          }
          return null;
        })}

        {/* Albertian marble piazza perspective grid */}
        <g stroke="#5C5346">
          {grid.orthogonals.map((line, i) => (
            <line
              key={`o-${i}`}
              x1={line.x1}
              y1={line.y1}
              x2={line.x2}
              y2={line.y2}
              stroke-opacity={line.opacity}
              stroke-width="0.85"
            />
          ))}
          {grid.horizontals.map((h, i) => (
            <line
              key={`h-${i}`}
              x1="0"
              y1={h.y}
              x2={width}
              y2={h.y}
              stroke-opacity={h.opacity}
              stroke-width="0.9"
            />
          ))}
        </g>

        {/* Distant marble horizon balustrade uniting left and right palazzi */}
        <rect
          x="140"
          y={vanishY - 12}
          width={width - 280}
          height="18"
          fill="#DFD6C5"
          stroke="#4A4237"
          stroke-opacity="0.4"
          stroke-width="0.85"
        />

        {/* Flanking Renaissance palazzi with recessed loggia arcades */}
        {renderPalazzoWing(-1)}
        {renderPalazzoWing(1)}

        {/* Ground cast shadow from Tuscan upper-left light across the piazza tiles */}
        <polygon
          points={`${rotundaX + rotundaW + 18},${stylobateBottomY} ${rotundaX + rotundaW + 78},${stylobateBottomY + 14} ${rotundaX + rotundaW + 32},${stylobateBottomY + 26} ${rotundaX + 24},${stylobateBottomY}`}
          fill="#5C5142"
          fill-opacity="0.22"
        />

        {/* Central Octagonal Baptistery Rotunda */}
        <g>
          {/* Brunelleschi dome & ribbed cupola */}
          <path
            d={`M ${rotundaCenterX - 66} ${rotundaCorniceY} Q ${rotundaCenterX - 64} ${rotundaCorniceY - 86} ${rotundaCenterX} ${rotundaCorniceY - 98} Q ${rotundaCenterX + 64} ${rotundaCorniceY - 86} ${rotundaCenterX + 66} ${rotundaCorniceY} Z`}
            fill={`url(#${uid}-dome)`}
            stroke="#3C352C"
            stroke-opacity="0.68"
            stroke-width="1.15"
          />
          <path
            d={`M ${rotundaCenterX - 32} ${rotundaCorniceY} Q ${rotundaCenterX - 30} ${rotundaCorniceY - 66} ${rotundaCenterX} ${rotundaCorniceY - 98}`}
            fill="none"
            stroke="#3C352C"
            stroke-opacity="0.35"
            stroke-width="0.9"
          />
          <path
            d={`M ${rotundaCenterX + 32} ${rotundaCorniceY} Q ${rotundaCenterX + 30} ${rotundaCorniceY - 66} ${rotundaCenterX} ${rotundaCorniceY - 98}`}
            fill="none"
            stroke="#3C352C"
            stroke-opacity="0.35"
            stroke-width="0.9"
          />
          {/* Lantern & gilded Venetian crimson finial */}
          <rect
            x={rotundaCenterX - 12}
            y={rotundaCorniceY - 122}
            width="24"
            height="24"
            fill="#EDE7DB"
            stroke="#3C352C"
            stroke-width="1"
          />
          <line
            x1={rotundaCenterX - 4}
            y1={rotundaCorniceY - 122}
            x2={rotundaCenterX - 4}
            y2={rotundaCorniceY - 98}
            stroke="#3C352C"
            stroke-opacity="0.45"
            stroke-width="0.8"
          />
          <line
            x1={rotundaCenterX + 4}
            y1={rotundaCorniceY - 122}
            x2={rotundaCenterX + 4}
            y2={rotundaCorniceY - 98}
            stroke="#3C352C"
            stroke-opacity="0.45"
            stroke-width="0.8"
          />
          <line
            x1={rotundaCenterX}
            y1={rotundaCorniceY - 122}
            x2={rotundaCenterX}
            y2={rotundaCorniceY - 146}
            stroke="#8B2635"
            stroke-width="1.5"
          />
          <circle cx={rotundaCenterX} cy={rotundaCorniceY - 146} r="3.2" fill="#8B2635" />

          {/* Octagonal rotunda drum (3 sunlit/shaded marble facets) */}
          <rect
            x={rotundaX + facetW}
            y={rotundaCorniceY}
            width={rotundaW - facetW * 2}
            height={rotundaH}
            fill="#F3EEE4"
            stroke="#3C352C"
            stroke-width="1.1"
          />
          <polygon
            points={`${rotundaX},${rotundaCorniceY + 9} ${rotundaX + facetW},${rotundaCorniceY} ${rotundaX + facetW},${rotundaBaseY} ${rotundaX},${rotundaBaseY - 4}`}
            fill="#E6DFCF"
            stroke="#3C352C"
            stroke-width="1"
          />
          <polygon
            points={`${rotundaX + rotundaW - facetW},${rotundaCorniceY} ${rotundaX + rotundaW},${rotundaCorniceY + 9} ${rotundaX + rotundaW},${rotundaBaseY - 4} ${rotundaX + rotundaW - facetW},${rotundaBaseY}`}
            fill="#C9BEA9"
            stroke="#3C352C"
            stroke-width="1"
          />

          {/* Upper drum Corinthian cornice & mid-level stringcourse */}
          <line
            x1={rotundaX - 7}
            y1={rotundaCorniceY}
            x2={rotundaX + rotundaW + 7}
            y2={rotundaCorniceY}
            stroke="#2B251E"
            stroke-width="2"
          />
          <line
            x1={rotundaX}
            y1={rotundaCorniceY + 80}
            x2={rotundaX + rotundaW}
            y2={rotundaCorniceY + 80}
            stroke="#3C352C"
            stroke-opacity="0.65"
            stroke-width="1.2"
          />

          {/* Upper drum oculus & twin blind lancets */}
          <circle
            cx={rotundaCenterX}
            cy={rotundaCorniceY + 40}
            r="12"
            fill="#3B342B"
            fill-opacity="0.72"
            stroke="#2B251E"
            stroke-width="1.05"
          />
          <path
            d={`M ${rotundaCenterX - 38} ${rotundaCorniceY + 68} L ${rotundaCenterX - 38} ${rotundaCorniceY + 33} A 7 7 0 0 1 ${rotundaCenterX - 24} ${rotundaCorniceY + 33} L ${rotundaCenterX - 24} ${rotundaCorniceY + 68}`}
            fill="#D8CEBC"
            stroke="#3C352C"
            stroke-width="0.9"
          />
          <path
            d={`M ${rotundaCenterX + 24} ${rotundaCorniceY + 68} L ${rotundaCenterX + 24} ${rotundaCorniceY + 33} A 7 7 0 0 1 ${rotundaCenterX + 38} ${rotundaCorniceY + 33} L ${rotundaCenterX + 38} ${rotundaCorniceY + 68}`}
            fill="#D8CEBC"
            stroke="#3C352C"
            stroke-width="0.9"
          />

          {/* Central triumphal arch portal (vanishing point rests within the doorway) */}
          <path
            d={`M ${rotundaCenterX - 18} ${rotundaBaseY} L ${rotundaCenterX - 18} ${rotundaBaseY - 58} A 18 18 0 0 1 ${rotundaCenterX + 18} ${rotundaBaseY - 58} L ${rotundaCenterX + 18} ${rotundaBaseY} Z`}
            fill="#2B251E"
            fill-opacity="0.9"
          />
          <path
            d={`M ${rotundaCenterX - 42} ${rotundaBaseY - 10} L ${rotundaCenterX - 42} ${rotundaBaseY - 48} A 8 8 0 0 1 ${rotundaCenterX - 26} ${rotundaBaseY - 48} L ${rotundaCenterX - 26} ${rotundaBaseY - 10}`}
            fill="#DDD5C5"
            stroke="#3C352C"
            stroke-width="0.95"
          />
          <path
            d={`M ${rotundaCenterX + 26} ${rotundaBaseY - 10} L ${rotundaCenterX + 26} ${rotundaBaseY - 48} A 8 8 0 0 1 ${rotundaCenterX + 42} ${rotundaBaseY - 48} L ${rotundaCenterX + 42} ${rotundaBaseY - 10}`}
            fill="#DDD5C5"
            stroke="#3C352C"
            stroke-width="0.95"
          />

          {/* Three-step marble stylobate plinth grounded cleanly inside the piazza */}
          <rect
            x={rotundaX - 6}
            y={rotundaBaseY}
            width={rotundaW + 12}
            height="6"
            fill="#EAE3D5"
            stroke="#3C352C"
            stroke-width="0.9"
          />
          <rect
            x={rotundaX - 12}
            y={rotundaBaseY + 6}
            width={rotundaW + 24}
            height="6"
            fill="#DDD4C2"
            stroke="#3C352C"
            stroke-width="0.9"
          />
          <rect
            x={rotundaX - 18}
            y={rotundaBaseY + 12}
            width={rotundaW + 36}
            height="7"
            fill="#CFC4B0"
            stroke="#3C352C"
            stroke-width="0.95"
          />
        </g>

        {/* Venetian crimson horizon thread */}
        <line
          x1="0"
          y1={vanishY}
          x2={width}
          y2={vanishY}
          stroke="#8B2635"
          stroke-opacity={showPentimento ? 0.65 : 0.2}
          stroke-width="1"
          stroke-dasharray={showPentimento ? '6 4' : 'none'}
        />

        {/* Sanguigna (red-chalk) Renaissance pentimento construction study */}
        {showPentimento && (
          <g stroke="#8B2635" stroke-opacity="0.6" fill="none" stroke-width="0.95">
            <line x1="0" y1="0" x2={vanishX} y2={vanishY} stroke-dasharray="5 5" />
            <line x1={width} y1="0" x2={vanishX} y2={vanishY} stroke-dasharray="5 5" />
            <line x1="0" y1={height} x2={vanishX} y2={vanishY} stroke-dasharray="5 5" />
            <line x1={width} y1={height} x2={vanishX} y2={vanishY} stroke-dasharray="5 5" />
            <circle cx={vanishX} cy={vanishY} r="146" stroke-dasharray="3 5" />
            <circle cx={vanishX} cy={vanishY} r="236" stroke-opacity="0.35" />
            <circle cx={vanishX} cy={vanishY} r="4.5" fill="#8B2635" />
          </g>
        )}

        {/* Archival plate inscription */}
        <g font-family="monospace" font-size="10.5" letter-spacing="2">
          <text x="36" y="42" fill="#5C5346" fill-opacity="0.86">
            PLATE III · LA CITTÀ IDEALE
          </text>
          <text x={width - 36} y="42" text-anchor="end" fill="#8B2635" fill-opacity="0.82">
            {showPentimento ? 'PENTIMENTO: VISIBLE' : 'CLICK: SANGUIGNA STUDY'}
          </text>
        </g>
      </svg>
    </div>
  );
}
