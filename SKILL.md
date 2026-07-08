# 21st.dev Component Catalog — LLM Knowledge Base (v3)

> **A code-grounded, deduplicated, choice-oriented reference for 4,368 unique React/TypeScript UI components from 21st.dev — with full source code, a complete background catalog, and fair/unbiased navigation.**
>
> Built so that any LLM can: (a) navigate by **use case** or **design intent**, not just by author or tag; (b) always find **3–5 candidate components** with tradeoffs, never just one canonical answer; (c) cross-reference similar components via an alternatives graph; (d) verify any description against the actual `.tsx` source code, which is included; (e) **access the full background catalog with optional color customization info**; (f) **re-query this skill when extending or composing components**.

---

## What's new in v3

| Change | Why |
|---|---|
| **Restored all 27 simple gradients** that v2.1 removed | All backgrounds deserve fair consideration. The LLM picks based on context, not on arbitrary filtering. |
| **Removed all hard-coded rules** about mandatory recoloring | The skill is a reference, not a rulebook. Color customization info is provided per background; using it is optional. |
| **Rewrote `background_chooser.md`** as a fair, unbiased guide | No more "always do X" rules. Just signals for picking (mood, tech stack, complexity, aesthetic, variety). |
| **284 backgrounds with color customization info** (up from 254) | Every background — static or animated — now has a `color_customization` field as INFORMATION, not a mandate. |
| **Globally unique file basenames** | Every file in the zip now has a unique basename (author-prefixed). Fixes the git/sync "duplicates removed" issue. |
| **Source files deduplicated by content** | Only one copy of each unique `.tsx` is kept (4,368 instead of 7,559). No more byte-identical files confusing git. |
| **Self-referencing guidance retained** (softened) | When extending or composing, re-query this skill for alternatives. A best practice, not a hard mandate. |

---

## What was new in v2

| Change | Why |
|---|---|
| **Deduplication**: 7,559 → 4,368 unique canonical components (42% reduction) | The original catalog had hundreds of byte-identical "variant" entries shipped under different filenames. v2 collapses these into one canonical description + slim variant stubs. |
| **Use case navigation**: 20 use cases with 480 curated recommendations | LLMs can now answer "I need a hero section" with 5 ranked candidates + tradeoffs, instead of grepping tags. |
| **Decision tree**: `indexes/decision_tree.md` | Step-by-step narrowing from "I need X" to a short list. |
| **Alternatives graph**: `indexes/alternatives.json` | For any component, find 3–10 similar components by tag overlap. **The core of "variable but connected"** — always show alternatives. |
| **Quick picks**: `indexes/quick_picks.md` | Curated "if user wants X, try these 5 options" tables for the 10 most common requests. |
| **Name disambiguation**: `indexes/name_disambiguation.json` | For shared names like "button" (23 distinct components), lists all variants with distinguishing features. |
| **Design-language map**: `indexes/by_design_language.json` | 28 visual styles (glassmorphism, aurora, brutalist, etc.) with top components per style. |
| **Tech-stack map**: `indexes/by_tech_stack.json` | 23 stack combinations (Tailwind+shadcn+client, Three.js+framer-motion, etc.). |

---

## How an LLM should use this knowledge base

### The core principle: **always offer choices, never just one answer**

When a user asks for a component, you should:

1. **Identify the use case** (hero, button, auth flow, dashboard, etc.)
2. **Pull 3–5 candidates** from `indexes/use_cases.json` or `indexes/quick_picks.md`
3. **Expand the pool** by looking up each candidate in `indexes/alternatives.json`
4. **Filter by tech stack** using the boolean flags (`uses_tailwind`, `uses_shadcn_ui`, `uses_framer_motion`, `uses_three_js`, `uses_client_directive`)
5. **Filter by complexity** based on user's "drop-in primitive" vs "showpiece" intent
6. **Present 3–5 final options** with brief tradeoffs
7. **Verify by reading source** at the `source_path` field if user wants to confirm

### Quick-start workflow

```
User: "I need a hero section for my SaaS landing page"

You:
1. Read indexes/quick_picks.md → "I need a hero section" section
2. Present 5 options: shadcnblockscom/hero-195-1, aceternity/aurora-background,
   dhileepkumargm/aurora-hero-bg, brijr/hero-modern, prebuiltui/hero-section
3. Ask: "Do you want motion-heavy or static? 3D or 2D?"
4. Based on answer, narrow to 2-3 finalists
5. For each finalist, read its full description JSON + the .tsx source
6. Present code-level comparison
```

### File lookup pattern

**To find a component's description:**
```
descriptions/{author}/{author}__{slug}.json
```
For nested slugs (e.g. `button/button-group`), the filename uses `__` as separator:
```
descriptions/shadcn/shadcn__button__button-group.json
```

**To find the source code:**
```
components/{author}/{slug}.tsx
```
The path is given in the `source_path` field of every description JSON.

**To find variant stubs** (entries that share source code with a canonical):
```
descriptions/_variants/{author}__{author}__{slug}.json
```
Variant stubs contain a `variant_of` field pointing to the canonical UID and a `canonical_path` field with the relative path to the canonical description.

---

## Background reference (informational)

When the user needs a decorative or ambient background, **`indexes/background_chooser.md` is the reference guide**. It explains:

- The 284 backgrounds available (across 10 aesthetic categories + 65 uncategorized)
- Signals for picking: mood, tech stack, complexity budget, aesthetic, variety
- Color customization info per background (optional, not mandatory)
- Browsing strategies (flat catalog, by category, by tag, by author, by alternatives)

**There are no hard rules.** Pick what fits the user's context. Recolor when useful. Vary when it serves the design. The catalog is a reference, not a rulebook.

---

## Self-referencing guidance (best practice)

**When you modify, extend, or compose with any component from this skill, re-querying this skill for related components usually produces better output.**

Concretely:

1. **After picking a component**, look up its UID in `indexes/alternatives.json` — there are usually 3–10 similar alternatives worth surfacing to the user.
2. **After picking a component for use case X**, scan `indexes/use_cases.json` for related use cases — the user might want a matching hero, card, or button to go with it.
3. **When the user asks for a follow-up** (e.g. "now add a footer"), re-query the skill — don't just reuse the same author or aesthetic reflexively.

This is a best practice, not a hard mandate. Use your judgment — sometimes the user wants consistency and reusing the same author is correct.

---

## File layout

```
21st-dev-components-described-v2/
├── SKILL.md                              ← This file (LLM entry point)
├── README.md                             ← Quick start for humans
├── DESCRIPTION_SPEC.md                   ← Schema spec for every component JSON
│
├── indexes/                              ← The navigation layer
│   ├── catalog_stats.json                ← Overall statistics
│   ├── decision_tree.md                  ← Step-by-step "I need X" flowchart
│   ├── quick_picks.md                    ← Curated "top 5 per use case" tables
│   ├── use_cases.json                    ← 20 use cases × ranked recommendations
│   ├── alternatives.json                 ← Component → 3-10 similar alternatives
│   ├── by_design_language.json           ← 28 visual styles with top components
│   ├── by_complexity_tier.json           ← Components grouped by complexity
│   ├── by_tech_stack.json                ← Components grouped by stack
│   ├── name_disambiguation.json          ← 315 shared names with distinguishing info
│   ├── author_index.json                 ← Per-author component lists
│   ├── tag_taxonomy.json                 ← All 5,000+ tags with component lists
│   ├── dedup_report.json                 ← Statistics on deduplication
│   ├── background_chooser.md             ← Fair/unbiased reference guide for backgrounds
│   ├── background_catalog.json           ← 284 backgrounds, sorted by sophistication
│   └── background_categories.json        ← 10 aesthetic categories × 8 top picks each
│
├── descriptions/                         ← 4,368 canonical + 3,190 variant stubs
│   ├── {author}/
│   │   └── {author}__{slug}.json         ← Canonical descriptions (full, with color_customization for backgrounds)
│   └── _variants/
│       └── {author}__{author}__{slug}.json ← Variant stubs (slim, point to canonical)
│
├── components/                           ← 4,368 unique .tsx source files (deduplicated)
│   └── {author}/{author}__{slug}.tsx     ← Author-prefixed unique basenames; paths match `source_path` field
│
├── source/                               ← Original scraped metadata
│   ├── 21st-dev-components.json
│   └── 21st-dev-components.md
│
└── worklog.md                            ← Full agent work log
```

---

## Catalog at a glance (v2)

| Metric | v1 | v2 |
|--------|----|----|
| Total entries | 7,559 | 7,559 (4,368 canonical + 3,190 variants) |
| Unique source code | 4,368 | 4,368 (now properly surfaced) |
| Use case indexes | 0 | 20 (480 recommendations) |
| Alternatives graph | 0 | 4,367 components with 3-10 alternatives each |
| Design styles indexed | 0 | 28 |
| Tech stacks indexed | 0 | 23 |
| Shared-name disambiguation | 0 | 315 names |
| Source code included | ❌ | ✅ (7,559 .tsx files) |

### Complexity distribution (canonical only)

| Tier | Count | Description |
|------|-------|-------------|
| `trivial` | 990 | <30 LOC, no state, no animation. Building blocks. |
| `simple` | 1,534 | 30–80 LOC. Drop-in primitives. |
| `moderate` | 1,225 | 80–200 LOC. Production-ready. |
| `complex` | 696 | 200–500 LOC. Full-featured components. |
| `advanced` | 153 | 500+ LOC OR heavy 3D/WebGL. Showpieces. |

### Tech signals (canonical only)

| Flag | Count | % of canonical |
|------|-------|----------------|
| `uses_tailwind` | 3,852 | 88.2% |
| `uses_client_directive` | 2,610 | 59.7% |
| `uses_shadcn_ui` | 1,838 | 42.1% |
| `uses_framer_motion` | 936 | 21.4% |
| `uses_three_js` | 81 | 1.9% |

---

## JSON schema for one canonical component description

```json
{
  "uid": "shadcn/components/shadcn/button",
  "name": "Button",
  "slug": "button",
  "author": "shadcn",
  "source_path": "components/shadcn/button.tsx",
  "url": "https://21st.dev/@shadcn/components/button",
  "preview_url": "https://cdn.21st.dev/user_shadcn/button.png",
  "video_url": null,
  "license": "mit",
  "registry": "ui",
  "downloads": 42342,
  "likes": 1,
  "bookmarks": 34,
  "created_at": "2024-10-09T15:23:37.415379",
  "original_prompt": "Displays a button or a component that looks like a button.",

  "what_it_does": "Polymorphic button primitive built on Radix Slot + class-variance-authority...",
  "design_language": "Canonical shadcn/ui — neutral zinc palette, hairline 1px borders...",
  "aesthetic": "Linear / Vercel-style minimal SaaS",
  "components_breakdown": ["buttonVariants: cva variant map", "Button: forwardRef polymorphic"],
  "key_features": ["Six variants via cva", "Four sizes", "Polymorphic via asChild", ...],
  "interactions": ["Hover: variant-specific background shift", "Focus-visible: 2px ring", ...],
  "when_to_use": ["Primary CTAs in any shadcn-based app", ...],
  "when_not_to_use": ["Heavy animation buttons — Button has no built-in motion", ...],
  "accessibility_notes": "Native <button> with proper disabled attribute. Focus-visible ring meets WCAG 2.2.",
  "customization_guide": "Easiest: edit buttonVariants to add new variants. Theme via CSS variables.",

  "dependencies": {
    "runtime": ["@radix-ui/react-slot", "class-variance-authority"],
    "peer": ["react", "react-dom"]
  },
  "uses_client_directive": false,
  "uses_tailwind": true,
  "uses_shadcn_ui": true,
  "uses_framer_motion": false,
  "uses_three_js": false,
  "complexity": "simple",
  "lines_of_code": 53,

  "tags": ["button", "primitive", "shadcn", "radix", "cva", "polymorphic", "accessible", "themed", "forms", "cta"],
  "similar_components": ["originui/button", "shadcn/button-group", "shugar/button-1"],

  "is_canonical": true,
  "canonical_for_count": 4,
  "variants": [
    {"uid": "shadcn/components/shadcn/button/button-group", "author": "shadcn", "name": "Button", ...},
    {"uid": "shadcn/components/shadcn/button/split-button", "author": "shadcn", "name": "Button", ...},
    ...
  ]
}
```

### Variant stub schema (slim)

```json
{
  "uid": "shadcn/components/shadcn/button/button-group",
  "name": "Button",
  "slug": "button",
  "author": "shadcn",
  "source_path": "components/shadcn/button/button-group.tsx",
  "url": "https://21st.dev/@shadcn/components/button/button-group",
  ...
  "is_canonical": false,
  "variant_of": "shadcn/components/shadcn/button",
  "canonical_path": "descriptions/shadcn/shadcn__button.json",
  "variant_note": "This component ships byte-identical source code to shadcn/Button. See the canonical description for full details. The variant name describes a demo configuration shown on the 21st.dev preview page, not different source code."
}
```

---

## How to navigate when you don't know what you're looking for

### Pattern A — "I need a hero section"
1. Open `indexes/quick_picks.md` → find the "hero section" table → 5 candidates with tradeoffs
2. Read `indexes/use_cases.json` → `marketing-hero` → 25 ranked candidates with `what_it_does` snippets
3. For each candidate you like, look up `indexes/alternatives.json` → 3-10 similar components
4. Read 2-3 full description JSONs → pick winner
5. Read the actual `.tsx` at `source_path` to verify

### Pattern B — "I want something glassmorphic"
1. Open `indexes/by_design_language.json` → `glassmorphism` → 30 components with that style
2. Filter by complexity (skip `trivial` unless you want a building block)
3. Pick 3-5 candidates, read their full descriptions
4. Use `indexes/alternatives.json` to expand the pool

### Pattern C — "What's a good button?"
1. Open `indexes/name_disambiguation.json` → `button` → 23 distinct components with distinguishing info
2. Filter by tech stack (Tailwind? shadcn? framer-motion?)
3. Pick 3-5 candidates from different authors for variety
4. Read `indexes/quick_picks.md` → "I need a button" → curated 6 options with tradeoffs

### Pattern D — "I want something Vercel-style"
1. Open `indexes/by_design_language.json` → look for `vercel`, `linear`, `minimalist`, `swiss`
2. Cross-reference with `indexes/by_tech_stack.json` → `tailwind + shadcn + client-component`
3. Pick from the intersection

### Pattern E — "I need something simple, no JS, for a static page"
1. Open `indexes/by_complexity_tier.json` → `trivial` or `simple`
2. Filter to `uses_client_directive: false`
3. Filter to `uses_framer_motion: false`
4. Read top candidates

---

## Honest disclosures (still apply in v2)

1. **Variant stubs are honest**: When a 21st.dev "variant" page ships byte-identical source under a different filename, v2 collapses it into a slim variant stub. The stub explicitly says "this is byte-identical to X, see canonical for details."
2. **Placeholder stubs**: ~3% of canonical files are 17-line `useState` counter demos shipped under rich filenames. Descriptions flag this honestly.
3. **Broken source files**: A handful use `class=` instead of `className=`, reference undefined CSS, or have TS errors. Flagged in `accessibility_notes` / `when_not_to_use`.
4. **External dependencies**: Some components need external stylesheets or runtime-loaded CDN libs. Noted in `customization_guide`.
5. **Accessibility is generally weak**: Read `accessibility_notes` per component before recommending for production.
6. **License metadata inconsistent**: ~64% empty, ~32% MIT. Verify before commercial use.

---

## Generation methodology (v2)

1. **v1 phase**: 7,559 component descriptions written by GLM-5.2 sub-agents that read each `.tsx` source file. No rule-based description generation.
2. **Deduplication phase**: MD5 hashing of all 7,559 source files → 4,368 unique canonical entries. For each duplicate group, canonical picked by engagement (downloads + 10*likes + 5*bookmarks), variants written as slim stubs.
3. **Navigation phase**: Built 20 use cases, alternatives graph, 28 design styles, 23 tech stacks, 315 name disambiguation entries, decision tree, quick picks.

Full agent work log: `worklog.md`.
