"use client"

import Link from "next/link"
import { SHOWCASE } from "@/components/showcase/showcase-registry"

export default function ShowcaseIndex() {
  return (
    <main className="min-h-dvh bg-background px-6 py-16">
      <div className="mx-auto max-w-2xl">
        <h1 className="text-balance text-2xl font-semibold tracking-tight text-foreground">
          Component showcases
        </h1>
        <p className="mt-2 text-pretty text-sm text-muted-foreground">
          One component per page, on a clean stage — ideal for screenshots and screen recordings.
        </p>
        <ul className="mt-8 divide-y divide-white/10 overflow-hidden rounded-xl border border-white/10">
          {SHOWCASE.map((e) => (
            <li key={e.slug}>
              <Link
                href={`/showcase/${e.slug}`}
                className="flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-white/[0.03]"
              >
                <div>
                  <p className="text-sm font-medium text-foreground">{e.title}</p>
                  <p className="text-xs text-muted-foreground">{e.subtitle}</p>
                </div>
                <span className="text-xs text-muted-foreground">/showcase/{e.slug}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  )
}
