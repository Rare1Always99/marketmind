export type ToneOfVoice = "Professional" | "Playful" | "Urgent" | "Luxury"
export type PlatformFocus = "Social Media" | "Email" | "Landing Page"

export interface InputState {
  productBrief: string
  toneOfVoice: ToneOfVoice
  platformFocus: PlatformFocus
}

export interface MarketingHook {
  headline: string
  hook: string
  angle: string
}

export interface Narrative {
  body: string
  wordCount: number
}

export interface Copywriting {
  hooks: MarketingHook[]
  narrative: Narrative
}

export interface VisualStrategy {
  colorPalette: string[]
  imageryStyle: string[]
  designMotifs: string[]
}

export interface TargetAudience {
  name: string
  demographics: {
    ageRange: string
    incomeLevel: string
    education: string
    occupation: string
    location: string
  }
  psychographics: {
    values: string[]
    interests: string[]
    lifestyle: string
    aspirations: string[]
  }
  painPoints: string[]
  preferredChannels: string[]
}

export interface MarketingStrategy {
  copywriting: Copywriting
  visualStrategy: VisualStrategy
  targetAudience: TargetAudience
}

export interface GenerationResult {
  strategy: MarketingStrategy
  model: string
  latencyMs: number
}

export type GenerationStatus = "idle" | "loading" | "success" | "error"
