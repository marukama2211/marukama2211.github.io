# Agent Operating Guide

## Project

- Build `marukama` as a Japanese-language portfolio and publishing site using Astro, TypeScript, and static site generation for `https://marukama2211.github.io`.
- Keep human-facing project documentation and user communication in Japanese. Keep this file in English.
- Treat `README.md` as the human-facing specification and this file as durable implementation and operating guidance. Do not use either as a progress log.
- Preserve existing user work. Inspect `git status`, the current branch, and relevant pull requests before editing.

## Architecture and implementation

- Use Astro file-based routes under `src/pages/`, shared page structure under `src/layouts/`, and focused reusable components under `src/components/`.
- Use Astro Content Collections with Zod validation for `blog` and `works`. Keep taxonomy and relationship fields structured and typed. Exclude drafts from production output; permit preview only in development when implemented.
- Target `/`, `/works/`, `/works/[slug]/`, `/blog/`, `/blog/[slug]/`, `/about/`, and a branded 404 page. Add taxonomy and paginated routes only when needed by the content model.
- Keep static output and GitHub Pages as the deployment baseline. `astro.config.mjs` must set `site: 'https://marukama2211.github.io'`. The `main` branch deployment is configured in `.github/workflows/deploy.yml`.
- Prefer static Astro-rendered HTML, CSS, and built-in platform features. Keep browser JavaScript at zero by default; use only the smallest vanilla script or island needed for an approved interaction.
- **Get explicit user approval before implementing an extension or change to the Astro baseline.** This includes new browser-side JavaScript or hydration (`client:*`), UI frameworks, integrations, adapters, runtime dependencies, or changing static/SSR/output behavior. A feature request alone is not approval. Existing approved behavior may be maintained within its current scope; further expansion requires approval.
- When introducing an Astro API or pattern not already demonstrated in this project, consult the relevant current official documentation at <https://docs.astro.build/> and verify compatibility with `package.json` and the lockfile. Follow in-project examples for established patterns.
- Keep TypeScript strict. Define explicit collection schemas and component props; avoid untyped escape hatches.
- Reuse components and helpers where they clarify a shared responsibility. Do not split small one-off markup into needless abstractions.

## Content and publishing

- Blog entries should have validated title, description, publication date, optional update date, category, tags, and draft status. Work entries should capture summary, dates, role, technology stack, repository/demo links, media, and case-study content as appropriate.
- Use a clear reading-time estimate that accounts for Japanese text and code. Blog detail pages should provide a contents navigation, previous/next entries, and tag-related recommendations as the content set grows.
- Render Markdown code, quotes, tables, and images accessibly and responsively. Code copy controls require an explicit client-side interaction and must include a usable status message.
- For external links opened in a new tab, use `rel="noopener noreferrer"`. Use descriptive alternative text for informative images and empty alternative text for decorative images.

## Design system

- Follow the portfolio's distinctive, urban, restrained dark visual direction. Use shared CSS Custom Properties; do not introduce arbitrary per-component palette values.
- Base palette: background `#0E0F11`; elevated surfaces `#16181C` and `#1E2026`; primary text `#F3F4F6`; secondary `#A1A1AA`; muted `#71717A`; subtle/strong borders `rgba(255,255,255,.08)` / `rgba(255,255,255,.16)`.
- Primary accent: gold `#C9A86A`, hover/light gold `#DFC28B`, subtle tint `rgba(201,168,106,.12)`. Supporting accent: pale blue `#8BAEC9`, tint `rgba(139,174,201,.12)`.
- Define shared typography tokens from `--text-xs` through `--text-4xl`, a balanced Japanese/Latin sans-serif stack, monospace code text, body line-height near `1.8`, and heading line-height near `1.3`.
- Use a 4px spacing scale (`--space-1` through `--space-24`), consistent 1px borders, sharp restrained radii (about 8px for cards, 4px for controls, pill badges where appropriate), and subtle shadows.
- Target 1120px for listing layouts and 720px for long-form article bodies. Keep mobile, tablet, and desktop layouts deliberate and test at 375px and 1440px.
- All interactive controls need a 150–200ms transition where appropriate and a clearly visible gold `:focus-visible` outline. Honor reduced-motion preferences.
- Provide deliberate empty, loading, and error states when a feature needs them. Empty search/filter states must offer a way to clear the current criteria.

## Accessibility, SEO, and delivery

- Use semantic landmarks and a logical heading hierarchy with one page-level `h1`. Ensure every action works by keyboard and keep focus visible.
- Supply unique title and description metadata, canonical URL, OGP and Twitter Card metadata on every page. Add appropriate JSON-LD (`WebSite`, `Person`, `BlogPosting`, `CreativeWork`, and `BreadcrumbList`) where relevant.
- Maintain RSS, sitemap, `robots.txt`, and favicon assets as routes/content requirements are implemented. Keep deployment output compatible with GitHub Pages.
- Prefer `astro:assets` for processed images and reserve dimensions/aspect ratios to reduce layout shift. Keep fonts self-hosted/build-time when possible and avoid unnecessary third-party requests or trackers.
- Avoid unsafe HTML rendering. Keep external scripts and client bundles out unless explicitly required and approved.

## Development and verification

- After switching to `ai-work` for site work, start the preview server once in the background with `npm run dev -- --background`, or reuse it if already running. Leave it available for the user's preview while remaining on `ai-work`; do not use it as a substitute for build verification.
- For Figma-specific work, use the Figma preview instead of requiring the Astro development server.
- Stop the preview with `npm run dev:stop` before leaving `ai-work`. Do not restart a running server unless project configuration or official Astro guidance requires it.
- For changes affecting the site build, run `npm run build` and resolve errors before completion. Documentation-only changes (`README.md`, `AGENTS.md`, `HANDOVER.md`, and archived Markdown) do not require a build. No test or lint scripts are currently configured.
- For visual/runtime changes, inspect the development or preview output for browser errors, broken internal links and anchors, 404 behavior, mobile overflow, heading and image accessibility, page metadata, and unnecessary client JavaScript as applicable.
- Do not install dependencies unless a manifest changed or a required command reports a missing dependency.

## Git and pull requests

- Use `ai-work` for site implementation and mixed-scope work; never edit `main` directly for those tasks. Inspect and preserve any existing changes.
- If a task starts on `main`, update `main` with `git pull` before creating or switching to `ai-work`. If it starts on `ai-work`, continue there without switching to or pulling `main`.
- If `ai-work` does not exist, create it from the updated `main`; otherwise switch to the existing branch and merge `main` only when beginning new work from another branch. Do not merge `main` again during ongoing work already on `ai-work`.
- Before ending a completed task, inspect the diff, commit focused changes with a Japanese message that states completed work and any remaining tasks, then push and create/update the PR to `main`.
- If an open `ai-work` → `main` PR exists, preserve its full body and append the current task's summary under an existing AI change-log section or at the end. Do not duplicate an entry for the same commit.
- Check for a repository PR template before opening a PR and follow its structure. Never merge `ai-work` into `main`; the developer leads the merge.
- If authenticated GitHub access or push is unavailable, do not force-push. Report the local commit/change and the proposed PR title and summary.
- Article-only direct-to-`main` publishing is an exception only after the blog infrastructure exists and the request exclusively changes blog article content/images, begins on a clean `main`, and ends with only eligible article files changed. Build before committing, stage only those files, pull with rebase, re-build if `HEAD` changes, and push without creating a PR. Do not use this exception on `ai-work` or for infrastructure/mixed work.
- Use `git reset --hard main` only when the user explicitly asks to reset all `ai-work` commits, after confirming the branch. For specific reversals, inspect the diff/history and use targeted restore or revert.

## Handoffs and unfinished work

- Create root `HANDOVER.md` only when the user requests handoff preparation. When continuing as the receiving agent and the handoff requirement is complete, archive it under `docs/archive/`.
- A handoff must summarize relevant history, PRs, branch/worktree status, completed work, design decisions, constraints, and remaining work. Delete it only after the task is complete and merged into `main`.
- If implementation stops incomplete, add a nearby code comment in the form `TODO: <specific remaining task>` wherever the relevant source supports comments. Do not leave vague TODOs or use them instead of finishing the requested work.

## Quality checklist

Before declaring a site implementation complete, verify applicable items and fix discovered issues:

1. `npm run build` succeeds without errors.
2. Strict TypeScript/Astro diagnostics are clean when the project provides the relevant check.
3. Development/preview pages have no browser console or runtime errors.
4. Internal routes, navigation, and anchors resolve.
5. Unknown routes return the intended 404 page.
6. Layouts work from 375px through 1440px without unintended horizontal overflow.
7. Headings, keyboard focus, contrast, and image alternatives have no critical accessibility defects.
8. Each page has correct unique SEO and social metadata and appropriate structured data.
9. Browser JavaScript is limited to necessary interactions.
10. Dependencies and generated files are necessary and tracked appropriately.
11. Shared behavior and styling are not needlessly duplicated.
12. Content growth (100+ posts/projects) does not make listing, search, pagination, or builds impractical.
13. Existing content and behavior remain intact.
