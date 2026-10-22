# orca-setup

**Live:** https://orca-setup.vercel.app — every push to `main` deploys there.

A slide deck about my [Orca](https://github.com/stablyai/orca) setup: the iTerm2 Default theme
(copy or download the Warp-format YAML), a chat that matches the terminal, and the **Next prefill** —
Claude Code's suggested next prompt, inserted with **→** — with a live demo, setup steps, agent prompts,
troubleshooting and references.

Static Next.js 16 export; navigate with ← / →, every slide has its own `#hash`.

## Scripts

| Command | What it does |
|---|---|
| `pnpm dev` | Dev server |
| `pnpm build` | Static export to `out/` |
| `pnpm start` | Serve `out/` locally |
| `pnpm sync-content` | Copy the live `~/.claude/hooks/next-prefill.sh` and `~/.hammerspoon/init.lua` into `public/files/` |
| `pnpm check` | Types, lint, content drift and the privacy gate |
| `node scripts/verify-deck.mjs [url]` | Screenshot every slide and check navigation, the demo and Copy YAML |

## Layout

- `src/slides/` — one file per slide, ordered in `src/slides/index.ts`.
- `src/data/` — theme, settings, prompts, decisions, troubleshooting, references.
- `public/files/` — the downloadable files the slides and the agent prompts link to;
  `iterm2-default.yaml` is generated from `src/data/theme.ts`.
