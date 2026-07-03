"use client";
import { motion } from "framer-motion";
import { Card } from "./ui/Card";

function SkeletonBlock({ className = "" }: { className?: string }) {
  return <div className={`skeleton ${className}`} />
}

function SectionSkeleton() {
  return (
    <div className="card space-y-4">
      <SkeletonBlock className="h-5 w-32" />
      <SkeletonBlock className="h-24 w-full" />
      <div className="flex gap-2">
        <SkeletonBlock className="h-8 w-20 rounded-full" />
        <SkeletonBlock className="h-8 w-24 rounded-full" />
        <SkeletonBlock className="h-8 w-16 rounded-full" />
      </div>
    </div>
  )
}

interface LoadingSkeletonProps {
  message?: string
}

export function LoadingSkeleton({ message = "Generating your marketing strategy..." }: LoadingSkeletonProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="mx-auto w-full max-w-4xl space-y-6"
    >
      <div className="text-center space-y-2">
        <div className="flex items-center justify-center gap-2">
          <span className="h-2 w-2 animate-pulse rounded-full bg-indigo-400" />
          <span className="h-2 w-2 animate-pulse rounded-full bg-purple-400" style={{ animationDelay: "0.2s" }} />
          <span className="h-2 w-2 animate-pulse rounded-full bg-pink-400" style={{ animationDelay: "0.4s" }} />
        </div>
        <p className="text-sm text-neutral-500">{message}</p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <SectionSkeleton />
        <div className="md:col-span-2 space-y-6">
          <Card className="space-y-4">
            <SkeletonBlock className="h-5 w-28" />
            <div className="grid gap-3 sm:grid-cols-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="space-y-2 rounded-xl border border-neutral-800 bg-neutral-950/40 p-4">
                  <SkeletonBlock className="h-4 w-3/4" />
                  <SkeletonBlock className="h-3 w-full" />
                  <SkeletonBlock className="h-3 w-1/2" />
                </div>
              ))}
            </div>
            <div className="space-y-2">
              <SkeletonBlock className="h-4 w-20" />
              <div className="rounded-xl border border-neutral-800 bg-neutral-950/40 p-5">
                <SkeletonBlock className="h-3 w-full mb-2" />
                <SkeletonBlock className="h-3 w-5/6 mb-2" />
                <SkeletonBlock className="h-3 w-4/6" />
              </div>
            </div>
          </Card>
          <Card className="space-y-4">
            <SkeletonBlock className="h-5 w-24" />
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <SkeletonBlock key={i} className="h-8 w-12 rounded-lg" />
              ))}
            </div>
            <div className="flex gap-2">
              {[1, 2, 3].map((i) => (
                <SkeletonBlock key={i} className="h-6 w-20 rounded-full" />
              ))}
            </div>
          </Card>
        </div>
      </div>
    </motion.div>
  )
}
