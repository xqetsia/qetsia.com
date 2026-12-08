import type { Metadata } from "next"
import Link from "next/link"
import { getPhotos } from "@/lib/photos"
import PhotoGrid from "@/components/photo-grid"

export const metadata: Metadata = { title: "photography" }
export const revalidate = 3600 // pick up new uploads hourly

export default async function PhotographyPage() {
  const photos = await getPhotos()

  return (
    <div className="pt-6">
      <div className="flex items-start justify-between gap-4 border-b border-line pb-8">
        <div>
          <h1 className="font-serif text-3xl">Photography</h1>
          <p className="mt-2 text-sm text-muted">Snapshots from my camera roll.</p>
        </div>
        {/* Shortcut to the photo editor. Only shown while running locally (npm run dev). */}
        {process.env.NODE_ENV === "development" && (
          <Link
            href="/photography/edit"
            className="shrink-0 rounded-lg border border-line px-3 py-1.5 text-sm text-muted transition-colors hover:border-muted hover:text-fg dark:hover:border-accent dark:hover:text-accent"
          >
            Arrange photos
          </Link>
        )}
      </div>

      {photos.length === 0 ? (
        <p className="mt-12 text-sm text-muted">Coming soon.</p>
      ) : (
        <PhotoGrid photos={photos} />
      )}
    </div>
  )
}
