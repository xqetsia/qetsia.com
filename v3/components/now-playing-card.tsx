"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import type { NowPlaying } from "@/lib/spotify"

function Bars({ animated }: { animated: boolean }) {
  return (
    <span className="flex h-5 items-end gap-[3px]" aria-hidden>
      {[0.55, 1, 0.75].map((h, i) => (
        <span
          key={i}
          className={`w-[3px] rounded-sm bg-muted dark:bg-accent ${animated ? "animate-eq" : ""}`}
          style={{ height: `${h * 100}%`, animationDelay: `${i * 0.18}s` }}
        />
      ))}
    </span>
  )
}

export default function NowPlayingCard() {
  const [data, setData] = useState<NowPlaying | null>(null)

  useEffect(() => {
    let alive = true
    const load = () =>
      fetch("/api/now-playing")
        .then((r) => (r.ok ? r.json() : { isPlaying: false }))
        .then((d) => alive && setData(d))
        .catch(() => alive && setData({ isPlaying: false }))
    load()
    const id = setInterval(load, 30_000)
    return () => {
      alive = false
      clearInterval(id)
    }
  }, [])

  const playing = data?.isPlaying ? data : null

  return (
    <Link
      href="/listening"
      className="group flex items-center gap-4 rounded-xl border border-line p-4 transition-colors hover:border-muted/60 dark:hover:border-accent/50"
    >
      <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-chip">
        {playing?.image ? <img src={playing.image} alt="" className="h-full w-full object-cover" /> : <Bars animated={false} />}
      </div>
      <div className="min-w-0">
        {playing ? (
          <>
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-wider text-muted">
              <Bars animated /> now playing
            </div>
            <p className="truncate text-sm font-medium">{playing.title}</p>
            <p className="truncate text-xs text-muted">{playing.artists}</p>
          </>
        ) : (
          <>
            <p className="text-sm font-medium">Not playing</p>
            <p className="text-xs text-muted group-hover:text-accent">Top tracks ↗</p>
          </>
        )}
      </div>
    </Link>
  )
}
