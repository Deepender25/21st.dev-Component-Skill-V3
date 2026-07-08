# Decision Tree — Finding the Right Component

> **For LLMs**: When a user asks "I need a component for X", follow this tree to narrow down candidates. At each step, multiple branches may apply — collect candidates from all matching branches, then read `indexes/alternatives.json` to expand the pool further. **Always offer the user 3–5 candidates with brief tradeoffs**, never just one.

---

## Step 1 — What domain is the user asking about?

| If the user says… | Go to use case |
|---|---|
| "hero", "landing", "marketing page", "SaaS hero" | `use_cases.json` → `marketing-hero` |
| "login", "signup", "auth", "OAuth", "sign in" | → `auth-flow` |
| "pricing", "plans", "tiers", "subscription" | → `pricing` |
| "table", "grid", "spreadsheet", "data" | → `data-table` |
| "dashboard", "admin", "sidebar", "KPI" | → `dashboard` |
| "input", "form", "select", "checkbox", "slider" | → `form-inputs` |
| "toast", "alert", "modal", "dialog", "notification" | → `feedback` |
| "navbar", "navigation", "tabs", "breadcrumb", "menu" | → `navigation` |
| "card", "bento", "feature", "profile card" | → `card-showcase` |
| "background", "shader", "particles", "aurora" | → `background-effect` |
| "text animation", "shimmer", "typewriter", "scramble" | → `text-animation` |
| "loader", "spinner", "skeleton", "progress" | → `loading` |
| "carousel", "slider", "marquee", "swiper" | → `carousel` |
| "3D", "WebGL", "shader", "Three.js" | → `3d-webgl` |
| "drag", "magnetic", "spring", "gesture" | → `motion-interaction` |
| "footer", "CTA", "call to action", "newsletter" | → `footer` |
| "testimonials", "social proof", "logo cloud" | → `testimonials` |
| "FAQ", "accordion", "disclosure" | → `faq` |
| "file upload", "dropzone" | → `file-upload` |
| "command palette", "cmd+k", "quick action" | → `command-palette` |

**Action**: Load `indexes/use_cases.json`, find the matching entry, present top 3–5 candidates from `recommendations`. Each recommendation includes `what_it_does`, `design_language`, `complexity`, `tags`.

---

## Step 2 — Filter by tech stack constraints

Ask the user (or infer from context):

- **Are you using Tailwind?** → filter to `uses_tailwind: true`
- **Are you using shadcn/ui?** → filter to `uses_shadcn_ui: true` (or expand to include non-shadcn if user wants alternatives)
- **Is this a server component (Next.js App Router)?** → exclude `uses_client_directive: true`
- **Do you have framer-motion installed?** → filter to `uses_framer_motion: true` for motion-rich, or `false` for static
- **Do you want 3D?** → filter to `uses_three_js: true` (note: requires three + @react-three/fiber)

Cross-reference with `indexes/by_tech_stack.json` to find the dominant stacks in the catalog.

---

## Step 3 — Filter by complexity budget

| User says… | Suggested complexity tier |
|---|---|
| "drop-in primitive", "minimal", "lightweight" | `trivial` or `simple` |
| "production-ready", "feature-complete" | `moderate` or `complex` |
| "showcase", "hero piece", "set piece" | `advanced` |
| "learning resource" | any |

Read `indexes/by_complexity_tier.json` for samples per tier.

---

## Step 4 — Filter by aesthetic / design language

| User says… | Style tag |
|---|---|
| "glassmorphic", "frosted", "blur" | `glassmorphism` |
| "aurora", "dreamy", "ethereal" | `aurora` |
| "brutalist", "raw", "stark" | `brutalist` |
| "minimal", "Swiss", "clean" | `minimalist`, `swiss` |
| "bento grid", "modular cards" | `bento` |
| "cyberpunk", "neon" | `cyberpunk`, `neon` |
| "retro", "8-bit", "pixel" | `retro`, `8-bit`, `pixel-art` |
| "skeuomorphic", "realistic" | `skeuomorphic` |
| "Vercel-style", "Linear-style" | `vercel`, `linear` |
| "Apple-inspired" | `apple` |

Read `indexes/by_design_language.json` for components matching each style.

---

## Step 5 — Offer alternatives

Once you have 1 candidate the user likes, **always** look it up in `indexes/alternatives.json` to find 3–5 similar components. Present them as alternatives with brief tradeoffs:

> "I'd recommend `shadcn/button` for your use case. If you want alternatives, consider:
> - `originui/button` (more variants, also Radix-based)
> - `shugar/button-1` (Vercel/Geist aesthetic)
> - `aceternity/shiny-button` (more decorative, motion-rich)
> - `preetsuthar17/shining-button` (animated shimmer effect)"

This is the **core of "variable but connected"** — the LLM should always surface a small connected cluster of options, not just one canonical answer.

---

## Step 6 — If the user wants the source code

Once the user picks a component, look up its `source_path` field. The actual `.tsx` file is at that path inside the `components/` folder of the zip. Read it to:
- Verify the description
- Show the user the actual code
- Suggest customizations

---

## Anti-patterns to avoid

1. **Don't recommend a "variant" stub without explanation.** Variant stubs (in `descriptions/_variants/`) point to canonical entries — always resolve to the canonical first.
2. **Don't recommend only advanced components.** Most production use cases want `moderate` complexity. Reserve `advanced` for showcase pieces.
3. **Don't skip accessibility.** Read `accessibility_notes` and warn the user if there are gaps.
4. **Don't trust filenames.** Many 21st.dev filenames promise features the code doesn't deliver. The `what_it_does` and `when_not_to_use` fields are the ground truth.
5. **Don't offer just one option.** The point of this knowledge base is **choice**. Always show 3–5 candidates with tradeoffs.
