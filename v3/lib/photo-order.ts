// The custom photo order, saved as a small JSON file in Cloudinary.
// It lives outside the code, so deploys never reset it.
import { basicAuth, cacheOptions, cloudName, sign } from "./cloudinary"

const ORDER_FILE = "qetsia-site/photo-order.json"

export async function getPhotoOrder(fresh = false): Promise<string[]> {
  try {
    // Look up the file's latest version, then fetch that exact version (skips stale CDN copies).
    const meta = await fetch(
      `https://api.cloudinary.com/v1_1/${cloudName()}/resources/raw/upload/${ORDER_FILE}`,
      { headers: { Authorization: `Basic ${basicAuth()}` }, signal: AbortSignal.timeout(8000), ...cacheOptions(fresh) },
    )
    if (!meta.ok) return [] // no order saved yet
    const { secure_url } = await meta.json()
    const res = await fetch(secure_url, { signal: AbortSignal.timeout(8000), ...cacheOptions(fresh) })
    if (!res.ok) return []
    const ids = await res.json()
    return Array.isArray(ids) ? ids.filter((x) => typeof x === "string") : []
  } catch {
    return []
  }
}

export async function savePhotoOrder(ids: string[]): Promise<boolean> {
  const timestamp = String(Math.floor(Date.now() / 1000))
  const params = { invalidate: "true", overwrite: "true", public_id: ORDER_FILE, timestamp }
  const body = new FormData()
  body.append("file", `data:application/json;base64,${Buffer.from(JSON.stringify(ids)).toString("base64")}`)
  for (const [k, v] of Object.entries(params)) body.append(k, v)
  body.append("api_key", process.env.CLOUDINARY_API_KEY!)
  body.append("signature", sign(params))
  const res = await fetch(`https://api.cloudinary.com/v1_1/${cloudName()}/raw/upload`, {
    method: "POST",
    body,
    signal: AbortSignal.timeout(15000),
  })
  return res.ok
}
