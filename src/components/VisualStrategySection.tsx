"use client";
import type { VisualStrategy } from "@/types";
import { Card } from "./ui/Card";

interface VisualStrategySectionProps {
  data: VisualStrategy
  delay?: number
}

export function VisualStrategySection({ data, delay = 0.2 }: VisualStrategySectionProps) {
  return (
    <Card delay={delay} className="space-y-6">
      <h2 className="text-lg font-semibold text-neutral-200">Visual Strategy</h2>

      <div className="space-y-3">
        <h3 className="text-xs font-medium uppercase tracking-wider text-neutral-500">
          Color Palette
        </h3>
        <div className="flex flex-wrap gap-2">
          {data.colorPalette.map((hex, idx) => (
            <div key={idx} className="flex items-center gap-2 rounded-lg border border-neutral-800 bg-neutral-950/40 px-3 py-2">
              <span
                className="inline-block h-6 w-6 rounded-md border border-neutral-700"
                style={{ backgroundColor: hex }}
                role="img"
                aria-label={`Color ${hex}`}
              />
              <span className="font-mono text-xs text-neutral-400">{hex}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="text-xs font-medium uppercase tracking-wider text-neutral-500">
          Imagery Style
        </h3>
        <div className="flex flex-wrap gap-2">
          {data.imageryStyle.map((keyword, idx) => (
            <span
              key={idx}
              className="tag"
            >
              {keyword}
            </span>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="text-xs font-medium uppercase tracking-wider text-neutral-500">
          Design Motifs
        </h3>
        <div className="flex flex-wrap gap-2">
          {data.designMotifs.map((motif, idx) => (
            <span
              key={idx}
              className="tag border-indigo-800/30 bg-indigo-950/30 text-indigo-300"
            >
              {motif}
            </span>
          ))}
        </div>
      </div>
    </Card>
  )
}
