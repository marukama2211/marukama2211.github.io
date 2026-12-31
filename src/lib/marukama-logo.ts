/**
 * Independent brand identity specification for "MaruKama" (pronounced "MaruKāma" / マルカーマ):
 *   - Subtle forward italic (-10 deg) bespoke Swiss-Japanese kinetic wordmark (zero external fonts)
 *   - Pure circular single-story 'a', circular 'u' & 'm' bowls embodying "Maru" (circle)
 *   - High-waisted architectural 'M' and kigumi-joined detached-chevron 'K' embodying "Kama"
 *   - Bespoke non-font "Maru-Chōon" sustain mark (● ━) over the first 'a' of "Kama":
 *     a geometric circular onset node (Maru), separated by a kigumi negative-space
 *     joint matching capital 'K', extending into a subtly aero-beveled horizontal
 *     sustain beam anchored to the right stem of 'a' — guiding the reading as
 *     "マルカーマ" with restrained motorsport-grade forward poise.
 *   - 100% single-ink monochrome (currentColor) — crisp at every size down to 16px.
 */

export interface LogoGlyph {
  readonly id: string;
  readonly char: string;
  readonly x: number;
  readonly width: number;
  readonly topY: number;
  readonly bottomY: number;
  readonly isCapital: boolean;
  readonly path: string;
}

export interface LogoMetrics {
  readonly viewBoxWidth: number;
  readonly viewBoxHeight: number;
  readonly wordOriginX: number;
  readonly capY: number;
  readonly xHeightY: number;
  readonly baselineY: number;
  readonly slantDeg: number;
  readonly totalWordWidth: number;
}

export const LOGO_METRICS: LogoMetrics = {
  viewBoxWidth: 304,
  viewBoxHeight: 64,
  wordOriginX: 3,
  capY: 12,
  xHeightY: 23,
  baselineY: 52,
  slantDeg: -10,
  totalWordWidth: 290,
};

// Upright high-waisted architectural capital 'M' (y: 12..52, width: 38)
const GLYPH_M =
  'M 0 52 L 0 12 L 6.4 12 L 19 36.6 L 31.6 12 L 38 12 L 38 52 L 32.6 52 L 32.6 22.0 L 21.3 44.5 L 16.7 44.5 L 5.4 22.0 L 5.4 52 Z';

// Pure circular single-story geometric 'a' (y: 22.5..52.5 overshoot, width: 27.5)
const GLYPH_A = [
  'M 22.1 23',
  'L 27.5 23',
  'L 27.5 52',
  'L 22.1 52',
  'L 22.1 47.7',
  'C 19.8 50.8 16.6 52.5 13.0 52.5',
  'C 5.3 52.5 0 46.2 0 37.5',
  'C 0 28.8 5.3 22.5 13.0 22.5',
  'C 16.6 22.5 19.8 24.2 22.1 27.3',
  'Z',
  // Circular inner counter cutout (evenodd)
  'M 13.6 27.5',
  'C 8.5 27.5 5.2 31.6 5.2 37.5',
  'C 5.2 43.4 8.5 47.5 13.6 47.5',
  'C 18.8 47.5 22.1 43.5 22.1 37.5',
  'C 22.1 31.5 18.8 27.5 13.6 27.5',
  'Z',
].join(' ');

// Minimal circular-shoulder upright 'r' (y: 23..52, width: 17)
const GLYPH_R =
  'M 0 52 L 0 23 L 5.4 23 L 5.4 28.2 C 7.2 24.3 10.6 22.6 14.8 22.6 L 17 22.6 L 17 27.8 L 14.2 27.8 C 8.6 27.8 5.4 31.2 5.4 37.4 L 5.4 52 Z';

// Circular-base upright 'u' (y: 23..52.5 overshoot, width: 26.5)
const GLYPH_U =
  'M 0 23 L 5.4 23 L 5.4 38.6 C 5.4 44.4 8.5 47.5 13.3 47.5 C 18.1 47.5 21.1 44.4 21.1 38.6 L 21.1 23 L 26.5 23 L 26.5 52 L 21.1 52 L 21.1 47.7 C 19.0 50.8 15.9 52.5 12.0 52.5 C 4.7 52.5 0 47.3 0 39.2 Z';

// Signature kigumi-joined capital 'K' (y: 12..52, width: 30)
const GLYPH_K = [
  'M 0 12 L 5.4 12 L 5.4 52 L 0 52 Z',
  'M 23.4 12 L 29.8 12 L 15.4 32 L 30.0 52 L 23.6 52 L 9.0 32 Z',
].join(' ');

// Rhythmic twin-arch upright 'm' with 3-stem optical thinning (5.0)
const GLYPH_M_LOWER = [
  'M 0 52',
  'L 0 23',
  'L 5.0 23',
  'L 5.0 27.2',
  'C 6.8 24.1 9.8 22.5 13.5 22.5',
  'C 17.5 22.5 20.4 24.4 21.8 27.7',
  'C 23.7 24.3 26.9 22.5 31.0 22.5',
  'C 37.8 22.5 42.0 27.2 42.0 34.8',
  'L 42.0 52',
  'L 37.0 52',
  'L 37.0 35.4',
  'C 37.0 30.1 34.2 27.4 29.8 27.4',
  'C 25.8 27.4 23.5 30.1 23.5 35.2',
  'L 23.5 52',
  'L 18.5 52',
  'L 18.5 35.4',
  'C 18.5 30.1 16.0 27.4 11.9 27.4',
  'C 7.8 27.4 5.0 30.1 5.0 35.4',
  'L 5.0 52',
  'Z',
].join(' ');

// Optically harmonized kerning table across "MaruKama"
export const MARUKAMA_GLYPHS: readonly LogoGlyph[] = [
  {
    id: 'glyph-0-M',
    char: 'M',
    x: 0,
    width: 38,
    topY: LOGO_METRICS.capY,
    bottomY: LOGO_METRICS.baselineY,
    isCapital: true,
    path: GLYPH_M,
  },
  {
    id: 'glyph-1-a',
    char: 'a',
    x: 46.5,
    width: 27.5,
    topY: LOGO_METRICS.xHeightY,
    bottomY: LOGO_METRICS.baselineY,
    isCapital: false,
    path: GLYPH_A,
  },
  {
    id: 'glyph-2-r',
    char: 'r',
    x: 82.5,
    width: 17,
    topY: LOGO_METRICS.xHeightY,
    bottomY: LOGO_METRICS.baselineY,
    isCapital: false,
    path: GLYPH_R,
  },
  {
    id: 'glyph-3-u',
    char: 'u',
    x: 103.5,
    width: 26.5,
    topY: LOGO_METRICS.xHeightY,
    bottomY: LOGO_METRICS.baselineY,
    isCapital: false,
    path: GLYPH_U,
  },
  {
    id: 'glyph-4-K',
    char: 'K',
    x: 140.5,
    width: 30,
    topY: LOGO_METRICS.capY,
    bottomY: LOGO_METRICS.baselineY,
    isCapital: true,
    path: GLYPH_K,
  },
  {
    id: 'glyph-5-a',
    char: 'a',
    x: 176,
    width: 27.5,
    topY: LOGO_METRICS.xHeightY,
    bottomY: LOGO_METRICS.baselineY,
    isCapital: false,
    path: GLYPH_A,
  },
  {
    id: 'glyph-6-m',
    char: 'm',
    x: 212,
    width: 42,
    topY: LOGO_METRICS.xHeightY,
    bottomY: LOGO_METRICS.baselineY,
    isCapital: false,
    path: GLYPH_M_LOWER,
  },
  {
    id: 'glyph-7-a',
    char: 'a',
    x: 262.5,
    width: 27.5,
    topY: LOGO_METRICS.xHeightY,
    bottomY: LOGO_METRICS.baselineY,
    isCapital: false,
    path: GLYPH_A,
  },
];

/**
 * Bespoke "Maru-Chōon" Sustain Mark (● ━) positioned directly above the first 'a'
 * of "Kama" (glyph-5-a, local x: 176..203.5):
 *   - Left circular origin node ("Maru"): cx = 180.8, cy = 14.8, r = 2.2 (x: 178.6..183.0)
 *   - Kigumi negative-space breath: 3.5px (echoing capital 'K' joinery gap)
 *   - Right aerodynamic sustain beam ("Chōonpu ー"): bottom right flush with 'a' stem (203.5),
 *     top right swept +2.0px forward for crisp motorsport-inspired poise
 */
export const SUSTAIN_MARK = {
  targetGlyphId: 'glyph-5-a',
  dotCx: 180.8,
  dotCy: 14.8,
  dotRadius: 2.2,
  gap: 3.5,
  beamX: 186.5,
  beamY: 13.0,
  beamWidth: 17.0,
  beamHeight: 3.6,
  aeroLeadPx: 2.0,
} as const;

export const SUSTAIN_BEAM_PATH = [
  `M ${SUSTAIN_MARK.beamX} ${SUSTAIN_MARK.beamY}`,
  `L ${SUSTAIN_MARK.beamX + SUSTAIN_MARK.beamWidth + SUSTAIN_MARK.aeroLeadPx} ${SUSTAIN_MARK.beamY}`,
  `L ${SUSTAIN_MARK.beamX + SUSTAIN_MARK.beamWidth} ${SUSTAIN_MARK.beamY + SUSTAIN_MARK.beamHeight}`,
  `L ${SUSTAIN_MARK.beamX} ${SUSTAIN_MARK.beamY + SUSTAIN_MARK.beamHeight}`,
  'Z',
].join(' ');

export function getLogoWordText(glyphs: readonly LogoGlyph[] = MARUKAMA_GLYPHS): string {
  return glyphs.map((g) => g.char).join('');
}
