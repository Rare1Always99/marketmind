"use client"

import { useState, useCallback, useRef, useEffect } from "react"
import { clsx } from "clsx"
import { motion } from "framer-motion"
import type { ToneOfVoice, PlatformFocus, InputState } from "@/types"
import { Button } from "./ui/Button"

const TONE_OPTIONS: { value: ToneOfVoice; label: string; desc: string }[] = [
  { value: "Professional", label: "Professional", desc: "Trust & authority" },
  { value: "Playful", label: "Playful", desc: "Fun & engaging" },
  { value: "Urgent", label: "Urgent", desc: "Scarcity & action" },
  { value: "Luxury", label: "Luxury", desc: "Premium & exclusive" },
]

const PLATFORM_OPTIONS: { value: PlatformFocus; label: string }[] = [
  { value: "Social Media", label: "Social Media" },
  { value: "Email", label: "Email" },
  { value: "Landing Page", label: "Landing Page" },
]

interface InputModuleProps {
  onSubmit: (input: InputState) => void
  isGenerating: boolean
}

const CHARACTER_LIMIT = 500

export function InputModule({ onSubmit, isGenerating }: InputModuleProps) {
  const [productBrief, setProductBrief] = useState("")
  const [toneOfVoice, setToneOfVoice] = useState<ToneOfVoice>("Professional")
  const [platformFocus, setPlatformFocus] = useState<PlatformFocus>("Landing Page")
  const [error, setError] = useState<string | null>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const debounceRef = useRef<ReturnType<typeof setTimeout>>()

  useEffect(() => {
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current)
    }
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

  const charsRemaining = CHARACTER_LIMIT - productBrief.length
  const isOver = charsRemaining < 0

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="mx-auto w-full max-w-2xl space-y-6"
    >
      <div className="text-center space-y-2">
        <h1 className="text-4xl font-bold tracking-tight gradient-text">
          MarketMind
        </h1>
        <p className="text-neutral-500 text-sm">
          Describe your product or service. We&apos;ll generate a complete marketing strategy.
        </p>
      </div>

      <div className="card space-y-5">
        <div className="space-y-2">
          <label htmlFor="product-brief" className="text-sm font-medium text-neutral-300">
            Product Brief
          </label>
          <textarea
            ref={textareaRef}
            id="product-brief"
            value={productBrief}
            onChange={(e) => handleChange(e.target.value)}
            placeholder="Describe what you're marketing — e.g. a meal-kit service that delivers chef-curated recipes with pre-portioned ingredients in under 30 minutes..."
            rows={4}
            maxLength={CHARACTER_LIMIT + 50}
            className={clsx(
              "w-full resize-none rounded-xl border bg-neutral-950/50 p-4 text-sm text-neutral-100 transition-colors placeholder:text-neutral-600",
              isOver
                ? "border-red-500/50 focus:border-red-500"
                : "border-neutral-800 focus:border-indigo-500/50"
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
                    ? "border-indigo-500/50 bg-indigo-500/10 text-indigo-300"
                    : "border-neutral-800 text-neutral-400 hover:border-neutral-700 hover:text-neutral-300"
                )}
              >
                <span className="font-medium">{opt.label}</span>
                <span className="ml-1.5 text-xs opacity-60">— {opt.desc}</span>
              </button>
            ))}
          </div>
        </div>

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
                    ? "border-indigo-500/50 bg-indigo-500/10 text-indigo-300"
                    : "border-neutral-800 text-neutral-400 hover:border-neutral-700 hover:text-neutral-300"
                )}
              >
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
          {isGenerating ? "Generating Strategy..." : "Generate Marketing Strategy"}
        </Button>
      </div>
    </motion.div>
  )
}
