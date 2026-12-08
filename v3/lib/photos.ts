// Photos for /photography, pulled from a Cloudinary folder.
// Upload from your phone into the folder and they appear within the hour, newest first.
//
// Required env vars (see .env.example):
//   CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET
// Optional: CLOUDINARY_FOLDER (defaults to "qetsia-photos")

export type Photo = {
  id: string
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

export function cloudinaryConfigured() {
  return Boolean(
    process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_API_KEY && process.env.CLOUDINARY_API_SECRET,
  )
}

export async function getPhotos(): Promise<Photo[]> {
  if (!cloudinaryConfigured()) return []

  const cloud = process.env.CLOUDINARY_CLOUD_NAME!
  const folder = process.env.CLOUDINARY_FOLDER || "qetsia-photos"
  const auth = Buffer.from(`${process.env.CLOUDINARY_API_KEY}:${process.env.CLOUDINARY_API_SECRET}`).toString("base64")

  try {
    const res = await fetch(`https://api.cloudinary.com/v1_1/${cloud}/resources/search`, {
      method: "POST",
      headers: { Authorization: `Basic ${auth}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        // Works with both of Cloudinary's folder modes.
        expression: `(asset_folder="${folder}" OR folder="${folder}") AND resource_type:image`,
        sort_by: [{ created_at: "desc" }],
        max_results: 200,
        with_field: ["context", "image_metadata"],
      }),
      // Live site: refresh hourly. Local dev: always fetch fresh so new uploads show on reload.
      next: { revalidate: process.env.NODE_ENV === "development" ? 0 : 3600 },
      signal: AbortSignal.timeout(8000),
    })
    if (!res.ok) return []
    const data = await res.json()

    const base = `https://res.cloudinary.com/${cloud}/image/upload`
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const photos: Photo[] = (data.resources ?? []).map((r: any) => ({
      id: r.asset_id ?? r.public_id,
      caption: r.context?.caption || r.context?.custom?.caption || undefined,
      takenAt: takenAt(r),
      // f_auto/q_auto: modern formats (handles iPhone HEIC) at a sensible quality.
      thumb: `${base}/c_fill,g_auto,w_600,h_800/f_auto/q_auto/v${r.version}/${r.public_id}`,
      full: `${base}/c_limit,w_2000/f_auto/q_auto/v${r.version}/${r.public_id}`,
    }))
    // Newest taken first.
    return photos.sort((a, b) => (a.takenAt < b.takenAt ? 1 : -1))
  } catch {
    return []
  }
}
