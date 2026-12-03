## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Git workflow

- Do project work on a dedicated task branch; do not make task changes directly on `main`. Before editing, inspect the current branch and working tree, preserve any existing user changes, and create or switch to an appropriate task branch when needed.
- Use Git throughout the task to review and manage the change. Keep changes scoped to the task, inspect the diff before finishing, and create clear, focused commits when the task is complete and the working tree is ready. Do not include unrelated or pre-existing changes in a commit.
- Never merge a task branch into `main` or otherwise update `main` on the developer's behalf. The developer must lead and perform the final merge into `main`. Leave completed work on its task branch and report its name and commit status. Do not push branches or open pull requests unless the developer explicitly requests that action.

## Language

- Use Japanese for all communication with the user and all human-facing project management or documentation text unless the user explicitly requests another language.
- Write and maintain `README`, project documentation, plans, issue and pull request titles and descriptions, review comments, commit messages, and comments in source code in Japanese. When editing an existing document, keep the edited human-facing text in Japanese; translate relevant existing text when the task calls for updating that content.
- Keep programming language syntax, identifiers, filenames, URLs, commands, dependency names, and standard technical terms in their conventional form. This rule applies to explanatory text, not to code tokens or text whose exact wording is required by an external interface or specification.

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
