import { useState } from 'react'
import { useInView } from '../hooks/useInView'

function Field({ as: Tag = 'input', label, ...props }) {
  const [focused, setFocused] = useState(false)

  const base = {
    width: '100%',
    background: '#080f1a',
    border: `1px solid ${focused ? '#f59e0b' : '#1e293b'}`,
    borderRadius: '10px',
    padding: '0.85rem 1rem',
    color: '#f1f5f9',
    fontSize: '0.95rem',
    fontFamily: 'var(--font-dm-sans)',
    outline: 'none',
    boxSizing: 'border-box',
    transition: 'border-color 0.2s',
    ...(Tag === 'textarea' ? { minHeight: '130px', resize: 'vertical' } : {}),
  }

  return (
    <Tag
      style={base}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      {...props}
    />
  )
}

export default function Contact() {
  const [ref, visible] = useInView()

  return (
    <section id="contato">
      <div
        ref={ref}
        className="max-w-4xl mx-auto px-8 py-24 transition-all duration-700"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(30px)',
        }}
      >
        <p className="font-[family-name:var(--font-mono)] text-xs text-[#f59e0b] tracking-[0.15em] uppercase mb-2">
          // contato
        </p>
        <h2
          className="font-[family-name:var(--font-syne)] font-extrabold text-[#f1f5f9] tracking-[-0.03em] mb-12"
          style={{ fontSize: 'clamp(2rem, 5vw, 3rem)' }}
        >
          Vamos conversar?
        </h2>

        <div className="bg-[#0f172a] border border-[#1e293b] rounded-2xl p-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <Field placeholder="Seu nome" />
            <Field placeholder="Seu email" type="email" />
          </div>
          <div className="mb-4">
            <Field placeholder="Assunto" />
          </div>
          <div className="mb-6">
            <Field as="textarea" placeholder="Sua mensagem..." />
          </div>
          <button
            className="w-full py-4 rounded-[10px] font-bold text-[#080f1a] text-base cursor-pointer border-none transition-all duration-200 hover:-translate-y-0.5"
            style={{
              background: 'linear-gradient(135deg, #f59e0b, #ef4444)',
              boxShadow: '0 4px 20px rgba(245,158,11,0.3)',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.boxShadow = '0 8px 30px rgba(245,158,11,0.4)' }}
            onMouseLeave={(e) => { e.currentTarget.style.boxShadow = '0 4px 20px rgba(245,158,11,0.3)' }}
          >
            Enviar mensagem →
          </button>
        </div>
      </div>
    </section>
  )
}
