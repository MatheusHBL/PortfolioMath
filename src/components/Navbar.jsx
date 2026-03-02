import { useState, useEffect } from 'react'
import { NAV_LINKS } from '../data'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-4 transition-all duration-300 ${
        scrolled
          ? 'bg-[#080f1a]/90 backdrop-blur-md border-b border-[#1e293b]'
          : 'bg-transparent'
      }`}
    >
      {/* Logo */}
      <span className="font-[family-name:var(--font-syne)] font-extrabold text-xl text-[#f59e0b] tracking-tight">
        ✦ dev.mathe
      </span>

      {/* Links */}
      <ul className="hidden md:flex gap-8 list-none">
        {NAV_LINKS.map((link) => (
          <li key={link}>
            <button
              onClick={() => scrollTo(link)}
              className="text-[#94a3b8] text-sm font-medium tracking-wide hover:text-[#f59e0b] transition-colors duration-200 bg-transparent border-none cursor-pointer"
            >
              {link}
            </button>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <button
        onClick={() => scrollTo('Contato')}
        className="hidden md:block px-5 py-2 text-sm font-bold rounded-[10px] cursor-pointer transition-all duration-200 text-[#080f1a] hover:-translate-y-0.5"
        style={{
          background: 'linear-gradient(135deg, #f59e0b, #ef4444)',
          boxShadow: '0 4px 20px rgba(245,158,11,0.3)',
        }}
      >
        Falar comigo →
      </button>
    </nav>
  )
}
