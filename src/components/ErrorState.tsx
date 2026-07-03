"use client";
import { motion } from "framer-motion";
import { Button } from "./ui/Button";

interface ErrorStateProps {
  message: string
  onRetry: () => void
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="mx-auto max-w-md text-center space-y-4"
    >
      <div className="card border-red-800/30 bg-red-950/20">
        <div className="flex justify-center mb-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-red-500/10 text-xl">
            ⚠️
          </span>
        </div>
        <h2 className="text-lg font-semibold text-red-300">Generation Failed</h2>
        <p className="mt-2 text-sm text-neutral-400">{message}</p>
        <Button onClick={onRetry} variant="secondary" className="mt-4">
          Try Again
        </Button>
      </div>
    </motion.div>
  )
}
