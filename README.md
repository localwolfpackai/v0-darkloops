# DarkLup

**A dark, calm design system that people can browse and AI coding agents can read.** Every section of the site carries a plain-text "agent context" block, so an agent building UI with it gets the tokens, variants and rules without guessing.

**Live site: [v0-darkloops.vercel.app](https://v0-darkloops.vercel.app)**

| Desktop | Mobile |
|---------|--------|
| <img src="design/live-desktop.png" alt="DarkLup home page on desktop, dark theme: the hero reads 'Built for humans. Readable by agents.' above the agent context block" width="620"> | <img src="design/live-mobile.png" alt="DarkLup home page on a phone, dark theme: the same hero with the Browse Components and View Foundations buttons" width="220"> |

## What's on the site

- **Overview**: the hero and the copyable agent context block.
- **Components, Colors, Typography, Effects**: the working parts of the system, shown live.
- **Prompts, Assistant, Canvas**: a prompt library and two spaces for trying the system out.
- **[Compare](https://v0-darkloops.vercel.app/compare)**: DarkLup next to Radix, shadcn and MUI, with the tradeoffs stated honestly.
- **[Getting started](https://v0-darkloops.vercel.app/getting-started)**: the written guide for people and agents.

## How it was built

Designed and built by Anthony Lupo ([Lupo Studios](https://github.com/localwolfpackai)) with AI as the engineering partner. The first version came out of [v0.app](https://v0.app/chat/gwXJCrz4WRz), then it was reworked by hand and with coding agents. Vercel deploys it on every change to `main`.

- **Framework**: Next.js 14 (App Router), React 19, TypeScript
- **Styling**: Tailwind v4, with the design tokens as CSS variables in `app/globals.css`
- **Theming**: light and dark with `next-themes`; dark is the default, the nav toggle and system preference are honoured
- **Primitives**: shadcn and Radix in `components/ui/`, brand components (`lupo-button`, `lupo-card`, `lupo-chip`) in `components/`
- **SEO**: generated `sitemap.xml`, `robots.txt`, OG card and favicon, all from `app/`
- **Hosting**: Vercel, with Vercel Analytics

## Run it

Needs Node 18 or newer and [pnpm](https://pnpm.io).

```bash
pnpm install
```

```bash
pnpm dev
```

Then open http://localhost:3000.

Check before pushing (type check, lint and build, the same as CI runs on every PR):

```bash
pnpm check
```

## Where things live

```
app/            pages, layout, sitemap, robots, OG card, favicon
components/     brand components and the showcase sections
components/ui/  shadcn and Radix primitives
lib/            site copy (content.ts) and the canonical URL (site.ts)
public/         logos, favicons and static images
design/         screenshots, including the hero before and after
scripts/        the browser contrast audit
.github/        the Checks workflow
```

## Docs

- [AGENTS.md](AGENTS.md): rules and commands for AI coding agents
- [SETUP_AND_MAINTENANCE.md](SETUP_AND_MAINTENANCE.md): checks, theming, SEO files, image inventory and how to reuse this in another project
- [SESSION-LOG.md](SESSION-LOG.md): where things stand and the next action
- [PROJECT_STANDARD.md](PROJECT_STANDARD.md): the standard this repo follows, written to copy into other projects
- [design/README.md](design/README.md): earlier design snapshots

The repo stays in sync with its v0 project, so changes made in v0 land here on a branch.
