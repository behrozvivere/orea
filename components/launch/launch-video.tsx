"use client"

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Play, Pause, RotateCcw } from "lucide-react"
import { LogoMark } from "@/components/site/logo"
import { cn } from "@/lib/utils"
import {
  CommandCard,
  ToggleCard,
  StatCard,
  NotificationCard,
  PlayerCard,
  RatingCard,
  LikeCard,
} from "./mock-panels"

/* ------------------------------------------------------------------ */
/*  Timeline                                                           */
/* ------------------------------------------------------------------ */

type SceneId = "boot" | "tagline" | "float" | "macro" | "grid" | "end"

const SCENES: { id: SceneId; duration: number }[] = [
  { id: "boot", duration: 3.6 },
  { id: "tagline", duration: 3.8 },
  { id: "float", duration: 5.4 },
  { id: "macro", duration: 4.4 },
  { id: "grid", duration: 4.2 },
  { id: "end", duration: 6.2 },
]

const TOTAL = SCENES.reduce((s, x) => s + x.duration, 0)

const LAND = { w: 1160, h: 653 }
const PORT = { w: 620, h: 1102 }

/* ------------------------------------------------------------------ */
/*  Ambient background (persistent across scenes)                      */
/* ------------------------------------------------------------------ */

function Ambient({ orientation }: { orientation: "16:9" | "9:16" }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* base wash */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,#141821_0%,#0b0d12_55%,#08090c_100%)]" />
      {/* drifting glow orbs */}
      <motion.div
        className="absolute rounded-full blur-[120px]"
        style={{
          width: orientation === "9:16" ? 420 : 680,
          height: orientation === "9:16" ? 420 : 520,
          background: "radial-gradient(circle, rgba(59,130,246,0.28), transparent 70%)",
        }}
        animate={{ x: [-40, 60, -40], y: [-30, 30, -30], opacity: [0.5, 0.85, 0.5] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        initial={{ top: "6%", left: "28%" }}
      />
      <motion.div
        className="absolute rounded-full blur-[130px]"
        style={{
          width: 460,
          height: 460,
          background: "radial-gradient(circle, rgba(120,160,255,0.16), transparent 70%)",
        }}
        animate={{ x: [30, -50, 30], y: [20, -20, 20], opacity: [0.35, 0.6, 0.35] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        initial={{ bottom: "0%", right: "18%" }}
      />
      {/* faint perspective grid */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage: "radial-gradient(ellipse at center, #000 20%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse at center, #000 20%, transparent 75%)",
        }}
      />
      {/* vignette */}
      <div className="absolute inset-0 shadow-[inset_0_0_180px_60px_rgba(0,0,0,0.75)]" />
      {/* grain */}
      <div
        className="absolute inset-0 opacity-[0.05] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Scene primitives                                                   */
/* ------------------------------------------------------------------ */

const sceneVariants = {
  initial: { opacity: 0, filter: "blur(14px)", scale: 1.04 },
  animate: {
    opacity: 1,
    filter: "blur(0px)",
    scale: 1,
    transition: { duration: 1, ease: [0.22, 1, 0.36, 1] as const },
  },
  exit: {
    opacity: 0,
    filter: "blur(14px)",
    scale: 0.98,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
  },
}

function SceneLayer({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      className="absolute inset-0 flex items-center justify-center"
      variants={sceneVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      style={{ transformStyle: "preserve-3d" }}
    >
      {children}
    </motion.div>
  )
}

/* ---- Scene: Boot ---- */
function BootScene() {
  return (
    <SceneLayer>
      <motion.div
        className="flex flex-col items-center"
        animate={{ scale: [1.14, 1] }}
        transition={{ duration: 3.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="mb-6 flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-[11px] uppercase tracking-[0.25em] text-neutral-400"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
          Product Launch
        </motion.div>
        <motion.div
          className="relative"
          initial={{ opacity: 0, filter: "blur(24px)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          transition={{ delay: 0.5, duration: 1.4, ease: "easeOut" }}
        >
          <div
            aria-hidden
            className="absolute -inset-x-16 -inset-y-8 rounded-full opacity-70 blur-3xl"
            style={{ background: "radial-gradient(circle, rgba(59,130,246,0.35), transparent 70%)" }}
          />
          <LogoMark className="relative w-24 text-neutral-50 sm:w-28" />
        </motion.div>
        <motion.span
          initial={{ opacity: 0, letterSpacing: "0.6em" }}
          animate={{ opacity: 1, letterSpacing: "0.35em" }}
          transition={{ delay: 1, duration: 1.4 }}
          className="mt-7 text-2xl font-semibold uppercase text-neutral-100 sm:text-3xl"
        >
          Orea
        </motion.span>
      </motion.div>
    </SceneLayer>
  )
}

/* ---- Scene: Tagline ---- */
function TaglineScene() {
  const lines = ["Premium components.", "Zero friction."]
  return (
    <SceneLayer>
      <motion.div
        className="px-8 text-center"
        animate={{ y: [24, -20] }}
        transition={{ duration: 3.8, ease: "linear" }}
      >
        {lines.map((line, i) => (
          <div key={line} className="overflow-hidden">
            <motion.h2
              initial={{ y: "110%" }}
              animate={{ y: "0%" }}
              transition={{ delay: 0.2 + i * 0.28, duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className={cn(
                "text-balance text-4xl font-semibold tracking-tight sm:text-6xl",
                i === 0 ? "text-neutral-50" : "text-neutral-500",
              )}
            >
              {line}
            </motion.h2>
          </div>
        ))}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 1 }}
          className="mx-auto mt-6 max-w-md text-pretty leading-relaxed text-neutral-400"
        >
          A curated React &amp; Framer Motion library, engineered for products that sweat the details.
        </motion.p>
      </motion.div>
    </SceneLayer>
  )
}

/* ---- Scene: Float (orbit + parallax + depth of field) ---- */
type FloatItem = {
  key: string
  node: React.ReactNode
  land: { x: number; y: number; z: number }
  port: { x: number; y: number; z: number }
  blur?: number
  dim?: number
}

function FloatScene({ portrait }: { portrait: boolean }) {
  const items: FloatItem[] = [
    {
      key: "cmd",
      node: <CommandCard />,
      land: { x: 0, y: -10, z: 120 },
      port: { x: 0, y: -230, z: 120 },
    },
    {
      key: "stat",
      node: <StatCard />,
      land: { x: -360, y: 120, z: -40 },
      port: { x: -60, y: 130, z: -40 },
      blur: 1.5,
      dim: 0.85,
    },
    {
      key: "notif",
      node: <NotificationCard />,
      land: { x: 360, y: -130, z: -20 },
      port: { x: 70, y: -20, z: -20 },
      blur: 1,
      dim: 0.9,
    },
    {
      key: "player",
      node: <PlayerCard />,
      land: { x: 330, y: 150, z: -120 },
      port: { x: 40, y: 320, z: -120 },
      blur: 3,
      dim: 0.7,
    },
    {
      key: "toggle",
      node: <ToggleCard />,
      land: { x: -360, y: -160, z: -140 },
      port: { x: -30, y: -400, z: -160 },
      blur: 3.5,
      dim: 0.65,
    },
  ]

  return (
    <SceneLayer>
      <div className="relative h-full w-full [perspective:1400px]">
        <motion.div
          className="absolute left-1/2 top-1/2 h-0 w-0 [transform-style:preserve-3d]"
          initial={{ rotateY: -10, rotateX: 4, x: -30 }}
          animate={{ rotateY: 8, rotateX: -3, x: 30 }}
          transition={{ duration: 5.4, ease: "easeInOut" }}
        >
          {items.map((it, i) => {
            const p = portrait ? it.port : it.land
            // portrait frames are taller/narrower: pull depth in and ease
            // the depth-of-field blur so every panel stays legible.
            const z = portrait ? p.z * 0.4 : p.z
            const blur = (it.blur ?? 0) * (portrait ? 0.45 : 1)
            const dim = portrait ? Math.min(1, (it.dim ?? 1) + 0.15) : it.dim ?? 1
            return (
              <motion.div
                key={it.key}
                className="absolute -translate-x-1/2 -translate-y-1/2"
                style={{
                  filter: blur ? `blur(${blur}px)` : undefined,
                  opacity: dim,
                }}
                initial={{ x: p.x, y: p.y + 40, z, opacity: 0 }}
                animate={{
                  x: p.x,
                  y: [p.y, p.y - 14, p.y],
                  z,
                  opacity: dim,
                }}
                transition={{
                  opacity: { delay: 0.1 + i * 0.12, duration: 0.8 },
                  x: { delay: 0.1 + i * 0.12, duration: 0.9, ease: "easeOut" },
                  z: { delay: 0.1 + i * 0.12, duration: 0.9, ease: "easeOut" },
                  y: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: i * 0.3 },
                }}
              >
                {it.node}
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </SceneLayer>
  )
}

/* ---- Scene: Macro close-up ---- */
function MacroScene() {
  return (
    <SceneLayer>
      <div className="relative flex h-full w-full items-center justify-center [perspective:1200px]">
        {/* blurred backdrop cards for depth */}
        <div className="absolute left-[14%] top-[22%] opacity-40 blur-md">
          <StatCard />
        </div>
        <div className="absolute right-[12%] bottom-[20%] opacity-40 blur-lg">
          <NotificationCard />
        </div>
        <motion.div
          initial={{ scale: 1.35, rotateY: 14, opacity: 0, filter: "blur(16px)" }}
          animate={{ scale: 1.12, rotateY: -3, opacity: 1, filter: "blur(0px)" }}
          transition={{
            opacity: { duration: 0.6, ease: "easeOut" },
            filter: { duration: 0.9, ease: "easeOut" },
            scale: { duration: 4.4, ease: [0.22, 1, 0.36, 1] },
            rotateY: { duration: 4.4, ease: [0.22, 1, 0.36, 1] },
          }}
          className="relative [transform-style:preserve-3d]"
        >
          <CommandCard />
          <motion.div
            className="absolute -bottom-14 left-1/2 -translate-x-1/2 whitespace-nowrap text-xs uppercase tracking-[0.3em] text-neutral-500"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 1 }}
          >
            Command palette · ⌘K
          </motion.div>
        </motion.div>
      </div>
    </SceneLayer>
  )
}

/* ---- Scene: Grid pull-back ---- */
function GridScene({ portrait }: { portrait: boolean }) {
  const cards = [
    <CommandCard key="c" />,
    <StatCard key="s" />,
    <NotificationCard key="n" />,
    <PlayerCard key="p" />,
    <ToggleCard key="t" />,
    <RatingCard key="r" />,
    <LikeCard key="l" />,
  ]
  return (
    <SceneLayer>
      <div className="relative flex h-full w-full items-center justify-center [perspective:1600px]">
        <motion.div
          className="[transform-style:preserve-3d]"
          initial={{ scale: 1.35, rotateX: 16, y: 40, opacity: 0 }}
          animate={{ scale: 0.92, rotateX: 8, y: 0, opacity: 1 }}
          transition={{ duration: 4.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <div
            className={cn(
              "grid place-items-center gap-6",
              portrait ? "grid-cols-2" : "grid-cols-3",
            )}
          >
            {cards.map((card, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + i * 0.09, duration: 0.8, ease: "easeOut" }}
              >
                {card}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </SceneLayer>
  )
}

/* ---- Scene: End card ---- */
function EndScene() {
  return (
    <SceneLayer>
      <motion.div
        className="flex flex-col items-center px-8 text-center"
        animate={{ scale: [1.05, 1] }}
        transition={{ duration: 6, ease: "easeOut" }}
      >
        <motion.div
          className="relative"
          initial={{ opacity: 0, scale: 0.8, filter: "blur(16px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            aria-hidden
            className="absolute -inset-x-20 -inset-y-12 rounded-full blur-3xl"
            style={{ background: "radial-gradient(circle, rgba(59,130,246,0.4), transparent 70%)" }}
            animate={{ opacity: [0.4, 0.8, 0.4] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />
          <LogoMark className="relative w-20 text-neutral-50 sm:w-24" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 1 }}
          className="mt-8 text-balance text-2xl font-semibold tracking-tight text-neutral-50 sm:text-4xl"
        >
          Premium React &amp; Framer Components.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="mt-2 bg-gradient-to-r from-blue-300 via-blue-400 to-sky-300 bg-clip-text text-2xl font-semibold tracking-tight text-transparent sm:text-4xl"
        >
          Free Forever.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.3, duration: 1 }}
          className="mt-8 flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-neutral-300"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          Open source · MIT licensed
        </motion.div>
      </motion.div>
    </SceneLayer>
  )
}

/* ------------------------------------------------------------------ */
/*  Stage scaler                                                       */
/* ------------------------------------------------------------------ */

function useStageScale(design: { w: number; h: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(1)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(() => {
      const { width, height } = el.getBoundingClientRect()
      setScale(Math.min(width / design.w, height / design.h))
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [design.w, design.h])

  return { ref, scale }
}

/* ------------------------------------------------------------------ */
/*  Main component                                                     */
/* ------------------------------------------------------------------ */

export function LaunchVideo() {
  const [orientation, setOrientation] = useState<"16:9" | "9:16">("16:9")
  const [elapsed, setElapsed] = useState(0)
  const [playing, setPlaying] = useState(true)

  const rafRef = useRef<number | null>(null)
  const lastRef = useRef<number | null>(null)

  useEffect(() => {
    if (!playing) return
    lastRef.current = null
    const loop = (t: number) => {
      if (lastRef.current == null) lastRef.current = t
      const dt = (t - lastRef.current) / 1000
      lastRef.current = t
      setElapsed((prev) => Math.min(prev + dt, TOTAL))
      rafRef.current = requestAnimationFrame(loop)
    }
    rafRef.current = requestAnimationFrame(loop)
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [playing])

  useEffect(() => {
    if (elapsed >= TOTAL && playing) setPlaying(false)
  }, [elapsed, playing])

  const finished = elapsed >= TOTAL

  // resolve current scene index
  let acc = 0
  let index = 0
  for (let i = 0; i < SCENES.length; i++) {
    if (elapsed < acc + SCENES[i].duration || i === SCENES.length - 1) {
      index = i
      break
    }
    acc += SCENES[i].duration
  }
  const current = SCENES[index]

  const restart = useCallback(() => {
    setElapsed(0)
    setPlaying(true)
  }, [])

  const togglePlay = useCallback(() => {
    if (finished) {
      restart()
      return
    }
    setPlaying((p) => !p)
  }, [finished, restart])

  const design = orientation === "16:9" ? LAND : PORT
  const { ref, scale } = useStageScale(design)
  const portrait = orientation === "9:16"

  return (
    <div className="flex w-full flex-col items-center gap-5">
      {/* aspect toggle */}
      <div className="flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1">
        {(["16:9", "9:16"] as const).map((o) => (
          <button
            key={o}
            onClick={() => setOrientation(o)}
            className={cn(
              "rounded-full px-4 py-1.5 text-sm transition-colors",
              orientation === o
                ? "bg-white text-neutral-950"
                : "text-neutral-400 hover:text-neutral-100",
            )}
          >
            {o}
          </button>
        ))}
      </div>

      {/* video frame */}
      <div
        className={cn(
          "relative w-full overflow-hidden rounded-3xl border border-white/10 bg-black shadow-[0_40px_120px_-20px_rgba(0,0,0,0.9)]",
          portrait ? "mx-auto max-w-[420px]" : "max-w-5xl",
        )}
        style={{ aspectRatio: orientation === "16:9" ? "16 / 9" : "9 / 16" }}
      >
        <div ref={ref} className="absolute inset-0">
          <Ambient orientation={orientation} />

          {/* scaled design stage */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div
              className="relative"
              style={{
                width: design.w,
                height: design.h,
                transform: `scale(${scale})`,
              }}
            >
              <AnimatePresence>
                {current.id === "boot" && <BootScene key="boot" />}
                {current.id === "tagline" && <TaglineScene key="tagline" />}
                {current.id === "float" && <FloatScene key="float" portrait={portrait} />}
                {current.id === "macro" && <MacroScene key="macro" />}
                {current.id === "grid" && <GridScene key="grid" portrait={portrait} />}
                {current.id === "end" && <EndScene key="end" />}
              </AnimatePresence>
            </div>
          </div>

          {/* letterbox edges for cinematic feel */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-black/60 to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/70 to-transparent" />

          {/* replay overlay */}
          <AnimatePresence>
            {finished && (
              <motion.button
                onClick={restart}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 flex items-center justify-center bg-black/30 backdrop-blur-[2px]"
                aria-label="Replay"
              >
                <span className="flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-5 py-2.5 text-sm font-medium text-white">
                  <RotateCcw className="h-4 w-4" /> Replay
                </span>
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* transport controls */}
      <div className="flex w-full max-w-5xl items-center gap-4">
        <button
          onClick={togglePlay}
          className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-white text-neutral-950 transition-transform hover:scale-105"
          aria-label={playing ? "Pause" : "Play"}
        >
          {playing ? <Pause className="h-4 w-4 fill-current" /> : <Play className="h-4 w-4 fill-current" />}
        </button>

        <div className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
          <div
            className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-blue-500 to-sky-400"
            style={{ width: `${(elapsed / TOTAL) * 100}%` }}
          />
          {/* scene ticks */}
          {SCENES.slice(0, -1).map((_, i) => {
            const pct = (SCENES.slice(0, i + 1).reduce((s, x) => s + x.duration, 0) / TOTAL) * 100
            return (
              <span
                key={i}
                className="absolute top-1/2 h-2.5 w-px -translate-y-1/2 bg-black/40"
                style={{ left: `${pct}%` }}
              />
            )
          })}
        </div>

        <span className="w-16 flex-none text-right font-mono text-xs tabular-nums text-neutral-500">
          {elapsed.toFixed(1)}/{TOTAL.toFixed(0)}s
        </span>
      </div>
    </div>
  )
}
