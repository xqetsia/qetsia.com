// Shared Cloudinary helpers (server-only: these use the API secret).
import crypto from "crypto"

export const PHOTOS_TAG = "photos" // cache tag: revalidated when photos or their order change

export function cloudinaryConfigured() {
  return Boolean(
    process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_API_KEY && process.env.CLOUDINARY_API_SECRET,
  )
}

export function cloudName() {
  return process.env.CLOUDINARY_CLOUD_NAME!
}

export function basicAuth() {
  return Buffer.from(`${process.env.CLOUDINARY_API_KEY}:${process.env.CLOUDINARY_API_SECRET}`).toString("base64")
}

// Signature for Cloudinary's upload API: sorted params + secret, SHA-1.
export function sign(params: Record<string, string>) {
  const toSign = Object.keys(params)
    .sort()
    .map((k) => `${k}=${params[k]}`)
    .join("&")
  return crypto.createHash("sha1").update(toSign + process.env.CLOUDINARY_API_SECRET).digest("hex")
}

// Live site: cache for an hour (cleared instantly on save). Local dev or `fresh`: always fetch.
export function cacheOptions(fresh = false): RequestInit {
  if (fresh || process.env.NODE_ENV === "development") return { cache: "no-store" }
  return { next: { revalidate: 3600, tags: [PHOTOS_TAG] } } as RequestInit
}
