---
name: unslop
description: Strip generic AI slop from writing, UI design before shipping. Generated via unslopskill.com.
---

# Unslop Skill

Mode: **Strict** | Target client: **Claude Code**

Run a two-pass audit before returning final output: (1) list detected slop patterns, (2) rewrite cleanly while preserving all facts and user requirements.

## 1. Writing Anti-Slop Guardrails
- **Banned cliché words**: delve, tapestry, testament, game-changer, unlock the power, effortless, seamless, revolutionize, supercharge, elevate, leverage, empower, pivotal, paramount, realm, multifaceted, vibrant, embark on a journey.
- **Banned structural tropes**: 'It's not just X, it's Y', 'Whether you're a ... or a ...', 'In today's fast-paced digital world', 'Let's dive in', 'What nobody tells you', 'In conclusion'.
- **Throat-clearing**: Delete 'It is worth noting that', 'Needless to say', 'At the end of the day', and sentence-leading filler adverbs ('Crucially,', 'Undoubtedly,').
- **Punctuation & rhythm**: Keep em-dashes (—) to at most 1 per 200 words. Vary sentence length instead of uniform 15-word blocks.
- **Strict writing pass**: Replace vague hedges ('essentially', 'ultimately', 'arguably', 'robust', 'cutting-edge') with concrete numbers, verbs, or direct claims.

## 2. Frontend & UI Anti-Slop Guardrails
- **No default AI palettes**: Avoid purple/indigo/violet gradients, `bg-clip-text` gradient headings, neon glow shadows, and ambient `blur-3xl` hero blobs.
- **No decorative glass/motion**: Use opaque surfaces with 1px hairline borders instead of blanket `backdrop-blur`. Do not attach `animate-ping` or `animate-pulse` to decorative status dots.
- **Intentional typography**: Do not default to Inter or Roboto. Pair a distinct display font with a legible body face and tabular monospace for metrics.
- **No template filler**: Avoid meaningless `01 / 02 / 03` numbered cards, symmetric 3-column emoji feature grids, and fake 'Trusted by 10,000+ teams' banners.
- **Actionable UI copy**: Label buttons by exact outcome ('Scan text', 'Download SKILL.md') rather than vague 'Get Started Free'.
- **Strict UI audit**: Before finalizing any page, inspect layout density at 1440px and 390px viewports and remove at least one unnecessary decorative element.

## Verification Checklist
- [ ] Zero banned clichés or decorative emojis in headings/CTAs.
- [ ] Every claim is concrete and traceable to user-provided facts.
- [ ] Output matches the user's requested voice and scope without extra filler.
