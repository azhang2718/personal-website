"use client"
import { useRef, useState } from "react"
import { motion, useScroll, useTransform } from "framer-motion"

interface SkyCutoutProps {
  src?: string
  alt?: string
  className?: string
  parallax?: boolean
}

export function SkyCutout({ src, alt = "Sky", className = "", parallax = true }: SkyCutoutProps) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const y = useTransform(scrollYProgress, [0, 1], [-15, 15])
  const [imgFailed, setImgFailed] = useState(false)

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div
        style={{ y: parallax ? y : 0 }}
        className="absolute inset-[-20px]"
      >
        {src && !imgFailed ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={src}
            alt={alt}
            className="w-full h-full object-cover"
            onError={() => setImgFailed(true)}
          />
        ) : (
          // Fallback gradient sky
          <div
            className="absolute inset-0"
            style={{ background: "linear-gradient(180deg, #87CEEB 0%, #B8D4E8 40%, #D4E8F0 70%, #E8F4F8 100%)" }}
            aria-hidden
          />
        )}
      </motion.div>
    </div>
  )
}
