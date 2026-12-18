import { afterEach, expect, test } from "bun:test"
import { rm } from "node:fs/promises"

// The probe must live under src/ so the schema override in .oxlintrc.json applies to it
const probe = `${import.meta.dir}/__boundary-probe.ts`

const cases = [
  { source: `import "@minicode/core"`, banned: true },
  { source: `import "@minicode/cli/render"`, banned: true },
  { source: `import "../../core/src/index"`, banned: true },
  { source: `import "../../cli/src/render"`, banned: true },
  { source: `import "./index"`, banned: false },
]

afterEach(() => rm(probe, { force: true }))

test.each(cases)("schema boundary: $source (banned: $banned)", async (c) => {
  const result = await lint(c.source)
  expect(result.output.includes("no-restricted-imports")).toBe(c.banned)
  expect(result.exitCode === 0).toBe(!c.banned)
})

async function lint(source: string) {
  await Bun.write(probe, `${source}\n`)
  const proc = Bun.spawn(["bunx", "oxlint", probe], { cwd: import.meta.dir, stdout: "pipe" })
  return { exitCode: await proc.exited, output: await new Response(proc.stdout).text() }
}
