"use client";
import { useState } from "react";
import type { MarketingStrategy, InputState } from "@/types";
import { Button } from "./ui/Button";

interface ExportButtonProps {
  strategy: MarketingStrategy;
  input: InputState;
}

function buildMarkdown(strategy: MarketingStrategy, input: InputState): string {
  const { copywriting, visualStrategy, targetAudience } = strategy;

  const lines: string[] = [
    `# MarketMind Strategy Report`,
    ``,
    `**Product Brief:** ${input.productBrief}`,
    `**Tone:** ${input.toneOfVoice} | **Platform:** ${input.platformFocus}`,
    `**Generated:** ${new Date().toLocaleString()}`,
    ``,
    `---`,
    ``,
    `## Copywriting`,
    ``,
    `### Marketing Hooks`,
    ``,
  ];

  copywriting.hooks.forEach((hook, i) => {
    lines.push(`**Hook ${i + 1}: ${hook.headline}**`);
    lines.push(`> ${hook.hook}`);
    lines.push(`*Angle: ${hook.angle}*`);
    lines.push(``);
  });

  lines.push(`### Persuasive Narrative`);
  lines.push(``);
  lines.push(copywriting.narrative.body);
  lines.push(``);
  lines.push(`*~${copywriting.narrative.wordCount} words*`);
  lines.push(``);
  lines.push(`---`);
  lines.push(``);
  lines.push(`## Visual Strategy`);
  lines.push(``);
  lines.push(`**Color Palette:** ${visualStrategy.colorPalette.join(", ")}`);
  lines.push(``);
  lines.push(`**Imagery Style:** ${visualStrategy.imageryStyle.join(", ")}`);
  lines.push(``);
  lines.push(`**Design Motifs:** ${visualStrategy.designMotifs.join(", ")}`);
  lines.push(``);
  lines.push(`---`);
  lines.push(``);
  lines.push(`## Target Audience: ${targetAudience.name}`);
  lines.push(``);
  lines.push(`### Demographics`);
  lines.push(`- **Age:** ${targetAudience.demographics.ageRange}`);
  lines.push(`- **Income:** ${targetAudience.demographics.incomeLevel}`);
  lines.push(`- **Education:** ${targetAudience.demographics.education}`);
  lines.push(`- **Occupation:** ${targetAudience.demographics.occupation}`);
  lines.push(`- **Location:** ${targetAudience.demographics.location}`);
  lines.push(``);
  lines.push(`### Psychographics`);
  lines.push(`- **Values:** ${targetAudience.psychographics.values.join(", ")}`);
  lines.push(`- **Interests:** ${targetAudience.psychographics.interests.join(", ")}`);
  lines.push(`- **Lifestyle:** ${targetAudience.psychographics.lifestyle}`);
  lines.push(`- **Aspirations:** ${targetAudience.psychographics.aspirations.join(", ")}`);
  lines.push(``);
  lines.push(`### Pain Points`);
  targetAudience.painPoints.forEach((p) => lines.push(`- ${p}`));
  lines.push(``);
  lines.push(`### Preferred Channels`);
  lines.push(targetAudience.preferredChannels.join(", "));

  return lines.join("\n");
}

export function ExportButton({ strategy, input }: ExportButtonProps) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyMarkdown = async () => {
    const md = buildMarkdown(strategy, input);
    try {
      await navigator.clipboard.writeText(md);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = md;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
      setOpen(false);
    }, 1800);
  };

  const handleDownloadJSON = () => {
    const payload = { input, strategy, exportedAt: new Date().toISOString() };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `marketmind-strategy-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setOpen(false);
  };

  const handleDownloadMarkdown = () => {
    const md = buildMarkdown(strategy, input);
    const blob = new Blob([md], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `marketmind-strategy-${Date.now()}.md`;
    a.click();
    URL.revokeObjectURL(url);
    setOpen(false);
  };

  return (
    <div className="relative">
      <Button
        variant="secondary"
        size="sm"
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-1.5"
      >
        <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
        </svg>
        Export
      </Button>

      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-full mt-1.5 z-20 min-w-[160px] rounded-xl border border-neutral-700 bg-neutral-900 shadow-xl overflow-hidden">
            <button
              onClick={handleCopyMarkdown}
              className="flex w-full items-center gap-2 px-4 py-2.5 text-sm text-neutral-300 hover:bg-neutral-800 transition-colors"
            >
              <svg className="h-3.5 w-3.5 text-neutral-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              {copied ? "Copied!" : "Copy as Markdown"}
            </button>
            <button
              onClick={handleDownloadMarkdown}
              className="flex w-full items-center gap-2 px-4 py-2.5 text-sm text-neutral-300 hover:bg-neutral-800 transition-colors"
            >
              <svg className="h-3.5 w-3.5 text-neutral-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Download .md
            </button>
            <button
              onClick={handleDownloadJSON}
              className="flex w-full items-center gap-2 px-4 py-2.5 text-sm text-neutral-300 hover:bg-neutral-800 transition-colors border-t border-neutral-800"
            >
              <svg className="h-3.5 w-3.5 text-neutral-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
              Download .json
            </button>
          </div>
        </>
      )}
    </div>
  );
}
