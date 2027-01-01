import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {
  TREE_END_MARKER,
  TREE_START_MARKER,
  buildTreeLines,
  renderTreeMarkdown,
  replaceTreeInReadme,
} from './update-readme-tree.mjs';

test('buildTreeLines sorts directories first, excludes ignored paths, and emits strictly single-line entries', () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'readme-tree-'));
  try {
    fs.mkdirSync(path.join(tmpDir, 'src', 'components'), { recursive: true });
    fs.mkdirSync(path.join(tmpDir, 'node_modules', 'pkg'), { recursive: true });
    fs.mkdirSync(path.join(tmpDir, 'dist'), { recursive: true });
    fs.writeFileSync(path.join(tmpDir, 'src', 'App.tsx'), '');
    fs.writeFileSync(path.join(tmpDir, 'src', 'components', 'Header.tsx'), '');
    fs.writeFileSync(path.join(tmpDir, 'package.json'), '{}');
    fs.writeFileSync(path.join(tmpDir, '.DS_Store'), '');
    fs.writeFileSync(path.join(tmpDir, '.env.local'), 'SECRET=1');

    const lines = buildTreeLines(tmpDir);
    assert.deepEqual(lines, [
      '.',
      '├── src/',
      '│   ├── components/',
      '│   │   └── Header.tsx',
      '│   └── App.tsx',
      '└── package.json',
    ]);

    for (const line of lines) {
      assert.ok(!line.includes('\n'), 'Each tree entry must remain on a single line');
      assert.ok(!line.includes('#'), 'Tree lines must not append wrapping comments');
    }
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test('replaceTreeInReadme replaces only the delimited tree block and is idempotent', () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'readme-replace-'));
  try {
    fs.writeFileSync(path.join(tmpDir, 'index.html'), '');
    const section = renderTreeMarkdown(tmpDir);
    const input = [
      '# Title',
      '',
      TREE_START_MARKER,
      'stale',
      TREE_END_MARKER,
      '',
      'Footer',
    ].join('\n');

    const updated = replaceTreeInReadme(input, section);
    assert.ok(updated.includes('# Title'));
    assert.ok(updated.includes('Footer'));
    assert.ok(updated.includes('```text\n.\n└── index.html\n```'));
    assert.equal(replaceTreeInReadme(updated, section), updated);

    assert.throws(() => replaceTreeInReadme('# Missing markers', section));
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});
