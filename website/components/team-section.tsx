"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { TypeOnScroll } from "@/components/type-on-scroll"

const missionaries = [
  {
    num: "01",
    name: "Abraham Ivie",
    role: "Missionary to Thailand",
    image: "https://nexusstack.vip/abraham2",
    bio: "Abraham serves as a missionary with Global Frontier Missions while also working as a licensed Public Adjuster for Five Star Claims Adjusting out of Florida. With a heart for serving displaced communities and sharing the Gospel, Abraham brings his dedication and professional expertise to the mission field in Thailand.",
  },
  {
    num: "02",
    name: "Neal Iqbal",
    role: "Missionary to Thailand",
    image: "https://nexusstack.vip/neal2",
    bio: "Neal brings nearly 20 years of professional experience in IT sales, finance, and business development. After serving faithfully in various roles including 3 years at bChannels in London, Neal has answered the call to missions and now serves with Global Frontier Missions in Thailand, using his skills to build bridges and share the Gospel.",
  },
]

const ease = [0.22, 1, 0.36, 1]

export function TeamSection() {
  return (
    <section
      id="team"
      className="relative bg-bone py-24 md:py-36 border-y border-rule"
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
                § Chapter Two
              </span>
              <span className="rule-bar" />
            </div>
            <h2 className="font-display font-light text-[clamp(2.5rem,5vw,4.25rem)] leading-[0.95] tracking-[-0.02em] text-ink">
              <TypeOnScroll
                segments={[
                  { text: "The " },
                  { text: "people", className: "text-terracotta" },
                  { br: true, text: "" },
                  { text: "on the field." },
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
              Abraham and Neal have answered the call to serve in Thailand —
              dedicating their lives to sharing the Gospel and serving
              communities in need. Together, they are raising support to
              sustain the work.
            </p>
          </motion.div>
        </div>

        {/* ── Missionaries ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 border-t border-rule pt-12">
          {missionaries.map((m, i) => (
            <motion.article
              key={m.name}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.65, delay: i * 0.12, ease }}
              className="group"
            >
              <div className="relative h-[28rem] overflow-hidden border border-rule bg-parchment-deep">
                <Image
                  src={m.image}
                  alt={m.name}
                  fill
                  className="object-cover grayscale-[0.15] transition-all duration-700 group-hover:grayscale-0 group-hover:scale-[1.03]"
                  style={{ objectPosition: "center 20%" }}
                  loading="eager"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  quality={85}
                />
                <span className="absolute top-4 left-4 font-mono text-[0.65rem] tracking-[0.28em] uppercase text-parchment bg-ink/70 px-2 py-1">
                  Plate&nbsp;N°&nbsp;{m.num}
                </span>
              </div>

              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
                variants={{
                  hidden: {},
                  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.15 } },
                }}
              >
                <motion.div
                  variants={{
                    hidden: { opacity: 0, y: 14 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease } },
                  }}
                  className="mt-6 flex items-baseline gap-3"
                >
                  <span className="font-mono text-[0.7rem] tracking-[0.3em] text-ink-muted">
                    N°&nbsp;{m.num}
                  </span>
                  <span className="rule-bar" />
                </motion.div>

                <motion.h3
                  variants={{
                    hidden: { opacity: 0, y: 18 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease } },
                  }}
                  className="mt-3 font-display font-light leading-none tracking-[-0.025em] text-[clamp(2rem,4vw,3rem)] text-ink"
                >
                  {m.name}
                </motion.h3>

                <motion.div
                  variants={{
                    hidden: { opacity: 0, y: 14 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease } },
                  }}
                  className="mt-2 inline-flex items-center gap-2"
                >
                  <span className="h-px w-6 bg-terracotta" />
                  <span className="text-base text-terracotta">
                    {m.role}.
                  </span>
                </motion.div>

                <motion.p
                  variants={{
                    hidden: { opacity: 0, y: 18 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease } },
                  }}
                  className="mt-5 text-base md:text-lg leading-relaxed text-ink-soft text-pretty max-w-prose"
                >
                  {m.bio}
                </motion.p>
              </motion.div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
