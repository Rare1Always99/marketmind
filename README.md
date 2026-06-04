# MarketMind — AI-Driven Marketing Strategy Engine

Generate comprehensive, data-driven marketing strategies from a single product brief. Powered by GPT-4o or Claude 3.5 Sonnet.

## Architecture

```
src/
├── app/
│   ├── api/generate/route.ts   — POST endpoint with rate limiting + Zod validation
│   ├── layout.tsx              — Root layout (Inter font, dark theme)
│   ├── page.tsx                — Main page: input → loading → results flow
│   └── globals.css             — Tailwind base + card/tag/skeleton utilities
├── components/
│   ├── InputModule.tsx         — Product brief, tone, platform picker
│   ├── CopySection.tsx         — Hooks grid + narrative with copy buttons
│   ├── VisualStrategySection.tsx — Color swatches, imagery tags, design motifs
│   ├── AudienceSection.tsx     — Persona profile card with demographics
│   ├── LoadingSkeleton.tsx     — Animated skeleton for AI inference
│   ├── ErrorState.tsx          — Error display with retry
│   └── ui/
│       ├── Button.tsx          — Primary/secondary/ghost button
│       └── Card.tsx            — Animated card wrapper (Framer Motion)
├── lib/
│   ├── ai.ts                   — System prompt, retry logic, OpenAI/Anthropic clients
│   ├── schemas.ts              — Zod schemas for input + LLM output validation
│   └── utils.ts                — cn(), formatLatency()
└── types/
    └── index.ts                — All TypeScript interfaces
```

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Set your API key
cp .env.example .env.local
# Edit .env.local with your OpenAI or Anthropic key

# 3. Run development server
npm run dev

# 4. Open http://localhost:3000
```

## API

### POST /api/generate

```json
{
  "productBrief": "string (10-500 chars)",
  "toneOfVoice": "Professional | Playful | Urgent | Luxury",
  "platformFocus": "Social Media | Email | Landing Page"
}
```

Returns a `MarketingStrategy` object with `copywriting`, `visualStrategy`, and `targetAudience` sections.

Rate limit: 10 requests per minute per IP.

## Testing

```bash
npm run test
```

Tests cover:
- Zod schema validation (valid inputs, edge cases, rejection of invalid data)
- JSON extraction from raw LLM responses
- CopySection rendering (headlines, copy button)

## Deployment

Recommended: **Vercel** (zero-config for Next.js).

```bash
npm run build
vercel --prod
```

Set `OPENAI_API_KEY` (or `ANTHROPIC_API_KEY` + `AI_PROVIDER=anthropic`) in your platform's environment variables.

## Success Criteria

| Metric | Target |
|---|---|
| End-to-end latency | <5s |
| Unhandled exceptions during parsing | 0 |
| Lighthouse performance | >90 mobile & desktop |
