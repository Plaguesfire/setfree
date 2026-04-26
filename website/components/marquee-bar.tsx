"use client"

import { motion } from "framer-motion"

const items = [
  "FAITH",
  "✦",
  "FREEDOM",
  "✦",
  "MISSIONS",
  "✦",
  "THAILAND",
  "✦",
  "DISCIPLESHIP",
  "✦",
  "HOPE",
  "✦",
  "GO YE INTO ALL THE WORLD",
  "✦",
  "MARK 16:15",
  "✦",
]

export function MarqueeBar({
  variant = "ink",
}: {
  variant?: "ink" | "terracotta" | "jade"
}) {
  const bg =
    variant === "ink"
      ? "bg-ink text-parchment"
      : variant === "terracotta"
      ? "bg-terracotta text-parchment"
      : "bg-jade text-parchment"

  // Duplicate items so we can translate by exactly -50% and loop seamlessly
  const seq = [...items, ...items]

  return (
    <div
      className={`relative overflow-hidden border-y border-ink/15 py-4 md:py-5 ${bg}`}
      role="presentation"
    >
      <motion.div
        className="flex w-max gap-10"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 38, repeat: Infinity, ease: "linear" }}
      >
        {seq.map((it, i) => (
          <span
            key={i}
            className="font-display tracking-tight text-2xl md:text-[2rem] leading-none whitespace-nowrap"
          >
            {it === "✦" ? (
              <span className="text-gold/80 text-xl">✦</span>
            ) : (
              <span className="font-italic italic">{it}</span>
            )}
          </span>
        ))}
      </motion.div>
    </div>
  )
}
