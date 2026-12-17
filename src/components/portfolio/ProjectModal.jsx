import { useEffect, useRef } from 'react'
import { motion as Motion, useReducedMotion } from 'framer-motion'

function ProjectModal({ project, currentIndex, projectCount, onClose, onNavigate }) {
  const closeButtonRef = useRef(null)
  const modalRef = useRef(null)
  const currentIndexRef = useRef(currentIndex)
  const shouldReduceMotion = useReducedMotion()
  currentIndexRef.current = currentIndex

  useEffect(() => {
    const previousFocus = document.activeElement
    closeButtonRef.current?.focus()
    document.body.classList.add('modal-open')

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowRight') onNavigate((currentIndexRef.current + 1) % projectCount)
      if (event.key === 'ArrowLeft') onNavigate((currentIndexRef.current - 1 + projectCount) % projectCount)
      if (event.key === 'Tab') {
        const buttons = modalRef.current?.querySelectorAll('button:not([disabled])')
        if (!buttons?.length) return

        const firstButton = buttons[0]
        const lastButton = buttons[buttons.length - 1]
        if (event.shiftKey && document.activeElement === firstButton) {
          event.preventDefault()
          lastButton.focus()
        } else if (!event.shiftKey && document.activeElement === lastButton) {
          event.preventDefault()
          firstButton.focus()
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.classList.remove('modal-open')
      previousFocus?.focus?.()
    }
  }, [onClose, onNavigate, projectCount])

  const previousProject = () => onNavigate((currentIndex - 1 + projectCount) % projectCount)
  const nextProject = () => onNavigate((currentIndex + 1) % projectCount)

  return (
    <Motion.div
      className="modal-backdrop"
      initial={shouldReduceMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: shouldReduceMotion ? 0.01 : 0.22 }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <Motion.section
        className="project-modal"
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96, y: 14 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.98, y: 8 }}
        transition={{ duration: shouldReduceMotion ? 0.01 : 0.28, ease: 'easeOut' }}
      >
        <button className="modal-close" ref={closeButtonRef} type="button" onClick={onClose} aria-label="Close preview">
          <span aria-hidden="true">×</span>
        </button>
        <div className="modal-image">
          <img src={project.image} alt={`${project.title} — ${project.category}`} />
        </div>
        <div className="modal-info">
          <div>
            <p className="eyebrow">{project.category} <span>·</span> SELECTED WORK</p>
            <h2 id="modal-title">{project.title}</h2>
            <p className="modal-description">{project.description}</p>
          </div>
          <div className="modal-navigation">
            <span>{String(currentIndex + 1).padStart(2, '0')} / {String(projectCount).padStart(2, '0')}</span>
            <div>
              <button type="button" onClick={previousProject} aria-label="Previous project">←</button>
              <button type="button" onClick={nextProject} aria-label="Next project">→</button>
            </div>
          </div>
        </div>
      </Motion.section>
    </Motion.div>
  )
}

export default ProjectModal
