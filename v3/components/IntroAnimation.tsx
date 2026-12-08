"use client"

import { createContext, useContext, useEffect, useState } from "react"
import { motion, useReducedMotion } from "framer-motion"
import Logo from "./logo"

// Tune the sequence here.
const CENTER_SIZE = 160 // px, logo size while centered
const HOLD_MS = 300 // blank screen before the logo draws in
const REVEAL_MS = 1000 // logo "draw in" wipe
const SETTLE_MS = 450 // pause once fully drawn
const DOCK_MS = 800 // shrink into the header logo + fade out the overlay

const STORAGE_KEY = "qn-intro-seen"

// The header logo carries this id. The intro measures it so the
// animated logo lands exactly on top of it, whatever the screen width.
export const LOGO_ID = "site-logo"

type Phase = "hold" | "reveal" | "settle" | "dock" | "done"

type IntroState = {
  phase: Phase
  /** true = intro already shown this session (or reduced motion) */
  skip: boolean | null
  dockMs: number
}

const IntroContext = createContext<IntroState>({ phase: "done", skip: true, dockMs: DOCK_MS })

export function useIntroState() {
  return useContext(IntroContext)
}

type Box = { x: number; y: number; size: number }

export default function IntroAnimation({ children }: { children: React.ReactNode }) {
  const prefersReducedMotion = useReducedMotion()
  const [phase, setPhase] = useState<Phase>("hold")
  const [skip, setSkip] = useState<boolean | null>(null)
  const [center, setCenter] = useState<Box | null>(null)
  const [target, setTarget] = useState<Box | null>(null)

  // Decide once, on mount, whether to play the intro.
  useEffect(() => {
    let seen = false
    try {
      seen = sessionStorage.getItem(STORAGE_KEY) === "1"
    } catch {
      // sessionStorage unavailable: play it.
    }
    setSkip(seen || !!prefersReducedMotion)
  }, [prefersReducedMotion])

  // Center of the screen, and the header logo's position (dock target).
  useEffect(() => {
    const measure = () => {
      setCenter({ x: window.innerWidth / 2, y: window.innerHeight / 2, size: CENTER_SIZE })
      const el = document.getElementById(LOGO_ID)
      if (el) {
        const r = el.getBoundingClientRect()
        setTarget({ x: r.left + r.width / 2, y: r.top + r.height / 2, size: r.height })
      }
    }
    measure()
    window.addEventListener("resize", measure)
    return () => window.removeEventListener("resize", measure)
  }, [skip])

  useEffect(() => {
    if (skip !== false) return

    window.scrollTo(0, 0)
    document.body.style.overflow = "hidden"

    const t1 = setTimeout(() => setPhase("reveal"), HOLD_MS)
    const t2 = setTimeout(() => setPhase("settle"), HOLD_MS + REVEAL_MS)
    const t3 = setTimeout(() => setPhase("dock"), HOLD_MS + REVEAL_MS + SETTLE_MS)
    const t4 = setTimeout(() => {
      setPhase("done")
      document.body.style.overflow = ""
      try {
        sessionStorage.setItem(STORAGE_KEY, "1")
      } catch {
        // ignore
      }
    }, HOLD_MS + REVEAL_MS + SETTLE_MS + DOCK_MS)

    return () => {
      ;[t1, t2, t3, t4].forEach(clearTimeout)
      document.body.style.overflow = ""
    }
  }, [skip])

  const isDocking = phase === "dock"
  const showOverlay = skip === false && phase !== "done"
  const dock = target ?? center

  return (
    <IntroContext.Provider value={{ phase, skip, dockMs: DOCK_MS }}>
      {/* Hide content until we know whether to play the intro (avoids a flash). */}
      <div className={skip === null ? "invisible" : undefined}>{children}</div>

      {showOverlay && (
        <motion.div
          aria-hidden
          className="pointer-events-none fixed inset-0 z-[100] bg-bg"
          initial={{ opacity: 1 }}
          animate={{ opacity: isDocking ? 0 : 1 }}
          transition={{ duration: DOCK_MS / 1000, ease: "easeInOut", delay: isDocking ? 0.1 : 0 }}
        />
      )}

      {showOverlay && center && dock && (
        <motion.div
          aria-hidden
          className="pointer-events-none fixed left-0 top-0 z-[101]"
          style={{
            width: CENTER_SIZE,
            height: CENTER_SIZE,
            marginLeft: -CENTER_SIZE / 2,
            marginTop: -CENTER_SIZE / 2,
          }}
          initial={{ x: center.x, y: center.y, scale: 1, opacity: 1 }}
          animate={
            isDocking
              ? { x: dock.x, y: dock.y, scale: dock.size / CENTER_SIZE, opacity: 0 }
              : { x: center.x, y: center.y, scale: 1, opacity: 1 }
          }
          transition={{ duration: DOCK_MS / 1000, ease: [0.65, 0, 0.35, 1] }}
        >
          <motion.div
            className="h-full w-full"
            initial={{ clipPath: "inset(0% 100% 0% 0%)" }}
            animate={{ clipPath: phase === "hold" ? "inset(0% 100% 0% 0%)" : "inset(0% 0% 0% 0%)" }}
            transition={{ duration: REVEAL_MS / 1000, ease: [0.83, 0, 0.17, 1] }}
          >
            <Logo className="h-full w-full" />
          </motion.div>
        </motion.div>
      )}
    </IntroContext.Provider>
  )
}
