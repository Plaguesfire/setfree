"use client"

import { motion } from "framer-motion"
import { TypeOnScroll } from "@/components/type-on-scroll"
import { Mail, ExternalLink } from "lucide-react"
import Image from "next/image"

const ease = [0.22, 1, 0.36, 1]

export function DonateSection() {
  return (
    <section
      id="donate"
      className="relative bg-ink text-parchment py-24 md:py-36 overflow-hidden"
    >
      {/* paper grain on dark */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), radial-gradient(rgba(255,255,255,0.35) 1px, transparent 1px)",
          backgroundSize: "22px 22px, 13px 13px",
          backgroundPosition: "0 0, 7px 11px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1400px] px-6 lg:px-10">
        <div className="grid grid-cols-12 gap-6 lg:gap-10">
          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease }}
            className="col-span-12 lg:col-span-5"
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="font-mono text-[0.62rem] uppercase tracking-[0.28em] text-parchment/60">
                § Chapter Four
              </span>
              <span className="inline-block h-px w-10 bg-parchment/40 align-middle" />
            </div>
            <h2 className="font-display font-light text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.95] tracking-[-0.02em]">
              <TypeOnScroll
                segments={[
                  { text: "Partner " },
                  { text: "with us", className: "text-terracotta" },
                  { br: true, text: "" },
                  { text: "in this work." },
                ]}
              />
            </h2>
          </motion.div>

          {/* Body + actions */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.15, ease }}
            className="col-span-12 lg:col-span-6 lg:col-start-7"
          >
            <p className="text-lg md:text-xl leading-relaxed text-parchment/85 text-pretty max-w-2xl">
              Your generous gift directly supports Abraham Ivie and Neal Iqbal
              as they serve in Thailand — providing for their living expenses,
              ministry resources, and outreach.
            </p>
            <p className="mt-5 text-base md:text-lg leading-relaxed text-parchment/65 text-pretty max-w-2xl">
              Together, we can bring the light of the Gospel to the beautiful
              people of Thailand. Will you join us?
            </p>

            {/* Missionaries preview */}
            <div className="mt-10 flex items-center gap-6">
              <div className="flex -space-x-4">
                <div className="relative w-14 h-14 rounded-full border-2 border-parchment overflow-hidden">
                  <Image
                    src="https://nexusstack.vip/abraham2"
                    alt="Abraham Ivie"
                    fill
                    className="object-cover"
                    style={{ objectPosition: "center 20%" }}
                  />
                </div>
                <div className="relative w-14 h-14 rounded-full border-2 border-parchment overflow-hidden">
                  <Image
                    src="https://nexusstack.vip/neal.png"
                    alt="Neal Iqbal"
                    fill
                    className="object-cover"
                    style={{ objectPosition: "center 20%" }}
                  />
                </div>
              </div>
              <span className="font-mono text-[0.7rem] tracking-[0.3em] uppercase text-parchment/60">
                Abraham &amp; Neal · Thailand
              </span>
            </div>

            {/* Actions */}
            <div className="mt-10 flex flex-col sm:flex-row gap-3">
              <a
                href="https://setfreetoserve.com/donate"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-terracotta hover:bg-terracotta-deep text-parchment font-mono text-[0.78rem] tracking-[0.22em] uppercase px-8 py-5 transition-colors"
              >
                Give Now
                <ExternalLink className="w-4 h-4" />
              </a>
              <a
                href="mailto:contact@setfreetoserve.com"
                className="inline-flex items-center justify-center gap-2 border border-parchment/30 hover:bg-parchment/10 text-parchment font-mono text-[0.78rem] tracking-[0.22em] uppercase px-8 py-5 transition-colors"
              >
                <Mail className="w-4 h-4" />
                Contact Us
              </a>
            </div>

            <p className="mt-8 font-mono text-[0.7rem] tracking-[0.2em] uppercase text-parchment/45">
              All donations are tax-deductible · Thank you
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
