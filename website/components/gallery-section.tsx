"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { TypeOnScroll } from "@/components/type-on-scroll"

const plates = [
  // Row 1 — Hero plate + two stacked
  {
    src: "/talk-jesus.jpg",
    alt: "Sharing the Gospel in Thailand",
    caption: "A conversation in Thailand",
    span: "md:col-span-7 md:row-span-2",
    h: "h-[420px] md:h-[640px]",
  },
  {
    src: "/kids.jpg",
    alt: "Thai children",
    caption: "Children of Thailand",
    span: "md:col-span-5",
    h: "h-[300px] md:h-[310px]",
  },
  {
    src: "/missions-grp.jpg",
    alt: "A Thai church gathering",
    caption: "Brothers & sisters in Christ",
    span: "md:col-span-5",
    h: "h-[300px] md:h-[320px]",
  },

  // Row 2 — three across
  {
    src: "/thai-girls.jpg",
    alt: "Thai women",
    caption: "Daughters of Thailand",
    span: "md:col-span-4",
    h: "h-[320px] md:h-[420px]",
  },
  {
    src: "/nuns.jpg",
    alt: "Buddhist nuns of Thailand",
    caption: "A land of devotion",
    span: "md:col-span-4",
    h: "h-[320px] md:h-[420px]",
  },
  {
    src: "/thai-food.jpg",
    alt: "Thai food and culture",
    caption: "The shared table",
    span: "md:col-span-4",
    h: "h-[320px] md:h-[420px]",
  },

  // Row 3 — wide rural panorama + outreach
  {
    src: "/rural-thailand.jpg",
    alt: "Rural Thailand landscape",
    caption: "The quiet country",
    span: "md:col-span-8",
    h: "h-[300px] md:h-[460px]",
  },
  {
    src: "/udon-outreach.jpg",
    alt: "Udon, Thailand",
    caption: "Udon · Northeast Thailand",
    span: "md:col-span-4",
    h: "h-[300px] md:h-[460px]",
  },

  // Row 4 — three across
  {
    src: "/feeding-poor.jpg",
    alt: "Hands offering food",
    caption: "Hands that feed",
    span: "md:col-span-4",
    h: "h-[320px] md:h-[420px]",
  },
  {
    src: "/people-praying.jpg",
    alt: "Thai people in prayer",
    caption: "Hands lifted in prayer",
    span: "md:col-span-4",
    h: "h-[320px] md:h-[420px]",
  },
  {
    src: "/praying-for-people.jpg",
    alt: "Prayer in Thailand",
    caption: "A moment of intercession",
    span: "md:col-span-4",
    h: "h-[320px] md:h-[420px]",
  },

  // Row 5 — bridge fellowship wide + worship
  {
    src: "/bridge-fellowship.jpg",
    alt: "The Bridge Christian Fellowship · Chiang Mai",
    caption: "Chiang Mai · The Bridge Fellowship",
    span: "md:col-span-7",
    h: "h-[320px] md:h-[480px]",
  },
  {
    src: "/worship.jpg",
    alt: "Worship in Thailand",
    caption: "A gathered people",
    span: "md:col-span-5",
    h: "h-[320px] md:h-[480px]",
  },
]

const ease = [0.22, 1, 0.36, 1]

export function GallerySection() {
  return (
    <section
      id="gallery"
      className="relative py-24 md:py-36 border-y border-rule"
    >
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease }}
          className="mb-14 md:mb-20 grid grid-cols-12 gap-6 lg:gap-10 items-end"
        >
          <div className="col-span-12 lg:col-span-5">
            <div className="flex items-center gap-3 mb-6">
              <span className="font-mono text-[0.62rem] uppercase tracking-[0.28em] text-ink-muted">
                § Interlude
              </span>
              <span className="rule-bar" />
            </div>
            <h2 className="font-display font-light text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[0.98] tracking-[-0.02em] text-ink">
              <TypeOnScroll
                segments={[
                  { text: "Scenes from the " },
                  { text: "field.", className: "text-terracotta" },
                ]}
              />
            </h2>
            <p className="mt-3 font-mono text-[0.7rem] tracking-[0.18em] uppercase text-ink-muted">
              Photos courtesy of sister ministries across Thailand
            </p>
          </div>
          <p className="col-span-12 lg:col-span-6 lg:col-start-7 text-base md:text-lg leading-relaxed text-ink-soft text-pretty max-w-2xl">
            A handful of moments — children, conversations, devotion, the table.
            Thailand told in fragments, the way a journal carries a country
            home.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 auto-rows-min">
          {plates.map((p, i) => (
            <motion.figure
              key={p.src}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.06, ease }}
              className={`group relative overflow-hidden border border-rule ${p.span} ${p.h}`}
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                className="object-cover transition-transform duration-[900ms] group-hover:scale-[1.04]"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-90" />
              <figcaption className="absolute bottom-3 left-3 right-3 flex items-end justify-between text-white">
                <span className="font-mono text-[0.62rem] uppercase tracking-[0.28em] opacity-85">
                  {p.caption}
                </span>
                <span className="font-mono text-[0.62rem] uppercase tracking-[0.28em] opacity-60">
                  ↗ TH
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  )
}
