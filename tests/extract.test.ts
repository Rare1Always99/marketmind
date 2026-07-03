import { describe, it, expect } from "vitest";

function extractJSON(text: string): string {
  const jsonMatch = text.match(/\{[\s\S]*\}/)
  if (jsonMatch) return jsonMatch[0]
  throw new Error("No JSON object found in response")
}

describe("extractJSON", () => {
  it("extracts JSON from plain response", () => {
    const input = JSON.stringify({ foo: "bar" })
    expect(extractJSON(input)).toBe(input)
  })

  it("extracts JSON with surrounding text", () => {
    const json = JSON.stringify({ strategy: "test" })
    const input = `Here is the result:\n${json}\n\nLet me know if you need changes.`
    expect(extractJSON(input)).toBe(json)
  })

  it("extracts nested JSON", () => {
    const json = JSON.stringify({
      copywriting: { hooks: [{ headline: "Test" }] },
    })
    expect(extractJSON(json)).toBe(json)
  })

  it("extracts JSON with escaped characters", () => {
    const json = '{"text": "line1\\nline2\\ttab"}'
    expect(extractJSON(json)).toBe(json)
  })

  it("throws on text with no JSON", () => {
    expect(() => extractJSON("Just plain text")).toThrow("No JSON object found")
  })

  it("throws on empty string", () => {
    expect(() => extractJSON("")).toThrow("No JSON object found")
  })

  it("extracts JSON containing arrays", () => {
    const json = JSON.stringify({
      hooks: ["a", "b", "c"],
      palette: ["#FF5733", "#33FF57"],
    })
    const input = `\`\`\`json\n${json}\n\`\`\``
    expect(extractJSON(input)).toBe(json)
  })
})
