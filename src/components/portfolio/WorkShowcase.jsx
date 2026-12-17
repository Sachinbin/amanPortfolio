import { useState } from 'react'
import { AnimatePresence, motion as Motion, useReducedMotion } from 'framer-motion'
import { projects } from '../../data/portfolioData.js'

function WorkShowcase({ onSelectProject }) {
  const [showAll, setShowAll] = useState(false)
  const shouldReduceMotion = useReducedMotion()
  const visibleProjects = showAll ? projects : projects.slice(0, 6)

  return (
    <Motion.section
      className="work-section section-shell"
      id="work"
      aria-labelledby="work-heading"
      initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.65, ease: 'easeOut' }}
    >
      <Motion.div
        className="section-heading"
        initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
      >
        <p className="eyebrow">A FEW FRAMES, A LOT OF FEELING</p>
        <h2 id="work-heading">SELECTED PHOTOGRAPHY</h2>
        <span className="section-count">01 — 10</span>
      </Motion.div>

      <Motion.div className="project-grid" layout={!shouldReduceMotion}>
        <AnimatePresence initial={false}>
          {visibleProjects.map((project, index) => (
          <Motion.button
            className={`project-card project-card-${index % 6}`}
            key={project.title}
            layout={!shouldReduceMotion}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            whileHover={shouldReduceMotion ? {} : { y: -4 }}
            whileTap={shouldReduceMotion ? {} : { scale: 0.99 }}
            transition={{ duration: 0.45, delay: shouldReduceMotion ? 0 : (index % 6) * 0.045, ease: 'easeOut' }}
            type="button"
            onClick={() => onSelectProject(index)}
            aria-label={`View ${project.title}, ${project.category}`}
          >
            <Motion.span
              className="project-image-wrap"
              whileHover={shouldReduceMotion ? {} : { scale: 1.012 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
            >
              <img src={project.image} alt="" loading="lazy" />
              <span className="project-open" aria-hidden="true">↗</span>
            </Motion.span>
            <span className="project-meta">
              <span className="project-title">{project.title}</span>
              <span className="project-category">{project.category}</span>
            </span>
          </Motion.button>
          ))}
        </AnimatePresence>
      </Motion.div>

      <Motion.button
        className="see-all-button"
        type="button"
        onClick={() => setShowAll((expanded) => !expanded)}
        aria-expanded={showAll}
        whileHover={shouldReduceMotion ? {} : { x: 5 }}
        transition={{ duration: 0.2 }}
      >
        <span>{showAll ? 'SHOW LESS' : 'SEE THEM ALL'}</span>
        <span aria-hidden="true">{showAll ? '−' : '+'}</span>
      </Motion.button>
    </Motion.section>
  )
}

export default WorkShowcase
