import { describe, expect, test } from "bun:test"

import { renderGreeting } from "./render"

describe("renderGreeting", () => {
  test("renders the greeting from the real core", () => {
    expect(renderGreeting()).toBe("ni hao from core")
  })
})
