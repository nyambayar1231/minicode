# Standards I keep

## Monorepo with workspaces

**Standard:** Related packages live in one repo. Each has its own `package.json` (name, dependencies, public entry point), and the package manager links them locally.

**Why:**

- _Hidden dependencies:_ a package can only import what it declares, so a new dependency is a visible diff line (the schema ↔ core cycle showed up in `package.json`).
- _Reaching into internals:_ `exports` blocks deep imports like `@minicode/core/src/x`.
- _Version skew:_ one commit changes a shared type and all its consumers, and `bun run check` proves they agree.

**When not:** Each package costs its own `package.json`, `tsconfig.json`, scripts and `--filter` commands. That's overkill for a small app with one deployable, where folders plus a lint rule are enough. Split into separate repos when the code must have different access (open source vs private), uses a different language or toolchain, or shares no code at all. Separate release schedules alone aren't a reason: each package in a monorepo can be versioned and released on its own.

**Where in minicode:** root `package.json` (`workspaces`, `check`); `packages/*/package.json` (`workspace:*` dependencies, `exports`); `tsconfig.base.json`.

## Layered architecture

**Standard:** Split the code into layers, and let dependencies point one way only: from outer layers (UI, delivery) to inner ones (domain, data shapes). Here that's `cli` → `core` → `schema`. `schema` imports nothing of ours, and `core` never imports `cli`. A tool enforces this, because a comment alone gets ignored.

**Why:**

- _Testing:_ if `core` imports `cli/render`, a core test pulls in the terminal UI, so you can't test or reuse the domain on its own.
- _Blast radius:_ a change to the UI can't break the domain, because the domain doesn't know the UI exists.
- _Cycles:_ once two layers import each other (schema ↔ core), they become one unit: neither can change, be tested or be reused without the other. With ESM, a cycle can also fail at startup with `Cannot access 'x' before initialization`, depending on which module loads first.

**When not:** You pay for it with more packages, a lint config to maintain, and sometimes an interface just to keep the arrow pointing the right way. That's overkill for a script or a prototype of a few hundred lines with a single entry point, which nothing else reuses.

**Where in minicode:** `.oxlintrc.json` (`no-restricted-imports` per package, for both package names and relative paths); `packages/schema/src/boundary.test.ts` and `packages/core/src/boundary.test.ts` (they break the rule on purpose to prove it fires); `bun run check` runs lint before typecheck.

## Conventional commits

**Standard:** Every commit message follows `type(scope): summary`, for example `fix(core): stop loop after max steps`. Types: `feat`, `fix`, `docs`, `chore`, `refactor`, `test`. The scope is the package, or you leave it out.

**Why:**

- _Readable history:_ `git log --oneline` shows what kind of change each commit is, and `git log --grep '^fix'` finds every bug fix.
- _One change per commit:_ if no single type fits a commit, it's doing two things, so split it.
- _Automation:_ release tools (semantic-release, release-please) read the types to choose the version bump and write the changelog.

**When not:** It's overhead on a throwaway repo nobody reads.

**Where in minicode:** the Git section of `AGENTS.md`. Not enforced yet. My first commits, checked:

- `716b9d6 feat: add bun workspace skeleton…`: should be `chore`. It's setup, and a user gets no new behaviour from it.
- `e070e8f feat: enforce package boundaries…`: should be `chore`. Lint config and its tests are tooling, not a feature.
- `0d7593c test(core): label boundary tests as core`: correct.

These are already pushed, so I'm leaving them as they are.
