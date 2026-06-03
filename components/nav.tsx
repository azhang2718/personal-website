"use client"
import { useState, useEffect } from "react"
import { useScroll, useTransform, motion } from "framer-motion"
import { usePathname } from "next/navigation"
import Link from "next/link"
import { site } from "@/content/site"

const links = [
  { href: "/projects", label: "Projects" },
  { href: "/work",     label: "Experience" },
  { href: "/about",    label: "About" },
]

export function Nav() {
  const pathname = usePathname()
  const isHome = pathname === "/"

  // Measure viewport height once (updates on resize)
  const [vh, setVh] = useState(900)
  useEffect(() => {
    const update = () => setVh(window.innerHeight)
    update()
    window.addEventListener("resize", update)
    return () => window.removeEventListener("resize", update)
  }, [])

  const { scrollY } = useScroll()

  // Hero uses -mt-14 to cover the full viewport, so document y starts at 0.
  // TL;DR section starts at document y = 1.8*vh.
  // It enters the viewport bottom when scrollY = 0.8*vh.
  const enterPx = vh * 1.10
  const settledPx = vh * 1.70

  const navOpacity = useTransform(scrollY, [enterPx, enterPx + vh * 0.08], [0, 1])
  // fixed top-0 + translateY(vh - navHeight) puts the nav flush with the viewport bottom.
  // Interpolate with raw pixels so framer-motion can actually tween the value.
  const navY = useTransform(scrollY, [enterPx, settledPx], [vh - 56, 0])

  return (
    <motion.header
      style={isHome ? { opacity: navOpacity, y: navY } : { opacity: 1, y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 h-14 border-b border-[var(--hairline)] bg-[var(--bg)]/90 backdrop-blur-sm"
    >
      <Link
        href="/"
        className="text-sm font-semibold tracking-wide opacity-70 hover:opacity-100 transition-opacity"
      >
        {site.name}
      </Link>
      <nav className="flex items-center gap-6 md:gap-8" aria-label="Main navigation">
        {links.map(l => (
          <Link
            key={l.href}
            href={l.href}
            className="text-sm tracking-wide opacity-60 hover:opacity-100 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sky)]"
          >
            {l.label}
          </Link>
        ))}
      </nav>
    </motion.header>
  )
}
