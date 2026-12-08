"use client"

import { useState } from "react"

// "Email me" copies the address instead of relying on the visitor's mail app.
export default function CopyEmail({ email, className = "" }: { email: string; className?: string }) {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard blocked (rare): fall back to the mail app.
      window.location.href = `mailto:${email}`
    }
  }

  return (
    <button type="button" onClick={copy} title={email} className={className} aria-live="polite">
      {copied ? "Email copied!" : "Email me"}
    </button>
  )
}
