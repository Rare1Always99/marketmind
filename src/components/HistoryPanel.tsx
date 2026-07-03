"use client";
import { motion } from "framer-motion";
import type { MarketingStrategy, InputState } from "@/types";

interface HistoryEntry {
  id: string;
  input: InputState;
  strategy: MarketingStrategy;
  model: string;
  latencyMs: number;
  createdAt: number;
}

interface HistoryPanelProps {
  entries: HistoryEntry[];
  onLoad: (entry: HistoryEntry) => void;
  onClear: () => void;
  onClose: () => void;
}

function timeAgo(ts: number): string {
  const diff = Date.now() - ts;
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

export function HistoryPanel({ entries, onLoad, onClear, onClose }: HistoryPanelProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.25 }}
      className="mb-6 rounded-2xl border border-neutral-800 bg-neutral-900/80 backdrop-blur-sm overflow-hidden"
    >
      <div className="flex items-center justify-between px-5 py-3 border-b border-neutral-800">
        <h3 className="text-sm font-medium text-neutral-300">Recent Strategies</h3>
        <div className="flex items-center gap-3">
          <button
            onClick={onClear}
            className="text-xs text-neutral-600 hover:text-red-400 transition-colors"
          >
            Clear all
          </button>
          <button
            onClick={onClose}
            className="text-neutral-600 hover:text-neutral-300 transition-colors"
            aria-label="Close history"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>
      <div className="divide-y divide-neutral-800/60 max-h-72 overflow-y-auto">
        {entries.map((entry) => (
          <button
            key={entry.id}
            onClick={() => onLoad(entry)}
            className="w-full text-left px-5 py-3 hover:bg-neutral-800/40 transition-colors group"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1 min-w-0">
                <p className="text-sm text-neutral-300 truncate group-hover:text-neutral-100 transition-colors">
                  {entry.input.productBrief}
                </p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-[10px] text-indigo-400/70">{entry.input.toneOfVoice}</span>
                  <span className="text-neutral-700">·</span>
                  <span className="text-[10px] text-neutral-500">{entry.input.platformFocus}</span>
                </div>
              </div>
              <span className="text-[10px] text-neutral-600 shrink-0 mt-0.5">{timeAgo(entry.createdAt)}</span>
            </div>
          </button>
        ))}
      </div>
    </motion.div>
  )
}
