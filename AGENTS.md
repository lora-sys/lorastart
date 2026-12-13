<!--VITE PLUS START-->

# Using Vite+, the Unified Toolchain for the Web

This project is using Vite+, a unified toolchain built on top of Vite, Rolldown, Vitest, tsdown, Oxlint, Oxfmt, and Vite Task. Vite+ wraps runtime management, package management, and frontend tooling in a single global CLI called `vp`. Vite+ is distinct from Vite, and it invokes Vite through `vp dev` and `vp build`. Run `vp help` to print a list of commands and `vp <command> --help` for information about a specific command.

Docs are local at `node_modules/vite-plus/docs` or online at https://viteplus.dev/guide/.

## Built-in Commands vs Scripts

`vp <name>` runs a built-in command. `vp run <name>` runs a `package.json` script or a `vite.config.ts` task. Scripts cannot overwrite built-ins, so `vp dev` and `vp run dev` may do different things. Check `package.json` and `vite.config.ts` first, and run `vp run <name>` when the project defines a script or task with that name.

## Running Scripts

Run TypeScript and JavaScript files with `vpx <file>`, for example `vpx ./scripts/seed.ts --dry-run`. It handles enums, decorators, JSX, and tsconfig `paths`, so do not add `tsx` or `ts-node` to run scripts. `vpx --watch <file>` reruns the file when a file it uses changes, in place of `tsx watch`. `vp node <file>` runs plain Node.js.

## Tool Versions

Run `vp toolchain` to show versions and relationships in the active Vite+
release. Add a tool name to select part of the graph. For example, run
`vp toolchain vite`. Use `--global` to ignore the local `vite-plus` package. Use
`vp why <package>` to show the package-manager dependency graph.

## Review Checklist

- [ ] Run `vp install` after pulling remote changes and before getting started.
- [ ] Run `vp check` and `vp test` to format, lint, type check and test changes.
- [ ] Check if there are `vite.config.ts` tasks or `package.json` scripts necessary for validation, run via `vp run <script>`.
- [ ] If setup, runtime, or package-manager behavior looks wrong, run `vp env doctor` and include its output when asking for help.

<!--VITE PLUS END-->

# Project rules

lorastart is a starter template for Vite+ and React; `README.md` describes what it ships. Everything here is copied into new projects, so the template MUST stay small and skip speculative features.

## Start here: initialize, then build

A fresh copy of this template is not a project yet. Before the first feature, you MUST initialize it:

1. **Docs.** `AGENTS.md` and `README.md` still describe lorastart. Tell the user, before any other work, to initialize both for their project: keep the rules that still apply, delete or rewrite the template-specific parts, and add their own goal, non-goals and invariants. The sections in this file are a checklist of what to decide, not text to keep verbatim.
2. **Demo.** Delete the demo content below. A new project MUST NOT ship any of it:

   - `src/routes/routing.tsx`
   - `src/routes/examples/`
   - `src/lib/beans.ts`
   - the link at the bottom of `src/routes/index.tsx`

   Then run `vp build` so `src/routeTree.gen.ts` drops the deleted routes.

3. **Values.** Replace the values listed under "Replace on use".

The layout never changes, so learn it once:

```text
src/
├── routes/        one file per page; route.tsx is a layout, $id.tsx a dynamic segment
├── components/    shared UI
├── lib/           framework-free logic and its tests
├── constants.ts   per-project values
└── index.css      design tokens
```

## Gates

Before a PR, all gates MUST pass:

`vp check && vp test && vp build`

Without the global Vite+ CLI on the machine, install dependencies with `bun install`, then prefix commands with `bunx` (`bunx vp dev`, `bunx vp check`, `bunx vp test`, `bunx vp build`): `bunx vp` resolves the project's local `vite-plus` once dependencies exist. `bunx vp install` does not work; Vite+ rejects it.

Commits follow [Conventional Commits](https://www.conventionalcommits.org).

## Rules that apply everywhere

- **MUST**, **MUST NOT**, **SHOULD** and **MAY** use RFC 2119 meanings. They mark real invariants, not house style.
- The toolchain MUST stay Vite+ alone: do not add ESLint, Prettier, Vitest, husky or a second package manager. `vp check`, `vp test` and `vp build` already cover formatting, linting, type checking, tests and the build.
- Routes MUST be created with `createFileRoute` inside `src/routes/`. `src/routeTree.gen.ts` is generated: never edit it by hand, and keep it committed so a fresh clone type-checks.
- Browser persistence MUST go through `src/lib/storage.ts`. Components MUST NOT touch `localStorage` directly.
- Colours MUST come from the semantic tokens in `src/index.css` (`canvas`, `surface`, `ink`, `muted`, `line`, `accent`). Do not hardcode colour values.
- Fonts MUST stay the two stacks in `src/index.css`: Geist Variable and Geist Mono Variable for Latin, `Noto Sans SC Variable` for Chinese. Do not add a second CJK font.
- Icons MUST be imported as `~icons/<collection>/<name>` from an installed `@iconify-json/<collection>` package. Do not hand-write SVG paths and do not add a second icon library.
- The theme storage key appears twice, in `src/lib/storage.ts` and in the pre-paint script in `index.html`. The two MUST stay identical; `src/lib/theme.test.ts` fails when they drift.
- Local links in `README.md` and `AGENTS.md` MUST resolve, and `.github/workflows/ci.yml` MUST run exactly the gate command above. The `docs-check` plugin in `vite.config.ts` fails `vp build` when either drifts.
- New dependencies SHOULD be justified in the PR description. A template earns its keep by staying small.

## Replace on use

Start a real project by changing these first:

- `AGENTS.md` — the intro and every lorastart-specific rule; keep the general rules, add the project's goal, non-goals and invariants
- `README.md` — the pitch, hero image, badges and CLI instructions
- `package.json` — `name` and `description`
- `src/constants.ts` — `TEMPLATE_REPO_URL`, `DEFAULT_NAME`
- `index.html` — `<title>` and `<meta name="description">`
- `src/routes/index.tsx` — the demo page
- the `app:` storage key prefix in `src/lib/storage.ts` and in `index.html`
