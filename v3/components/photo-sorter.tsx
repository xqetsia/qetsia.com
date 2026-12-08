"use client"

import { useState } from "react"
import {
  DndContext,
  PointerSensor,
  TouchSensor,
  KeyboardSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core"
import { SortableContext, arrayMove, rectSortingStrategy, sortableKeyboardCoordinates, useSortable } from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"
import type { Photo } from "@/lib/photos"

function SortablePhoto({ photo, index }: { photo: Photo; index: number }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: photo.id })
  return (
    <div
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className={`relative cursor-grab touch-none select-none active:cursor-grabbing ${isDragging ? "z-10 opacity-70" : ""}`}
      {...attributes}
      {...listeners}
    >
      <img src={photo.thumb} alt="" draggable={false} className="aspect-[3/4] w-full rounded-lg object-cover" />
      <span className="absolute left-2 top-2 rounded bg-black/60 px-1.5 py-0.5 text-[11px] text-white">{index + 1}</span>
    </div>
  )
}

export default function PhotoSorter({ initial }: { initial: Photo[] }) {
  const [photos, setPhotos] = useState(initial)
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "error">("idle")
  const dirty = status === "idle" && photos.some((p, i) => p.id !== initial[i]?.id)

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    // On phones, press and hold briefly to pick up a photo, so normal scrolling still works.
    useSensor(TouchSensor, { activationConstraint: { delay: 200, tolerance: 8 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  )

  const onDragEnd = ({ active, over }: DragEndEvent) => {
    if (!over || active.id === over.id) return
    setPhotos((ps) => {
      const from = ps.findIndex((p) => p.id === active.id)
      const to = ps.findIndex((p) => p.id === over.id)
      return arrayMove(ps, from, to)
    })
    setStatus("idle")
  }

  const save = async () => {
    setStatus("saving")
    const res = await fetch("/api/photos/order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ids: photos.map((p) => p.id) }),
    })
    setStatus(res.ok ? "saved" : "error")
  }

  if (photos.length === 0) return <p className="mt-12 text-sm text-muted">No photos yet.</p>

  return (
    <>
      <div className="sticky top-0 z-20 -mx-6 flex items-center gap-4 bg-bg/90 px-6 py-4 backdrop-blur">
        <button
          type="button"
          onClick={save}
          disabled={status === "saving"}
          className="rounded-lg bg-fg px-4 py-2 text-sm font-medium text-bg disabled:opacity-50 dark:bg-accent dark:text-black"
        >
          {status === "saving" ? "Saving..." : "Save order"}
        </button>
        <span className="text-sm text-muted">
          {status === "saved" && "Saved. The live page is updated."}
          {status === "error" && "Couldn't save. Try again."}
          {dirty && "Unsaved changes."}
        </span>
      </div>

      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={onDragEnd}>
        <SortableContext items={photos.map((p) => p.id)} strategy={rectSortingStrategy}>
          <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
            {photos.map((p, i) => (
              <SortablePhoto key={p.id} photo={p} index={i} />
            ))}
          </div>
        </SortableContext>
      </DndContext>
    </>
  )
}
