# Setup and maintenance

How to run, check and extend DarkLup, and how to reuse its setup in another project. Agent-facing rules are in [AGENTS.md](AGENTS.md).

## Set up

```bash
pnpm install
```

```bash
pnpm dev
```

Open http://localhost:3000. Requires Node 18 or newer.

## Checks run on this repo

These are the exact commands used to verify each change. `pnpm check` runs the first three, and the `Checks` GitHub Action (`.github/workflows/checks.yml`) runs it on every PR and every push to `main`.

| Purpose | Command | Success looks like |
|---------|---------|--------------------|
| Type check | `pnpm typecheck` | No output, exit code 0 |
| Lint | `pnpm lint` | No output after the `eslint .` line |
| Production build (also fails on type or lint errors) | `pnpm build` | `✓ Compiled successfully`, then a route table; output goes to `.next/` |
| All three | `pnpm check` | The build's route table at the end |
| Dev server | `pnpm dev` | `Ready` and http://localhost:3000 |
| Strip trailing whitespace | `grep -rlE "[[:space:]]+$" app components lib --include=*.ts --include=*.tsx --include=*.css \| xargs sed -i -E 's/[[:space:]]+$//'` | No output |
| WCAG 2.2 AA contrast, per page and theme | `agent-browser eval "$(cat scripts/contrast-audit.js)"` | JSON with `"failed": 0` |
| robots, sitemap and OG respond | `curl -s localhost:3000/robots.txt`, `curl -s localhost:3000/sitemap.xml`, `curl -sI localhost:3000/opengraph-image` | Text, XML, and `HTTP/1.1 200` with `content-type: image/png` |

`agent-browser` is the browser tool v0 provides. Anywhere else, run the same script with Playwright: open the page, then `page.evaluate()` the file's contents.

Visual checks were done in both themes at 1192px and 390px wide. To force a theme, run `localStorage.setItem('theme', 'light')` (or `'dark'`) in the browser console and reload.

### Contrast audit

`scripts/contrast-audit.js` runs in the browser and checks every visible text node and placeholder against WCAG 2.2 AA: 4.5:1 for normal text, 3:1 for large text. Open each page and each home tab (`/#components`, `/#colors`, and so on) in both themes, then run it. It reports `failed: 0` when the page passes.

- Disabled controls are exempt under WCAG 1.4.3 and are skipped.
- Text over a gradient or image cannot be measured. It is listed under `unverified` and needs a manual check.
- Last run, 30 November 2026: 0 failures across all 8 home tabs, `/compare`, `/getting-started` and the 404 page, in light and dark, at 1280px and 390px.

## Theming

- `next-themes` adds a `dark` class to `<html>`; `defaultTheme` is `dark`, and the system preference is honoured.
- `:root` in `app/globals.css` holds the light tokens; `.dark` holds the brand dark tokens.
- `app/layout.tsx` sets `themeColor` for both schemes so the mobile browser chrome matches.
- The toggle is `components/theme-toggle.tsx`, mounted in `components/navigation.tsx`.
- Use tokens, never raw colors. Gradients that fade to a surface should use `color-mix(in oklab, var(--background) 75%, transparent)`, not black.

## SEO and metadata

| File | What it does |
|------|--------------|
| `lib/site.ts` | Canonical origin. Uses `VERCEL_PROJECT_PRODUCTION_URL` when deployed, `http://localhost:3000` otherwise. |
| `app/sitemap.ts` | Serves `/sitemap.xml`. Add each new public route to its `routes` array. |
| `app/robots.ts` | Serves `/robots.txt`, allows all crawlers and points to the sitemap. |
| `app/opengraph-image.tsx` | Generates the 1200x630 OG card (the DarkLup wordmark). Edit this file to change the card. |
| `app/icon.svg` | The spiral favicon. |
| `app/layout.tsx` | Title, description, Open Graph and Twitter metadata. |

## Images in the repo

| Path | Purpose | Used by |
|------|---------|---------|
| `app/icon.svg` | Spiral favicon | Next.js icon convention |
| `app/opengraph-image.tsx` | Generated OG and Twitter card | Next.js metadata convention |
| `public/icon-light-32x32.png`, `public/icon-dark-32x32.png`, `public/apple-icon.png` | Raster favicons | Browsers and iOS |
| `public/logos/logo-primary.svg`, `logo-secondary.svg` | Logo files shown on the getting-started page | `app/getting-started/page.tsx` |
| `public/images/screenshot-web.svg`, `screenshot-mobile.svg` | Screenshot placeholders on the getting-started page | `app/getting-started/page.tsx` |
| `design/*.png` | README screenshots and earlier design snapshots | `README.md`, [`design/README.md`](design/README.md) |
| `public/og-image.png`, `public/placeholder*` | Leftovers from the v0 starter, not referenced anywhere | Safe to delete |

## Reusing this in another project

The habits worth copying to every project (README layout, AGENTS.md, checks, centralized copy, accessibility) are in [PROJECT_STANDARD.md](PROJECT_STANDARD.md). The steps below copy DarkLup's theme and metadata setup specifically.

1. Copy `AGENTS.md`, `app/globals.css` (tokens and animations), `components/theme-provider.tsx`, `components/theme-toggle.tsx`, `components/logo.tsx`, `lib/site.ts`, `app/sitemap.ts`, `app/robots.ts`, `app/opengraph-image.tsx` and `app/icon.svg`.
2. Install the dependencies: `pnpm add next-themes lucide-react geist`.
3. Wrap the app in `ThemeProvider` in `app/layout.tsx` with `attribute="class"`, `defaultTheme="dark"` and `enableSystem`, and add `suppressHydrationWarning` to `<html>`.
4. Replace the name, colors and routes in the copied files, then run the checks above. Everything named `lupo-*`, the palette values in `app/globals.css`, the copy in `lib/content.ts`, the logo and the OG card are DarkLup branding; the token names, theme plumbing, metadata files and `AgentNote` shape are the portable parts.

## Adding components

- shadcn primitive: `npx shadcn@latest add <component>`; it follows `components.json`.
- Brand component: add `components/lupo-<name>.tsx`, style it only with tokens from `app/globals.css`, and render it in `components/component-showcase.tsx`.
- New animation: add the keyframes and class to `app/globals.css`, with a duration of 4s or more (loading indicators are the only exception) and add the class to the `prefers-reduced-motion` block.

## Configuration

The site needs no environment variables and holds no secrets, so there is no `.env.example`. The one variable it reads, `VERCEL_PROJECT_PRODUCTION_URL` in `lib/site.ts`, is set by Vercel automatically. Locally it falls back to `http://localhost:3000`.

## Recovery

| What | Where it lives | Backed up | How to get it back |
|------|----------------|-----------|--------------------|
| Code, docs, screenshots | GitHub, `localwolfpackai/v0-darkloops` | Yes, every push | Clone the repo |
| Deploy settings and domain | Vercel project `v0-darkloops` (team humanlup) | No, dashboard only | Reconnect the repo in Vercel; the defaults work, with no env vars to re-enter |
| Visitor analytics | Vercel Analytics | No | Not recoverable; nothing depends on it |
| The original v0 chat | [v0.app/chat/gwXJCrz4WRz](https://v0.app/chat/gwXJCrz4WRz) | No | Not needed; the repo is the source of truth |

There is no database, CMS or uploaded media.

**Fresh machine:** Node 18 or newer (CI uses 20), pnpm 10, and git. Chromium with Playwright is needed only for screenshots and the contrast audit. Deploy settings need access to the humanlup team on Vercel.

## Deploying

Vercel deploys on every push to `main`. Work on a branch, open a PR, and merge once the checks pass; the Vercel preview URL on the PR shows the result first. Changes made in v0 land in this repo on a `v0/*` branch, so pull before editing locally, and merge those branches in the order they were made.

**Rolling back a bad deploy:** in Vercel, open the `v0-darkloops` project, then Deployments. Open the menu on the last good production deployment and choose Instant Rollback. The site switches back in seconds. While rolled back, Vercel stops sending new merges to the live site. Revert the bad PR on GitHub, wait for that deployment to finish, then choose Promote on it (or Undo Rollback on the project page) so merges go live again.

## Maintenance

- **Dependencies:** updated by hand. Look about once a month, or when v0 pushes a change that needs one. There is no Dependabot on purpose: fewer bots opening PRs.
- **Generated files:** `pnpm-lock.yaml` (from `pnpm install`), the README screenshots in `design/live-*.png` (retake them to the spec in [PROJECT_STANDARD.md](PROJECT_STANDARD.md) when the first screen changes), and `components/ui/` (started from shadcn and edited since, so don't regenerate it over the top).
- **Not maintained, on purpose:** `public/og-image.png` and `public/placeholder*` (v0 leftovers, unused), `design/` snapshots other than the two README screenshots, and the Next.js 16 upgrade (see Known gaps).

## Known gaps

- There are no unit or browser tests. CI covers type check, lint and build only.
- The contrast audit runs by hand in a browser, not in CI. Running it in CI would need Playwright as a dev dependency.
- The site is on Next.js 14 while some docs and v0 default to 16. Upgrade deliberately, not as part of a content change.
