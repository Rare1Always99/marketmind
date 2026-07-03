import { describe, it, expect } from "vitest";
import { MarketingStrategySchema, InputPayloadSchema } from "../src/lib/schemas";
 describe("InputPayloadSchema", () => {
  const validPayload = {
    productBrief: "A meal-kit service delivering chef-curated recipes with pre-portioned ingredients.",
    toneOfVoice: "Professional",
    platformFocus: "Landing Page",
  }

  it("accepts a valid payload", () => {
    const result = InputPayloadSchema.safeParse(validPayload)
    expect(result.success).toBe(true)
  })

  it("rejects brief shorter than 10 characters", () => {
    const result = InputPayloadSchema.safeParse({ ...validPayload, productBrief: "Hi" })
    expect(result.success).toBe(false)
  })

  it("rejects brief longer than 500 characters", () => {
    const result = InputPayloadSchema.safeParse({
      ...validPayload,
      productBrief: "A".repeat(501),
    })
    expect(result.success).toBe(false)
  })

  it("rejects invalid toneOfVoice", () => {
    const result = InputPayloadSchema.safeParse({
      ...validPayload,
      toneOfVoice: "Invalid",
    })
    expect(result.success).toBe(false)
  })

  it("rejects invalid platformFocus", () => {
    const result = InputPayloadSchema.safeParse({
      ...validPayload,
      platformFocus: "TV",
    })
    expect(result.success).toBe(false)
  })

  it("accepts all tone options", () => {
    for (const tone of ["Professional", "Playful", "Urgent", "Luxury"] as const) {
      const result = InputPayloadSchema.safeParse({ ...validPayload, toneOfVoice: tone })
      expect(result.success).toBe(true)
    }
  })

  it("accepts all platform options", () => {
    for (const platform of ["Social Media", "Email", "Landing Page"] as const) {
      const result = InputPayloadSchema.safeParse({ ...validPayload, platformFocus: platform })
      expect(result.success).toBe(true)
    }
  })
})

describe("MarketingStrategySchema", () => {
  const validStrategy = {
    copywriting: {
      hooks: [
        { headline: "Headline 1", hook: "Hook text 1", angle: "Angle 1" },
        { headline: "Headline 2", hook: "Hook text 2", angle: "Angle 2" },
        { headline: "Headline 3", hook: "Hook text 3", angle: "Angle 3" },
      ],
      narrative: { body: "A persuasive narrative body text that is about one hundred fifty words long and describes the product in an emotional compelling way that drives action and builds connection with the audience.", wordCount: 35 },
    },
    visualStrategy: {
      colorPalette: ["#FF5733", "#33FF57", "#3357FF", "#F333FF", "#FFD733", "#33FFF5"],
      imageryStyle: ["minimalist", "bright lighting", "natural textures", "lifestyle", "product focus", "candid"],
      designMotifs: ["organic shapes", "gradient overlays", "thin typography"],
    },
    targetAudience: {
      name: "Sophia",
      demographics: {
        ageRange: "25-40",
        incomeLevel: "$80k-$120k",
        education: "Bachelor's+",
        occupation: "Marketing Manager",
        location: "Urban areas",
      },
      psychographics: {
        values: ["health", "convenience", "quality"],
        interests: ["cooking", "wellness", "travel"],
        lifestyle: "Busy professional who values time-saving solutions",
        aspirations: ["eat healthier", "advance career", "travel more"],
      },
      painPoints: ["lack of time to cook", "unhealthy takeout", "meal planning stress"],
      preferredChannels: ["Instagram", "Email", "Blogs"],
    },
  }

  it("accepts a valid strategy object", () => {
    const result = MarketingStrategySchema.safeParse(validStrategy)
    expect(result.success).toBe(true)
  })

  it("rejects non-array hooks", () => {
    const invalid = {
      ...validStrategy,
      copywriting: { ...validStrategy.copywriting, hooks: "not-an-array" },
    }
    const result = MarketingStrategySchema.safeParse(invalid)
    expect(result.success).toBe(false)
  })

  it("rejects hooks array with wrong length", () => {
    const invalid = {
      ...validStrategy,
      copywriting: {
        ...validStrategy.copywriting,
        hooks: [{ headline: "A", hook: "B", angle: "C" }],
      },
    }
    const result = MarketingStrategySchema.safeParse(invalid)
    expect(result.success).toBe(false)
  })

  it("rejects invalid hex colors", () => {
    const invalid = {
      ...validStrategy,
      visualStrategy: { ...validStrategy.visualStrategy, colorPalette: ["not-a-hex"] },
    }
    const result = MarketingStrategySchema.safeParse(invalid)
    expect(result.success).toBe(false)
  })

  it("rejects missing required fields", () => {
    const incomplete = { copywriting: validStrategy.copywriting }
    const result = MarketingStrategySchema.safeParse(incomplete)
    expect(result.success).toBe(false)
  })

  it("rejects empty painPoints array", () => {
    const invalid = {
      ...validStrategy,
      targetAudience: { ...validStrategy.targetAudience, painPoints: [] },
    }
    const result = MarketingStrategySchema.safeParse(invalid)
    expect(result.success).toBe(false)
  })
})
