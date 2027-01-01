import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

export const TREE_START_MARKER = '<!-- TREE:START -->';
export const TREE_END_MARKER = '<!-- TREE:END -->';

export const DEFAULT_IGNORED_DIRS = new Set([
  '.git',
  'node_modules',
  'dist',
  '.astro',
  '.aistudio',
  '.playwright-cli',
  '.vscode',
]);

export const DEFAULT_IGNORED_FILES = new Set([
  '.DS_Store',
  'Thumbs.db',
  '.env',
]);

function isIgnoredEntry(name, isDirectory, ignoredDirs, ignoredFiles) {
  if (isDirectory) {
    return ignoredDirs.has(name);
  }
  if (ignoredFiles.has(name)) {
    return true;
  }
  if (name.startsWith('.env.') || name.endsWith('.log')) {
    return true;
  }
  return false;
}

/**
 * Recursively collects deterministic, single-line ASCII tree entries (no wrapping).
 */
export function buildTreeLines(
  rootDir,
  options = {},
  prefix = '',
  isRoot = true,
) {
  const ignoredDirs = options.ignoredDirs ?? DEFAULT_IGNORED_DIRS;
  const ignoredFiles = options.ignoredFiles ?? DEFAULT_IGNORED_FILES;

  const rawEntries = fs
    .readdirSync(rootDir, { withFileTypes: true })
    .filter(
      (entry) =>
        !isIgnoredEntry(
          entry.name,
          entry.isDirectory(),
          ignoredDirs,
          ignoredFiles,
        ),
    )
    .sort((a, b) => {
      if (a.isDirectory() !== b.isDirectory()) {
        return a.isDirectory() ? -1 : 1;
      }
      return a.name.localeCompare(b.name, 'en');
    });

  const lines = isRoot ? ['.'] : [];

  rawEntries.forEach((entry, index) => {
    const isLast = index === rawEntries.length - 1;
    const connector = isLast ? '└── ' : '├── ';
    const displayName = entry.isDirectory() ? `${entry.name}/` : entry.name;
    lines.push(`${prefix}${connector}${displayName}`);

    if (entry.isDirectory()) {
      const nextPrefix = `${prefix}${isLast ? '    ' : '│   '}`;
      const childLines = buildTreeLines(
        path.join(rootDir, entry.name),
        options,
        nextPrefix,
        false,
      );
      lines.push(...childLines);
    }
  });

  return lines;
}

export function renderTreeMarkdown(rootDir, options = {}) {
  const tree = buildTreeLines(rootDir, options).join('\n');
  return [
    TREE_START_MARKER,
    '```text',
    tree,
    '```',
    TREE_END_MARKER,
  ].join('\n');
}

export function replaceTreeInReadme(readmeContent, renderedSection) {
  const startIndex = readmeContent.indexOf(TREE_START_MARKER);
  const endIndex = readmeContent.indexOf(TREE_END_MARKER);

  if (startIndex === -1 || endIndex === -1 || endIndex < startIndex) {
    throw new Error(
      `README.md must contain ${TREE_START_MARKER} and ${TREE_END_MARKER} markers.`,
    );
  }

  const before = readmeContent.slice(0, startIndex);
  const after = readmeContent.slice(endIndex + TREE_END_MARKER.length);
  return `${before}${renderedSection}${after}`;
}

export function runCli(argv = process.argv.slice(2), cwd = process.cwd()) {
  const checkOnly = argv.includes('--check');
  const readmePath = path.join(cwd, 'README.md');
  const currentReadme = fs.readFileSync(readmePath, 'utf8');
  const nextSection = renderTreeMarkdown(cwd);
  const nextReadme = replaceTreeInReadme(currentReadme, nextSection);

  if (currentReadme === nextReadme) {
    console.log('README directory tree is up to date.');
    return 0;
  }

  if (checkOnly) {
    console.error(
      'README directory tree is out of date. Run "npm run docs:tree" to update it.',
    );
    return 1;
  }

  fs.writeFileSync(readmePath, nextReadme, 'utf8');
  console.log('Updated README.md directory tree.');
  return 0;
}

const isDirectExecution =
  process.argv[1] &&
  import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;

if (isDirectExecution) {
  process.exitCode = runCli();
}
