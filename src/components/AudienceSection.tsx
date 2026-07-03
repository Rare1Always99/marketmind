"use client";
import type { TargetAudience } from "@/types";
import { Card } from "./ui/Card";

interface AudienceSectionProps {
  data: TargetAudience
  delay?: number
}

function StatRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between py-1.5">
      <span className="text-xs text-neutral-500">{label}</span>
      <span className="text-xs font-medium text-neutral-200 text-right max-w-[60%]">{value}</span>
    </div>
  )
}

function TagList({ items, variant = "default" }: { items: string[]; variant?: "default" | "accent" | "warning" }) {
  const styles = {
    default: "border-neutral-700 bg-neutral-800/60 text-neutral-300",
    accent: "border-indigo-800/30 bg-indigo-950/30 text-indigo-300",
    warning: "border-amber-800/30 bg-amber-950/30 text-amber-300",
  }
  return (
    <div className="flex flex-wrap gap-1.5">
      {items.map((item, idx) => (
        <span key={idx} className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] ${styles[variant]}`}>
          {item}
        </span>
      ))}
    </div>
  )
}

export function AudienceSection({ data, delay = 0.3 }: AudienceSectionProps) {
  return (
    <Card delay={delay} className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-sm font-bold text-white">
          {data.name.charAt(0)}
        </div>
        <div>
          <h2 className="text-lg font-semibold text-neutral-200">{data.name}</h2>
          <p className="text-xs text-neutral-500">Target Persona</p>
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="text-xs font-medium uppercase tracking-wider text-neutral-500">Demographics</h3>
        <div className="rounded-xl border border-neutral-800 bg-neutral-950/40 px-4 py-2">
          <StatRow label="Age" value={data.demographics.ageRange} />
          <StatRow label="Income" value={data.demographics.incomeLevel} />
          <StatRow label="Education" value={data.demographics.education} />
          <StatRow label="Occupation" value={data.demographics.occupation} />
          <StatRow label="Location" value={data.demographics.location} />
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="text-xs font-medium uppercase tracking-wider text-neutral-500">Psychographics</h3>
        <div className="space-y-2">
          <div>
            <p className="text-[11px] text-neutral-500 mb-1">Values</p>
            <TagList items={data.psychographics.values} variant="accent" />
          </div>
          <div>
            <p className="text-[11px] text-neutral-500 mb-1">Interests</p>
            <TagList items={data.psychographics.interests} variant="accent" />
          </div>
          <div>
            <p className="text-[11px] text-neutral-500 mb-1">Lifestyle</p>
            <p className="text-xs text-neutral-300 leading-relaxed">{data.psychographics.lifestyle}</p>
          </div>
          <div>
            <p className="text-[11px] text-neutral-500 mb-1">Aspirations</p>
            <TagList items={data.psychographics.aspirations} variant="accent" />
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="text-xs font-medium uppercase tracking-wider text-neutral-500">Pain Points</h3>
        <TagList items={data.painPoints} variant="warning" />
      </div>

      <div className="space-y-3">
        <h3 className="text-xs font-medium uppercase tracking-wider text-neutral-500">Preferred Channels</h3>
        <TagList items={data.preferredChannels} />
      </div>
    </Card>
  )
}
