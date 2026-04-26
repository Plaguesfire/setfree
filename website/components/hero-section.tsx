"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { ArrowDown } from "lucide-react"

const headline = ["Set", "Free", "to", "Serve."]
const ease = [0.22, 1, 0.36, 1]

export function HeroSection() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  })
  const yImg = useTransform(scrollYProgress, [0, 1], ["0%", "18%"])
  const yText = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  const goto = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })

  return (
    <section
      ref={ref}
      className="relative min-h-[100svh] overflow-hidden bg-parchment pt-16 md:pt-20"
    >
      {/* ───── Edge metadata strip ───── */}
      <div className="absolute inset-x-0 top-16 md:top-20 z-20 border-y border-rule bg-parchment/70 backdrop-blur-sm">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10 flex items-center justify-between py-2.5">
          <span className="font-mono text-[0.62rem] uppercase tracking-[0.28em] text-ink-muted">
            Vol. I &nbsp;·&nbsp; Dispatch № 01
          </span>
          <span className="hidden md:inline font-mono text-[0.62rem] uppercase tracking-[0.28em] text-ink-muted">
            Bangkok &nbsp;·&nbsp; 13.736°N &nbsp;100.523°E
          </span>
          <span className="font-mono text-[0.62rem] uppercase tracking-[0.28em] text-terracotta">
            ◆ Field Edition
          </span>
        </div>
      </div>

      {/* ───── Asymmetric grid: text + image ───── */}
      <div className="relative mx-auto max-w-[1400px] px-6 lg:px-10 pt-28 md:pt-32 pb-32 md:pb-40">
        <div className="grid grid-cols-12 gap-6 lg:gap-10 items-end">
          {/* TEXT BLOCK */}
          <motion.div
            style={{ y: yText, opacity }}
            className="col-span-12 lg:col-span-7 xl:col-span-7 relative z-10"
          >
            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease }}
              className="flex items-center gap-3 mb-8"
            >
              <span className="rule-bar" />
              <span className="eyebrow">A field journal from Thailand</span>
            </motion.div>

            {/* Massive headline — staggered word reveal */}
            <h1 className="font-display font-light leading-[0.92] tracking-[-0.025em] text-ink text-[clamp(3.5rem,11vw,11.5rem)]">
              {headline.map((word, i) => {
                const isItalic = word === "to" || word === "Serve."
                return (
                  <span
                    key={`${word}-${i}`}
                    className="inline-block overflow-hidden align-bottom mr-[0.18em]"
                  >
                    <motion.span
                      initial={{ y: "110%" }}
                      animate={{ y: "0%" }}
                      transition={{
                        duration: 0.95,
                        delay: 0.2 + i * 0.12,
                        ease,
                      }}
                      className={`inline-block ${
                        isItalic
                          ? "text-terracotta"
                          : ""
                      }`}
                    >
                      {word}
                    </motion.span>
                  </span>
                )
              })}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.95, ease }}
              className="mt-10 max-w-xl text-lg md:text-xl leading-relaxed text-ink-soft"
            >
              Dispatches from{" "}
              <span className="font-italic italic text-ink">Abraham Ivie</span>{" "}
              and{" "}
              <span className="font-italic italic text-ink">Neal Iqbal</span>{" "}
              — two missionaries carrying hope and the Gospel into Thailand&apos;s
              cities, villages, and quiet places between.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.1, ease }}
              className="mt-10 flex flex-wrap items-center gap-5"
            >
              <button
                onClick={() => goto("donate")}
                className="group inline-flex items-center gap-4 bg-ink px-8 py-4 text-sm font-medium uppercase tracking-[0.22em] text-parchment transition-colors hover:bg-terracotta"
              >
                <span className="inline-block h-1.5 w-1.5 bg-terracotta transition-colors group-hover:bg-parchment" />
                Partner with us
                <ArrowDown size={14} strokeWidth={1.5} className="-rotate-45 transition-transform group-hover:translate-x-1" />
              </button>
              <button
                onClick={() => goto("mission")}
                className="group inline-flex items-center gap-2 text-sm font-medium tracking-wide text-ink underline-offset-[6px] decoration-terracotta decoration-2 hover:underline"
              >
                Read the dispatches
              </button>
            </motion.div>

            {/* Triplet of "Faith · Freedom · Missions" */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.4, ease }}
              className="mt-14 flex items-center gap-6 text-[0.7rem] font-mono uppercase tracking-[0.32em] text-ink-muted"
            >
              <span>Faith</span>
              <span className="h-px w-6 bg-ink/30" />
              <span>Freedom</span>
              <span className="h-px w-6 bg-ink/30" />
              <span>Missions</span>
            </motion.div>
          </motion.div>

          {/* IMAGE BLOCK — bleed right */}
          <motion.div
            style={{ y: yImg }}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.4, ease }}
            className="col-span-12 lg:col-span-5 xl:col-span-5 relative"
          >
            <div className="relative aspect-[3/4] lg:aspect-[4/5] w-full overflow-hidden rounded-none">
              {/* Mask reveal */}
              <motion.div
                initial={{ scaleY: 1 }}
                animate={{ scaleY: 0 }}
                transition={{ duration: 1.2, delay: 0.3, ease }}
                style={{ originY: 0 }}
                className="absolute inset-0 bg-parchment z-10"
              />
              <video
                src="/hero.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent" />
              {/* Caption tag */}
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-parchment">
                <div>
                  <div className="font-mono text-[0.6rem] uppercase tracking-[0.28em] opacity-80">
                    Plate № 01
                  </div>
                  <div className="font-italic italic text-base mt-1">
                    The Land of Smiles
                  </div>
                </div>
                <div className="font-mono text-[0.6rem] uppercase tracking-[0.28em] opacity-80">
                  ↗ TH
                </div>
              </div>
            </div>

            {/* Decorative offset frame */}
            <div className="absolute -bottom-3 -right-3 hidden lg:block w-full h-full border border-ink/25 rounded-none -z-10" />
          </motion.div>
        </div>
      </div>

      {/* ───── Bottom rule with scroll cue ───── */}
      <motion.div
        style={{ opacity }}
        className="absolute bottom-0 inset-x-0 border-t border-rule bg-parchment/80 backdrop-blur-sm z-20"
      >
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10 flex items-center justify-between py-4">
          <button
            onClick={() => goto("mission")}
            className="group flex items-center gap-3 text-ink hover:text-terracotta transition-colors"
          >
            <motion.span
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-current"
            >
              <ArrowDown size={12} strokeWidth={1.8} />
            </motion.span>
            <span className="font-mono text-[0.62rem] uppercase tracking-[0.28em]">
              Continue reading
            </span>
          </button>
          <div className="hidden md:flex items-center gap-2 font-mono text-[0.62rem] uppercase tracking-[0.28em] text-ink-muted">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-terracotta animate-pulse" />
            Live from the field
          </div>
        </div>
      </motion.div>
    </section>
  )
}
