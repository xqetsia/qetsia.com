"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion } from "framer-motion"
import ThemeToggle from "./theme-toggle"
import Logo from "./logo"
import { useIntroState, LOGO_ID } from "./IntroAnimation"

const navLinks = [
  { label: "home", href: "/" },
  { label: "writing", href: "/writing" },
  { label: "photography", href: "/photography" },
  { label: "listening", href: "/listening" },
]

export default function Header() {
  const { phase, skip, dockMs } = useIntroState()
  const pathname = usePathname()

  // Repeat visit or reduced motion: no animation.
  const instant = skip === true
  // First visit: the header fades in as the intro logo docks into its spot.
  const visible = instant || phase === "dock" || phase === "done"
  const duration = dockMs / 1000

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href))

  return (
    <header className="flex items-center justify-between py-8">
      <motion.div
        initial={instant ? false : { opacity: 0 }}
        animate={{ opacity: visible ? 1 : 0 }}
        transition={{ duration, ease: "easeInOut" }}
      >
        <Link href="/" aria-label="Qetsia Nkulu, home" className="block">
          <Logo id={LOGO_ID} className="h-9 w-9" />
        </Link>
      </motion.div>

      <motion.nav
        aria-label="Primary"
        className="flex items-center gap-3.5 text-[13px] sm:gap-7 sm:text-sm"
        initial={instant ? false : { opacity: 0, y: -6 }}
        animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : -6 }}
        transition={{ duration, ease: "easeInOut", delay: instant ? 0 : 0.1 }}
      >
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`transition-colors ${isActive(link.href) ? "text-fg dark:text-accent" : "text-muted hover:text-accent"}`}
          >
            {link.label}
          </Link>
        ))}
        <ThemeToggle />
      </motion.nav>
    </header>
  )
}
