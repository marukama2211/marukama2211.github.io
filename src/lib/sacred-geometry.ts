export const PHI = (1 + Math.sqrt(5)) / 2;

export interface Point2D {
  readonly x: number;
  readonly y: number;
}

export interface Point3D {
  readonly x: number;
  readonly y: number;
  readonly z: number;
}

export interface ApertureBlade {
  readonly index: number;
  readonly path: string;
  readonly highlightPath: string;
  readonly shade: number;
}

export interface PerspectiveGrid {
  readonly vanishX: number;
  readonly vanishY: number;
  readonly horizontals: readonly { readonly y: number; readonly opacity: number }[];
  readonly orthogonals: readonly {
    readonly x1: number;
    readonly y1: number;
    readonly x2: number;
    readonly y2: number;
    readonly opacity: number;
  }[];
}

export interface ProjectedEdge {
  readonly x1: number;
  readonly y1: number;
  readonly x2: number;
  readonly y2: number;
  readonly depth: number;
  readonly group: 'outer' | 'inner' | 'bridge';
}

export interface ProjectedFace {
  readonly points: string;
  readonly depth: number;
  readonly shade: number;
}

export interface ProjectedVertex {
  readonly x: number;
  readonly y: number;
  readonly depth: number;
  readonly group: 'outer' | 'inner';
}

export interface ProjectedPolyhedron {
  readonly faces: readonly ProjectedFace[];
  readonly edges: readonly ProjectedEdge[];
  readonly vertices: readonly ProjectedVertex[];
}

export interface HarmonicRing {
  readonly r: number;
  readonly opacity: number;
  readonly strokeWidth: number;
}

export function clampNormalized(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(-1, Math.min(1, value));
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

/**
 * Computes tightly interlocked, overlapping Renaissance astrolabe / optical
 * shutter blades with zero crescent gaps and smooth inner-circle tangency.
 */
export function computeApertureBlades(
  cx: number,
  cy: number,
  outerRadius: number,
  innerRadius: number,
  bladeCount: number,
  rotationDeg: number,
): readonly ApertureBlade[] {
  const blades: ApertureBlade[] = [];
  const step = (Math.PI * 2) / bladeCount;
  const baseRad = (rotationDeg * Math.PI) / 180;
  const safeInner = Math.max(8, Math.min(innerRadius, outerRadius * 0.78));

  // Tangent angle offset so each blade edge cleanly kisses the inner aperture circle
  const tangentLead = Math.acos(Math.min(0.98, safeInner / outerRadius)) * 0.72;

  for (let i = 0; i < bladeCount; i++) {
    const a0 = baseRad + i * step;
    const a1 = a0 + step * 1.42; // generous overlap eliminates any gap between adjacent blades
    const innerAngle0 = a0 + tangentLead;
    const innerAngle1 = a1 + tangentLead * 0.65;

    const pOuter0 = {
      x: round2(cx + Math.cos(a0) * outerRadius),
      y: round2(cy + Math.sin(a0) * outerRadius),
    };
    const pOuter1 = {
      x: round2(cx + Math.cos(a1) * outerRadius),
      y: round2(cy + Math.sin(a1) * outerRadius),
    };
    const pInner0 = {
      x: round2(cx + Math.cos(innerAngle0) * safeInner),
      y: round2(cy + Math.sin(innerAngle0) * safeInner),
    };
    const pInner1 = {
      x: round2(cx + Math.cos(innerAngle1) * safeInner),
      y: round2(cy + Math.sin(innerAngle1) * safeInner),
    };

    // Subtle directional chiaroscuro lighting from upper-left (-135 deg)
    const lightDelta = Math.cos(a0 + Math.PI * 0.75);
    const shade = round2(0.5 + lightDelta * 0.45);

    const path = [
      `M ${pOuter0.x} ${pOuter0.y}`,
      `A ${round2(outerRadius)} ${round2(outerRadius)} 0 0 1 ${pOuter1.x} ${pOuter1.y}`,
      `L ${pInner1.x} ${pInner1.y}`,
      `A ${round2(safeInner)} ${round2(safeInner)} 0 0 0 ${pInner0.x} ${pInner0.y}`,
      'Z',
    ].join(' ');

    const highlightPath = `M ${pOuter0.x} ${pOuter0.y} L ${pInner0.x} ${pInner0.y}`;

    blades.push({ index: i, path, highlightPath, shade });
  }

  return blades;
}

/**
 * Computes Leon Battista Alberti's costruzione legittima linear perspective
 * pavement with true projective foreshortening toward (vanishX, vanishY).
 */
export function computePerspectiveGrid(
  width: number,
  height: number,
  vanishX: number,
  vanishY: number,
  columns: number,
  depthRows: number,
): PerspectiveGrid {
  const horizontals: { y: number; opacity: number }[] = [];
  const floorHeight = Math.max(10, height - vanishY);

  for (let i = 1; i <= depthRows; i++) {
    const t = 1 / (1 + i * 0.56);
    const y = round2(vanishY + floorHeight * t);
    const opacity = round2(0.14 + t * 0.42);
    horizontals.push({ y, opacity });
  }

  const orthogonals: {
    x1: number;
    y1: number;
    x2: number;
    y2: number;
    opacity: number;
  }[] = [];

  const spread = width * 1.5;
  const startX = (width - spread) / 2;

  for (let c = 0; c <= columns; c++) {
    const baseX = startX + (spread * c) / columns;
    const distFromCenter = Math.abs(c / columns - 0.5) * 2;
    const opacity = round2(0.42 - distFromCenter * 0.2);
    orthogonals.push({
      x1: round2(vanishX),
      y1: round2(vanishY),
      x2: round2(baseX),
      y2: round2(height),
      opacity: Math.max(0.12, opacity),
    });
  }

  return {
    vanishX: round2(vanishX),
    vanishY: round2(vanishY),
    horizontals,
    orthogonals,
  };
}

const CUBE_VERTICES: readonly Point3D[] = [
  { x: -1, y: -1, z: -1 },
  { x: 1, y: -1, z: -1 },
  { x: 1, y: 1, z: -1 },
  { x: -1, y: 1, z: -1 },
  { x: -1, y: -1, z: 1 },
  { x: 1, y: -1, z: 1 },
  { x: 1, y: 1, z: 1 },
  { x: -1, y: 1, z: 1 },
];

const CUBE_EDGES: readonly [number, number][] = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 0],
  [4, 5],
  [5, 6],
  [6, 7],
  [7, 4],
  [0, 4],
  [1, 5],
  [2, 6],
  [3, 7],
];

const OCTA_SCALE = 1 / PHI + 0.34;
const OCTA_VERTICES: readonly Point3D[] = [
  { x: OCTA_SCALE, y: 0, z: 0 }, // 0: +X
  { x: -OCTA_SCALE, y: 0, z: 0 }, // 1: -X
  { x: 0, y: OCTA_SCALE, z: 0 }, // 2: +Y
  { x: 0, y: -OCTA_SCALE, z: 0 }, // 3: -Y
  { x: 0, y: 0, z: OCTA_SCALE }, // 4: +Z
  { x: 0, y: 0, z: -OCTA_SCALE }, // 5: -Z
];

const OCTA_EDGES: readonly [number, number][] = [
  [0, 2],
  [0, 3],
  [0, 4],
  [0, 5],
  [1, 2],
  [1, 3],
  [1, 4],
  [1, 5],
  [2, 4],
  [4, 3],
  [3, 5],
  [5, 2],
];

const OCTA_FACES: readonly [number, number, number][] = [
  [0, 3, 4],
  [0, 4, 2],
  [0, 2, 5],
  [0, 5, 3],
  [1, 4, 3],
  [1, 2, 4],
  [1, 5, 2],
  [1, 3, 5],
];

function rotatePoint3D(p: Point3D, rotX: number, rotY: number): Point3D {
  const cosY = Math.cos(rotY);
  const sinY = Math.sin(rotY);
  const x1 = p.x * cosY + p.z * sinY;
  const z1 = -p.x * sinY + p.z * cosY;

  const cosX = Math.cos(rotX);
  const sinX = Math.sin(rotX);
  const y2 = p.y * cosX - z1 * sinX;
  const z2 = p.y * sinX + z1 * cosX;

  return { x: x1, y: y2, z: z2 };
}

/**
 * Projects a Renaissance dual Platonic compound (hexahedron + inscribed luminous
 * faceted octahedron) with perspective foreshortening and depth-sorted faces.
 */
export function projectDualPolyhedron(
  rotX: number,
  rotY: number,
  cx: number,
  cy: number,
  scale: number,
): ProjectedPolyhedron {
  const cameraDist = 4.8;

  const projectPoint = (p: Point3D, group: 'outer' | 'inner') => {
    const r = rotatePoint3D(p, rotX, rotY);
    const factor = cameraDist / (cameraDist - r.z);
    return {
      rotated: r,
      vertex: {
        x: round2(cx + r.x * scale * factor),
        y: round2(cy + r.y * scale * factor),
        depth: round2((r.z + 1.8) / 3.6),
        group,
      },
    };
  };

  const outerProj = CUBE_VERTICES.map((v) => projectPoint(v, 'outer'));
  const innerProj = OCTA_VERTICES.map((v) => projectPoint(v, 'inner'));
  const outerVerts = outerProj.map((p) => p.vertex);
  const innerVerts = innerProj.map((p) => p.vertex);

  // Compute translucent depth-sorted triangular facets for the inner octahedron
  const faces: ProjectedFace[] = OCTA_FACES.map(([a, b, c]) => {
    const va = innerProj[a];
    const vb = innerProj[b];
    const vc = innerProj[c];
    const ux = vb.rotated.x - va.rotated.x;
    const uy = vb.rotated.y - va.rotated.y;
    const uz = vb.rotated.z - va.rotated.z;
    const wx = vc.rotated.x - va.rotated.x;
    const wy = vc.rotated.y - va.rotated.y;
    const wz = vc.rotated.z - va.rotated.z;
    const nx = uy * wz - uz * wy;
    const ny = uz * wx - ux * wz;
    const nz = ux * wy - uy * wx;
    const nLen = Math.hypot(nx, ny, nz) || 1;
    // Soft directional upper-left Renaissance studio light
    const light = Math.abs(
      (nx / nLen) * -0.45 + (ny / nLen) * -0.55 + (nz / nLen) * 0.7,
    );
    const depth = round2(
      (va.vertex.depth + vb.vertex.depth + vc.vertex.depth) / 3,
    );
    return {
      points: `${va.vertex.x},${va.vertex.y} ${vb.vertex.x},${vb.vertex.y} ${vc.vertex.x},${vc.vertex.y}`,
      depth,
      shade: round2(Math.min(1, Math.max(0.15, light))),
    };
  });
  faces.sort((a, b) => a.depth - b.depth);

  const edges: ProjectedEdge[] = [];

  for (const [a, b] of CUBE_EDGES) {
    const va = outerVerts[a];
    const vb = outerVerts[b];
    edges.push({
      x1: va.x,
      y1: va.y,
      x2: vb.x,
      y2: vb.y,
      depth: round2((va.depth + vb.depth) / 2),
      group: 'outer',
    });
  }

  for (const [a, b] of OCTA_EDGES) {
    const va = innerVerts[a];
    const vb = innerVerts[b];
    edges.push({
      x1: va.x,
      y1: va.y,
      x2: vb.x,
      y2: vb.y,
      depth: round2((va.depth + vb.depth) / 2),
      group: 'inner',
    });
  }

  const bridges: readonly [number, number][] = [
    [0, 5],
    [1, 3],
    [2, 6],
    [3, 0],
    [4, 7],
    [5, 1],
  ];
  for (const [oi, ci] of bridges) {
    const va = innerVerts[oi];
    const vb = outerVerts[ci];
    edges.push({
      x1: va.x,
      y1: va.y,
      x2: vb.x,
      y2: vb.y,
      depth: round2((va.depth + vb.depth) / 2),
      group: 'bridge',
    });
  }

  edges.sort((a, b) => a.depth - b.depth);
  const vertices = [...outerVerts, ...innerVerts].sort(
    (a, b) => a.depth - b.depth,
  );

  return { faces, edges, vertices };
}

/**
 * Generates golden-ratio acoustic wave rings with smooth harmonic falloff.
 */
export function computeHarmonicRipples(
  ringCount: number,
  minRadius: number,
  maxRadius: number,
  phaseOffset = 0,
): readonly HarmonicRing[] {
  const rings: HarmonicRing[] = [];
  const span = Math.max(10, maxRadius - minRadius);

  for (let i = 0; i < ringCount; i++) {
    const t = (i + phaseOffset) / Math.max(1, ringCount - 1);
    const eased = Math.pow(Math.max(0, Math.min(1, t)), 1.15);
    const r = round2(minRadius + eased * span);
    const opacity = round2(Math.max(0.08, (1 - eased * 0.78) * 0.58));
    const strokeWidth = round2(Math.max(0.6, 1.3 - eased * 0.65));
    rings.push({ r, opacity, strokeWidth });
  }

  return rings;
}
