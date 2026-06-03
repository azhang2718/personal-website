"use client"
import { useTheme } from "next-themes"
import { useEffect, useState } from "react"

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  if (!mounted) return <div className="w-8 h-8" />
  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="w-8 h-8 flex items-center justify-center border border-[var(--hairline)] rounded-sm text-xs font-mono hover:bg-[var(--ink)] hover:text-[var(--bg)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sky)]"
      aria-label="Toggle theme"
    >
      {theme === "dark" ? "☀" : "○"}
    </button>
  )
}
