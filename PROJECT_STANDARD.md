# Project standard

Every project should be easy to **recognize, understand, run and safely change**, for people and for coding agents. DarkLup is the reference: each item below points at the file that shows it done. Copy this file into a new repo and work down the checklist at the end.

## 1. The README shows the product before the setup

Order, top to bottom:

1. Name, then one sentence on what it is and who it is for.
2. Live link.
3. Desktop and mobile screenshots side by side, each with alt text that says what is on screen.
4. A short feature map (what is on the site or in the app).
5. How it was built: stack, hosting.
6. Run it: install, dev, and the one check command.
7. Repo map (a short tree of where things live).
8. Links to the other docs.

Screenshots live in `design/live-desktop.png` (1440 by 900 viewport at 2x) and `design/live-mobile.png` (390 by 664 viewport at 3x), dark theme. Retake them whenever the first screen changes. Reference: [README.md](README.md).

## 2. AGENTS.md is operational

It names the project (and its spelling), the stack, a table of real commands, numbered rules, a repo map and a "before you finish" checklist. Every rule must be concrete enough to check, and **true in the code today**. If the code and a rule disagree, fix one of them in the same PR. Reference: [AGENTS.md](AGENTS.md).

## 3. One check command, enforced in CI

- `package.json` has `typecheck`, `lint`, `build` and `check` (all three in a row).
- A GitHub Action runs `pnpm check` on every PR. Reference: [.github/workflows/checks.yml](.github/workflows/checks.yml).
- No build bypasses: no `ignoreBuildErrors`, no `ignoreDuringBuilds`. A green build should mean clean code.

## 4. Facts and copy live in one place

- User-facing copy and project config in one file (`lib/content.ts`), not scattered through components.
- The canonical URL in one file (`lib/site.ts`), used by metadata, sitemap and robots.

## 5. Token definitions are separate from token usage

- Literal color values appear only where tokens are defined (`app/globals.css`), plus the few places that must be literal (the `themeColor` meta, docs that show the value).
- Components use semantic classes. Tints and glows mix a token (`color-mix(in oklab, var(--accent) 20%, transparent)`) instead of a raw `rgba()`.
- Examples given to agents follow the same rule. An example that breaks a rule teaches agents to break it.

## 6. Accessible by default, and claims are verified

- Skip link, visible focus rings, `aria-label` on icon-only buttons, one `h1` per page, alt text on informative images.
- Decorative effects are `aria-hidden` and never gate content.
- Motion: ambient loops 4s or longer, nothing flashes, all of it off under `prefers-reduced-motion`. Loading indicators are the only exception.
- "Meets WCAG AA" is a result, not a goal. Run a contrast audit in both themes and record when it last passed. Reference: [scripts/contrast-audit.js](scripts/contrast-audit.js).

## 7. Agent context sits next to what it describes

For design systems, component catalogs and internal tools: each section carries a short directive, structured facts and a copyable prompt, also rendered as machine-readable JSON. When the thing changes, its note changes in the same commit. Reference: [components/agent-note.tsx](components/agent-note.tsx).

## 8. A maintenance guide that admits its gaps

`SETUP_AND_MAINTENANCE.md` covers how to run the checks, how theming and metadata work, an image inventory, how to reuse the setup, and a **known gaps** list naming what is not automated yet. Reference: [SETUP_AND_MAINTENANCE.md](SETUP_AND_MAINTENANCE.md).

## 9. Metadata is generated, not hand-made

`sitemap.ts`, `robots.ts`, a generated OG image and an SVG favicon, all reading the canonical URL from one place.

## Portable versus DarkLup-specific

| Copy as-is | Replace per project |
|------------|---------------------|
| README layout and screenshot spec | Name, copy, screenshots |
| AGENTS.md structure and checklist | The rules' specific tokens and components |
| `check` script and the Checks workflow | |
| Token names and theme plumbing (`next-themes`, `:root` light, `.dark` dark) | Palette values in `app/globals.css` |
| `lib/site.ts`, `sitemap.ts`, `robots.ts` | Routes, OG card design, favicon |
| `AgentNote` shape (directive, usage facts, prompt) | The note contents in `lib/content.ts` |
| `scripts/contrast-audit.js` | |
| | Everything named `lupo-*`, the logo, the effects |

## Checklist for a new or existing repo

- [ ] README follows section 1, with current desktop and mobile screenshots
- [ ] AGENTS.md exists and every rule matches the code
- [ ] `pnpm check` (or the stack's equivalent) exists and CI runs it on PRs
- [ ] No type or lint bypasses in the build config
- [ ] Copy and the canonical URL each live in one file
- [ ] No raw colors in components
- [ ] Contrast audit passes in every theme, and the date of the last run is recorded
- [ ] SETUP_AND_MAINTENANCE.md lists the known gaps honestly
