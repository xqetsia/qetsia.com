// Photos for /photography, pulled from a Cloudinary folder.
// Order: the one you set at /photography/edit. Photos not placed yet (new uploads) go first, newest first.
//
// Required env vars (see .env.example):
//   CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET
// Optional: CLOUDINARY_FOLDER (defaults to "qetsia-photos")
import { basicAuth, cacheOptions, cloudinaryConfigured, cloudName } from "./cloudinary"
import { getPhotoOrder } from "./photo-order"

export { cloudinaryConfigured }

export type Photo = {
  id: string // Cloudinary public_id, used for ordering
  caption?: string // the photo's Title in Cloudinary, e.g. "Kinshasa, DRC"
  takenAt: string // ISO date: when the photo was taken (EXIF), else when uploaded
  thumb: string // tall 3:4 crop, for the grid
  full: string // large, uncropped, opened on click
}

// EXIF dates look like "2026:07:21 14:03:11". Fall back to the upload date.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function takenAt(r: any): string {
  const exif: string | undefined = r.image_metadata?.DateTimeOriginal || r.image_metadata?.CreateDate
  const m = exif?.match(/^(\d{4}):(\d{2}):(\d{2})[ T](\d{2}):(\d{2}):(\d{2})/)
  if (m) return `${m[1]}-${m[2]}-${m[3]}T${m[4]}:${m[5]}:${m[6]}`
  return r.created_at
}

async function fetchPhotos(fresh: boolean): Promise<Photo[]> {
  const cloud = cloudName()
  const folder = process.env.CLOUDINARY_FOLDER || "qetsia-photos"
  const res = await fetch(`https://api.cloudinary.com/v1_1/${cloud}/resources/search`, {
    method: "POST",
    headers: { Authorization: `Basic ${basicAuth()}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      // Works with both of Cloudinary's folder modes.
      expression: `(asset_folder="${folder}" OR folder="${folder}") AND resource_type:image`,
      sort_by: [{ created_at: "desc" }],
      max_results: 200,
      with_field: ["context", "image_metadata"],
    }),
    signal: AbortSignal.timeout(8000),
    ...cacheOptions(fresh),
  })
  if (!res.ok) return []
  const data = await res.json()

  const base = `https://res.cloudinary.com/${cloud}/image/upload`
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return (data.resources ?? []).map((r: any) => ({
    id: r.public_id,
    caption: r.context?.caption || r.context?.custom?.caption || undefined,
    takenAt: takenAt(r),
    // f_auto/q_auto: modern formats (handles iPhone HEIC) at a sensible quality.
    thumb: `${base}/c_fill,g_auto,w_600,h_800/f_auto/q_auto/v${r.version}/${r.public_id}`,
    full: `${base}/c_limit,w_2000/f_auto/q_auto/v${r.version}/${r.public_id}`,
  }))
}

export async function getPhotos({ fresh = false } = {}): Promise<Photo[]> {
  if (!cloudinaryConfigured()) return []
  try {
    const [photos, order] = await Promise.all([fetchPhotos(fresh), getPhotoOrder(fresh)])
    const rank = new Map(order.map((id, i) => [id, i]))
    const placed = photos.filter((p) => rank.has(p.id)).sort((a, b) => rank.get(a.id)! - rank.get(b.id)!)
    const unplaced = photos.filter((p) => !rank.has(p.id)).sort((a, b) => (a.takenAt < b.takenAt ? 1 : -1))
    return [...unplaced, ...placed]
  } catch {
    return []
  }
}
