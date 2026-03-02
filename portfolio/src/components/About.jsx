import { useInView } from '../hooks/useInView'
import { SOCIAL_LINKS } from '../data'

export default function About() {
  const [ref, visible] = useInView()

  return (
    <section id="sobre">
      <div
        ref={ref}
        className="max-w-4xl mx-auto px-8 py-24 transition-all duration-700"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(30px)',
        }}
      >
        <p className="font-[family-name:var(--font-mono)] text-xs text-[#f59e0b] tracking-[0.15em] uppercase mb-2">
          // sobre
        </p>
        <h2
          className="font-[family-name:var(--font-syne)] font-extrabold text-[#f1f5f9] tracking-[-0.03em] mb-12"
          style={{ fontSize: 'clamp(2rem, 5vw, 3rem)' }}
        >
          Quem sou eu
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-[1fr_1.6fr] gap-16 items-center">
          {/* Avatar */}
          <div className="relative">
            <div className="w-full aspect-square rounded-[20px] border border-[#1e293b] flex items-center justify-center text-[6rem]"
              style={{ background: 'linear-gradient(135deg, rgba(245,158,11,0.13), rgba(239,68,68,0.13))' }}>
              👨‍💻
            </div>
            <div className="absolute -bottom-3 -right-3 px-4 py-2 rounded-[12px] font-bold text-sm font-[family-name:var(--font-mono)] text-[#080f1a] bg-[#f59e0b]">
              🏆 Top Dev 2024
            </div>
          </div>

          {/* Bio */}
          <div>
            <p className="text-[#64748b] leading-relaxed text-base mb-6">
              Olá! Sou Leonardo, desenvolvedor full-stack baseado em São Paulo. Construo produtos digitais com foco em performance, acessibilidade e design intuitivo.
            </p>
            <p className="text-[#64748b] leading-relaxed text-base mb-8">
              Quando não estou codando, você me encontra explorando trilhas, lendo sobre filosofia ou aprendendo sobre astronomia. Acredito que criatividade vem da diversidade de experiências.
            </p>
            <div className="flex flex-wrap gap-3">
              {SOCIAL_LINKS.map((social) => (
                <button
                  key={social}
                  className="px-4 py-2 rounded-lg text-sm font-[family-name:var(--font-mono)] text-[#94a3b8] bg-[#1e293b] border border-[#334155] cursor-pointer transition-all duration-200 hover:border-[#f59e0b] hover:text-[#f59e0b]"
                >
                  {social}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
