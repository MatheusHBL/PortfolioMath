import { useState } from 'react'
import { useInView } from '../hooks/useInView'
import { PROJECTS } from '../data'

function ProjectCard({ project, delay }) {
  const [ref, visible] = useInView()
  const [hovered, setHovered] = useState(false)

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="rounded-2xl p-8 cursor-pointer transition-all duration-300"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible
          ? hovered ? 'translateY(-6px)' : 'translateY(0)'
          : 'translateY(30px)',
        transitionDelay: `${delay}ms`,
        background: hovered ? '#1e293b' : '#0f172a',
        border: `1px solid ${hovered ? project.color : '#1e293b'}`,
        boxShadow: hovered ? `0 20px 40px ${project.color}22` : 'none',
      }}
    >
      <div className="text-5xl mb-4">{project.emoji}</div>
      <h3 className="font-[family-name:var(--font-syne)] font-bold text-xl text-[#f1f5f9] mb-2">
        {project.title}
      </h3>
      <p className="text-[#64748b] text-sm leading-relaxed mb-5">
        {project.desc}
      </p>
      <div className="flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="px-3 py-0.5 rounded-full text-xs font-[family-name:var(--font-mono)]"
            style={{
              background: `${project.color}18`,
              color: project.color,
              border: `1px solid ${project.color}44`,
            }}
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function Projects() {
  const [ref, visible] = useInView()

  return (
    <section id="projetos">
      <div
        ref={ref}
        className="max-w-4xl mx-auto px-8 py-24 transition-opacity duration-[600ms]"
        style={{ opacity: visible ? 1 : 0 }}
      >
        <p className="font-[family-name:var(--font-mono)] text-xs text-[#f59e0b] tracking-[0.15em] uppercase mb-2">
          // projetos
        </p>
        <h2
          className="font-[family-name:var(--font-syne)] font-extrabold text-[#f1f5f9] tracking-[-0.03em] mb-12"
          style={{ fontSize: 'clamp(2rem, 5vw, 3rem)' }}
        >
          Trabalhos recentes
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.title} project={project} delay={i * 80} />
          ))}
        </div>
      </div>
    </section>
  )
}
