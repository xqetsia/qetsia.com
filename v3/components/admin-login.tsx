"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

export default function AdminLogin() {
  const router = useRouter()
  const [password, setPassword] = useState("")
  const [error, setError] = useState(false)
  const [busy, setBusy] = useState(false)

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setBusy(true)
    setError(false)
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    })
    setBusy(false)
    if (res.ok) router.refresh()
    else setError(true)
  }

  return (
    <form onSubmit={submit} className="mt-8 flex max-w-xs flex-col gap-3">
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Password"
        autoComplete="current-password"
        className="rounded-lg border border-line bg-transparent px-3 py-2 text-sm outline-none focus:border-muted dark:focus:border-accent"
      />
      <button
        type="submit"
        disabled={busy || !password}
        className="rounded-lg bg-fg px-3 py-2 text-sm font-medium text-bg disabled:opacity-50 dark:bg-accent dark:text-black"
      >
        {busy ? "Signing in..." : "Sign in"}
      </button>
      {error && <p className="text-sm text-red-500">Wrong password.</p>}
    </form>
  )
}
