import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-parchment-deep text-ink border-t border-rule py-16">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <div className="grid grid-cols-12 gap-8 lg:gap-10">
          {/* Brand */}
          <div className="col-span-12 md:col-span-5">
            <Link href="/" className="flex items-baseline gap-3 mb-5">
              <span className="font-display text-xl text-ink">
                Set Free to Serve
              </span>
            </Link>
            <p className="text-terracotta">
              Faith · Freedom · Missions
            </p>
            <p className="mt-4 text-sm leading-relaxed text-ink-soft text-pretty max-w-md">
              Bringing hope and the Gospel to Thailand through compassionate
              service and faithful witness.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-span-6 md:col-span-3">
            <h4 className="font-mono text-[0.65rem] tracking-[0.28em] uppercase text-ink-muted mb-5">
              § Index
            </h4>
            <ul className="space-y-3">
              {[
                { href: "#mission", label: "Our Mission" },
                { href: "#team", label: "Our Team" },
                { href: "#thailand", label: "Why Thailand" },
                { href: "#donate", label: "Give" },
              ].map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-ink-soft hover:text-terracotta transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-6 md:col-span-4">
            <h4 className="font-mono text-[0.65rem] tracking-[0.28em] uppercase text-ink-muted mb-5">
              § Correspondence
            </h4>
            <p className="mb-2">
              <a
                href="mailto:contact@setfreetoserve.com"
                className="text-ink-soft hover:text-terracotta transition-colors"
              >
                contact@setfreetoserve.com
              </a>
            </p>
            <p>
              <a
                href="https://setfreetoserve.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink-soft hover:text-terracotta transition-colors"
              >
                www.setfreetoserve.com
              </a>
            </p>
          </div>
        </div>

        <div className="border-t border-rule mt-14 pt-6 flex flex-col sm:flex-row justify-between gap-3">
          <p className="font-mono text-[0.7rem] tracking-[0.22em] uppercase text-ink-muted hover:text-terracotta transition-colors cursor-default">
            © {new Date().getFullYear()} Set Free to Serve · All rights reserved
          </p>
          <p className="font-mono text-[0.7rem] tracking-[0.22em] uppercase text-ink-muted hover:text-terracotta transition-colors cursor-default">
            Printed in faith · Bound for Thailand
          </p>
        </div>
      </div>
    </footer>
  )
}
