"use client"

import { motion } from "framer-motion"
import { useIntroState, CORNER_SIZE, CORNER_MARGIN } from "./IntroAnimation"

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
]

export default function Header() {
  const { phase, skip, dockMs } = useIntroState()

  // Repeat visit / reduced motion: show the header immediately, no animation.
  const instant = skip === true
  // First visit: the header logo fades in right as the intro logo shrinks
  // and fades out at the same spot, so it reads as one continuous logo
  // settling into place rather than two logos swapping.
  const visible = instant || phase === "dock" || phase === "done"
  const duration = dockMs / 1000

  return (
    <>
      <motion.a
        href="#top"
        aria-label="Qetsia Nkulu — back to top"
        className="fixed z-40 pointer-events-auto block"
        style={{ top: CORNER_MARGIN, left: CORNER_MARGIN, width: CORNER_SIZE, height: CORNER_SIZE }}
        initial={instant ? false : { opacity: 0 }}
        animate={{ opacity: visible ? 1 : 0 }}
        transition={{ duration, ease: "easeInOut" }}
      >
        <img
          src="/logo/qn-logo-black.svg"
          alt="Qetsia Nkulu"
          className="w-full h-full object-contain"
          style={{ filter: "invert(1)" }}
          draggable={false}
        />
      </motion.a>

      <motion.nav
        aria-label="Primary"
        className="fixed z-40 hidden sm:flex items-center gap-8 pointer-events-auto"
        style={{ top: CORNER_MARGIN, right: CORNER_MARGIN, height: CORNER_SIZE }}
        initial={instant ? false : { opacity: 0, y: -8 }}
        animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : -8 }}
        transition={{ duration, ease: "easeInOut", delay: instant ? 0 : 0.1 }}
      >
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="text-sm tracking-wide text-white/80 hover:text-[#ffd90d] transition-colors"
          >
            {link.label}
          </a>
        ))}
      </motion.nav>
    </>
  )
}
