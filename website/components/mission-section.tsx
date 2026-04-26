"use client"

import { motion } from "framer-motion"
import { TypeOnScroll } from "@/components/type-on-scroll"

const values = [
  {
    num: "01",
    word: "Faith",
    tag: "Rooted",
    body:
      "A life anchored in Jesus Christ — lived openly, shared honestly, and offered as the foundation of every step we take in Thailand.",
  },
  {
    num: "02",
    word: "Freedom",
    tag: "Released",
    body:
      "We believe Christ sets people free from spiritual bondage, bringing healing, restoration, and the dignity of new life.",
  },
  {
    num: "03",
    word: "Missions",
    tag: "Sent",
    body:
      "Called to the ends of the earth — serving communities, planting seeds of faith, and bearing witness in the everyday.",
  },
  {
    num: "04",
    word: "Discipleship",
    tag: "Multiplied",
    body:
      "Investing deeply in people through teaching, mentorship, and friendship — relationships that outlast our time on the field.",
  },
]

const ease = [0.22, 1, 0.36, 1]

export function MissionSection() {
  return (
    <section
      id="mission"
      className="relative bg-parchment py-24 md:py-36 border-y border-rule"
    >
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        {/* ── Header ── */}
        <div className="grid grid-cols-12 gap-6 lg:gap-10 mb-20 md:mb-28">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease }}
            className="col-span-12 lg:col-span-4"
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="font-mono text-[0.62rem] uppercase tracking-[0.28em] text-ink-muted">
                § Chapter One
              </span>
              <span className="rule-bar" />
            </div>
            <h2 className="font-display font-light text-[clamp(2.5rem,5vw,4.25rem)] leading-[0.95] tracking-[-0.02em] text-ink">
              <TypeOnScroll
                segments={[
                  { text: "Our " },
                  { text: "mission,", className: "text-terracotta" },
                  { br: true, text: "" },
                  { text: "in four words." },
                ]}
              />
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.15, ease }}
            className="col-span-12 lg:col-span-7 lg:col-start-6 self-end"
          >
            <p className="text-lg md:text-xl leading-relaxed text-ink-soft text-pretty max-w-2xl">
              Set Free to Serve exists to share the transforming love of Jesus
              Christ with the people of Thailand. Through community outreach,
              discipleship, and quiet faithful service — we are bringing the
              light of the Gospel to those who have yet to hear it.
            </p>
          </motion.div>
        </div>

        {/* ── Numbered values ── */}
        <ol className="border-t border-rule">
          {values.map((v, i) => (
            <motion.li
              key={v.num}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.65, delay: i * 0.08, ease }}
              className="group relative grid grid-cols-12 gap-4 lg:gap-10 border-b border-rule py-10 md:py-14 transition-colors hover:bg-bone/40"
            >
              {/* Number */}
              <div className="col-span-3 md:col-span-2 flex items-start">
                <span className="font-mono text-[0.7rem] tracking-[0.3em] text-ink-muted">
                  N°&nbsp;{v.num}
                </span>
              </div>

              {/* Word */}
              <div className="col-span-9 md:col-span-5">
                <h3 className="font-display font-light leading-none tracking-[-0.025em] text-[clamp(2.5rem,7vw,5.5rem)] text-ink">
                  {v.word}
                </h3>
                <div className="mt-3 inline-flex items-center gap-2">
                  <span className="h-px w-6 bg-terracotta" />
                  <span className="text-base text-terracotta">
                    {v.tag}.
                  </span>
                </div>
              </div>

              {/* Body */}
              <div className="col-span-12 md:col-span-5 md:col-start-8 flex items-end">
                <p className="text-base md:text-lg leading-relaxed text-ink-soft text-pretty">
                  {v.body}
                </p>
              </div>

              {/* Decorative arrow on hover */}
              <span className="absolute right-2 top-10 md:top-14 font-mono text-xs text-ink/30 transition-all duration-500 group-hover:text-terracotta group-hover:translate-x-2">
                →
              </span>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
