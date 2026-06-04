"use client"

import { useState, useCallback } from "react"
import type { MarketingStrategy, InputState, GenerationStatus } from "@/types"
import { InputModule } from "@/components/InputModule"
import { CopySection } from "@/components/CopySection"
import { VisualStrategySection } from "@/components/VisualStrategySection"
import { AudienceSection } from "@/components/AudienceSection"
import { LoadingSkeleton } from "@/components/LoadingSkeleton"
import { ErrorState } from "@/components/ErrorState"
import { formatLatency } from "@/lib/utils"

export default function Home() {
  const [status, setStatus] = useState<GenerationStatus>("idle")
  const [strategy, setStrategy] = useState<MarketingStrategy | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [latencyMs, setLatencyMs] = useState<number>(0)
  const [model, setModel] = useState<string>("")

  const handleSubmit = useCallback(async (input: InputState) => {
    setStatus("loading")
    setError(null)
    setStrategy(null)

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error ?? `Request failed (${res.status})`)
      }

      setStrategy(data.strategy)
      setLatencyMs(data.latencyMs)
      setModel(data.model)
      setStatus("success")
    } catch (err) {
      const message = err instanceof Error ? err.message : "An unexpected error occurred"
      setError(message)
      setStatus("error")
    }
  }, [])

  const handleRetry = useCallback(() => {
    setStatus("idle")
    setError(null)
  }, [])

  return (
    <main className="mx-auto min-h-screen max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      {status === "idle" || status === "error" ? (
        <InputModule onSubmit={handleSubmit} isGenerating={false} />
      ) : null}

      {status === "error" && error && (
        <div className="mt-8">
          <ErrorState message={error} onRetry={handleRetry} />
        </div>
      )}

      {status === "loading" && (
        <LoadingSkeleton />
      )}

      {status === "success" && strategy && (
        <div className="space-y-8">
          <div className="flex items-center justify-between">
            <button
              onClick={handleRetry}
              className="text-sm text-neutral-500 hover:text-neutral-300 transition-colors"
            >
              &larr; New Strategy
            </button>
            <div className="flex items-center gap-4 text-xs text-neutral-600">
              <span>Model: {model}</span>
              <span>Latency: {formatLatency(latencyMs)}</span>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-6">
              <CopySection data={strategy.copywriting} delay={0.05} />
              <VisualStrategySection data={strategy.visualStrategy} delay={0.15} />
            </div>
            <div className="space-y-6">
              <AudienceSection data={strategy.targetAudience} delay={0.1} />
            </div>
          </div>
        </div>
      )}
    </main>
  )
}
