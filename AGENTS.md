## Development

- Do not start persistent development or preview servers, including `npm run dev`, `astro dev`, `astro dev --background`, or `npm run preview`.
- When build verification is needed, use only `npm run build`.

## Git workflow

- At the start of project work, inspect the current branch and working tree, and preserve existing user changes. Never make task changes directly on `main`; always use the `ai-work` branch.
- Synchronize `ai-work` with `main` only when starting work by creating or switching to `ai-work`: if `ai-work` does not exist, create it from `main`; if it exists and is not the current branch, switch to it and merge `main` into it. If already on `ai-work`, continue without merging `main`. Do not repeat this synchronization during ongoing work on `ai-work`.
- If the user explicitly asks to redo all changes, first confirm that the current branch is `ai-work`, then run `git reset --hard main` on that branch and restart the work. Use this reset only for an explicit request to redo all changes.
- Use Git to manage work and review the diff. When the task is complete and the working tree is ready, create focused commits. Never include unrelated or pre-existing changes in a commit.
- Never merge `ai-work` into `main` or update `main` on the developer's behalf. The developer must lead the final merge into `main`. Do not push branches or open pull requests unless explicitly requested.

## Handoffs and project notes

- Before ending a session, commit the task's changes on `ai-work` unless the user explicitly asks to wait or not commit. Write commit messages in Japanese and state both what was completed and what remains; explicitly say when no tasks remain.
- When handing work off, inspect the relevant Git history, pull requests when available, and the branch diff against `main`. Summarize the current state, completed work, remaining work, and relevant constraints.
- If work is stopped with an incomplete implementation, add a nearby `TODO:` comment explaining the intended next step wherever the file format supports comments. Remove the comment when that work is completed.
- Keep `AGENTS.md` and `README.md` focused on durable project information: rules, technology stack, directory structure, shared prohibitions, and high-level goals or achievement status. Do not use them as progress logs, and keep them concise.
- For a substantial design plan or research result, a cross-agent context handoff, or an intermediate state of a large implementation, create `HANDOVER.md`. Record the plan or findings, current implementation state, unresolved conflicts, and workarounds. Delete `HANDOVER.md` only after the task is complete and merged into `main`.

## Language

- Use Japanese for all communication with the user and all human-facing project documentation and management text unless the user requests another language. The user has explicitly requested that `AGENTS.md` be written entirely in English.
- Write and maintain the README, project documentation, plans, issue and pull request titles and descriptions, review comments, commit messages, and source code comments in Japanese. When editing an existing document, keep edited human-facing text in Japanese and translate relevant existing text when the task calls for updating that content.
- Keep programming language syntax, identifiers, filenames, URLs, commands, dependency names, and standard technical terms in their conventional form. This rule applies to explanatory text, not code tokens or wording required by an external interface or specification.

## Instruction interpretation and clarification

- Proceed without asking when the request's intent is clear and the existing codebase or project conventions provide a reasonable implementation path.
- Pause before starting affected implementation work and ask the user only when at least one of these applies:
  1. The requirements have multiple plausible interpretations and choosing between them would materially change the design or behavior.
  2. The work could delete or substantially damage existing data, files, or configuration.
  3. Required information is unavailable in the project, such as an API key, environment variable, or external specification.
- Do not ask the user to decide variable or function names, minor refactors, or implementation details that should follow existing code style. Do not ask about requirements that can be inferred from context, `README.md`, or other existing files.
- When clarification is necessary, pause the dependent work and ask no more than three questions at once. Prefer concrete alternatives such as "Option A / Option B (recommended)" when practical.

## Astro architecture requirements

Astro is the required framework and architectural model for this project. Follow these rules for all implementation work, even when a task does not name Astro explicitly:

- Build pages and site UI with Astro. Add routes under `src/pages/`, shared page structure under `src/layouts/`, and reusable UI as `.astro` components under `src/components/`.
- Before adding a feature or changing UI, inspect the existing pages, layouts, and components, then deliberately consider whether the new UI or behavior belongs in an Astro component. Reuse or extend an existing component when it serves the same purpose. Create a focused component when it gives a coherent responsibility a clear boundary, enables meaningful reuse, or makes the page easier to understand and maintain. Keep a small, one-off piece of markup in its page or parent component when extracting it would add indirection without a practical benefit. Avoid both duplicated UI and splitting markup into components solely to make files smaller.
- Prefer `.astro` components, semantic HTML, and CSS for rendering and styling. Astro components render to HTML without client-side JavaScript by default; preserve that behavior for static and content-driven UI.
- Add browser JavaScript only for interaction that cannot reasonably be implemented with HTML and CSS. Keep it small, scoped to the relevant component, and progressively enhance the page where practical.
- Do not add React, Vue, Svelte, other UI frameworks, their integrations, or other rendering frameworks unless the task requires client-side application behavior that Astro components and small browser scripts cannot reasonably provide. If required, use the smallest appropriate island, hydrate only that island, and select the least eager `client:*` directive that meets the interaction need. Never convert a page or site-wide UI to a client-rendered framework by default.
- Keep content and data in Astro's appropriate content and data mechanisms. For collections of structured content, use Astro content collections and their schemas rather than ad hoc file loading or duplicating content in page components.
- Follow Astro conventions for routing, layouts, assets, styles, rendering, and integrations. Put imported/processed assets in `src/assets/`; put files that must be served unchanged at stable public paths in `public/`.
- Do not introduce a dependency, integration, adapter, or configuration change when Astro's built-in features or the existing project setup can meet the requirement. Explain any necessary exception and its architectural reason in the change summary.

## Current Astro documentation checks

Do not rely only on training data or memory for Astro implementation decisions. Before each task that adds or changes Astro pages, components, routing, content, rendering, styles, integrations, or client-side behavior, use the available web search tool to search the current official Astro documentation at `https://docs.astro.build/` and read the relevant current guide/reference. Check details against this project's installed Astro version in `package.json` and the lockfile; if current docs describe a newer or different version, follow the version-compatible documentation and APIs. Prefer official Astro documentation over search snippets or third-party articles. Apply the findings to the implementation, and mention the relevant documentation checked in the completion summary when it materially informed the work. If search is unavailable, state that limitation and avoid relying on uncertain or version-sensitive APIs.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
