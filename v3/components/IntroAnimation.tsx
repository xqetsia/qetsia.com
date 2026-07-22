"use client"

import { createContext, useContext, useEffect, useState } from "react"
import { motion, useReducedMotion } from "framer-motion"

// Tune the sequence here. Header.tsx imports CORNER_SIZE / CORNER_MARGIN so
// its logo lines up exactly with where the intro logo docks.
export const CENTER_SIZE = 220 // px, logo height while centered
export const CORNER_SIZE = 56 // px, logo height at the end of the dock — kept clearly larger than the nav text
export const CORNER_MARGIN = 28 // px, offset from the top-left corner when docked

const HOLD_MS = 350 // black screen before the logo starts drawing in
const REVEAL_MS = 1100 // logo "draw in" wipe duration
const SETTLE_MS = 550 // pause once the logo is fully drawn, centered
const DOCK_MS = 850 // shrink toward the corner + fade, revealing the page/header

const STORAGE_KEY = "qn-intro-seen"

type Phase = "hold" | "reveal" | "settle" | "dock" | "done"

type IntroState = {
  phase: Phase
  /** true = intro already shown this session (or reduced motion); header etc. should render instantly */
  skip: boolean | null
  dockMs: number
}

const IntroContext = createContext<IntroState>({ phase: "done", skip: true, dockMs: DOCK_MS })

/** Lets other components (e.g. Header) sync their entrance with the intro's dock phase. */
export function useIntroState() {
  return useContext(IntroContext)
}

export default function IntroAnimation({ children }: { children: React.ReactNode }) {
  const prefersReducedMotion = useReducedMotion()
  const [phase, setPhase] = useState<Phase>("hold")
  const [skip, setSkip] = useState<boolean | null>(null)
  const [viewport, setViewport] = useState({ w: 0, h: 0 })

  // Decide once, on mount, whether to play the intro at all.
  useEffect(() => {
    let seen = false
    try {
      seen = sessionStorage.getItem(STORAGE_KEY) === "1"
    } catch {
      // sessionStorage unavailable (e.g. privacy mode) — just play it once.
    }
    setSkip(seen || !!prefersReducedMotion)
  }, [prefersReducedMotion])

  useEffect(() => {
    const update = () => setViewport({ w: window.innerWidth, h: window.innerHeight })
    update()
    window.addEventListener("resize", update)
    return () => window.removeEventListener("resize", update)
  }, [])

  useEffect(() => {
    if (skip) return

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
      clearTimeout(t1)
      clearTimeout(t2)
      clearTimeout(t3)
      clearTimeout(t4)
      document.body.style.overflow = ""
    }
  }, [skip])

  const centerX = viewport.w / 2
  const centerY = viewport.h / 2
  const cornerX = CORNER_MARGIN + CORNER_SIZE / 2
  const cornerY = CORNER_MARGIN + CORNER_SIZE / 2
  const scaleTarget = CORNER_SIZE / CENTER_SIZE
  const isDocking = phase === "dock"
  const showOverlay = skip === false && phase !== "done"

  return (
    <IntroContext.Provider value={{ phase, skip, dockMs: DOCK_MS }}>
      {/* Avoid a flash of unstyled content before we've checked sessionStorage. */}
      <div className={skip === null ? "invisible" : undefined}>{children}</div>

      {showOverlay && (
        <motion.div
          aria-hidden
          className="fixed inset-0 z-[100] bg-black pointer-events-none"
          initial={{ opacity: 1 }}
          animate={{ opacity: isDocking ? 0 : 1 }}
          transition={{ duration: DOCK_MS / 1000, ease: "easeInOut", delay: isDocking ? 0.15 : 0 }}
        />
      )}

      {showOverlay && viewport.w > 0 && (
        <motion.div
          aria-hidden
          className="fixed z-[101] pointer-events-none"
          style={{
            top: 0,
            left: 0,
            width: CENTER_SIZE,
            height: CENTER_SIZE,
            marginLeft: -CENTER_SIZE / 2,
            marginTop: -CENTER_SIZE / 2,
          }}
          initial={{ x: centerX, y: centerY, scale: 1, opacity: 1 }}
          animate={
            isDocking
              ? { x: cornerX, y: cornerY, scale: scaleTarget, opacity: 0 }
              : { x: centerX, y: centerY, scale: 1, opacity: 1 }
          }
          transition={{ duration: DOCK_MS / 1000, ease: [0.65, 0, 0.35, 1] }}
        >
          <motion.div
            className="w-full h-full"
            initial={{ clipPath: "inset(0% 100% 0% 0%)" }}
            animate={{
              clipPath: phase === "hold" ? "inset(0% 100% 0% 0%)" : "inset(0% 0% 0% 0%)",
            }}
            transition={{ duration: REVEAL_MS / 1000, ease: [0.83, 0, 0.17, 1] }}
          >
            <img
              src="/logo/qn-logo-black.svg"
              alt=""
              className="w-full h-full object-contain"
              style={{ filter: "invert(1)" }}
              draggable={false}
            />
          </motion.div>
        </motion.div>
      )}
    </IntroContext.Provider>
  )
}
