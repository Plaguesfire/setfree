"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { TypeOnScroll } from "@/components/type-on-scroll"

const stats = [
  {
    num: "01",
    value: "0.5%",
    label: "Christian Population",
    description:
      "Thailand remains largely unreached — less than 1% identify as Christian.",
  },
  {
    num: "02",
    value: "70M+",
    label: "People",
    description:
      "Over seventy million souls who have yet to hear the Gospel.",
  },
  {
    num: "03",
    value: "Eternal",
    label: "Impact",
    description:
      "Every life transformed sends ripples that outlast generations.",
  },
]

const ease = [0.22, 1, 0.36, 1]

export function ThailandSection() {
  return (
    <section
      id="thailand"
      className="relative bg-parchment py-24 md:py-36 border-y border-rule"
    >
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <div className="grid grid-cols-12 gap-6 lg:gap-10 items-start">
          {/* Image plate */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease }}
            className="col-span-12 lg:col-span-6 order-2 lg:order-1"
          >
            <div className="relative h-[420px] md:h-[560px] overflow-hidden border border-rule bg-parchment-deep">
              <Image
                src="/community.jpg"
                alt="Community outreach in Thailand"
                fill
                className="object-cover grayscale-[0.1]"
              />
              <span className="absolute top-4 left-4 font-mono text-[0.65rem] tracking-[0.28em] uppercase text-parchment bg-ink/70 px-2 py-1">
                Field Plate · Thailand
              </span>
            </div>
          </motion.div>

          {/* Copy */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.15, ease }}
            className="col-span-12 lg:col-span-6 order-1 lg:order-2"
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="font-mono text-[0.62rem] uppercase tracking-[0.28em] text-ink-muted">
                § Chapter Three
              </span>
              <span className="rule-bar" />
            </div>
            <h2 className="font-display font-light text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[0.98] tracking-[-0.02em] text-ink">
              <TypeOnScroll
                segments={[
                  { text: "A nation " },
                  { text: "ready", className: "text-terracotta" },
                  { br: true, text: "" },
                  { text: "for hope." },
                ]}
              />
            </h2>

            <p className="mt-8 text-lg md:text-xl leading-relaxed text-ink-soft text-pretty max-w-2xl">
              Thailand — the &ldquo;Land of Smiles&rdquo; — is a country of warm
              people and rich culture. And yet it remains one of the least
              reached nations on earth, with less than one percent professing
              Christ.
            </p>
            <p className="mt-5 text-base md:text-lg leading-relaxed text-ink-soft text-pretty max-w-2xl">
              Our missionaries are on the ground — building relationships,
              serving communities, and sharing the transforming message of
              Jesus. Your partnership makes this work possible.
            </p>
          </motion.div>
        </div>

        {/* ── Stat ledger ── */}
        <ol className="mt-20 md:mt-28 border-t border-rule">
          {stats.map((s, i) => (
            <motion.li
              key={s.num}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.08, ease }}
              className="grid grid-cols-12 gap-4 lg:gap-10 border-b border-rule py-8 md:py-12"
            >
              <div className="col-span-3 md:col-span-2 flex items-start">
                <span className="font-mono text-[0.7rem] tracking-[0.3em] text-ink-muted">
                  N°&nbsp;{s.num}
                </span>
              </div>
              <div className="col-span-9 md:col-span-5">
                <h3 className="font-display font-light leading-none tracking-[-0.025em] text-[clamp(2rem,5.5vw,4rem)] text-ink">
                  {s.value}
                </h3>
                <div className="mt-3 inline-flex items-center gap-2">
                  <span className="h-px w-6 bg-terracotta" />
                  <span className="text-base text-terracotta">
                    {s.label}.
                  </span>
                </div>
              </div>
              <div className="col-span-12 md:col-span-5 md:col-start-8 flex items-end">
                <p className="text-base md:text-lg leading-relaxed text-ink-soft text-pretty">
                  {s.description}
                </p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
