# Project standard

Every project should be easy to **recognize, understand, run, recover and safely change**, for people and for coding agents, including you months from now. DarkLup is the reference: each item below points at the file that shows it done. Copy this file into a new repo and work down the checklist at the end.

Not every repo earns the full standard. See [Which repos get what](#which-repos-get-what) before starting.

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

## 3. One install, one check, and CI runs the same thing

- The README gives one install command and one check command. Nothing else is needed to know the project is healthy.
- `package.json` has `typecheck`, `lint`, `build` and `check` (all of them in a row, plus `test` where there are tests).
- A GitHub Action installs from the lockfile (`pnpm install --frozen-lockfile`, `npm ci`) and runs that same `check` on pull requests and pushes to `main`. Reference: [.github/workflows/checks.yml](.github/workflows/checks.yml).
- CI is the gate. Local hooks are a convenience, not a substitute.
- No build bypasses: no `ignoreBuildErrors`, no `ignoreDuringBuilds`. A green build should mean clean code.
- A workflow that is switched off (runs only on `workflow_dispatch`, or just echoes a message) is not CI. Replace it with a real one or delete it, so the repo doesn't look covered when it isn't.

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

## Part two: future you can resume safely

The sections above make a project easy to understand. These make it easy to pick back up after weeks away, on a new machine, or after something breaks.

## 10. A resume note with state and next step

One block, at the top of one file, that answers: what works, what's unfinished, the next concrete action, and `Last verified: YYYY-MM-DD`. Update it at every pause instead of appending. Use `START-HERE.md` for client projects and a `# RESUME HERE` block at the top of `SESSION-LOG.md` for everything else. `AGENTS.md` points to it so an agent reads it first. Reference: [SESSION-LOG.md](SESSION-LOG.md).

## 11. Configuration is listed, secrets are named

- `.env.example` lists every variable the code reads, each with a one-line comment: what it does, whether it's a secret, where the real value lives (Vercel, 1Password) and what happens when it's unset.
- Optional values are commented out. Secrets are left empty. Copying the file unchanged must still build.
- A repo with no variables says so in its maintenance guide, so nobody goes looking.

## 12. Recovery: where everything important lives

A short table in the maintenance guide: each thing that matters (code, content, environment variables, domain, database, uploaded media, analytics), where it lives, whether it's backed up, and how to get it back. Anything that exists only in a dashboard (Vercel env vars, a CMS, a domain registrar) is named, because git won't save it.

Add a fresh-machine list: what the setup assumes but doesn't install (system tools, accounts, API access, local services), so the environment can be rebuilt from nothing.

## 13. Safe changes and rollback

- Try risky changes on a branch and look at the preview deploy before merging.
- Database or content migrations: how they run, and how to undo them, written down before the first one.
- Rollback steps for a bad deploy, in plain words. On Vercel: Instant Rollback to the last good deployment. That pauses automatic deploys to the live site, so after reverting the PR, promote the new deployment (or Undo Rollback) to turn them back on.

## 14. Expected results

For each main command, say what success looks like and where its output goes ("prints `✓ Compiled successfully` and writes `.next/`"). A failure months later is much easier to read when you know what normal looked like.

## 15. Maintenance, including what you don't maintain

- How dependencies get updated, and how often (a monthly look is plenty for a small site).
- Which files are generated (screenshots, lockfiles, shadcn primitives) and how to regenerate them.
- What is deliberately not maintained: leftovers, experiments, a framework upgrade you're putting off. Saying so stops agents from "fixing" it.

## 16. Decisions and sharp edges

A short list in `AGENTS.md`: each non-obvious choice or known trap, one line, dated, with the reason. "Next 14, not 16: upgrade deliberately" saves rediscovering it. Reference: [AGENTS.md](AGENTS.md).

## Default automation, by kind of repo

Turn on only what fits the repo. Every automated job is something running behind your back, so less is better.

| Kind of repo | Check and CI | Dependency updates | Other |
|--------------|--------------|--------------------|-------|
| Live or client site | Yes | Monthly, grouped, never auto-merged | Keep the content and link checks it already has |
| Active app or prototype | Yes | No, until it goes live | |
| Template or starter | Yes, with tests | Monthly, grouped | |
| Docs, notes or link lists | Only a link check, if it has many links | No | |
| Config, vault or assets | No build CI; the nightly backup is the safety net | No | |
| Dormant or half-built | No | No | Harvest the best parts, then archive |
| Archived | Nothing | Nothing | |

- **Secrets:** keep `.env*` in `.gitignore` with `.env.example` allowed. Turn on GitHub secret scanning and push protection on public repos (Settings, Code security). Private repos on a personal plan may not offer it.
- **Runtime pin:** `.nvmrc` plus `packageManager` in `package.json`, so CI, Vercel and your machine use the same versions.
- **Releases:** only for milestones (a launch, a client handoff). A site that deploys on merge doesn't need a release pipeline.

## Which repos get what

Bring a repo up to the standard only when you're about to work in it. For a dormant or half-built repo, don't add CI or docs: pull out the parts worth keeping (a component, a prompt, a pattern) into an active repo or a reference folder, then archive it.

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
- [ ] A resume note says what works, what's unfinished and the next action, with a date
- [ ] `.env.example` lists every variable, or the docs say there are none
- [ ] Recovery table: where everything important lives and how to get it back
- [ ] Rollback steps written down
- [ ] Each main command says what success looks like
- [ ] Decisions and sharp edges listed in `AGENTS.md`
- [ ] Automation matches the kind of repo, and nothing is switched on that isn't needed
