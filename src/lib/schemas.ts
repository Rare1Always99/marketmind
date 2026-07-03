import { z } from "zod";

export const HookSchema = z?.object({
  headline: z?.string()?.min(1)?.max(200),
  hook: z?.string()?.min(1)?.max(300),
  angle: z?.string()?.min(1)?.max(200),
})

export const NarrativeSchema = z?.object({
  body: z?.string()?.min(1)?.max(3000),
  wordCount: z?.number()?.int()?.positive(),
})

export const CopywritingSchema = z?.object({
  hooks: z?.array(HookSchema)?.length(3),
  narrative: NarrativeSchema,
})

export const VisualStrategySchema = z?.object({
  colorPalette: z?.array(z?.string()?.regex(/^#[0-9A-Fa-f]{6}$/))?.min(3)?.max(8),
  imageryStyle: z?.array(z?.string()?.min(1))?.min(3)?.max(10),
  designMotifs: z?.array(z?.string()?.min(1))?.min(2)?.max(8),
})

export const TargetAudienceSchema = z?.object({
  name: z?.string()?.min(1)?.max(100),
  demographics: z?.object({
    ageRange: z?.string(),
    incomeLevel: z?.string(),
    education: z?.string(),
    occupation: z?.string(),
    location: z?.string(),
  }),
  psychographics: z?.object({
    values: z?.array(z?.string())?.min(2),
    interests: z?.array(z?.string())?.min(2),
    lifestyle: z?.string(),
    aspirations: z?.array(z?.string())?.min(1),
  }),
  painPoints: z?.array(z?.string())?.min(2)?.max(10),
  preferredChannels: z?.array(z?.string())?.min(1)?.max(8),
})

export const MarketingStrategySchema = z?.object({
  copywriting: CopywritingSchema,
  visualStrategy: VisualStrategySchema,
  targetAudience: TargetAudienceSchema,
})

export const GenerationResponseSchema = z?.object({
  strategy: MarketingStrategySchema,
  model: z?.string(),
  latencyMs: z?.number(),
})

export const InputPayloadSchema = z?.object({
  productBrief: z?.string()?.min(10)?.max(500),
  toneOfVoice: z?.enum(["Professional", "Playful", "Urgent", "Luxury"]),
  platformFocus: z?.enum(["Social Media", "Email", "Landing Page"]),
})
