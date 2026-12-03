## Development

- Do not start persistent development or preview servers, including `npm run dev`, `astro dev`, `astro dev --background`, or `npm run preview`.
- When build verification is needed, use only `npm run build`.

## Git and handoffs

- Before work, inspect the current branch and working tree and preserve user changes. Use `ai-work` for site implementation and mixed-scope changes; do not edit `main` directly except for the article-only path below.
- At the start of site work, synchronize with `main` only when creating or switching to `ai-work`: create a missing `ai-work` from `main`; when switching to an existing `ai-work`, merge `main` into it. If already on `ai-work`, do not merge `main` again during ongoing work.
- **Article-only exception:** Direct work on `main` without a branch or PR is allowed only when the request is limited to adding or editing article content, the current branch is already `main` at task start, the working tree has no unrelated changes, and the final diff contains only article content files in the established blog content location. Do not use this path while on `ai-work`, during site implementation, for blog infrastructure, or when any non-article file changes. If no established article content location exists yet, treat the work as site implementation.
- For the article-only path, commit directly on `main`, run `git pull --rebase` before pushing, then verify the rebased diff still contains only the requested article changes and push without creating a PR. If the rebase conflicts or remote Git authentication is unavailable, stop without force-pushing and report the local commit and remaining action. The absence of `gh` alone does not prevent a Git push.
- If the user explicitly requests redoing all changes, verify that the current branch is `ai-work`, then run `git reset --hard main`. This full-branch reset is only for an explicit request to redo all changes; use the scoped undo rules below for requests to cancel specific work.
- For a request to undo or cancel specific work, inspect Git status, diffs, and history to identify the exact changes. Use `git restore` for the requested uncommitted changes and `git revert` for committed changes. Do not reconstruct or restore prior content from memory, and preserve unrelated or pre-existing changes. Ask if the target or scope is unclear.
- Before ending a session, commit task changes on the applicable branch unless the user asks not to. Keep commits focused, exclude unrelated or pre-existing changes, and write Japanese commit messages that state completed work and remaining tasks (or that none remain). Inspect the diff before committing.
- For the normal `ai-work` workflow, push `ai-work` after committing and create a pull request targeting `main`. Generate a Japanese PR title and description from the changes being submitted, with a summary and itemized change list. If an open PR already exists from `ai-work` to `main`, reuse it and update its title and description to reflect the submitted changes.
- If `gh` or authenticated GitHub access is unavailable for the normal PR workflow, skip push and PR creation without treating it as an implementation error. Include the generated PR title and change summary in the final report instead.
- For handoffs, inspect relevant Git history, pull requests when available, and the branch diff against `main`. Summarize completed work, current state, remaining tasks, and constraints.
- If stopping with incomplete implementation, add a nearby `TODO:` comment explaining the next step wherever the file format supports comments; remove it when resolved.
- Keep `AGENTS.md` and `README.md` concise and limited to durable project information. Do not use them as progress logs. For substantial design plans or research, cross-agent context handoffs, or large implementation work in progress, use `HANDOVER.md` to record findings, current state, conflicts, and workarounds. Delete it only after the task is complete and merged into `main`.
- Never merge `ai-work` into `main` or update `main` on the developer's behalf. The developer leads the final merge into `main`; the article-only exception above is the only direct-commit path to `main`.

## Language

- Communicate with the user in Japanese unless they explicitly request a response in another language. English input, pasted errors, logs, code, or documentation excerpts do not change the response language; explain them in Japanese.
- Write human-facing project documentation and management text, including `README.md`, issues, pull requests, review comments, commit messages, and source code comments, in Japanese. Keep `AGENTS.md` entirely in English as explicitly requested.
- Preserve conventional programming syntax, identifiers, filenames, URLs, commands, dependency names, and technical terms.

## Instruction interpretation

- Proceed without clarification when intent is clear and repository conventions provide a reasonable path.
- Ask before starting affected work only when requirements have materially different interpretations, existing data/files/configuration could be deleted or substantially damaged, or essential information is unavailable in the project (such as credentials, environment variables, or an external specification).
- Do not ask about naming, minor refactors, established style, or requirements inferable from context or existing files. When clarification is necessary, ask at most three concise questions at once and offer concrete options with a recommendation where practical.

## Failed-attempt limit

- Track unsuccessful attempts for each active goal across turns and handoffs. Count an attempt whenever an approach fails to achieve the goal; changing code or approach still counts, and a different error does not reset the count.
- After three unsuccessful attempts for the same goal, stop before making a fourth attempt. Report what was tried and what failed, then wait for a new human instruction.
- Reset the count only when the goal is achieved or a new instruction is received from a human. Preserve the count in `HANDOVER.md` when handing the goal off.

## Astro architecture

- Astro is the required framework. Put routes in `src/pages/`, shared structure in `src/layouts/`, and reusable UI in focused `.astro` components under `src/components/`.
- For each feature, consider componentization deliberately: reuse or extend an appropriate component; extract a coherent responsibility when it improves reuse, clarity, or maintenance; keep small one-off markup in its parent when extraction adds needless indirection.
- Prefer server-rendered Astro components, semantic HTML, and CSS. Keep static UI free of browser JavaScript by default. Use Astro content collections for structured content; put processed assets in `src/assets/` and unchanged public files in `public/`. Prefer built-in features and avoid unnecessary dependencies.
- **Get the user's explicit approval before implementing any change that breaks or extends this Astro baseline.** This includes adding browser-side JavaScript or hydration (`client:*`), UI frameworks, Astro integrations or adapters, dependencies that change the rendering/runtime architecture, or changing static/SSR/output behavior. A feature request alone is not approval for such an architectural change. Explain the need and proposed approach, then wait for approval. Existing approved behavior may be maintained within its current scope; further architectural expansion requires approval.
- Before any Astro-related implementation, search the latest official Astro documentation at <https://docs.astro.build/> and check it against the installed version in `package.json` and the lockfile. Use version-compatible APIs and report when current documentation cannot be checked.
