import { NextResponse } from "next/server"
import { revalidatePath, revalidateTag } from "next/cache"
import { isAdmin } from "@/lib/admin"
import { PHOTOS_TAG } from "@/lib/cloudinary"
import { savePhotoOrder } from "@/lib/photo-order"

export async function POST(req: Request) {
  if (!(await isAdmin())) return NextResponse.json({ ok: false }, { status: 401 })

  const { ids } = await req.json().catch(() => ({ ids: null }))
  if (!Array.isArray(ids) || !ids.every((x) => typeof x === "string") || ids.length > 1000) {
    return NextResponse.json({ ok: false }, { status: 400 })
  }

  const ok = await savePhotoOrder(ids)
  if (!ok) return NextResponse.json({ ok: false }, { status: 502 })

  // Update the live photography page right away.
  revalidateTag(PHOTOS_TAG)
  revalidatePath("/photography")
  return NextResponse.json({ ok: true })
}
