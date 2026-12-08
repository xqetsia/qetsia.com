import type { Metadata } from "next"
import { isAdmin } from "@/lib/admin"
import { getPhotos } from "@/lib/photos"
import AdminLogin from "@/components/admin-login"
import PhotoSorter from "@/components/photo-sorter"

export const metadata: Metadata = { title: "arrange photos", robots: { index: false, follow: false } }
export const dynamic = "force-dynamic"

export default async function EditPhotosPage() {
  const admin = await isAdmin()

  return (
    <div className="pt-6">
      <div className="border-b border-line pb-8">
        <h1 className="font-serif text-3xl">Arrange photos</h1>
        <p className="mt-2 text-sm text-muted">
          {admin ? "Drag photos into place, then save." : "Sign in to arrange your photos."}
        </p>
      </div>
      {admin ? <PhotoSorter initial={await getPhotos({ fresh: true })} /> : <AdminLogin />}
    </div>
  )
}
