# minicode engineering rules

These are the rules for code in this repo, adapted from OpenCode's `AGENTS.md`
(`/Users/new_user/workspace/github.com/nyambayar1231/opencode/AGENTS.md`). Effect-only and
OpenCode-product rules are left out until the milestone that needs them.

Each rule is tagged:
- **[standard]**: good practice in almost any TypeScript backend. Keep it on future projects.
- **[taste]**: a reasonable house style that OpenCode picked. Other good teams choose differently. Follow it here, but don't treat it as universal.

Each rule has a short *why*. In reviews, cite the rule, and say whether it is standard or taste.

## Architecture

- **[standard]** Dependencies point one way: `schema` → `core` → `cli`. `schema` imports no other package of ours. `core` never imports `cli`. A lint rule enforces this. A comment alone is not enough.
  *Why:* the inner layers stay testable and reusable, and a change in the UI can't break the domain.
- **[standard]** The composition root wires everything. Only the entry point (`cli`) picks concrete implementations (real model or fake, SQLite or in-memory). `core` receives them through interfaces it owns.
  *Why:* you can swap an implementation without touching the domain, and tests need no mocking library.
- **[standard]** Generated files are never edited by hand. Change the source and regenerate. (Applies from M8, when the client is generated.)
  *Why:* a hand edit is silently lost the next time someone regenerates.

## Validation and types

- **[standard]** Validate unknown values once, at the boundary that owns them: CLI input, HTTP body, file contents, model output, environment variables. Pass typed values inward. Don't repeat `typeof x === "object"` checks on values a schema or constructor already guarantees.
  *Why:* duplicated checks drift apart, and they hide which layer is responsible for the data.
- **[standard]** No `any`. Use `unknown` at the boundary and narrow it with a schema.
  *Why:* `any` turns off the type checker for everything it touches.
- **[standard]** Use branded IDs (`SessionID`, `ToolCallID`) for identifiers, not bare `string`.
  *Why:* the compiler catches passing a session ID where a message ID was expected.
- **[taste]** Rely on type inference. Write explicit types only on exports or where they make the code clearer.

## Errors

- **[standard]** Expected failures are typed values (a tagged error class or a result type) that the caller must handle. Unexpected bugs may throw.
  *Why:* the signature shows the caller what can go wrong. A thrown string shows nothing.
- **[standard]** Avoid `try`/`catch` where you can. Catch only at a boundary that can do something useful (turn it into a typed error, show it to the user, retry). Never write a `catch` that only logs and continues.
  *Why:* broad catches swallow bugs and leave state half-updated.

## Functions and control flow

- **[standard]** The main function reads as the happy path. Move validation branches and supporting details into small, well-named helpers **below** it.
- **[standard]** Use early returns and avoid `else`.
  *Why:* less nesting, and each condition is handled once, near the top.
- **[standard]** Prefer `const`. Use a ternary or an early return instead of `let` plus reassignment.
- **[taste]** Don't extract a single-use helper unless it names a real concept (`requireConfig`, `readMetadata`) or hides a genuinely complex boundary. Keep code in one function unless it is reused or composable.
- **[taste]** Inline a value that is used only once (`await Bun.file(path.join(dir, "x.json")).json()`).
- **[taste]** Prefer `map`, `filter` and `flatMap` over `for` loops. Use type-guard filters so inference survives. A plain loop is fine when it is clearer, for example for paging or early exit.
- **[taste]** Avoid unnecessary destructuring. Use `obj.a` to keep the context visible.
- **[standard]** Comment the non-obvious: constraints, surprising behaviour, why something is done this way. Don't comment what the code already says.

## Imports and runtime

- **[taste]** Never alias imports (`import { a as b }`) and never use star imports (`import * as X`). If a namespace is needed, the module exports it by name and you import that.
  *Why (OpenCode's):* a module has the same name everywhere in the codebase, which makes it easy to search.
- **[standard]** Lazy-load (dynamic `import()`) heavy modules used only on some code paths, in startup-sensitive entry points such as the CLI.
- **[taste]** Use Bun APIs where they exist (`Bun.file`, `Bun.spawn`, `bun:sqlite`).

## Scope discipline

- **[standard]** Before adding complexity for an unlikely race condition or security edge case, write down the concrete failure, how likely it is, and what the fix costs, then decide. Don't add theoretical robustness silently.
  *Why:* speculative complexity is the most common way small systems become unmaintainable.
- **[standard]** One logical change per commit or PR.

## Testing

- **[standard]** Avoid mocks. Test against real implementations or simple in-memory fakes that implement the same interface. Don't touch `globalThis` unless there is no other way.
  *Why:* mocks test that you called something, not that the system works, and they break on every refactor.
- **[standard]** Test the actual implementation. Never copy the logic you are testing into the test.
- **[standard]** Run tests from the package directory (`packages/core`), not the repo root.
- **[standard]** A guard (lint rule, boundary check) gets a test that breaks it on purpose, to prove it fires.

## Checks

- **[standard]** One canonical command runs lint and type checks for the whole repo: `bun run check`. CI and I run the same command.
- **[standard]** During focused work, type-check only the package you are changing.

## Git

- **[standard]** Conventional commits: `type(scope): summary`. Types: `feat`, `fix`, `docs`, `chore`, `refactor`, `test`. The scope is one package name (`core`, `cli`, `schema`) or is left out.
- **[taste]** Branch names: at most three hyphenated words, no slashes or prefixes (`agent-loop`, `tool-errors`).

## Rules that switch on later

### Database (M6)
- **[taste]** Drizzle columns use snake_case field names, so column names never have to be repeated as strings.
- **[standard]** Schema changes go through generated migrations, never hand-edited live tables.

### Sessions and events (M6–M7)
- **[standard]** Events record minimal new facts only. Don't store anything you can derive by replaying earlier events. Projections (read models) may add derived data for convenience.
- **[OpenCode]** Admission is separate from execution: `prompt()` records the prompt durably (inbox), then wakes the runner. It never calls the model directly.
- **[OpenCode]** One step is one model call that continues from history reloaded from the database. No in-memory tool loop.
- **[standard]** Retrying with the same ID is idempotent: the first write wins, and a retry with the same ID doesn't create a duplicate.

### API (M8)
- **[standard]** The API contract is the source of truth, and the client is generated from it.
- **[OpenCode]** New endpoints start under `/api/experimental/...` and graduate later.

### Feature flags (backlog)
- **[standard]** Risky or multi-PR features go behind a flag. You ship by deleting the flag and every check that reads it.

### Effect (M9)
- In Effect generators, bind a service to a named variable before calling it. Never write `yield* (yield* Foo.Service).bar()`.
- Don't return an `Effect` from helpers that do no effectful work. Parsing and validation stay synchronous.
