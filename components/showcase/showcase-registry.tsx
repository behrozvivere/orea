"use client"

import type { ComponentType } from "react"
import { Logo3D } from "@/components/site/logo-3d"
import { CommandPalette } from "@/components/library/command-palette"
import { TiltCard } from "@/components/library/tilt-card"
import { SpotlightCard } from "@/components/library/spotlight-card"

export type ShowcaseEntry = {
  slug: string
  title: string
  subtitle: string
  /** wrapper so we can size / frame each component nicely on the stage */
  render: ComponentType
}

function Logo3DFrame() {
  return (
    <div className="h-[360px] w-[360px]">
      <Logo3D />
    </div>
  )
}

export const SHOWCASE: ShowcaseEntry[] = [
  {
    slug: "logo-3d",
    title: "3D Logo",
    subtitle: "React Three Fiber · metallic mark with idle orbit",
    render: Logo3DFrame,
  },
  {
    slug: "command-palette",
    title: "Command Palette",
    subtitle: "Framer Motion · ⌘K search with animated results",
    render: CommandPalette,
  },
  {
    slug: "tilt-card",
    title: "Tilt Card",
    subtitle: "Framer Motion · 3D pointer tilt with glare",
    render: TiltCard,
  },
  {
    slug: "spotlight-card",
    title: "Spotlight Card",
    subtitle: "Framer Motion · cursor-following glow",
    render: SpotlightCard,
  },
]

export const SHOWCASE_BY_SLUG = Object.fromEntries(
  SHOWCASE.map((e) => [e.slug, e]),
) as Record<string, ShowcaseEntry>
