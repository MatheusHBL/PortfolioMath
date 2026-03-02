import { useState, useEffect } from 'react'
import { STATS } from '../data'

export default function Hero() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100)
    return () => clearTimeout(t)
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative min-h-screen flex items-center">
      <div
        className="max-w-4xl mx-auto px-8 w-full transition-all duration-[900ms] ease-[cubic-bezier(0.34,1.56,0.64,1)]"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(30px)',
        }}
      >
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border mb-6 text-[#f59e0b] text-xs font-[family-name:var(--font-mono)]"
          style={{ background: 'rgba(245,158,11,0.08)', borderColor: 'rgba(245,158,11,0.27)' }}>
          <span className="w-2 h-2 rounded-full bg-[#22c55e] shadow-[0_0_8px_#22c55e]" />
          Disponível para projetos
        </div>

        {/* Heading */}
        <h1 className="font-[family-name:var(--font-syne)] font-extrabold leading-[1.05] tracking-[-0.04em] mb-6"
          style={{ fontSize: 'clamp(3rem, 8vw, 6rem)' }}>
          Criando<br />
          <span style={{
            background: 'linear-gradient(135deg, #f59e0b 0%, #ef4444 50%, #ec4899 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>
            experiências
          </span><br />
          digitais
        </h1>

        {/* Subtitle */}
        <p className="text-[#64748b] text-lg leading-relaxed max-w-[520px] mb-10">
          Desenvolvedor full-stack apaixonado por transformar ideias complexas em produtos elegantes e funcionais. Código limpo, design intencional.
        </p>

        {/* CTAs */}
        <div className="flex flex-wrap gap-4">
          <button
            onClick={() => scrollTo('projetos')}
            className="px-8 py-3.5 rounded-[10px] font-bold text-[#080f1a] text-base cursor-pointer border-none transition-all duration-200 hover:-translate-y-0.5"
            style={{
              background: 'linear-gradient(135deg, #f59e0b, #ef4444)',
              boxShadow: '0 4px 20px rgba(245,158,11,0.3)',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.boxShadow = '0 8px 30px rgba(245,158,11,0.4)' }}
            onMouseLeave={(e) => { e.currentTarget.style.boxShadow = '0 4px 20px rgba(245,158,11,0.3)' }}
          >
            Ver projetos
          </button>
          <button
            onClick={() => scrollTo('sobre')}
            className="px-8 py-3.5 rounded-[10px] font-semibold text-[#94a3b8] text-base cursor-pointer bg-transparent border border-[#1e293b] transition-all duration-200 hover:border-[#475569] hover:text-[#f1f5f9]"
          >
            Sobre mim
          </button>
        </div>

        {/* Stats */}
        <div className="flex flex-wrap gap-12 mt-16 pt-12 border-t border-[#1e293b]">
          {STATS.map(({ value, label }) => (
            <div key={label}>
              <div className="font-[family-name:var(--font-syne)] font-extrabold text-[2rem] text-[#f59e0b]">{value}</div>
              <div className="text-[#475569] text-xs font-[family-name:var(--font-mono)] mt-0.5">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
