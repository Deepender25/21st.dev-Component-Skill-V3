# Background Catalog — LLM Reference Guide

> **A reference, not a rulebook.** This catalog lists every background component available in the 21st.dev knowledge base. Use it to find backgrounds that fit your user's context. There are no mandatory rules — pick what fits, recolor when useful, vary when it serves the design.

---

## What's in the catalog

- **284 background components** total, ranging from simple static gradients to advanced raymarched shaders
- **Every background has a `color_customization` field** in its description JSON, telling you:
  - `palette` — the colors currently used (hex/rgb/hsl/css-var/tailwind/glsl)
  - `customizable_via` — the methods available (css-variables, props, tailwind-classes, inline-hex, shader-uniforms)
  - `customization_notes` — exactly how to recolor
- **10 aesthetic categories** in `indexes/background_categories.json` for browsing by mood:
  1. `aurora-dreamy` — soft flowing gradients, northern lights
  2. `particle-fields` — floating dots, stars, nodes
  3. `shader-raymarched` — custom GLSL, SDFs, fractals
  4. `geometric-grid` — animated grids, lines, matrices
  5. `spotlight-cursor` — mouse-reactive spotlights
  6. `neon-cyberpunk` — neon glows, glitch, RGB
  7. `organic-natural` — vines, water, smoke, fire
  8. `spotlight-beam` — volumetric light shafts, lamps
  9. `vortex-portal` — swirling vortexes, portals, singularities
  10. `retro-pixel` — 8-bit, CRT, VHS
- **Plus 65 uncategorized backgrounds** that don't fit the above — browse `indexes/background_catalog.json` for the full list

---

## How to pick a background

There's no single right way. Use whatever signal is most relevant to the user's request:

### Signal 1 — Match the content's mood

| If the user's content is… | Categories worth browsing |
|---|---|
| SaaS, fintech, B2B dashboard | aurora-dreamy, geometric-grid |
| AI, dev tools, agents, LLMs | particle-fields, vortex-portal |
| Creative agency, portfolio, brand | shader-raymarched |
| Gaming, crypto, nightlife | neon-cyberpunk |
| Wellness, nature, organic products | organic-natural |
| Indie, retro, nostalgic | retro-pixel |
| Hero section needing drama | spotlight-beam |
| Interactive product page | spotlight-cursor |

### Signal 2 — Match the tech stack

If the user's project doesn't have `three.js` installed, filter to `uses_three_js: false`. If they're using Next.js App Router and need a server component, exclude all backgrounds (they all use `"use client"`). The boolean flags in each background's description tell you what's needed.

### Signal 3 — Match the complexity budget

- For a lightweight landing page, lean toward `simple` or `moderate` complexity
- For a showpiece hero, consider `complex` or `advanced`
- For a dashboard background that shouldn't distract, lean toward `trivial` or `simple`

### Signal 4 — Match the user's aesthetic

If the user mentioned a brand, look at the colors in their request. Pick a background whose default palette either matches or complements their brand. The `color_customization.palette` field in every background shows you what colors are currently in use.

### Signal 5 — Variety across a project

If the user is building multiple sections, varying backgrounds across sections usually produces a richer result than reusing one. But this is a design judgment, not a rule — sometimes reusing one background for consistency is the right call.

---

## Color customization (optional)

Every background has a `color_customization` field. **You can use this to recolor a background to match the user's brand — but you don't have to.** The default colors are often fine.

If you do want to recolor, the `customizable_via` field tells you the method:

### Pattern A: CSS variables
```css
:root {
  --aurora-1: #ff6b6b;  /* was indigo */
  --aurora-2: #ffd93d;  /* was purple */
}
```

### Pattern B: Inline hex find/replace
```tsx
// Find: backgroundColor = "#6366f1"
// Replace: backgroundColor = "#10b981"
```

### Pattern C: Tailwind classes
```tsx
// Find: className="from-indigo-500 to-purple-500"
// Replace: className="from-emerald-500 to-teal-500"
```

### Pattern D: Shader uniforms (GLSL)
```tsx
// In the fragment shader:
// Find: vec3 color1 = vec3(0.4, 0.3, 0.9);
// Replace: vec3 color1 = vec3(0.2, 0.8, 0.5);
```

### Pattern E: Props
```tsx
<AuroraBackground color1="#10b981" color2="#06b6d4" />
```

---

## Browsing the catalog

### Flat catalog
`indexes/background_catalog.json` — all 284 backgrounds, sorted by sophistication. Each entry includes `what_it_does`, `design_language`, `complexity`, tech flags, tags, and `color_customization`.

### By category
`indexes/background_categories.json` — 10 categories with 8 top picks each. Useful when you know the mood but not the specific component.

### By tag
`indexes/tag_taxonomy.json` — search for tags like `background`, `shader`, `aurora`, `particles`, `gradient`, `webgl`, etc.

### By author
If you liked one author's background, browse their other work in `indexes/author_index.json`. Notable background-heavy authors:
- `dhileepkumargm` — 59 backgrounds, heavy on shaders
- `designali-in` — 16 backgrounds
- `xordev` — 16 raw WebGL2 shaders
- `aceternity` — 9 polished backgrounds (aurora, particles, spotlight, etc.)
- `dillionverma` — 8 backgrounds (part of the Magic UI lineage)

### By alternatives
Once you find a background you like, look it up in `indexes/alternatives.json` — there are usually 3–10 similar backgrounds worth considering.

---

## A note on "premium" backgrounds

There's no official "premium" tier. A `trivial` static gradient can be the right pick for a minimal SaaS page. An `advanced` raymarched shader can be the right pick for a creative agency hero. The right background is the one that fits the user's context — not the most technically impressive one.

That said, if the user explicitly asks for something "premium", "wow", "showpiece", or "impressive", lean toward `complex` or `advanced` backgrounds in categories like `shader-raymarched`, `vortex-portal`, or `spotlight-beam`.

---

## Summary

- Browse `indexes/background_catalog.json` or `indexes/background_categories.json` when you need a background
- Pick based on what fits the user's context (mood, tech stack, complexity budget, aesthetic)
- Color customization is available on every background but optional
- Variety across a project is a design judgment, not a rule
- The catalog is a reference — use your judgment, not rules
