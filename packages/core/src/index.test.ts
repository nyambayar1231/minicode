import { test, expect, describe } from "bun:test"

import { greeting } from "./index"

describe("Greetings", () => {
  test("greeting in chinese", () => {
    expect(greeting()).toEqual({
      text: "ni hao from core",
    })
  })
})
