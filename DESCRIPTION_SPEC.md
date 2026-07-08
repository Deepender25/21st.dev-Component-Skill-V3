# Description Specification — 21st.dev Component Library

Every component gets ONE JSON file written to:
`/home/z/my-project/work/output/descriptions/{author}/{slug}__{filename_stem}.json`

(If `{author}/{slug}__{filename_stem}.json` collides with another entry — e.g. shadcn has multiple `button.tsx` under subpaths — append a `__2`, `__3` suffix to disambiguate. Use the relative source path stem as part of the filename to keep them unique.)

## Required JSON schema

```json
{
  "uid": "<author>/<rel_source_path_without_extension>",
  "name": "<component name from metadata>",
  "slug": "<slug from metadata>",
  "author": "<author from metadata>",
  "source_path": "components/<author>/<file>.tsx",
  "url": "<21st.dev URL>",
  "preview_url": "<preview image URL or null>",
  "video_url": "<video URL or null>",
  "license": "<license>",
  "registry": "<registry type>",
  "downloads": <int>,
  "likes": <int>,
  "bookmarks": <int>,
  "created_at": "<ISO date>",

  "original_prompt": "<the prompt field from metadata, may be null/empty>",

  "what_it_does": "<2-4 sentence plain-English explanation of what this component renders and how it behaves. Be specific about the visual outcome, the interaction model, and any state. Never generic.>",

  "design_language": "<2-4 sentences describing the visual style — e.g. 'glassmorphism with backdrop-blur cards over a gradient aurora background', 'Swiss-minimal flat with hairline borders and monochrome palette', 'neumorphic soft-UI with double shadows and pastel fills'. Reference concrete design movements where relevant.>",

  "aesthetic": "<1-2 sentence vibe tag — e.g. 'cyberpunk dashboard', 'editorial portfolio', 'SaaS marketing hero', 'mobile-first fintech', 'playful Webflow-style'.>",

  "components_breakdown": [
    "<each named export / major subcomponent with a 1-line role description>"
  ],

  "key_features": [
    "<bullet list of concrete features — animation type, responsiveness, dark mode, accessibility hooks, lazy loading, etc.>"
  ],

  "interactions": [
    "<bullet list of user interactions and the response — hover, click, drag, scroll, focus, etc.>"
  ],

  "when_to_use": [
    "<3-5 concrete use cases where this component shines>"
  ],

  "when_not_to_use": [
    "<2-3 cases where it would be a poor fit>"
  ],

  "accessibility_notes": "<1-2 sentences on a11y — semantic HTML usage, ARIA, keyboard support, focus management, color contrast concerns. If the component clearly ignores a11y, say so.>",

  "customization_guide": "<2-3 sentences on what is easily tweakable (colors, copy, props) and what would require restructuring.>",

  "dependencies": {
    "runtime": ["<e.g. framer-motion, lucide-react, @react-three/fiber, spline>"],
    "peer": ["<e.g. react, react-dom>"]
  },

  "uses_client_directive": <true|false>,
  "uses_tailwind": <true|false>,
  "uses_shadcn_ui": <true|false>,
  "uses_framer_motion": <true|false>,
  "uses_three_js": <true|false>,

  "complexity": "<one of: trivial | simple | moderate | complex | advanced>",
  "lines_of_code": <int>,

  "tags": [
    "<8-15 lowercase kebab-case tags covering: component type (e.g. card, button, hero, navbar, form, modal, background-effect, marquee, accordion), interaction style (e.g. hover-animation, scroll-animation, drag-and-drop), visual style (e.g. glassmorphism, neumorphism, aurora, spotlight, gradient, brutalist, minimalist, bento), domain (e.g. auth, pricing, dashboard, marketing, portfolio, social), tech (e.g. framer-motion, three-js, spline, canvas), framework (shadcn, magicui)>"
  ],

  "similar_components": [
    "<2-5 (author/slug) hints to other components in this catalog that are functionally or visually similar — leave empty if you can't reliably identify any>"
  ]
}
```

## Rules

1. READ the actual .tsx source file before writing. Do not invent features that aren't in the code.
2. Use plain, vivid English. Avoid marketing fluff.
3. Tags must be lowercase kebab-case, 8-15 items, covering all dimensions above.
4. `complexity` ratings:
   - `trivial`: <30 lines, no state, no animation
   - `simple`: 30-80 lines, maybe local state, minimal animation
   - `moderate`: 80-200 lines, multiple subcomponents, animations
   - `complex`: 200-500 lines, state machines, async, layout logic
   - `advanced`: 500+ lines OR 3D/WebGL/Canvas heavy OR complex physics
5. Extract `dependencies.runtime` from the actual `import` statements in the file.
6. `uses_client_directive` = true if the file starts with `"use client"` or `"use client"`.
7. `uses_tailwind` = true if className strings contain Tailwind utility classes.
8. `uses_shadcn_ui` = true if imports from `@/components/ui/` or uses shadcn primitives.
9. `uses_framer_motion` = true if imports from `framer-motion` or `motion`.
10. `uses_three_js` = true if imports from `three`, `@react-three/fiber`, `@react-three/drei`.
11. If the source code is malformed or empty, still write the JSON but set `what_it_does` to "<source code unreadable>" and fill the rest best-effort.
12. NEVER generate a description from the filename or metadata alone — always read the code.
