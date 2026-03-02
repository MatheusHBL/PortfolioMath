import { useInView } from '../hooks/useInView'
import { SKILLS } from '../data'

function SkillBar({ name, level, icon, delay }) {
  const [ref, visible] = useInView()

  return (
    <div
      ref={ref}
      className="mb-6 transition-all duration-[600ms]"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(20px)',
        transitionDelay: `${delay}ms`,
      }}
    >
      <div className="flex justify-between mb-2 text-sm font-[family-name:var(--font-mono)]">
        <span className="text-[#e2e8f0]">{icon} {name}</span>
        <span className="text-[#94a3b8]">{level}%</span>
      </div>
      <div className="h-1.5 bg-[#1e293b] rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-[width] duration-[1200ms] ease-[cubic-bezier(0.34,1.56,0.64,1)]"
          style={{
            width: visible ? `${level}%` : '0%',
            transitionDelay: `${delay + 200}ms`,
            background: 'linear-gradient(90deg, #f59e0b, #ef4444)',
            boxShadow: '0 0 12px rgba(245,158,11,0.5)',
          }}
        />
      </div>
    </div>
  )
}

export default function Skills() {
  return (
    <section id="habilidades">
      <div className="max-w-4xl mx-auto px-8 py-24">
        <p className="font-[family-name:var(--font-mono)] text-xs text-[#f59e0b] tracking-[0.15em] uppercase mb-2">
          // habilidades
        </p>
        <h2
          className="font-[family-name:var(--font-syne)] font-extrabold text-[#f1f5f9] tracking-[-0.03em] mb-12"
          style={{ fontSize: 'clamp(2rem, 5vw, 3rem)' }}
        >
          Stack & ferramentas
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16">
          <div>
            {SKILLS.slice(0, 3).map((skill, i) => (
              <SkillBar key={skill.name} {...skill} delay={i * 100} />
            ))}
          </div>
          <div>
            {SKILLS.slice(3).map((skill, i) => (
              <SkillBar key={skill.name} {...skill} delay={i * 100} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
