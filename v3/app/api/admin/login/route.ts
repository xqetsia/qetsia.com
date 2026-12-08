import { NextResponse } from "next/server"
import { ADMIN_COOKIE, adminToken, checkPassword } from "@/lib/admin"

export async function POST(req: Request) {
  const { password } = await req.json().catch(() => ({ password: "" }))
  if (typeof password !== "string" || !checkPassword(password)) {
    return NextResponse.json({ ok: false }, { status: 401 })
  }
  const res = NextResponse.json({ ok: true })
  res.cookies.set(ADMIN_COOKIE, adminToken()!, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30, // stay signed in for 30 days
  })
  return res
}
