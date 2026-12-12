<p align="center">
  <img src=".github/hero.webp" alt="lora and Mochi connect the file routing.tsx in src/routes/ to the URL /routing" width="800">
</p>

<h1 align="center">lorastart</h1>

<p align="center">A minimal, agent-friendly starter for Vite+ and React: file-based routing, dark mode, <code>localStorage</code> persistence, and nothing else.</p>

<p align="center">
  <img src="https://img.shields.io/badge/lorastart-Vite%2B%20%C2%B7%20React%2019%20%C2%B7%20Tailwind%20CSS%20v4-3B5BD4?labelColor=181818&style=flat" alt="lorastart: Vite+ · React 19 · Tailwind CSS v4">
</p>

## Use it

- **GitHub**: press "Use this template" to get a fresh repository without this history.
- **CLI**:

  ```bash
  vp create github:lora-sys/lorastart
  ```

## What's inside

|                 |                                                                                                             |
| --------------- | ----------------------------------------------------------------------------------------------------------- |
| Toolchain       | [Vite+](https://viteplus.dev) — Vite 8 / Rolldown, Oxlint, Oxfmt, Vitest, one `vite.config.ts`              |
| UI              | React 19, Tailwind CSS v4 with semantic tokens, Geist Sans + Geist Mono + Noto Sans SC                      |
| Routing         | TanStack Router, file-based (`src/routes/`)                                                                 |
| Routing demo    | `/routing` explains the conventions, `/examples` is a live layout + list + `$id` example to copy or delete  |
| Icons           | [unplugin-icons](https://github.com/unplugin/unplugin-icons) over Iconify collections (`~icons/lucide/sun`) |
| State           | React state persisted to `localStorage` through `src/lib/storage.ts`                                        |
| Package manager | bun                                                                                                         |

## Getting started

```bash
vp install
vp dev
```

No global `vp` on the machine? Run `bun install`, then use `bunx vp dev`, `bunx vp check`, `bunx vp test` and `bunx vp build`.

Gates before a PR: `vp check && vp test && vp build`.

## Conventions

[AGENTS.md](./AGENTS.md) is the contract for agents and humans working in this repository: gates, boundaries, the fixed layout, and how to initialize a new project.

Both this README and `AGENTS.md` are template text. Before building a real project, initialize them: ask your agent to rewrite both for your project, keeping the rules that still apply and adding your own goal, non-goals and invariants.

## License

[MIT](./LICENSE.md)
