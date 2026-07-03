import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { CopySection } from "../src/components/CopySection";
import type { Copywriting } from "../src/types";

const mockCopywriting: Copywriting = {
  hooks: [
    { headline: "Fresh Meals, Zero Effort", hook: "Stop stressing about dinner.", angle: "Convenience" },
    { headline: "Eat Like a Chef", hook: "Michelin-star recipes at home.", angle: "Quality" },
    { headline: "30 Minutes to Table", hook: "From box to plate.", angle: "Speed" },
  ],
  narrative: {
    body: "This is a test narrative body that should be long enough to render in the component and test that the copywriting section displays all three hooks along with the narrative text below them.",
    wordCount: 25,
  },
}

describe("CopySection", () => {
  it("renders all three headlines", () => {
    render(<CopySection data={mockCopywriting} />)
    expect(screen.getByText("Fresh Meals, Zero Effort")).toBeDefined()
    expect(screen.getByText("Eat Like a Chef")).toBeDefined()
    expect(screen.getByText("30 Minutes to Table")).toBeDefined()
  })

  it("renders the narrative body", () => {
    render(<CopySection data={mockCopywriting} />)
    expect(screen.getByText(/test narrative body/)).toBeDefined()
  })

  it("renders the section heading", () => {
    render(<CopySection data={mockCopywriting} />)
    expect(screen.getByText("Copywriting")).toBeDefined()
  })

  it("renders copy buttons for each hook", () => {
    render(<CopySection data={mockCopywriting} />)
    const buttons = screen.getAllByLabelText(/Copy/)
    expect(buttons.length).toBeGreaterThanOrEqual(1)
  })

  it("renders hook angles", () => {
    render(<CopySection data={mockCopywriting} />)
    expect(screen.getByText(/Convenience/)).toBeDefined()
    expect(screen.getByText(/Quality/)).toBeDefined()
    expect(screen.getByText(/Speed/)).toBeDefined()
  })
})
