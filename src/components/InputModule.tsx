"use client";
import { useState, useCallback, useRef, useEffect } from "react";
import { clsx } from "clsx";
import { motion } from "framer-motion";
import type { ToneOfVoice, PlatformFocus, InputState } from "@/types";
import { Button } from "./ui/Button";

const TONE_OPTIONS: { value: ToneOfVoice; label: string; desc: string; emoji: string }[] = [
  { value: "Professional", label: "Professional", desc: "Trust & authority", emoji: "💼" },
  { value: "Playful", label: "Playful", desc: "Fun & engaging", emoji: "🎉" },
  { value: "Urgent", label: "Urgent", desc: "Scarcity & action", emoji: "⚡" },
  { value: "Luxury", label: "Luxury", desc: "Premium & exclusive", emoji: "✨" },
]

const PLATFORM_OPTIONS: { value: PlatformFocus; label: string; icon: string }[] = [
  { value: "Social Media", label: "Social Media", icon: "📱" },
  { value: "Email", label: "Email", icon: "📧" },
  { value: "Landing Page", label: "Landing Page", icon: "🖥️" },
]

interface InputModuleProps {
  onSubmit: (input: InputState) => void
  isGenerating: boolean
}

const CHARACTER_LIMIT = 500

const EXAMPLE_BRIEFS = [
  "A meal-kit service that delivers chef-curated recipes with pre-portioned ingredients in under 30 minutes",
  "An AI-powered fitness app that creates personalized workout plans based on your schedule and goals",
  "A sustainable clothing brand that makes premium basics from recycled ocean plastic",
  "A B2B SaaS tool that automates invoice processing and expense tracking for small businesses",
]

export function InputModule({ onSubmit, isGenerating }: InputModuleProps) {
  const [productBrief, setProductBrief] = useState("")
  const [toneOfVoice, setToneOfVoice] = useState<ToneOfVoice>("Professional")
  const [platformFocus, setPlatformFocus] = useState<PlatformFocus>("Landing Page")
  const [error, setError] = useState<string | null>(null)
  const [exampleIdx, setExampleIdx] = useState(0)
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const debounceRef = useRef<ReturnType<typeof setTimeout>>()

  useEffect(() => {
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current)
    }
  }, [])

  // Rotate example placeholder
  useEffect(() => {
    const interval = setInterval(() => {
      setExampleIdx((i) => (i + 1) % EXAMPLE_BRIEFS.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  const validate = useCallback((text: string): string | null => {
    if (!text.trim()) return "Product brief is required"
    if (text.trim().length < 10) return "Must be at least 10 characters"
    if (text.length > CHARACTER_LIMIT) return `Maximum ${CHARACTER_LIMIT} characters`
    return null
  }, [])

  const handleChange = useCallback((value: string) => {
    setProductBrief(value)
    if (debounceRef.current) clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(() => {
      setError(validate(value))
    }, 300)
  }, [validate])

  const handleSubmit = useCallback(() => {
    const validationError = validate(productBrief)
    if (validationError) {
      setError(validationError)
      return
    }
    setError(null)
    onSubmit({ productBrief: productBrief.trim(), toneOfVoice, platformFocus })
  }, [productBrief, toneOfVoice, platformFocus, onSubmit, validate])

  const handleUseExample = useCallback(() => {
    const example = EXAMPLE_BRIEFS[exampleIdx]
    setProductBrief(example)
    setError(null)
    textareaRef.current?.focus()
  }, [exampleIdx])

  const charsRemaining = CHARACTER_LIMIT - productBrief.length
  const isOver = charsRemaining < 0

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="mx-auto w-full max-w-2xl space-y-6"
    >
      {/* Hero header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 rounded-full border border-indigo-800/40 bg-indigo-950/30 px-3 py-1 text-xs text-indigo-300 mb-2">
          <span className="h-1.5 w-1.5 rounded-full bg-indigo-400 animate-pulse" />
          AI-Powered Marketing Engine
        </div>
        <h1 className="text-4xl font-bold tracking-tight gradient-text">
          MarketMind
        </h1>
        <p className="text-neutral-500 text-sm max-w-md mx-auto">
          Describe your product or service. Get a complete marketing strategy — copy, visuals, and audience — in seconds.
        </p>
      </div>

      <div className="card space-y-5">
        {/* Product Brief */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label htmlFor="product-brief" className="text-sm font-medium text-neutral-300">
              Product Brief
            </label>
            <button
              type="button"
              onClick={handleUseExample}
              className="text-xs text-indigo-400/70 hover:text-indigo-300 transition-colors"
            >
              Use example ↗
            </button>
          </div>
          <textarea
            ref={textareaRef}
            id="product-brief"
            value={productBrief}
            onChange={(e) => handleChange(e.target.value)}
            placeholder={EXAMPLE_BRIEFS[exampleIdx]}
            rows={4}
            maxLength={CHARACTER_LIMIT + 50}
            className={clsx(
              "w-full resize-none rounded-xl border bg-neutral-950/50 p-4 text-sm text-neutral-100 transition-colors placeholder:text-neutral-600",
              isOver
                ? "border-red-500/50 focus:border-red-500" :"border-neutral-800 focus:border-indigo-500/50"
            )}
            aria-describedby={error ? "brief-error" : "brief-count"}
            aria-invalid={!!error}
          />
          <div className="flex items-center justify-between px-1">
            {error ? (
              <p id="brief-error" className="text-xs text-red-400" role="alert">
                {error}
              </p>
            ) : (
              <span />
            )}
            <span
              id="brief-count"
              className={clsx("text-xs tabular-nums", isOver ? "text-red-400" : "text-neutral-600")}
            >
              {charsRemaining}
            </span>
          </div>
        </div>

        {/* Tone of Voice */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-neutral-300">Tone of Voice</label>
          <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Tone of voice">
            {TONE_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                role="radio"
                aria-checked={toneOfVoice === opt.value}
                onClick={() => setToneOfVoice(opt.value)}
                className={clsx(
                  "rounded-xl border px-4 py-2 text-sm transition-all duration-150",
                  toneOfVoice === opt.value
                    ? "border-indigo-500/50 bg-indigo-500/10 text-indigo-300" :"border-neutral-800 text-neutral-400 hover:border-neutral-700 hover:text-neutral-300"
                )}
              >
                <span className="mr-1">{opt.emoji}</span>
                <span className="font-medium">{opt.label}</span>
                <span className="ml-1.5 text-xs opacity-60">— {opt.desc}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Platform Focus */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-neutral-300">Platform Focus</label>
          <div className="flex gap-2" role="radiogroup" aria-label="Platform focus">
            {PLATFORM_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                role="radio"
                aria-checked={platformFocus === opt.value}
                onClick={() => setPlatformFocus(opt.value)}
                className={clsx(
                  "rounded-xl border px-4 py-2 text-sm transition-all duration-150",
                  platformFocus === opt.value
                    ? "border-indigo-500/50 bg-indigo-500/10 text-indigo-300" :"border-neutral-800 text-neutral-400 hover:border-neutral-700 hover:text-neutral-300"
                )}
              >
                <span className="mr-1.5">{opt.icon}</span>
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <Button
          onClick={handleSubmit}
          disabled={isGenerating || !!error || !productBrief.trim()}
          isLoading={isGenerating}
          size="lg"
          className="w-full"
        >
          {isGenerating ? "Generating Strategy..." : "Generate Marketing Strategy →"}
        </Button>
      </div>

      {/* Trust indicators */}
      <div className="flex items-center justify-center gap-6 text-xs text-neutral-700">
        <span className="flex items-center gap-1.5">
          <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
          Under 5s generation
        </span>
        <span className="flex items-center gap-1.5">
          <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
          GPT-4o powered
        </span>
        <span className="flex items-center gap-1.5">
          <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          Export ready
        </span>
      </div>
    </motion.div>
  )
}
