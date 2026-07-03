"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import type { Copywriting } from "@/types";
import { Card } from "./ui/Card";

interface CopySectionProps {
  data: Copywriting
  delay?: number
}

function CopyButton({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Fallback for older browsers
      const textarea = document.createElement("textarea")
      textarea.value = text
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand("copy")
      document.body.removeChild(textarea)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <button
      onClick={handleCopy}
      className="absolute right-3 top-3 rounded-lg border border-neutral-700 bg-neutral-800/80 px-2.5 py-1 text-xs text-neutral-400 opacity-0 transition-all duration-150 group-hover:opacity-100 hover:border-indigo-500/50 hover:text-indigo-300"
      aria-label={`Copy ${label}`}
    >
      {copied ? "Copied!" : "Copy"}
    </button>
  )
}

export function CopySection({ data, delay = 0.1 }: CopySectionProps) {
  return (
    <Card delay={delay} className="space-y-6">
      <h2 className="text-lg font-semibold text-neutral-200">Copywriting</h2>

      <div className="space-y-4">
        <h3 className="text-xs font-medium uppercase tracking-wider text-neutral-500">
          Marketing Hooks
        </h3>
        <div className="grid gap-3 sm:grid-cols-3">
          {data.hooks.map((hook, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: delay + idx * 0.08 }}
              className="group relative rounded-xl border border-neutral-800 bg-neutral-950/40 p-4"
            >
              <CopyButton text={hook.headline} label={`hook ${idx + 1} headline`} />
              <p className="text-sm font-semibold text-neutral-100 pr-12">
                {hook.headline}
              </p>
              <p className="mt-1.5 text-xs text-neutral-400 leading-relaxed">
                {hook.hook}
              </p>
              <span className="mt-2 inline-block text-[10px] uppercase tracking-wider text-indigo-400/70">
                Angle: {hook.angle}
              </span>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="text-xs font-medium uppercase tracking-wider text-neutral-500">
          Persuasive Narrative
        </h3>
        <div className="group relative rounded-xl border border-neutral-800 bg-neutral-950/40 p-5">
          <CopyButton text={data.narrative.body} label="narrative" />
          <p className="text-sm leading-relaxed text-neutral-300 pr-12">
            {data.narrative.body}
          </p>
          <span className="mt-3 inline-block text-[10px] text-neutral-600">
            ~{data.narrative.wordCount} words
          </span>
        </div>
      </div>
    </Card>
  )
}
