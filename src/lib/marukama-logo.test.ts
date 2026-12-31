import test from 'node:test';
import assert from 'node:assert/strict';
import {
  LOGO_METRICS,
  MARUKAMA_GLYPHS,
  SUSTAIN_BEAM_PATH,
  SUSTAIN_MARK,
  getLogoWordText,
} from './marukama-logo';

test('MaruKama wordmark spells exact CamelCase brand name with 8 custom subtle-italic glyphs', () => {
  assert.equal(getLogoWordText(), 'MaruKama');
  assert.equal(MARUKAMA_GLYPHS.length, 8);
  assert.equal(LOGO_METRICS.slantDeg, -10);
});

test('all glyphs advance monotonically without horizontal overlap and fit within viewBox after italic skew', () => {
  for (let i = 0; i < MARUKAMA_GLYPHS.length; i += 1) {
    const current = MARUKAMA_GLYPHS[i];
    assert.ok(current.width > 0);
    assert.ok(current.path.trim().startsWith('M '));
    assert.ok(current.path.trim().endsWith('Z'));

    if (i > 0) {
      const prev = MARUKAMA_GLYPHS[i - 1];
      const prevRight = prev.x + prev.width;
      assert.ok(
        current.x > prevRight,
        `Glyph ${current.char} (${current.x}) must sit right of ${prev.char} (${prevRight})`,
      );
    }
  }

  const last = MARUKAMA_GLYPHS[MARUKAMA_GLYPHS.length - 1];
  assert.equal(last.x + last.width, LOGO_METRICS.totalWordWidth);
  const slantRad = (LOGO_METRICS.slantDeg * Math.PI) / 180;
  const skewedTopShift = (last.topY - LOGO_METRICS.baselineY) * Math.tan(slantRad);
  const maxProjectedX =
    LOGO_METRICS.wordOriginX + LOGO_METRICS.totalWordWidth + skewedTopShift;
  assert.ok(
    maxProjectedX < LOGO_METRICS.viewBoxWidth,
    `Skewed rightmost edge (${maxProjectedX.toFixed(2)}) must fit inside viewBoxWidth (${LOGO_METRICS.viewBoxWidth})`,
  );
});

test('capitals and lowercase glyphs align precisely to capHeight, xHeight, and baseline', () => {
  for (const glyph of MARUKAMA_GLYPHS) {
    assert.equal(glyph.bottomY, LOGO_METRICS.baselineY);
    if (glyph.isCapital) {
      assert.equal(glyph.topY, LOGO_METRICS.capY);
    } else {
      assert.equal(glyph.topY, LOGO_METRICS.xHeightY);
    }
  }
});

test('bespoke Maru-Choon sustain mark spans cleanly above the first "a" of Kama with flush right alignment', () => {
  const glyphK = MARUKAMA_GLYPHS[4];
  const glyphKa = MARUKAMA_GLYPHS[5];
  const dotLeft = SUSTAIN_MARK.dotCx - SUSTAIN_MARK.dotRadius;
  const dotRight = SUSTAIN_MARK.dotCx + SUSTAIN_MARK.dotRadius;
  const beamRight = SUSTAIN_MARK.beamX + SUSTAIN_MARK.beamWidth;
  const glyphKaRight = glyphKa.x + glyphKa.width;

  assert.equal(SUSTAIN_MARK.targetGlyphId, glyphKa.id);
  assert.ok(SUSTAIN_BEAM_PATH.startsWith('M ') && SUSTAIN_BEAM_PATH.endsWith('Z'));
  assert.ok(
    dotLeft > glyphK.x + glyphK.width + 6,
    'Sustain mark origin dot must clear capital K cleanly',
  );
  assert.ok(
    Math.abs(SUSTAIN_MARK.beamX - dotRight - SUSTAIN_MARK.gap) < 0.01,
    'Kigumi gap between Maru origin dot and sustain beam must match spec',
  );
  assert.ok(
    Math.abs(beamRight - glyphKaRight) < 0.01,
    'Sustain beam right edge must lock flush with the vertical stem of "a"',
  );
  assert.ok(
    SUSTAIN_MARK.beamY + SUSTAIN_MARK.beamHeight <= LOGO_METRICS.xHeightY - 5,
    'Sustain mark must maintain crisp vertical clearance above lowercase a',
  );
});
