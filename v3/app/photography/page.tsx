import type { Metadata } from "next"
import { getPhotos } from "@/lib/photos"
import PhotoGrid from "@/components/photo-grid"

export const metadata: Metadata = { title: "photography" }
export const revalidate = 3600 // pick up new uploads hourly

export default async function PhotographyPage() {
  const photos = await getPhotos()

  return (
    <div className="pt-6">
      <div className="border-b border-line pb-8">
        <h1 className="font-serif text-3xl">Photography</h1>
        <p className="mt-2 text-sm text-muted">Snapshots from my camera roll.</p>
      </div>

      {photos.length === 0 ? (
        <p className="mt-12 text-sm text-muted">Coming soon.</p>
      ) : (
        <PhotoGrid photos={photos} />
      )}
    </div>
  )
}
