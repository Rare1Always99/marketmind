import { NextRequest, NextResponse } from "next/server"
import { InputPayloadSchema } from "@/lib/schemas"
import { generateMarketingStrategy } from "@/lib/ai"

const RATE_LIMIT_WINDOW = 60_000
const MAX_REQUESTS_PER_WINDOW = 10
const ipMap = new Map<string, { count: number; resetAt: number }>()

function checkRateLimit(ip: string): boolean {
  const now = Date.now()
  const entry = ipMap.get(ip)
  if (!entry || now > entry.resetAt) {
    ipMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW })
    return true
  }
  if (entry.count >= MAX_REQUESTS_PER_WINDOW) return false
  entry.count++
  return true
}

export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for") ?? "unknown"
  if (!checkRateLimit(ip)) {
    return NextResponse.json(
      { error: "Rate limit exceeded. Try again later." },
      { status: 429 }
    )
  }

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON body" },
      { status: 400 }
    )
  }

  const parsed = InputPayloadSchema.safeParse(body)
  if (!parsed.success) {
    const fieldErrors = parsed.error.flatten().fieldErrors
    return NextResponse.json(
      { error: "Validation failed", details: fieldErrors },
      { status: 422 }
    )
  }

  const { productBrief, toneOfVoice, platformFocus } = parsed.data

  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 25000)

  try {
    const provider = (process.env.AI_PROVIDER ?? "openai") as "openai" | "anthropic"
    const result = await generateMarketingStrategy(
      productBrief,
      toneOfVoice,
      platformFocus,
      { provider, signal: controller.signal }
    )
    return NextResponse.json(result, { status: 200 })
  } catch (error) {
    const message =
      error instanceof Error
        ? error.name === "AbortError"
          ? "Request timed out after 25 seconds"
          : error.message
        : "Internal server error"
    const status = error instanceof Error && error.name === "AbortError" ? 504 : 500
    return NextResponse.json({ error: message }, { status })
  } finally {
    clearTimeout(timeout)
  }
}
