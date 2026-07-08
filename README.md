# 21st.dev Component Catalog — LLM Knowledge Base (v3)

A code-grounded, **deduplicated**, **choice-oriented** reference for **4,368 unique React/TypeScript UI components** from [21st.dev](https://21st.dev), with 4,369 unique source `.tsx` files included, plus a **complete background catalog** with optional color customization info.

## What's new in v3

- **Restored all 27 simple gradients** that v2.1 removed — all backgrounds get fair consideration
- **Removed all hard-coded rules** about mandatory recoloring — the skill is a reference, not a rulebook
- **Rewrote `background_chooser.md`** as a fair, unbiased guide — no more "always do X" rules, just signals for picking
- **284 backgrounds with color customization info** (up from 254) — every background, static or animated, has the info as INFORMATION, not a mandate
- **Globally unique file basenames** — every file in the zip now has a unique basename (author-prefixed). Fixes the git/sync "duplicates removed" issue
- **Source files deduplicated by content** — only one copy of each unique `.tsx` is kept (4,369 instead of 7,559). No more byte-identical files confusing git
- **Self-referencing guidance retained** but softened — best practice, not hard mandate

## What was new in v2

- **42% smaller** — collapsed 3,190 byte-identical "variant" entries into slim stubs (7,559 → 4,368 unique canonical)
- **Use-case navigation** — 20 use cases with 480 ranked recommendations
- **Decision tree** — step-by-step "I need X" flowchart at `indexes/decision_tree.md`
- **Alternatives graph** — every component has 3–10 similar alternatives
- **Quick picks** — curated "top 5 per use case" tables
- **Name disambiguation** — 315 shared names with distinguishing info

## Quick start

### For LLMs

Read `SKILL.md` first. The two key sections:
1. **Background reference** — `indexes/background_chooser.md` is the fair, unbiased guide. Pick based on context, recolor when useful (optional), vary when it serves the design.
2. **Self-referencing guidance** — when extending or composing, re-query this skill for alternatives. Best practice, not a hard mandate.

### For humans

- Browse `indexes/quick_picks.md` for curated top-5 lists per use case
- Browse `indexes/background_chooser.md` for the background reference guide
- Browse `indexes/decision_tree.md` for the general component flowchart

## Stats

- **4,368** canonical components
- **3,190** slim variant stubs
- **4,369** unique source `.tsx` files (deduplicated by content; every file has a globally unique basename)
- **284** backgrounds with color customization info
- **10** background aesthetic categories
- **373** unique authors
- **20** use cases indexed
- **315** shared names disambiguated

## File layout (key files)

| Path | Purpose |
|------|---------|
| `SKILL.md` | LLM entry point — fair/unbiased philosophy + background reference + self-referencing guidance |
| `indexes/background_chooser.md` | Fair/unbiased reference guide for backgrounds (no hard rules) |
| `indexes/background_catalog.json` | 284 backgrounds, sorted by sophistication |
| `indexes/background_categories.json` | 10 aesthetic categories × 8 top picks each |
| `indexes/decision_tree.md` | Step-by-step "I need X" flowchart |
| `indexes/quick_picks.md` | Curated top-5 tables for 10 common use cases |
| `indexes/use_cases.json` | 20 use cases × ranked recommendations |
| `indexes/alternatives.json` | Component → 3-10 similar alternatives |
| `descriptions/{author}/{author}__{slug}.json` | 4,368 canonical descriptions |
| `descriptions/_variants/*.json` | 3,190 slim variant stubs |
| `components/{author}/{author}__{slug}.tsx` | 4,369 unique source files (author-prefixed unique basenames) |
| `source/` | Original scraped metadata |
| `worklog.md` | Full agent work log |

## How it was built

1. **v1**: 7,559 descriptions written by GLM-5.2 sub-agents that read each `.tsx` source
2. **v2 deduplication**: MD5 hashing → 4,368 unique canonical entries + 3,190 slim variant stubs
3. **v2 navigation**: Built use cases, alternatives graph, design-language map, decision tree, quick picks
4. **v2.1 (reverted in v3)**: Removed simple gradients, added mandatory recolor rules
5. **v3**: Restored all backgrounds, removed all hard rules, rewrote background guide as fair reference, renamed all source files to globally unique basenames, deduplicated source files by content

No rule-based scripts generated any description text — scripts handled only batching, MD5 dedup, color extraction, and index aggregation.
