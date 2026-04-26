"use client"

import Link from "next/link"
import { useState, useEffect } from "react"
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion"
import { Menu, X, Sun, Moon } from "lucide-react"

const navItems = [
  { id: "mission", label: "Mission", num: "01" },
  { id: "team", label: "Field Team", num: "02" },
  { id: "thailand", label: "Thailand", num: "03" },
  { id: "donate", label: "Partner", num: "04" },
]

export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [isDark, setIsDark] = useState(false)
  const { scrollY } = useScroll()

  useEffect(() => {
    const stored = localStorage.getItem("theme")
    const dark = stored === "dark"
    setIsDark(dark)
    document.documentElement.classList.toggle("dark", dark)
  }, [])

  const toggleTheme = () => {
    const next = !isDark
    setIsDark(next)
    document.documentElement.classList.toggle("dark", next)
    localStorage.setItem("theme", next ? "dark" : "light")
  }

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 24)
  })

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  const goto = (id: string) => {
    setOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        scrolled
          ? "bg-parchment/85 backdrop-blur-md border-b border-rule"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logotype */}
          <Link href="/" className="group flex items-baseline gap-3">
            <span className="font-mono text-[0.65rem] uppercase tracking-[0.3em] text-ink-muted hidden md:inline">
              Est. 2025
            </span>
            <span className="font-display text-[1.25rem] md:text-[1.45rem] leading-none font-semibold tracking-tight text-ink">
              Set Free
              <span className="font-normal text-terracotta"> to&nbsp;Serve</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => goto(item.id)}
                className="group flex items-baseline gap-1.5 text-sm font-medium text-ink-soft hover:text-ink transition-colors"
              >
                <span className="font-mono text-[0.62rem] text-ink-muted/70 group-hover:text-terracotta transition-colors">
                  {item.num}
                </span>
                <span className="font-display tracking-tight">{item.label}</span>
              </button>
            ))}
          </nav>

          {/* Right cluster */}
          <div className="hidden md:flex items-center gap-4">
            <span className="font-mono text-[0.62rem] uppercase tracking-[0.25em] text-ink-muted">
              13.736°N · 100.523°E
            </span>
            <button
              type="button"
              aria-label="Toggle theme"
              onClick={toggleTheme}
              className="inline-flex h-8 w-8 items-center justify-center border border-rule text-ink hover:text-terracotta hover:border-terracotta transition-colors"
            >
              {isDark ? (
                <Sun size={14} strokeWidth={1.6} />
              ) : (
                <Moon size={14} strokeWidth={1.6} />
              )}
            </button>
            <button
              onClick={() => goto("donate")}
              className="group relative inline-flex items-center gap-2 bg-ink px-5 py-2.5 text-[0.78rem] font-medium uppercase tracking-[0.18em] text-parchment transition-all hover:bg-terracotta"
            >
              Give
              <span className="inline-block h-1.5 w-1.5 bg-terracotta transition-colors group-hover:bg-parchment" />
            </button>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden p-2 -mr-2 text-ink"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {/* Mobile sheet */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden fixed inset-0 top-16 bg-parchment border-t border-rule z-40"
          >
            <div className="px-6 py-10 flex flex-col gap-1">
              {navItems.map((item, i) => (
                <motion.button
                  key={item.id}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + i * 0.06, duration: 0.4 }}
                  onClick={() => goto(item.id)}
                  className="group flex items-baseline justify-between border-b border-rule py-5 text-left"
                >
                  <span className="font-display text-3xl tracking-tight text-ink group-hover:text-terracotta transition-colors">
                    {item.label}
                  </span>
                  <span className="font-mono text-xs text-ink-muted">{item.num}</span>
                </motion.button>
              ))}
              <motion.button
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.5 }}
                onClick={() => goto("donate")}
                className="mt-8 inline-flex items-center justify-center gap-2 bg-ink py-4 text-sm font-medium uppercase tracking-[0.2em] text-parchment"
              >
                Partner With Us
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
