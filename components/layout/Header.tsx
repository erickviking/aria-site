"use client"

import Link from "next/link"
import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"

const navLinks = [
  { label: "Como funciona", href: "#how-it-works" },
  { label: "Para quem e", href: "#for-whom" },
  { label: "Precos", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const headerClass = scrolled
    ? "fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white/95 backdrop-blur-sm shadow-sm"
    : "fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white"

  const ctaClass = "bg-primary text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary-hover transition-colors inline-block"
  const ctaMobileClass = "bg-primary text-white px-4 py-3 rounded-lg text-sm font-medium hover:bg-primary-hover transition-colors block text-center"

  return (
    <header className={headerClass}>
      <div className="container flex items-center justify-between h-16 md:h-20">
        <Link href="/" className="font-serif text-2xl font-semibold text-primary">Aria</Link>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm text-text-secondary hover:text-text-primary transition-colors">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <a href="#final-cta" className={ctaClass}>Agendar demonstracao</a>
        </div>

        <button className="md:hidden p-2" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Menu">
          {mobileOpen ? <X /> : <Menu />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-border">
          <nav className="container py-6 flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="text-text-secondary hover:text-text-primary" onClick={() => setMobileOpen(false)}>
                {link.label}
              </Link>
            ))}
            <a href="#final-cta" className={ctaMobileClass} onClick={() => setMobileOpen(false)}>Agendar demonstracao</a>
          </nav>
        </div>
      )}
    </header>
  )
}