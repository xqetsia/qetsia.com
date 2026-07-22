"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X } from "lucide-react"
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
  const [menuOpen, setMenuOpen] = useState(false)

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
        <Link
          href="/"
          aria-label="Qetsia Nkulu — home"
          className="block w-full h-full"
          onClick={() => setMenuOpen(false)}
        >
          <img
            src="/logo/qn-logo-black.svg"
            alt="Qetsia Nkulu"
            className="w-full h-full object-contain"
            style={{ filter: "invert(1)" }}
            draggable={false}
          />
        </Link>
      </motion.div>

      {/* Desktop nav */}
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

      {/* Mobile hamburger toggle */}
      <motion.button
        type="button"
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        className="fixed z-50 sm:hidden flex items-center justify-center pointer-events-auto text-white"
        style={{ top: CORNER_MARGIN, right: CORNER_MARGIN, height: CORNER_SIZE * 0.5, width: CORNER_SIZE * 0.5 }}
        initial={instant ? false : { opacity: 0 }}
        animate={{ opacity: visible ? 1 : 0 }}
        transition={{ duration, ease: "easeInOut" }}
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <X size={28} /> : <Menu size={28} />}
      </motion.button>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-40 sm:hidden bg-black/95 flex flex-col items-center justify-center gap-10 pointer-events-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
          >
            {navLinks.map((link) => {
              const active = pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`text-2xl tracking-wide ${
                    active ? "text-[#ffd90d]" : "text-white/90 hover:text-[#ffd90d]"
                  }`}
                >
                  {link.label}
                </Link>
              )
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
