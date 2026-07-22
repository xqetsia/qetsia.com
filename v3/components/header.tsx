"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion } from "framer-motion"
import { useIntroState, CORNER_SIZE, CORNER_MARGIN } from "./IntroAnimation"

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Experience", href: "/experience" },
  { label: "Projects", href: "/projects" },
]

export default function Header() {
  const { phase, skip, dockMs } = useIntroState()
  const pathname = usePathname()

  // Repeat visit / reduced motion: show the header immediately, no animation.
  const instant = skip === true
  // First visit: the header logo fades in right as the intro logo shrinks
  // and fades out at the same spot, so it reads as one continuous logo
  // settling into place rather than two logos swapping.
  const visible = instant || phase === "dock" || phase === "done"
  const duration = dockMs / 1000

  return (
    <>
      <motion.div
        className="fixed z-40 pointer-events-auto"
        style={{ top: CORNER_MARGIN, left: CORNER_MARGIN, width: CORNER_SIZE, height: CORNER_SIZE }}
        initial={instant ? false : { opacity: 0 }}
        animate={{ opacity: visible ? 1 : 0 }}
        transition={{ duration, ease: "easeInOut" }}
      >
        <Link href="/" aria-label="Qetsia Nkulu — home" className="block w-full h-full">
          <img
            src="/logo/qn-logo-black.svg"
            alt="Qetsia Nkulu"
            className="w-full h-full object-contain"
            style={{ filter: "invert(1)" }}
            draggable={false}
          />
        </Link>
      </motion.div>

      <motion.nav
        aria-label="Primary"
        className="fixed z-40 hidden sm:flex items-center gap-8 pointer-events-auto"
        style={{ top: CORNER_MARGIN, right: CORNER_MARGIN, height: CORNER_SIZE }}
        initial={instant ? false : { opacity: 0, y: -8 }}
        animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : -8 }}
        transition={{ duration, ease: "easeInOut", delay: instant ? 0 : 0.1 }}
      >
        {navLinks.map((link) => {
          const active = pathname === link.href
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm tracking-wide transition-colors ${
                active ? "text-[#ffd90d]" : "text-white/80 hover:text-[#ffd90d]"
              }`}
            >
              {link.label}
            </Link>
          )
        })}
      </motion.nav>
    </>
  )
}
