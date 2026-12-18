---
description: Review my current milestone work like a senior engineer on a pull request
argument-hint: "[optional: files or a topic to focus on]"
allowed-tools: Bash(git status:*), Bash(git diff:*), Bash(git log:*)
---

Review my work on the current minicode milestone. Follow "How each milestone works", step 4, in CLAUDE.md, and the rules in AGENTS.md.

## Context
- Git status: !`git status --short`
- Recent commits: !`git log --oneline -10 2>/dev/null || echo "no commits yet"`

Focus, if I gave one: $ARGUMENTS

## Steps
1. **Find the target.** Read the Progress section of CLAUDE.md to get the current milestone and task, and the spec you gave me for it. If the spec isn't written there or isn't in this conversation, say so and review against the roadmap row for that milestone.
2. **Read my actual code.** Read every changed or untracked file in full, not only the diff. Don't review from memory or from what I say I did.
3. **Run the checks.** Run whatever the repo has: `bun test` in each package that has tests, the type check, the linter, and `bun run check` if it exists. If a milestone guard exists (for example the package-boundary lint rule), break it on purpose with a temporary import, confirm that it fails, then undo the change. Report the real output. If a check doesn't exist yet but the milestone needs it, that is a finding.
4. **Write the review** in this order:
   - **Verdict**, in one line: "Ready to merge", "Close: fix the items below", or "Not yet: rethink the design".
   - **What's good.** Be specific: name the file and the decision.
   - **Issues, most important first.** For each one: the file and line (`path:line`), the concrete failure scenario (the input or change that breaks it, and what happens), the AGENTS.md rule it breaks with its tag ([standard], [taste] or [OpenCode]), and a hint toward the fix. **Don't write the fix for me**, unless I asked or I've already made a real attempt at this issue.
   - **Acceptance criteria.** Go through each criterion from the spec: met, not met, or not tested.
   - **Trade-offs worth knowing.** One or two alternatives a senior engineer would consider, and why this milestone chose what it did.
   - **Standards notes.** Check that `docs/standards.md` has my entries for this milestone's standards (standard / why / when not / where in minicode). Review them like code: point out anything vague, wrong or copied instead of explained.
5. **Ask one "why" question** about the design, to check that I understand it and am not just following the rule. If I answer by restating a rule, ask for the reason.
6. **Update CLAUDE.md Progress.** Record the date, the verdict, and the open issues as a short checklist under the current milestone. Change nothing else in the file.

Don't edit my source files during a review. Don't move to the next task; that is `/next`.
