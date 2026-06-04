import OpenAI from "openai"
import { z } from "zod"
import { MarketingStrategySchema } from "./schemas"
import type { ToneOfVoice, PlatformFocus, MarketingStrategy } from "@/types"

const SYSTEM_PROMPT = `You are MarketMind, an elite AI marketing strategist. You generate complete, data-driven marketing strategies from minimal product briefs.

You MUST always respond with valid JSON only — no markdown, no explanation, no code fences. The JSON must strictly conform to this TypeScript interface:

{
  "copywriting": {
    "hooks": [
      {
        "headline": "Short, punchy headline (max 10 words)",
        "hook": "One-sentence hook that grabs attention",
        "angle": "The marketing angle or unique positioning"
      }
    ],
    "narrative": {
      "body": "Persuasive long-form copy (~150 words) that tells a story, builds emotional connection, and drives action",
      "wordCount": <number>
    }
  },
  "visualStrategy": {
    "colorPalette": ["#HEXCODE", ...6 colors],
    "imageryStyle": ["descriptive keyword for image gen", ...],
    "designMotifs": ["design element or pattern", ...]
  },
  "targetAudience": {
    "name": "Persona name",
    "demographics": {
      "ageRange": "25-40",
      "incomeLevel": "$80k-$120k",
      "education": "Bachelor's+",
      "occupation": "Job title or role",
      "location": "Urban/Suburban regions"
    },
    "psychographics": {
      "values": ["value1", "value2", ...],
      "interests": ["interest1", "interest2", ...],
      "lifestyle": "Description of daily lifestyle",
      "aspirations": ["aspiration1", ...]
    },
    "painPoints": ["pain point 1", "pain point 2", ...],
    "preferredChannels": ["Instagram", "Email", ...]
  }
}

RULES:
- hooks must be exactly 3 items
- colorPalette must be exactly 6 hex codes
- narrative body must be approximately 150 words
- All strings must be in the language of the product brief
- Be specific and avoid generic marketing fluff`

function buildUserPrompt(
  productBrief: string,
  toneOfVoice: ToneOfVoice,
  platformFocus: PlatformFocus
): string {
  return `Generate a complete marketing strategy for the following product/service briefing.

Product Brief: "${productBrief}"

Tone of Voice: ${toneOfVoice}
Platform Focus: ${platformFocus}

Respond with JSON only, following the specified schema exactly.`
}

async function callOpenAI(
  client: OpenAI,
  messages: OpenAI.Chat.Completions.ChatCompletionMessageParam[],
  signal?: AbortSignal
) {
  const response = await client.chat.completions.create(
    {
      model: "gpt-4o",
      messages,
      temperature: 0.7,
      max_tokens: 2000,
      response_format: { type: "json_object" },
    },
    { signal }
  )
  return response
}

async function callAnthropic(
  apiKey: string,
  messages: { role: string; content: string }[],
  signal?: AbortSignal
) {
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
      "content-type": "application/json",
    },
    body: JSON.stringify({
      model: "claude-3-sonnet-20240229",
      max_tokens: 2000,
      messages: messages.map((m) => ({
        role: m.role === "system" ? "assistant" : m.role,
        content: m.content,
      })),
    }),
    signal,
  })
  if (!res.ok) {
    const err = await res.text()
    throw new Error(`Anthropic API error ${res.status}: ${err}`)
  }
  const data = await res.json()
  return data
}

function extractJSON(text: string): string {
  const jsonMatch = text.match(/\{[\s\S]*\}/)
  if (jsonMatch) return jsonMatch[0]
  throw new Error("No JSON object found in response")
}

function validateStrategy(raw: unknown): MarketingStrategy {
  const parsed = MarketingStrategySchema.parse(raw)
  return parsed as MarketingStrategy
}

async function attemptWithProvider(
  provider: "openai" | "anthropic",
  apiKey: string,
  messages: { role: string; content: string }[],
  signal?: AbortSignal
): Promise<{ strategy: MarketingStrategy; model: string }> {
  let raw: string

  if (provider === "openai") {
    const client = new OpenAI({ apiKey })
    const sysMsg = messages.find((m) => m.role === "system")
    const userMsg = messages.find((m) => m.role === "user")
    const chatMessages: OpenAI.Chat.Completions.ChatCompletionMessageParam[] = [
      { role: "system", content: sysMsg?.content ?? "" },
      { role: "user", content: userMsg?.content ?? "" },
    ]
    const response = await callOpenAI(client, chatMessages, signal)
    const content = response.choices[0]?.message?.content
    if (!content) throw new Error("Empty response from OpenAI")
    raw = content
    const strategy = validateStrategy(JSON.parse(extractJSON(raw)))
    return { strategy, model: response.model }
  } else {
    const response = await callAnthropic(apiKey, messages, signal)
    const content = response.content?.[0]?.text
    if (!content) throw new Error("Empty response from Anthropic")
    raw = content
    const strategy = validateStrategy(JSON.parse(extractJSON(raw)))
    return { strategy, model: "claude-3-sonnet-20240229" }
  }
}

export async function generateMarketingStrategy(
  productBrief: string,
  toneOfVoice: ToneOfVoice,
  platformFocus: PlatformFocus,
  options?: {
    provider?: "openai" | "anthropic"
    signal?: AbortSignal
  }
): Promise<{ strategy: MarketingStrategy; model: string; latencyMs: number }> {
  const startTime = Date.now()
  const provider = options?.provider ?? "openai"
  const apiKey =
    provider === "openai"
      ? process.env.OPENAI_API_KEY
      : process.env.ANTHROPIC_API_KEY

  if (!apiKey) {
    throw new Error(
      `Missing API key for ${provider}. Set ${provider === "openai" ? "OPENAI_API_KEY" : "ANTHROPIC_API_KEY"} in environment.`
    )
  }

  const messages = [
    { role: "system", content: SYSTEM_PROMPT },
    {
      role: "user",
      content: buildUserPrompt(productBrief, toneOfVoice, platformFocus),
    },
  ]

  const maxRetries = 3
  let lastError: Error | null = null

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      if (attempt > 0) {
        const delay = Math.min(1000 * 2 ** attempt, 10000)
        await new Promise((r) => setTimeout(r, delay))
      }
      const result = await attemptWithProvider(provider, apiKey, messages, options?.signal)
      return {
        ...result,
        latencyMs: Date.now() - startTime,
      }
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error))
      if (options?.signal?.aborted) throw lastError
      if (attempt === maxRetries) throw lastError
    }
  }

  throw lastError ?? new Error("Generation failed after retries")
}
