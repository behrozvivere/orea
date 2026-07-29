import type { Metadata } from "next"
import { LaunchVideo } from "@/components/launch/launch-video"

export const metadata: Metadata = {
  title: "Orea — Launch Film",
  description:
    "A cinematic product launch film for Orea: premium React & Framer Motion components. Free forever.",
}

export default function LaunchPage() {
  return (
    <main className="relative min-h-dvh bg-background">
      {/* page ambient */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[820px] -translate-x-1/2 rounded-full opacity-20 blur-[140px]"
        style={{ background: "radial-gradient(circle, #3b82f6 0%, transparent 70%)" }}
      />

      <div className="relative mx-auto flex max-w-6xl flex-col items-center px-6 py-12 sm:py-16">
        <header className="mb-10 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-neutral-400">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
            Launch Film
          </div>
          <h1 className="text-balance text-3xl font-semibold tracking-tight text-neutral-50 sm:text-5xl">
            The Orea launch, in motion
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-pretty leading-relaxed text-neutral-400">
            A 27-second cinematic sequence — slow zooms, orbiting camera, macro close-ups and depth of
            field. Switch between 16:9 and 9:16 to preview both cuts.
          </p>
        </header>

        <LaunchVideo />
      </div>
    </main>
  )
}
