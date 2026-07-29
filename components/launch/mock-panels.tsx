"use client"

import { motion } from "framer-motion"
import {
  Search,
  Command,
  Bell,
  Check,
  Play,
  Music,
  Star,
  Heart,
  Sparkles,
  ArrowUpRight,
  Activity,
  Copy,
} from "lucide-react"
import { cn } from "@/lib/utils"

/**
 * Presentational mock UI panels used inside the launch film.
 * They are intentionally static (no interaction) so the parent
 * scenes can drive all motion / camera work.
 */

function Panel({
  className,
  children,
  glow = false,
}: {
  className?: string
  children: React.ReactNode
  glow?: boolean
}) {
  return (
    <div
      className={cn(
        "relative rounded-2xl border border-white/10 bg-neutral-900/70 shadow-2xl backdrop-blur-xl",
        "before:pointer-events-none before:absolute before:inset-0 before:rounded-2xl before:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)]",
        className,
      )}
    >
      {glow && (
        <div
          aria-hidden
          className="pointer-events-none absolute -inset-px rounded-2xl opacity-60 blur-md"
          style={{
            background:
              "radial-gradient(120px 80px at 30% 0%, rgba(59,130,246,0.35), transparent 70%)",
          }}
        />
      )}
      <div className="relative">{children}</div>
    </div>
  )
}

export function CommandCard({ className }: { className?: string }) {
  const items = [
    { icon: Sparkles, label: "Generate component" },
    { icon: Copy, label: "Copy snippet" },
    { icon: ArrowUpRight, label: "Open in editor" },
  ]
  return (
    <Panel glow className={cn("w-[300px] overflow-hidden", className)}>
      <div className="flex items-center gap-2.5 border-b border-white/[0.07] px-4 py-3.5">
        <Search className="h-4 w-4 text-neutral-500" />
        <span className="text-sm text-neutral-300">Search components</span>
        <kbd className="ml-auto flex items-center gap-1 rounded-md bg-white/[0.06] px-1.5 py-0.5 text-[11px] text-neutral-400">
          <Command className="h-3 w-3" />K
        </kbd>
      </div>
      <ul className="p-2">
        {items.map((it, i) => (
          <li
            key={it.label}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm",
              i === 0 ? "bg-white/[0.06] text-white" : "text-neutral-400",
            )}
          >
            <it.icon className="h-4 w-4 text-neutral-500" />
            {it.label}
            {i === 0 && (
              <span className="ml-auto rounded bg-blue-500/15 px-1.5 py-0.5 text-[10px] font-medium text-blue-300">
                enter
              </span>
            )}
          </li>
        ))}
      </ul>
    </Panel>
  )
}

export function ToggleCard({ className }: { className?: string }) {
  return (
    <Panel className={cn("w-[240px] p-5", className)}>
      <p className="text-xs font-medium uppercase tracking-widest text-neutral-500">
        Preferences
      </p>
      <div className="mt-4 flex items-center justify-between">
        <span className="text-sm text-neutral-200">Motion</span>
        <div className="flex h-6 w-11 items-center rounded-full bg-blue-500 p-0.5">
          <motion.div
            className="h-5 w-5 rounded-full bg-white shadow"
            animate={{ x: [0, 20, 20, 20] }}
            transition={{ duration: 3, times: [0, 0.25, 0.9, 1], repeat: Infinity }}
          />
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between">
        <span className="text-sm text-neutral-400">Reduced blur</span>
        <div className="flex h-6 w-11 items-center rounded-full bg-white/10 p-0.5">
          <div className="h-5 w-5 rounded-full bg-neutral-400" />
        </div>
      </div>
      <div className="mt-5 grid grid-cols-3 gap-1.5 rounded-xl bg-white/[0.04] p-1">
        {["Auto", "Light", "Dark"].map((t, i) => (
          <div
            key={t}
            className={cn(
              "rounded-lg py-1.5 text-center text-xs",
              i === 2 ? "bg-white/10 text-white" : "text-neutral-500",
            )}
          >
            {t}
          </div>
        ))}
      </div>
    </Panel>
  )
}

export function StatCard({ className }: { className?: string }) {
  const bars = [40, 62, 48, 78, 56, 90, 72]
  return (
    <Panel className={cn("w-[260px] p-5", className)}>
      <div className="flex items-center justify-between">
        <span className="text-sm text-neutral-400">Weekly installs</span>
        <Activity className="h-4 w-4 text-blue-400" />
      </div>
      <div className="mt-1 flex items-end gap-2">
        <span className="text-3xl font-semibold tracking-tight text-neutral-50">128k</span>
        <span className="mb-1 text-xs font-medium text-emerald-400">+24%</span>
      </div>
      <div className="mt-5 flex h-20 items-end gap-1.5">
        {bars.map((h, i) => (
          <motion.div
            key={i}
            className="flex-1 rounded-t bg-gradient-to-t from-blue-500/30 to-blue-400"
            initial={{ height: "10%" }}
            animate={{ height: `${h}%` }}
            transition={{ duration: 1, delay: i * 0.08, ease: "easeOut" }}
          />
        ))}
      </div>
    </Panel>
  )
}

export function NotificationCard({ className }: { className?: string }) {
  return (
    <Panel glow className={cn("w-[280px] p-4", className)}>
      <div className="flex items-start gap-3">
        <div className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-blue-500/15">
          <Bell className="h-4 w-4 text-blue-300" />
        </div>
        <div className="min-w-0">
          <p className="text-sm font-medium text-neutral-100">Deployment ready</p>
          <p className="mt-0.5 text-xs leading-relaxed text-neutral-400">
            Your Orea components are live in production.
          </p>
          <div className="mt-3 flex items-center gap-2">
            <span className="flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[11px] text-emerald-300">
              <Check className="h-3 w-3" /> Passed
            </span>
            <span className="text-[11px] text-neutral-500">just now</span>
          </div>
        </div>
      </div>
    </Panel>
  )
}

export function PlayerCard({ className }: { className?: string }) {
  return (
    <Panel className={cn("w-[260px] p-4", className)}>
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/40 to-blue-700/40">
          <Music className="h-5 w-5 text-blue-100" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium text-neutral-100">Ambient Focus</p>
          <p className="truncate text-xs text-neutral-500">Orea Sessions</p>
        </div>
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-neutral-950">
          <Play className="h-4 w-4 fill-current" />
        </div>
      </div>
      <div className="mt-4 h-1 overflow-hidden rounded-full bg-white/10">
        <motion.div
          className="h-full rounded-full bg-blue-400"
          animate={{ width: ["12%", "68%"] }}
          transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
        />
      </div>
    </Panel>
  )
}

export function RatingCard({ className }: { className?: string }) {
  return (
    <Panel className={cn("flex w-[220px] items-center gap-4 p-4", className)}>
      <div className="flex -space-x-2">
        {["#3b82f6", "#8ab4ff", "#c7d8ff"].map((c) => (
          <div
            key={c}
            className="h-8 w-8 rounded-full border-2 border-neutral-900"
            style={{ background: c }}
          />
        ))}
      </div>
      <div>
        <div className="flex items-center gap-0.5 text-blue-400">
          {[0, 1, 2, 3, 4].map((i) => (
            <Star key={i} className="h-3.5 w-3.5 fill-current" />
          ))}
        </div>
        <p className="mt-1 text-xs text-neutral-400">Loved by 12k devs</p>
      </div>
    </Panel>
  )
}

export function LikeCard({ className }: { className?: string }) {
  return (
    <Panel className={cn("flex w-[190px] items-center justify-between p-4", className)}>
      <span className="text-sm text-neutral-300">Star on GitHub</span>
      <motion.div
        className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-500/15 text-blue-300"
        animate={{ scale: [1, 1.15, 1] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <Heart className="h-4 w-4 fill-current" />
      </motion.div>
    </Panel>
  )
}
