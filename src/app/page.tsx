"use client";
import { useState, useCallback, useEffect } from "react";
import type { MarketingStrategy, InputState, GenerationStatus } from "@/types";
import { InputModule } from "@/components/InputModule";
import { CopySection } from "@/components/CopySection";
import { VisualStrategySection } from "@/components/VisualStrategySection";
import { AudienceSection } from "@/components/AudienceSection";
import { LoadingSkeleton } from "@/components/LoadingSkeleton";
import { ErrorState } from "@/components/ErrorState";
import { HistoryPanel } from "@/components/HistoryPanel";
import { ExportButton } from "@/components/ExportButton";
import { formatLatency } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

interface HistoryEntry {
  id: string;
  input: InputState;
  strategy: MarketingStrategy;
  model: string;
  latencyMs: number;
  createdAt: number;
}

export default function Home() {
  const [status, setStatus] = useState<GenerationStatus>("idle")
  const [strategy, setStrategy] = useState<MarketingStrategy | null>(null)
  const [currentInput, setCurrentInput] = useState<InputState | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [latencyMs, setLatencyMs] = useState<number>(0)
  const [model, setModel] = useState<string>("")
  const [history, setHistory] = useState<HistoryEntry[]>([])
  const [showHistory, setShowHistory] = useState(false)

  // Load history from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem("marketmind_history")
      if (stored) {
        setHistory(JSON.parse(stored))
      }
    } catch {
      // ignore
    }
  }, [])

  const saveToHistory = useCallback((entry: HistoryEntry) => {
    setHistory((prev) => {
      const updated = [entry, ...prev].slice(0, 10) // keep last 10
      try {
        localStorage.setItem("marketmind_history", JSON.stringify(updated))
      } catch {
        // ignore storage errors
      }
      return updated
    })
  }, [])

  const handleSubmit = useCallback(async (input: InputState) => {
    setStatus("loading")
    setError(null)
    setStrategy(null)
    setCurrentInput(input)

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

      // Save to history
      saveToHistory({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        input,
        strategy: data.strategy,
        model: data.model,
        latencyMs: data.latencyMs,
        createdAt: Date.now(),
      })
    } catch (err) {
      const message = err instanceof Error ? err.message : "An unexpected error occurred"
      setError(message)
      setStatus("error")
    }
  }, [saveToHistory])

  const handleRetry = useCallback(() => {
    setStatus("idle")
    setError(null)
  }, [])

  const handleLoadHistory = useCallback((entry: HistoryEntry) => {
    setStrategy(entry.strategy)
    setCurrentInput(entry.input)
    setLatencyMs(entry.latencyMs)
    setModel(entry.model)
    setStatus("success")
    setShowHistory(false)
  }, [])

  const handleClearHistory = useCallback(() => {
    setHistory([])
    try {
      localStorage.removeItem("marketmind_history")
    } catch {
      // ignore
    }
  }, [])

  return (
    <main className="mx-auto min-h-screen max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header bar */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-neutral-600 uppercase tracking-widest">MarketMind</span>
        </div>
        {history.length > 0 && (
          <button
            onClick={() => setShowHistory((v) => !v)}
            className="flex items-center gap-1.5 rounded-xl border border-neutral-800 bg-neutral-900/60 px-3 py-1.5 text-xs text-neutral-400 hover:border-neutral-700 hover:text-neutral-200 transition-all"
          >
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            History ({history.length})
          </button>
        )}
      </div>

      {/* History Panel */}
      <AnimatePresence>
        {showHistory && (
          <HistoryPanel
            entries={history}
            onLoad={handleLoadHistory}
            onClear={handleClearHistory}
            onClose={() => setShowHistory(false)}
          />
        )}
      </AnimatePresence>

      {/* Input / Error state */}
      <AnimatePresence mode="wait">
        {(status === "idle" || status === "error") && (
          <motion.div
            key="input"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3 }}
          >
            <InputModule onSubmit={handleSubmit} isGenerating={false} />
            {status === "error" && error && (
              <div className="mt-8">
                <ErrorState message={error} onRetry={handleRetry} />
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Loading state */}
      <AnimatePresence>
        {status === "loading" && (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <LoadingSkeleton />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Success state */}
      <AnimatePresence>
        {status === "success" && strategy && (
          <motion.div
            key="results"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-8"
          >
            {/* Results header */}
            <div className="flex items-center justify-between flex-wrap gap-3">
              <button
                onClick={handleRetry}
                className="flex items-center gap-1.5 text-sm text-neutral-500 hover:text-neutral-300 transition-colors"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                New Strategy
              </button>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-4 text-xs text-neutral-600">
                  <span className="flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    {model}
                  </span>
                  <span>{formatLatency(latencyMs)}</span>
                </div>
                {strategy && currentInput && (
                  <ExportButton strategy={strategy} input={currentInput} />
                )}
              </div>
            </div>

            {/* Brief recap */}
            {currentInput && (
              <div className="rounded-xl border border-neutral-800 bg-neutral-900/40 px-4 py-3 flex flex-wrap items-center gap-3">
                <p className="text-xs text-neutral-500 flex-1 min-w-0 truncate">
                  <span className="text-neutral-400 font-medium">Brief: </span>
                  {currentInput.productBrief}
                </p>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="rounded-full border border-indigo-800/40 bg-indigo-950/30 px-2.5 py-0.5 text-[10px] text-indigo-300">
                    {currentInput.toneOfVoice}
                  </span>
                  <span className="rounded-full border border-neutral-700 bg-neutral-800/60 px-2.5 py-0.5 text-[10px] text-neutral-400">
                    {currentInput.platformFocus}
                  </span>
                </div>
              </div>
            )}

            {/* Strategy grid */}
            <div className="grid gap-6 lg:grid-cols-3">
              <div className="lg:col-span-2 space-y-6">
                <CopySection data={strategy.copywriting} delay={0.05} />
                <VisualStrategySection data={strategy.visualStrategy} delay={0.15} />
              </div>
              <div className="space-y-6">
                <AudienceSection data={strategy.targetAudience} delay={0.1} />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}
