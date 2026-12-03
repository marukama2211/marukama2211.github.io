## Language and clarification

- Communicate with the user in Japanese unless they explicitly request another response language. English input, pasted errors, logs, code, and documentation are source material; explain them in Japanese.
- Write human-facing project documentation and management text in Japanese. Keep this file entirely in English. Preserve conventional code syntax, identifiers, filenames, URLs, commands, and technical terms.
- Proceed when intent is clear and repository conventions provide a reasonable path. Ask before affected work only if requirements have materially different interpretations, existing data/files/configuration could be damaged, or essential information is missing from the project. Do not ask about naming, minor refactors, established style, or inferable requirements. Ask at most three concise questions at once and offer concrete options with a recommendation where practical.
- Track failed attempts per goal across turns and handoffs. Different approaches or errors still count. After three unsuccessful attempts, stop before a fourth, report what failed, and wait for a new human instruction. Reset only when the goal is achieved or a human gives a new instruction; preserve the count in `HANDOVER.md` when handing off.

## Astro architecture

- Astro is the required framework. Put routes in `src/pages/`, shared structure in `src/layouts/`, and reusable UI in focused `.astro` components under `src/components/`.
- Consider componentization for each feature. Reuse or extend a component; extract a coherent responsibility when that improves reuse, clarity, or maintenance. Keep small one-off markup in its parent when extraction adds needless indirection.
- Prefer server-rendered Astro components, semantic HTML, and CSS. Keep static UI free of browser JavaScript by default. Use content collections for structured content, `src/assets/` for processed assets, and `public/` for unchanged public files. Prefer built-in features and avoid unnecessary dependencies.
- **Get explicit user approval before implementing an extension or change to the Astro baseline.** This includes new browser-side JavaScript or hydration (`client:*`), UI frameworks, integrations, adapters, rendering/runtime dependencies, or changes to static/SSR/output behavior. A feature request alone is not approval. Explain the need and proposed approach, then wait. Existing approved behavior may be maintained within its current scope; further expansion requires approval.
- Before Astro-related implementation, search the latest official documentation at <https://docs.astro.build/> and check it against the installed version in `package.json` and the lockfile. Use compatible APIs and report if current documentation cannot be checked.

## Development commands

- Do not start persistent development or preview servers, including `npm run dev`, `astro dev`, `astro dev --background`, or `npm run preview`.
- When build verification is needed, use only `npm run build`.

## Git workflow

- Before work, inspect the branch and working tree and preserve user changes. Use `ai-work` for site implementation and mixed-scope changes; do not edit `main` directly except for the article-only path below.
- When starting site work, create a missing `ai-work` from `main`, or switch to an existing `ai-work` and merge `main` into it. If already on `ai-work`, do not merge `main` again during ongoing work.
- **Article-only exception:** Direct work on `main` without a branch or PR is allowed only if the request is limited to adding/editing article content, the current branch is already `main` at task start, there are no unrelated working-tree changes, and the final diff contains only article files in the established blog content location. Do not use it on `ai-work`, during site implementation, for blog infrastructure, or for mixed changes. If no article location exists yet, treat the work as site implementation.
- For this exception, commit on `main`, run `git pull --rebase` before pushing, verify the rebased diff still contains only the requested article changes, and push without a PR. If rebase conflicts or Git authentication is unavailable, stop without force-pushing and report the local commit and remaining action. `gh` is not required for this Git push.
- Use `git reset --hard main` only when the user explicitly requests redoing all changes and after verifying the current branch is `ai-work`. For requests to undo specific work, inspect status, diffs, and history; use `git restore` for requested uncommitted changes and `git revert` for committed changes. Never reconstruct prior content from memory or include unrelated changes.
- Before ending a session, commit task changes on the applicable branch unless the user asks not to. Keep commits focused and write Japanese messages stating completed work and remaining tasks (or that none remain). Inspect the diff before committing.
- For the normal `ai-work` workflow, push after committing and create a PR to `main`. Generate a Japanese title and description from the submitted changes, including a summary and itemized change list. Reuse and update an existing open `ai-work` → `main` PR. If `gh` or authenticated GitHub access is unavailable, skip push and PR creation without treating it as an implementation error; include the proposed PR title and change summary in the final report.
- Never merge `ai-work` into `main` or update `main` on the developer's behalf. The developer leads the final merge.

## Handoffs and project notes

- For handoffs, inspect relevant Git history, pull requests when available, and the branch diff against `main`; summarize completed work, current state, remaining tasks, and constraints.
- If stopping with incomplete implementation, add a nearby `TODO:` comment explaining the next step wherever comments are supported, and remove it when resolved.
- Keep `AGENTS.md` and `README.md` concise and limited to durable project information; do not use them as progress logs. For substantial designs or research, cross-agent handoffs, or large implementation work in progress, use `HANDOVER.md` to record findings, current state, conflicts, and workarounds. Delete it only after the task is complete and merged into `main`.
