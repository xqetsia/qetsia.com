// Minimal password check for the photo editor. Set ADMIN_PASSWORD in your env.
import crypto from "crypto"
import { cookies } from "next/headers"

export const ADMIN_COOKIE = "qn_admin"

// The cookie holds a hash of the password, never the password itself.
export function adminToken() {
  const pw = process.env.ADMIN_PASSWORD
  if (!pw) return null
  return crypto.createHash("sha256").update(`qetsia.com:${pw}`).digest("hex")
}

export function checkPassword(input: string) {
  const pw = process.env.ADMIN_PASSWORD
  if (!pw) return false
  const a = Buffer.from(input)
  const b = Buffer.from(pw)
  return a.length === b.length && crypto.timingSafeEqual(a, b)
}

export async function isAdmin() {
  const token = adminToken()
  if (!token) return false
  const jar = await cookies()
  return jar.get(ADMIN_COOKIE)?.value === token
}
