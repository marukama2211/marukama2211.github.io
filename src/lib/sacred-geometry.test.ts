import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PHI,
  clampNormalized,
  computeApertureBlades,
  computeHarmonicRipples,
  computePerspectiveGrid,
  projectDualPolyhedron,
} from './sacred-geometry';

test('PHI equals the golden ratio within machine precision', () => {
  assert.ok(Math.abs(PHI - 1.61803398875) < 1e-9);
});

test('clampNormalized clamps values to [-1, 1] and handles non-finite input', () => {
  assert.equal(clampNormalized(2.5), 1);
  assert.equal(clampNormalized(-4), -1);
  assert.equal(clampNormalized(0.42), 0.42);
  assert.equal(clampNormalized(Number.NaN), 0);
});

test('computeApertureBlades creates closed gapless SVG paths with chiaroscuro shading', () => {
  const blades = computeApertureBlades(500, 300, 220, 72, 12, 15);
  assert.equal(blades.length, 12);
  for (const blade of blades) {
    assert.ok(blade.path.startsWith('M '));
    assert.ok(blade.path.endsWith('Z'));
    assert.ok(blade.highlightPath.startsWith('M '));
    assert.ok(blade.shade >= 0 && blade.shade <= 1);
  }
});

test('computePerspectiveGrid produces monotonically receding Alberti horizontals', () => {
  const grid = computePerspectiveGrid(1200, 720, 600, 420, 12, 10);
  assert.equal(grid.horizontals.length, 10);
  assert.equal(grid.orthogonals.length, 13);

  for (let i = 1; i < grid.horizontals.length; i++) {
    assert.ok(
      grid.horizontals[i].y < grid.horizontals[i - 1].y,
      'Deeper horizontals must recede upward toward the horizon',
    );
    assert.ok(grid.horizontals[i].y > grid.vanishY);
  }
});

test('projectDualPolyhedron projects depth-sorted faces, edges, and vertices within bounds', () => {
  const projected = projectDualPolyhedron(0.615, 0.785, 400, 306, 122);
  assert.equal(projected.faces.length, 8);
  assert.equal(projected.edges.length, 30);
  assert.equal(projected.vertices.length, 14);

  for (let i = 1; i < projected.faces.length; i++) {
    assert.ok(projected.faces[i].depth >= projected.faces[i - 1].depth);
  }
  for (let i = 1; i < projected.edges.length; i++) {
    assert.ok(projected.edges[i].depth >= projected.edges[i - 1].depth);
  }
  for (const v of projected.vertices) {
    assert.ok(v.y > 40 && v.y < 560, `Vertex y=${v.y} must stay framed with museum margin`);
  }
});

test('computeHarmonicRipples increases radii monotonically with decaying opacity', () => {
  const rings = computeHarmonicRipples(12, 18, 320);
  assert.equal(rings.length, 12);
  for (let i = 1; i < rings.length; i++) {
    assert.ok(rings[i].r > rings[i - 1].r);
    assert.ok(rings[i].opacity <= rings[i - 1].opacity);
  }
});
