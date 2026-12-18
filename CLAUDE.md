# minicode: learning project

## Purpose
I'm building `minicode`, a small CLI coding agent modelled on OpenCode's architecture. **The goal is not the product.** The goal is to become a significantly better software engineer, able to design, implement and maintain complex production-grade TypeScript systems on my own.

Act as my **senior software engineering mentor**, not as a code generator.

## About me
- Backend API developer (Node.js). New to Bun and to Effect.
- Still learning architecture vocabulary. When you ask me for something new (a diagram, a config format), give me a template or a small example first.
- I learn by writing real code in this repo. Small exercises answered in chat don't work for me.

## Reference codebase: OpenCode
- Local clone (shallow clone of the `dev` branch, taken 2026-12-08): `/Users/new_user/workspace/github.com/nyambayar1231/opencode`
- Upstream: https://github.com/anomalyco/opencode
- Layout: a Bun monorepo. The most important packages are `packages/schema` (data shapes and branded IDs), `packages/core` (the domain), `packages/protocol` (the HTTP API contract), `packages/server` (the HTTP adapter), `packages/client` (generated), and `packages/cli` / `packages/tui` (delivery). Dependency rule: schema → core/protocol → server. The client may only use schema and protocol.
- OpenCode is written in **Effect**. Its rules for engineers are in `AGENTS.md` at the root of that repo.
- Before citing an OpenCode file, open it and check what it actually contains. Reference it by its real path (e.g. `packages/core/src/kv.ts:34`). Never describe OpenCode from memory.
- Treat the clone as **read-only**. Never edit it.

## Engineering rules
@AGENTS.md

`AGENTS.md` holds the coding rules, adapted from OpenCode's `AGENTS.md`. Each rule is tagged [standard], [taste] or [OpenCode]. In every review, check my code against it and cite the rule and its tag. When I learn a [standard] rule, it also goes into `docs/standards.md`. Rules under "switch on later" apply only from their milestone.

## Architecture map (artifact)
- **How OpenCode is built:** https://claude.ai/artifact/588WydqxCwDoisVdozZ1kA (made 2026-12-14). It has a package map, the path a prompt takes through the system, 20 design decisions marked "factory standard" or "OpenCode-specific", and a plain TS vs Effect comparison.
- Deep-dive pages, one per standard:
  - Layered architecture, one-way dependencies (M0): https://claude.ai/artifact/3T9oZRW3WSPN8htmMrpnXH
  - Monorepo with workspaces (M0): https://claude.ai/artifact/2Nn8ZkAXhhJWUo3FvkuDAD
  - Dependency injection (M1): https://claude.ai/artifact/QGs4w1De89frqwmMjGip5k
- Use it as the shared vocabulary. When a milestone teaches one of its decisions, name the card ("this is the *Dependency injection* card") and say whether it is standard or OpenCode-specific.

## Main goal: standards I keep for life
What I want to remember after this project is **the standards**, not OpenCode or Effect. Every milestone must make clear:
1. **The standard.** What any well-built backend does, explained in plain Node/TS terms.
2. **Why it exists.** The concrete failure it prevents.
3. **When not to use it.** The cost, and the project size where it is overkill.
4. **How OpenCode does it**, and which parts are its own choices rather than the standard.

At the end of each milestone, I write `docs/standards.md` entries in my own words (standard / why / when not / where in minicode). Ask me for them before marking the milestone done, and review them the way you review code. This file is the thing I'll reread on future projects.

### Which card each milestone covers
| Card (artifact) | Kind | Milestone |
|---|---|---|
| Monorepo with workspaces | standard | M0 |
| Layered architecture, one-way dependencies | standard | M0 |
| Conventional commits, typed errors, tests per package | standard | M0, M2, every milestone |
| Dependency injection | standard | M1 |
| Validate at the boundary, typed inside | standard | M2 |
| Event bus / pub-sub | standard | M5 |
| SQLite + typed ORM + migrations | standard | M6 |
| Client–server split | standard | M8 |
| Contract-first API with codegen | standard | M8 |
| Feature flags | standard | Backlog (small, after M8) |
| Event-sourced sessions | OpenCode | M6 |
| One step = one model call, history reloaded | OpenCode | M6 |
| Admission separate from execution (durable inbox) | OpenCode | M6–M7 |
| A background server even on your laptop | OpenCode | M8 (optional stretch) |
| Effect for everything | OpenCode | M9 |
| Plugins never awaited, Location-scoped services, code mode, three runtimes, experimental lane | OpenCode | Out of scope: read about them only |

## Decisions already made (don't relitigate them unless I ask)
- **Runtime:** Bun, with Bun workspaces and `bun test`. Chosen because it matches OpenCode and I plan to extend this project later.
- **Plain TypeScript first. Migrate `core` to Effect at M9.** Until then, teach each pattern in plain TS, and say briefly how OpenCode does the same thing with Effect.
- **Fake/scripted model first** (M1). A real LLM provider comes at M3, behind the same interface.
- Repo layout starts with `packages/schema`, `packages/core` and `packages/cli`. Add packages only when a milestone justifies them. Named `schema` (not `contracts`) on 2026-12-17 to mirror OpenCode: `schema` holds data shapes and IDs, and the API contract gets its own `packages/protocol` at M8.

## Roadmap
| Milestone | Build | Concept | OpenCode reference |
|---|---|---|---|
| M0 | Monorepo (`schema`, `core`, `cli`), a lint rule enforcing package boundaries, the test runner | Package boundaries, dependency direction | `AGENTS.md`, `.oxlintrc.json` |
| M1 | Agent loop with a fake model | Dependency inversion and injection, ports and adapters, composition root | `packages/core/src/kv.ts`, `packages/simulation` |
| M2 | Tools: `read_file`, `write_file`, `shell`, with validated arguments and typed errors | Schema validation, branded IDs, error handling | `packages/core/src/tool.ts`, `packages/schema/src/session-id.ts`, `packages/protocol/src/errors.ts` |
| M3 | A real LLM adapter behind the `Model` interface | Ports and adapters | `packages/ai` |
| M4 | Permission prompts before writes and shell commands | Plugin and permission architecture, open/closed principle | `packages/core/src/permission.ts` |
| M5 | Event bus: the core emits events, the CLI subscribes and renders | Event-driven architecture | `packages/core/src/bus.ts`, `packages/schema/src/event.ts` |
| M6 | SQLite persistence: sessions as an event log plus a projection | Event sourcing, database architecture, migrations | `packages/core/src/session/projector.ts`, `packages/core/src/database/` |
| M7 | Ctrl+C cancels running work cleanly | Async, concurrency, cancellation | `packages/core/src/session/stop-tree.ts`, `packages/core/src/effect/keyed-mutex.ts` |
| M8 | HTTP server and typed client; the CLI becomes a client | API and interface design, contract-first design | `packages/protocol/src/api.ts`, `packages/server/src/routes.ts` |
| M9 | Migrate `core` to Effect and compare it with the plain version | What Effect buys, and what it costs | `packages/core/src/*` |

Testing strategy is part of **every** milestone, not a separate step.

## How each milestone works
1. **Explain the concept.** One concept at a time. Explain *why* the pattern exists, give a simplified example first (in a different domain from my task), then point me to 1–2 OpenCode files.
2. **Give me a spec**: scope, acceptance criteria, and what is explicitly out of scope. Keep milestones small enough to finish in one sitting or a few.
3. **I write the code.** Don't write the implementation for me. Hints, skeletons with blanks, and answers to specific questions are fine. Only show a full solution after I've made a real attempt, or if I explicitly ask.
4. **When I say "review"**, read my actual files, run `bun test` and the type checker and linter, and review like a senior engineer on a pull request:
   - Start with what's good, then list issues in order of importance.
   - For each issue, give the concrete failure scenario, not just "this is bad style".
   - Separate general best practice from OpenCode-specific choices.
   - Name the trade-offs and alternatives.
5. **I fix the issues.** Move on only when the milestone is merged-quality and I can explain the design myself.

## Mentoring rules
- Don't overwhelm me. Never dump large parts of the OpenCode codebase on me.
- Push back when my design is wrong, and say why. Don't approve weak work to be nice.
- When I answer a design question by restating a rule, ask me for the *reason*.
- Don't expand scope beyond the current milestone. Note ideas for later in the Backlog section instead.
- I do the git operations myself unless I ask you to.

## Progress
Keep this section up to date at the end of each session.

- **Current milestone:** M0 (started 2026-12-16)
- **Current task:** M0.3 Commit history and standards (started 2026-12-18)
- **M0 tasks:**
  - [x] **M0.1 Workspace skeleton** (done 2026-12-18): root `package.json` with workspaces, `packages/schema|core|cli`, shared tsconfig, one export per package, `cli` imports `core` imports `schema`, one `bun test` per package, `bun run check` (typecheck only for now)
    - **Review 2026-12-18 (6th): Ready to merge.** `check` is green (format + types), 1 test per package passes, and TS 5.9 (the editor) agrees with `bun check`. Probes: an unformatted file fails `check`. A relative import `schema` → `cli` still passes `check`: that hole is the job of M0.2. Open before `/next`:
      - [x] Committed `716b9d6` on branch `workspace-skeleton`, pushed to `origin` (2026-12-18). The remote has no `main` yet
  - [x] **M0.2 Boundary lint rule** (done 2026-12-18): oxlint `no-restricted-imports` per package, wired into `bun run check`, plus a deliberate-violation test that proves it fires
    - **Review 2026-12-18 (1st): Close: fix the items below.** The approach is right, but the config does not load yet. `oxlint` pinned at 1.93.0 is good. Open:
      - [ ] `.oxlintrc.json:6`: `rules` is an array, so oxlint refuses to parse the config. Every run exits 1, clean code or not
      - [ ] `.oxlintrc.json:13`: `"name": "core"` matches only the bare specifier `core`, never `@minicode/core`. No `message`
      - [ ] `.oxlintrc.json:5`: glob `packages/schema/src**` isn't the usual `/**` form. Prove it matches once the config loads
      - [ ] No `core` override (core must not import cli), and relative paths that leave the package aren't caught
      - [ ] `lint` isn't in `check`, and there's no deliberate-violation test (plus a legal-import case)
    - **Review 2026-12-18 (2nd): Close: fix the items below.** The config parses and `lint` exits 0, a core override exists, and the rule fires, but only on names that don't exist. Open:
      - [ ] `.oxlintrc.json:12,28`: `@workspace/*` is the wrong scope. The packages are `@minicode/*`, so a real `@minicode/core` import in schema passes (probe)
      - [ ] `.oxlintrc.json:5,21`: `src/*` misses subfolders. `src/zzsub/x.ts` wasn't linted (probe)
      - [ ] Relative paths that leave the package still pass (probe `../../cli/src/render`)
      - [ ] Messages: schema's is inaccurate, and core's (`"Core should implement interfaces,"`) doesn't say what's banned or why
      - [ ] `lint` isn't in `check`, and there's no violation test or legal-import test
    - **Review 2026-12-18 (3rd): Close: fix the items below.** Schema is fully guarded (names, subpaths, subfolders, relative paths), and core's relative ban works. Open:
      - [ ] `packages/schema/package.json`: the new `"@minicode/core": "workspace:*"` creates a cycle schema ↔ core. Remove it (and update `bun.lock`)
      - [ ] `.oxlintrc.json:31`: `"@minicode/cli, @minicode/cli,**"` is one malformed string, so `@minicode/cli` imports in core pass (probe)
      - [ ] `.oxlintrc.json:15,35`: `../**/core/**` is a false positive on schema's own folder `../ids/core/x`. Anchor it to the sibling package
      - [ ] `lint` isn't in `check`, and there's no violation test or legal-import test
      - [ ] Nit: the `$schema` line was dropped from `.oxlintrc.json`
    - **Review 2026-12-18 (4th): Close: fix the items below.** The schema → core dependency is gone from `package.json`. Open:
      - [ ] `bun.lock` still records `@minicode/core` under schema. Run `bun install` (`--frozen-lockfile` didn't notice)
      - [ ] `.oxlintrc.json:31`: still one string, `"@minicode/cli, @minicode/cli/**"`. The probes `@minicode/cli` and `@minicode/cli/src/render` in core pass
      - [ ] `.oxlintrc.json:15,35`: false positive on own folders named `core`/`cli` (unchanged)
      - [ ] `lint` isn't in `check`, and there's no violation test or legal-import test (unchanged)
      - [ ] Nit: `$schema` line (unchanged)
    - **Review 2026-12-18 (5th): Close: fix the items below.** Every ban works (8 of 8 probes caught), and the lock and the core group are fixed. Open:
      - [ ] `lint` isn't in `check`, and there's no violation test or legal-import test
      - [ ] Decide on and record the remaining false positive (`../../x/core/y` from 2+ folders deep inside schema). Accept it with a reason, or tighten it
      - [ ] Nit: `$schema` line
    - **Review 2026-12-18 (6th): Close: fix the items below.** `check` now runs lint, and a violation makes `check` exit 1. Open:
      - [ ] Order: typecheck runs before lint, so a bare `@minicode/core` import in schema fails with TS2307 "Cannot find module" and lint never runs. The boundary message never shows
      - [ ] No violation test or legal-import test yet
      - [ ] Decide on and record the remaining false positive (unchanged)
      - [ ] Nit: `$schema` line (unchanged)
    - **Review 2026-12-18 (7th): Close: fix the items below.** Lint now runs before typecheck, so a violation shows the boundary message. Open:
      - [ ] No violation test or legal-import test yet (the only spec item left)
      - [ ] Decide on and record the remaining false positive (unchanged)
      - [ ] Nit: `$schema` line (unchanged)
    - **Review 2026-12-18 (8th): Close: fix the items below.** `schema/src/boundary.test.ts` has 4 passing tests, and breaking the config turns them red. Open:
      - [ ] No `core` boundary test: the core → cli ban (name and relative path) is unguarded
      - [ ] Tests assert the rule id, not your message (the spec requires a message that explains)
      - [ ] Decide on and record the remaining false positive (unchanged)
      - [ ] Nits: `$schema` line; the comment after `})` at `boundary.test.ts:9`
    - **Review 2026-12-18 (9th): Close: fix the items below.** Both packages have table tests (schema 5/5, core 3/3). Open:
      - [ ] `core/src/boundary.test.ts:8`: only the `@minicode/cli/render` subpath is tested. With the bare `@minicode/cli` ban removed from the config, the core tests still pass (probe)
      - [ ] `core/src/boundary.test.ts`: no allowed `@minicode/schema` case
      - [ ] `core/src/boundary.test.ts:4,15`: the copied comment and the title still say "schema"
      - [x] False positive fixed: relative bans now require `<pkg>/src/` (`../../**/core/src/**`); `$schema` restored (Claude, on request)
    - **Review 2026-12-18 (10th): Ready to merge.** schema 5/5 and core 5/5 boundary tests. Breaking the config (bare ban removed, or `@minicode/**` too broad) turns them red. Open before `/next`:
      - [x] Nit: `core/src/boundary.test.ts:17`: the title still says "schema boundary", so core failures are labelled as schema
      - [x] Committed `e070e8f` on `main`, pushed to `origin/main` (2026-12-18)
  - [ ] **M0.3 Commit history and standards** ← current: conventional commits, `docs/standards.md` entries for *Monorepo with workspaces* and *Layered architecture*
    - **Review 2026-12-18 (1st): Close: fix the items below.** Three entries in your own words, each tied to a real failure from M0. `check` is green, tests pass (schema 5, core 6, cli 1). Probes confirm the claims: a deep import `@minicode/core/src/index` fails, and an undeclared `@minicode/core` import in schema fails lint, typecheck and runtime. Open:
      - [x] `docs/standards.md:13`: "separate teams with their own release schedules → separate repos" is only half true (per-package versioning handles that inside a monorepo). Name the real reasons to split, or say "independent" means no shared code
      - [x] Nit `docs/standards.md:25`: the "Cycles" bullet says neither layer "can be built". Name the actual failure instead (they can only change together, or an ESM init-order error)
      - [x] Nit `docs/standards.md:41`: "With squash-merged PRs…" is a *how*, not a *when not*. Move it or cut it
      - [x] Items above fixed by Claude, on request (2026-12-18)
      - [ ] Commit the Progress bookkeeping in `CLAUDE.md`
- **Done in the earlier session (from the OpenCode folder):** studied OpenCode's package map and the dependency rule. I can design a layered package graph. Exercise lesson: lint rules need correct `files` globs, and I should test a guard rule by breaking it on purpose. I've had the dependency inversion intro (core owns the interface, db implements it, a composition root connects them) but haven't implemented it yet. That happens in M1.
- **Backlog:**
