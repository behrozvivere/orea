"use client"

import type { ReactNode } from "react"

/**
 * A clean, capture-optimized stage for presenting a single component.
 * Dark background, soft ambient lighting, minimal caption — tuned so it
 * reads well in both screenshots and screen recordings.
 */
export function ShowcaseStage({
  title,
  subtitle,
  children,
}: {
  title: string
  subtitle: string
  children: ReactNode
}) {
  return (
    <main className="relative flex min-h-dvh w-full flex-col items-center justify-center overflow-hidden bg-background">
      {/* soft ambient lighting */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-70"
        style={{
          background:
            "radial-gradient(circle, rgba(59,130,246,0.14), rgba(59,130,246,0.04) 45%, transparent 70%)",
          filter: "blur(8px)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          background:
            "radial-gradient(1200px circle at 50% 8%, rgba(255,255,255,0.05), transparent 45%)",
        }}
      />

      {/* the single component on display */}
      <div className="relative z-10 flex flex-1 items-center justify-center px-8">
        {children}
      </div>

      {/* minimal caption */}
      <footer className="relative z-10 mb-10 flex flex-col items-center gap-1 text-center">
        <h1 className="text-balance text-sm font-medium tracking-tight text-foreground">
          {title}
        </h1>
        <p className="text-pretty text-xs text-muted-foreground">{subtitle}</p>
      </footer>
    </main>
  )
}
