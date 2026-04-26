"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"

type Segment = { text: string; className?: string; br?: boolean }

const ease = [0.22, 1, 0.36, 1] as const

export function TypeOnScroll({
  segments,
  className = "",
  speed = 0.018,
}: {
  segments: Segment[]
  className?: string
  speed?: number
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { amount: 0.5, margin: "-10% 0px -10% 0px" })

  return (
    <motion.span
      ref={ref}
      className={className}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={{
        hidden: {
          transition: { staggerChildren: speed * 0.35, staggerDirection: -1 },
        },
        visible: {
          transition: { staggerChildren: speed, delayChildren: 0.05 },
        },
      }}
    >
      {segments.map((seg, si) => {
        if (seg.br) {
          return <br key={`br-${si}`} />
        }
        // Split into words, preserving spaces between them
        const words = seg.text.split(/(\s+)/)
        return (
          <span key={si} className={seg.className}>
            {words.map((word, wi) => {
              if (/^\s+$/.test(word)) {
                // render the space as a non-broken inline char
                return (
                  <motion.span
                    key={`${si}-w-${wi}`}
                    aria-hidden="true"
                    style={{ display: "inline-block", whiteSpace: "pre" }}
                    variants={{
                      hidden: { opacity: 0, transition: { duration: 0.15, ease } },
                      visible: { opacity: 1, transition: { duration: 0.2, ease } },
                    }}
                  >
                    {word}
                  </motion.span>
                )
              }
              return (
                <span
                  key={`${si}-w-${wi}`}
                  style={{ display: "inline-block", whiteSpace: "nowrap" }}
                >
                  {Array.from(word).map((ch, ci) => (
                    <motion.span
                      key={`${si}-${wi}-${ci}`}
                      aria-hidden="true"
                      style={{ display: "inline-block" }}
                      variants={{
                        hidden: { opacity: 0, y: 10, transition: { duration: 0.2, ease } },
                        visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease } },
                      }}
                    >
                      {ch}
                    </motion.span>
                  ))}
                </span>
              )
            })}
          </span>
        )
      })}
      {/* SR-only readable text */}
      <span className="sr-only">
        {segments.map((s) => s.text || "").join("")}
      </span>
    </motion.span>
  )
}
