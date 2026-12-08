"use client"

import { useCallback, useEffect, useState } from "react"
import { ChevronLeft, ChevronRight, X } from "lucide-react"
import type { Photo } from "@/lib/photos"

const formatPhotoDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", { month: "short", year: "numeric" })

export default function PhotoGrid({ photos }: { photos: Photo[] }) {
  const [open, setOpen] = useState<number | null>(null)

  const close = useCallback(() => setOpen(null), [])
  const step = useCallback(
    (dir: 1 | -1) => setOpen((i) => (i === null ? i : (i + dir + photos.length) % photos.length)),
    [photos.length],
  )

  // Keyboard: Esc closes, arrows move. Lock page scroll while open.
  useEffect(() => {
    if (open === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close()
      if (e.key === "ArrowRight") step(1)
      if (e.key === "ArrowLeft") step(-1)
    }
    window.addEventListener("keydown", onKey)
    document.body.style.overflow = "hidden"
    return () => {
      window.removeEventListener("keydown", onKey)
      document.body.style.overflow = ""
    }
  }, [open, close, step])

  return (
    <>
      <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
        {photos.map((p, i) => (
          <button key={p.id} type="button" onClick={() => setOpen(i)} className="block" aria-label="Open photo">
            <img
              src={p.thumb}
              alt=""
              loading="lazy"
              className="aspect-[3/4] w-full rounded-lg object-cover opacity-95 transition duration-200 hover:scale-[1.02] hover:opacity-100"
            />
          </button>
        ))}
      </div>

      {open !== null && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={close}
        >
          <figure className="flex max-h-full flex-col items-center" onClick={(e) => e.stopPropagation()}>
            <img
              src={photos[open].full}
              alt={photos[open].caption ?? ""}
              className="max-h-[82vh] max-w-full rounded-lg object-contain"
            />
            {/* Caption hidden for now: phone uploads strip the date/location metadata.
            <figcaption className="mt-3 text-center text-sm text-white/80">
              {photos[open].caption && <span className="text-white">{photos[open].caption}</span>}
              {photos[open].caption && <span className="mx-2 text-white/40">·</span>}
              {formatPhotoDate(photos[open].takenAt)}
            </figcaption>
            */}
          </figure>

          <button
            type="button"
            aria-label="Close"
            onClick={close}
            className="absolute right-4 top-4 text-white/70 transition-colors hover:text-white"
          >
            <X size={26} />
          </button>
          {photos.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous photo"
                onClick={(e) => {
                  e.stopPropagation()
                  step(-1)
                }}
                className="absolute left-2 top-1/2 -translate-y-1/2 p-2 text-white/70 transition-colors hover:text-white sm:left-4"
              >
                <ChevronLeft size={32} />
              </button>
              <button
                type="button"
                aria-label="Next photo"
                onClick={(e) => {
                  e.stopPropagation()
                  step(1)
                }}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-white/70 transition-colors hover:text-white sm:right-4"
              >
                <ChevronRight size={32} />
              </button>
            </>
          )}
        </div>
      )}
    </>
  )
}
