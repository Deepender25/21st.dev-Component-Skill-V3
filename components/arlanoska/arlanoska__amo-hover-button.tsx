"use client"

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react"

/* ==========================================================================
 * Amo hover button — a small pill button that reveals a short video on hover,
 * where the word puffs up into glossy 3D letters (as seen on amo.co). The
 * puffy part is only a video: the button plays it forward on hover and plays
 * a reversed clip on leave. Extras from the original: a magnetic pointer
 * drift, a springy press squish, a wobbly playback-rate curve, tiny WebAudio
 * hover/click sounds, and haptic taps. Zero dependencies.
 *
 * Generate your own clip with any AI video model, key out the background
 * (VP9-alpha .webm + HEVC-alpha .mp4), and point `video` at the base path.
 * ======================================================================== */

/* ------------------------------ sounds ---------------------------------- */
/* Tiny WebAudio synth — no audio assets. Respects `localStorage["ui-muted"]`. */

type SoundKind = "balloon" | "water" | "earth"

let audioCtx: AudioContext | null = null
let masterGain: GainNode | null = null
let lastHoverAt = 0

const isMuted = () => {
  try {
    return localStorage.getItem("ui-muted") === "1"
  } catch {
    return false
  }
}

function runningCtx(): AudioContext | null {
  const Ctx = window.AudioContext || (window as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
  if (!Ctx) return null
  if (!audioCtx) {
    audioCtx = new Ctx()
    masterGain = audioCtx.createGain()
    masterGain.gain.value = 1
    masterGain.connect(audioCtx.destination)
  }
  if (audioCtx.state === "suspended") audioCtx.resume()
  return audioCtx.state === "running" ? audioCtx : null
}

interface BlipOpts {
  gain?: number
  dur?: number
  filter?: number
  Q?: number
  delay?: number
  vibrato?: number
  vibFreq?: number
}

function blip(type: OscillatorType, from: number, to: number, opts: BlipOpts = {}) {
  if (isMuted()) return
  const ctx = runningCtx()
  if (!ctx || !masterGain) return
  const { gain = 0.05, dur = 0.1, filter = 2400, Q = 0.6, delay = 0, vibrato = 0, vibFreq = 24 } = opts
  const t0 = ctx.currentTime + 0.001 + delay
  const osc = ctx.createOscillator()
  const g = ctx.createGain()
  const lp = ctx.createBiquadFilter()
  lp.type = "lowpass"
  lp.frequency.value = filter
  lp.Q.value = Q
  osc.type = type
  osc.frequency.setValueAtTime(from, t0)
  if (to && to !== from) osc.frequency.exponentialRampToValueAtTime(Math.max(1, to), t0 + dur)
  if (vibrato) {
    const vib = ctx.createOscillator()
    const vibGain = ctx.createGain()
    vib.type = "sine"
    vib.frequency.value = vibFreq
    vibGain.gain.value = vibrato
    vib.connect(vibGain).connect(osc.frequency)
    vib.start(t0)
    vib.stop(t0 + dur + 0.05)
  }
  g.gain.setValueAtTime(0, t0)
  g.gain.linearRampToValueAtTime(gain, t0 + 0.005)
  g.gain.exponentialRampToValueAtTime(1e-4, t0 + dur)
  osc.connect(lp).connect(g).connect(masterGain)
  osc.start(t0)
  osc.stop(t0 + dur + 0.06)
}

function buttonHover(kind: SoundKind) {
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches || !runningCtx()) return
  const now = performance.now()
  if (now - lastHoverAt < 35) return
  lastHoverAt = now
  if (kind === "balloon") blip("sine", 300, 460, { gain: 0.03, dur: 0.08, filter: 2400, vibrato: 16, vibFreq: 26 })
  else if (kind === "water") blip("sine", 760, 940, { gain: 0.025, dur: 0.06, filter: 5200 })
  else blip("triangle", 122, 96, { gain: 0.035, dur: 0.07, filter: 620 })
}

function buttonClick(kind: SoundKind) {
  runningCtx()
  if (kind === "balloon") {
    blip("sine", 320, 680, { gain: 0.06, dur: 0.17, filter: 2800, vibrato: 44, vibFreq: 22 })
    blip("triangle", 540, 800, { gain: 0.022, dur: 0.12, filter: 3200, vibrato: 30, vibFreq: 30 })
  } else if (kind === "water") {
    blip("sine", 980, 1320, { gain: 0.05, dur: 0.12, filter: 6500 })
    blip("sine", 720, 280, { gain: 0.045, dur: 0.18, filter: 4200, delay: 0.012 })
  } else {
    blip("triangle", 132, 78, { gain: 0.08, dur: 0.18, filter: 720 })
    blip("square", 110, 76, { gain: 0.018, dur: 0.12, filter: 520 })
    blip("sine", 210, 150, { gain: 0.03, dur: 0.16, filter: 900, delay: 0.05, vibrato: 22, vibFreq: 13 })
  }
}

const haptic = (pattern: number) => {
  try {
    navigator.vibrate?.(pattern)
  } catch {
    /* unsupported */
  }
}

/* ------------------------------ videos ---------------------------------- */

/** Codec ladder for an opaque clip: `base` → base.av1.webm / base.vp9.webm / base.mp4 */
function videoSources(base: string) {
  return [
    { src: `${base}.av1.webm`, type: 'video/webm; codecs="av01.0.05M.08"' },
    { src: `${base}.vp9.webm`, type: 'video/webm; codecs="vp9"' },
    { src: `${base}.mp4`, type: "video/mp4" },
  ]
}

/** Transparent clip: `base` → base.alpha.webm (VP9 alpha) / base.alpha.hevc.mp4 (HEVC alpha) */
function Sources({ base, alpha }: { base: string; alpha: boolean }) {
  if (alpha) {
    return (
      <>
        <source src={`${base}.alpha.webm`} type="video/webm" />
        <source src={`${base}.alpha.hevc.mp4`} type='video/mp4; codecs="hvc1"' />
      </>
    )
  }
  return (
    <>
      {videoSources(base).map((s) => (
        <source key={s.src} src={s.src} type={s.type} />
      ))}
    </>
  )
}

/* ------------------------------ variants -------------------------------- */

const PILL =
  "relative z-0 inline-flex cursor-pointer items-center justify-center overflow-hidden rounded-full px-5 py-2.5"

export type AmoVariant = "light" | "blue" | "dark"

function variantParts(variant: AmoVariant): {
  className: string
  style: CSSProperties
  labelStyle?: CSSProperties
  overlays?: ReactNode
} {
  if (variant === "blue") {
    return {
      className: `${PILL} text-[15px] font-medium text-white`,
      style: {
        background: "linear-gradient(180deg, #3CB2CD 0%, #1D6EB1 100%)",
        boxShadow:
          "rgba(142,217,255,0.5) 0px -1px 4.1px 0.5px inset, rgb(190,226,255) 0px 0px 4px 0px inset, rgba(43,162,189,0.5) 0px -36px 14.2px -28px inset",
      },
      labelStyle: { textShadow: "0px 1px 2px rgba(0,0,0,0.5)" },
      overlays: (
        <span
          aria-hidden
          className="pointer-events-none absolute left-2.5 right-2.5 top-[-4.5px] h-7 rounded-[500px] bg-gradient-to-t from-white/0 to-white opacity-70 blur-[1px]"
        />
      ),
    }
  }
  if (variant === "dark") {
    return {
      className: `${PILL} text-[14px] font-normal leading-[20px] tracking-[0.02em] text-white/90 backdrop-blur-[6px]`,
      style: { background: "transparent" },
      overlays: (
        <span aria-hidden className="pointer-events-none absolute inset-0" style={{ background: "rgba(0,0,0,0.56)" }}>
          <span
            className="absolute inset-0"
            style={{ opacity: 0.12, background: "linear-gradient(180deg, #fff 0%, rgba(255,255,255,0) 100%)" }}
          />
          <span
            className="absolute inset-0"
            style={{ opacity: 0.32, background: "radial-gradient(65.62% 65.62% at 50% 50%, #000 0%, rgba(0,0,0,0) 100%)" }}
          />
          <span
            className="absolute inset-0"
            style={{
              opacity: 0.24,
              padding: "1px",
              background: "linear-gradient(180deg, #fff 0%, #999 55%, #fff 80%, #999 95%)",
              WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
              WebkitMaskComposite: "xor",
              mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
              maskComposite: "exclude",
            }}
          />
        </span>
      ),
    }
  }
  return {
    className: `${PILL} border border-[#f0f0f0] text-[15px] font-medium text-[#1b1b1b] backdrop-blur-[2px]`,
    style: {
      background: "linear-gradient(180deg, #fff 0%, rgba(255,255,255,0) 100%), #f1f0ea",
      boxShadow: "0 -1px 1.5px 0 rgba(71,58,45,0.12) inset, 0 1.5px 6px rgba(71,58,45,0.06)",
    },
  }
}

/* ------------------------------ component ------------------------------- */

export interface HoverVideoButtonProps {
  /** The word on the pill. */
  label: string
  /** Base path of the clip, no extension (e.g. "/buttons/boop"). */
  video: string
  /** Base path of the reversed clip — plays on leave so the letters deflate. */
  reverseVideo?: string
  poster?: string
  /** Rendered width of the video overlay in px (capped at 78vw). Default 320. */
  width?: number
  variant?: AmoVariant
  /** Forward playback speed multiplier. Default 1. */
  speed?: number
  /** The clip has an alpha channel (VP9-alpha webm + HEVC-alpha mp4). */
  alpha?: boolean
  /** Nudge the video overlay to visually centre it on the pill. */
  offsetX?: number
  offsetY?: number
  /** Play a tiny synthesised sound on hover/press. */
  sound?: SoundKind
}

type Phase = "idle" | "fwd" | "rev"

export function HoverVideoButton({
  label,
  video,
  reverseVideo,
  poster,
  width = 320,
  variant = "light",
  speed = 1,
  alpha = false,
  offsetX = 0,
  offsetY = 0,
  sound,
}: HoverVideoButtonProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null)
  const fwdRef = useRef<HTMLVideoElement>(null)
  const revRef = useRef<HTMLVideoElement>(null)
  const [phase, setPhase] = useState<Phase>("idle")
  const [reducedMotion] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches)
  const canHover = useRef(true)
  useEffect(() => {
    canHover.current = window.matchMedia("(hover: hover) and (pointer: fine)").matches
  }, [])

  // Magnetic drift + press squish. Pointer position pulls the whole button a
  // few px (lerped); pressing adds an impulse to a small scale spring.
  const target = useRef({ x: 0, y: 0 })
  const pos = useRef({ x: 0, y: 0 })
  const impulse = useRef(0)
  const squish = useRef(0)
  const squishVel = useRef(0)
  const raf = useRef(0)

  const tick = () => {
    const el = wrapRef.current
    if (!el) {
      raf.current = 0
      return
    }
    const tx = target.current.x
    const ty = target.current.y
    pos.current.x += (tx - pos.current.x) * 0.2
    pos.current.y += (ty - pos.current.y) * 0.2
    impulse.current *= 0.9
    if (impulse.current < 0.001) impulse.current = 0
    squishVel.current += (impulse.current - squish.current) * 0.22
    squishVel.current *= 0.68
    squish.current += squishVel.current
    const scale = 1 + squish.current
    el.style.transform = `translate(${pos.current.x.toFixed(2)}px, ${pos.current.y.toFixed(2)}px) scale(${scale.toFixed(3)})`
    const settledDrift = Math.abs(tx - pos.current.x) < 0.08 && Math.abs(ty - pos.current.y) < 0.08
    const settledSquish = impulse.current === 0 && Math.abs(squish.current) < 0.001 && Math.abs(squishVel.current) < 0.001
    if (settledDrift && settledSquish && tx === 0 && ty === 0) {
      el.style.transform = ""
      raf.current = 0
    } else {
      raf.current = requestAnimationFrame(tick)
    }
  }
  const wake = () => {
    if (!raf.current) raf.current = requestAnimationFrame(tick)
  }

  // Drift follows the pointer over the PARENT container (the showcase box),
  // so the button leans toward the cursor before it even arrives.
  useEffect(() => {
    if (reducedMotion) return
    const parent = wrapRef.current?.parentElement
    if (!parent) return
    const clamp = (v: number) => Math.max(-9, Math.min(9, v))
    const onMove = (e: PointerEvent) => {
      const r = parent.getBoundingClientRect()
      target.current.x = clamp((e.clientX - (r.left + r.width / 2)) * 0.1)
      target.current.y = clamp((e.clientY - (r.top + r.height / 2)) * 0.1)
      wake()
    }
    const onLeave = () => {
      target.current.x = 0
      target.current.y = 0
      wake()
    }
    parent.addEventListener("pointermove", onMove)
    parent.addEventListener("pointerleave", onLeave)
    return () => {
      parent.removeEventListener("pointermove", onMove)
      parent.removeEventListener("pointerleave", onLeave)
      if (raf.current) cancelAnimationFrame(raf.current)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reducedMotion])

  const enter = () => {
    if (!reducedMotion) setPhase("fwd")
  }
  const leave = () => {
    if (!reducedMotion) setPhase(reverseVideo ? "rev" : "idle")
  }

  // Drive the two <video>s from the phase. On leave, the reverse clip starts
  // mirrored at the point the forward clip reached, slightly sped up.
  useEffect(() => {
    if (reducedMotion) return
    const fwd = fwdRef.current
    const rev = revRef.current
    if (!fwd) return
    if (phase === "fwd") {
      rev?.pause()
      fwd.currentTime = 0
      fwd.playbackRate = speed
      fwd.play().catch(() => {})
    } else if (phase === "rev" && rev) {
      const dur = fwd.duration || rev.duration || 0
      const at = Math.min(fwd.currentTime || 0, dur)
      fwd.pause()
      rev.currentTime = Math.max(0, dur - at)
      rev.playbackRate = 1.3 * speed
      rev.play().catch(() => {})
    } else {
      fwd.pause()
      fwd.currentTime = 0
      rev?.pause()
    }
  }, [phase, speed, reducedMotion])

  // Wobbly playback curve while playing forward: a damped sine "boing" at the
  // start, easing off toward the end of the clip.
  useEffect(() => {
    if (reducedMotion || phase !== "fwd") return
    const fwd = fwdRef.current
    if (!fwd) return
    let id = 0
    const step = () => {
      if (fwd.ended) return
      const dur = fwd.duration || 1
      const a = Math.min(1, (fwd.currentTime || 0) / dur)
      const wobble = 1 + 0.6 * Math.exp(-3.5 * a) * Math.sin(11 * a)
      const tail = Math.max(0, (a - 0.6) / 0.4)
      fwd.playbackRate = Math.max(0.25, speed * wobble * (1 - tail * tail * (3 - 2 * tail) * 0.62))
      id = requestAnimationFrame(step)
    }
    id = requestAnimationFrame(step)
    return () => cancelAnimationFrame(id)
  }, [phase, speed, reducedMotion])

  // Prime both clips shortly after mount (muted play+pause) so the first
  // hover starts instantly instead of buffering.
  useEffect(() => {
    if (reducedMotion) return
    let cancelled = false
    const prime = (v: HTMLVideoElement | null) => {
      if (!v) return
      v.muted = true
      const p = v.play()
      p?.then(() => {
        if (!cancelled) {
          v.pause()
          v.currentTime = 0
        }
      }).catch(() => {})
    }
    const id = window.setTimeout(() => {
      prime(fwdRef.current)
      prime(revRef.current)
    }, 250)
    return () => {
      cancelled = true
      window.clearTimeout(id)
    }
  }, [reducedMotion])

  // Touch devices: the click toggles, and a tap anywhere else closes.
  useEffect(() => {
    if (phase === "idle" || canHover.current) return
    const onDown = (e: PointerEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) leave()
    }
    document.addEventListener("pointerdown", onDown)
    return () => document.removeEventListener("pointerdown", onDown)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase])

  const parts = variantParts(variant)
  const active = phase !== "idle" && !reducedMotion

  return (
    <div
      ref={wrapRef}
      className="relative inline-flex cursor-pointer"
      onPointerEnter={() => {
        if (canHover.current) {
          enter()
          if (sound) buttonHover(sound)
          haptic(3)
        }
      }}
      onPointerLeave={() => canHover.current && leave()}
      onPointerDown={() => {
        if (sound) buttonClick(sound)
        haptic(8)
        if (!reducedMotion) {
          impulse.current = Math.min(impulse.current + 0.06, 0.28)
          wake()
        }
      }}
    >
      <button
        type="button"
        onClick={() => {
          if (!canHover.current) phase === "fwd" ? leave() : enter()
        }}
        className={parts.className}
        style={{ ...parts.style, opacity: +!active }}
      >
        {parts.overlays}
        <span className="relative z-10" style={parts.labelStyle}>
          {label}
        </span>
      </button>
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 z-10"
        style={{
          width: `min(${width}px, 78vw)`,
          opacity: +!!active,
          transform: `translate(calc(-50% + ${offsetX}px), calc(-50% + ${offsetY}px))`,
        }}
      >
        <video
          ref={fwdRef}
          muted
          playsInline
          preload="auto"
          loop={!reverseVideo}
          poster={poster}
          className="block h-auto w-full"
          style={{ opacity: +(phase !== "rev") }}
        >
          <Sources base={video} alpha={alpha} />
        </video>
        {reverseVideo && (
          <video
            ref={revRef}
            muted
            playsInline
            preload="auto"
            onEnded={() => setPhase("idle")}
            className="absolute inset-0 block h-auto w-full"
            style={{ opacity: +(phase === "rev") }}
          >
            <Sources base={reverseVideo} alpha={alpha} />
          </video>
        )}
      </div>
    </div>
  )
}

export default HoverVideoButton
