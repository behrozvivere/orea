"use client"

import { useParams } from "next/navigation"
import { ShowcaseStage } from "@/components/showcase/showcase-stage"
import { SHOWCASE_BY_SLUG } from "@/components/showcase/showcase-registry"

export default function ShowcasePage() {
  const params = useParams<{ slug: string }>()
  const entry = SHOWCASE_BY_SLUG[params.slug]

  if (!entry) {
    return (
      <main className="flex min-h-dvh items-center justify-center bg-background">
        <p className="text-sm text-muted-foreground">Unknown component: {params.slug}</p>
      </main>
    )
  }

  const Component = entry.render

  return (
    <ShowcaseStage title={entry.title} subtitle={entry.subtitle}>
      <Component />
    </ShowcaseStage>
  )
}
