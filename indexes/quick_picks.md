# Quick Picks — Curated Recommendations

> **For LLMs**: Use these as starting points when a user asks a vague question. Each entry gives 3–5 distinct options so the user can choose. Always explain the tradeoffs.

---

## "I need a button"

| Option | Vibe | Complexity | Why pick this |
|---|---|---|---|
| `shadcn/button` | Canonical, neutral | simple | The standard. Six variants, polymorphic via `asChild`, CSS-variable themed. |
| `originui/button` | More variants | simple | 40+ named variants (oauth, split, upvote, loading, file-upload) — same Radix+CVA base. |
| `shugar/button-1` | Vercel/Geist aesthetic | simple | Geist-inspired gray-alpha tokens, hairline borders, minimal. |
| `aceternity/shiny-button` | Decorative, motion | simple | Animated shimmer sweep, fits marketing pages. |
| `aceternity/rainbow-button` | Gradient border | simple | Animated rainbow border, eye-catching. |
| `micka_design/button` | Pill + spring physics | simple | Rounded pill with framer-motion spring on press. |

## "I need a hero section"

| Option | Vibe | Complexity | Why |
|---|---|---|---|
| `shadcnblockscom/hero-195-1` | SaaS marketing, restrained | moderate | Clean SaaS hero with image, no animation overhead. |
| `aceternity/aurora-background` | Dreamy aurora gradient | moderate | Aurora background + centered hero text. Visual punch. |
| `dhileepkumargm/aurora-hero-bg` | Heavy shader | advanced | Custom GLSL aurora shader, dark mode. For showpiece pages. |
| `brijr/hero-modern` | Minimal, copy-driven | simple | Text-forward hero with optional logo cloud. Fast to ship. |
| `prebuiltui/hero-section` | Static, no animation | simple | Pure Tailwind, no client directive, no JS. Best for SEO landing pages. |
| `lovesickfromthe6ix/artificial-hero` | WebGL set piece | advanced | Custom raymarched shader hero. Reserve for portfolio/agency sites. |

## "I need a card"

| Option | Vibe | Complexity | Why |
|---|---|---|---|
| `shadcn/card` | Canonical | simple | The shadcn Card primitive. Drop-in for any Tailwind app. |
| `aceternity/3d-card` | 3D tilt on hover | moderate | Mouse-tracking 3D tilt with glare. Good for product cards. |
| `aceternity/card-spotlight` | Spotlight follow | moderate | Radial gradient follows cursor. Subtle interactive flair. |
| `OriginUI/card-1` | More decorative | moderate | Includes 8 cva variants (neubrutalism, lifted, dots, plus-icons, etc.). |
| `micka_design/badge-fluid-functionalism` | Pill badge system | simple | 17-color pill badge family. Useful for status tags on cards. |

## "I need a sidebar / dashboard layout"

| Option | Vibe | Complexity | Why |
|---|---|---|---|
| `shadcn/sidebar` | Canonical | advanced | Full shadcn Sidebar primitive with cookie persistence, Cmd+B, mobile Sheet. 21 subcomponents. |
| `arunjdass/dashboard-sidebar` | Linear/Notion-style | complex | 429-LOC dark sidebar with nested items, keyboard nav. |
| `jshguo/sidebar-component` | Carbon-style | complex | 954-LOC Linear-inspired two-level sidebar. Heavy. |
| `isaiahbjork/message-dock` | Floating dock | complex | Floating action dock with nested menus. For app-like UIs. |

## "I need a form / auth flow"

| Option | Vibe | Complexity | Why |
|---|---|---|---|
| `shadcnblockscom/login-1` | Marketing SaaS login | simple | Clean two-column login with social auth. |
| `dhileepkumargm/premium-auth` | Premium feel | complex | 855-LOC full login/signup/reset/verification flow. |
| `abishek1512/login-1` | Split-screen with aurora | moderate | Login form + animated aurora blob side panel. |
| `ephraimduncan/login-signup` | Toggleable login/signup | moderate | Single component, toggles between login and signup modes. |
| `preetsuthar17/social-authentication-block` | OAuth buttons block | complex | Social auth provider buttons (Google, GitHub, etc.). |

## "I need an animated text effect"

| Option | Vibe | Complexity | Why |
|---|---|---|---|
| `ibelick/text-shimmer` | Subtle shimmer sweep | simple | Background-clip:text gradient sweep. Tasteful. |
| `dillionverma/animated-shiny-text` | Aceternity shimmer | simple | Aceternity's take on shimmer. |
| `dillionverma/text-reveal` | Word-by-word reveal | moderate | Scroll-driven word reveal. |
| `dillionverma/word-rotate` | Rotating words | simple | Cycles through words vertically. |
| `dillionverma/morphing-text` | Morph between words | moderate | SVG morph between text shapes. |
| `dhileepkumargm/hello-vietnamese-effect` | SVG path animation | advanced | 577-LOC SVG path draw animation. Showpiece. |

## "I need a loader / spinner"

| Option | Vibe | Complexity | Why |
|---|---|---|---|
| `shadcn/skeleton` | Canonical | trivial | shadcn Skeleton. The default for loading states. |
| `ruhith369/*` | 9 CSS-only loaders | trivial–simple | Pure CSS, no JS. Spinners, dots, bars, etc. |
| `OriginUI/spinner-1` | More variants | trivial | Loader2Icon-based spinner with size/color variants. |
| `molecule-lab-rushil/morphing-square` | Animated square morph | simple | Framer-motion morphing square loader. |
| `itsankitverma/card-stack` | Card stack loader | moderate | 3D card stack animation. |

## "I need a navigation menu / command palette"

| Option | Vibe | Complexity | Why |
|---|---|---|---|
| `shadcn/navigation-menu` | Canonical | moderate | shadcn NavigationMenu on Radix. |
| `shadcn/command-menu` | Cmd+K palette | complex | Built on cmdk. The standard for app-like search. |
| `rafa-porto/ai-assistant` | Raycast-style | complex | 1366-LOC Raycast-style command palette with AI. |
| `lovesickfromthe6ix/omni-command-palette` | Omni palette | complex | Full-featured command palette with categories. |
| `originui/command` | cmdk wrapper | moderate | Thin cmdk wrapper with shadcn styling. |

## "I need a 3D / WebGL component"

| Option | Vibe | Complexity | Why |
|---|---|---|---|
| `aceternity/globe` | 3D globe with dots | moderate | cobe-based WebGL globe. Popular for "we're global" sections. |
| `dillionverma/particles` | 3D particle field | moderate | Three.js particle field background. |
| `aghasisahakyan1/sign-in-flow-1` | Shader hero | advanced | 802-LOC Three.js GLSL dot-matrix shader hero. |
| `alexperezcedeno/lunar-gravity-card` | Particle ring + asteroids | advanced | 60k particle ring + 75 instanced asteroids. |
| `dhileepkumargm/molten-core` | Raymarched hero | advanced | Custom GLSL raymarched shader. Showpiece. |
| `xordev/*` | 14 raw WebGL2 shaders | advanced | Raw WebGL2 raymarching shaders. For maximalists. |

## "I need a pricing section"

| Option | Vibe | Complexity | Why |
|---|---|---|---|
| `meschacirung/pricing` | Tailwind marketing | simple | 3-tier grid with gradient Popular badge. |
| `shadcnblockscom/pricing-6` | shadcn-style | simple | Clean shadcn pricing card. |
| `brijr/pricing-section` | Modern SaaS | moderate | Brijr's modern pricing with monthly/yearly toggle. |
| `Codehagen/pricing` | Confetti + 3D tilt | complex | 3-tier SaaS pricing with confetti-on-annual-toggle, NumberFlow animated prices, 3D perspective tilt. |
| `ruixen.ui/ruixen-pricing-section-02` | Rainbow border | complex | Rainbow CSS-variable borders, motion-rich. |

---

## How to extend this list

If the user asks for something not in this list, fall back to the **decision tree** at `indexes/decision_tree.md` and the **use cases** at `indexes/use_cases.json`. Those indexes cover 20 distinct use cases with 480 curated recommendations across them.

For tag-based discovery, use `indexes/tag_taxonomy.md` (top 500 tags with sample components).

For style-based discovery, use `indexes/by_design_language.json` (28 styles with top components per style).
