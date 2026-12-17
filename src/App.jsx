import { useCallback, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import HeaderHero from './components/portfolio/HeaderHero.jsx'
import WorkShowcase from './components/portfolio/WorkShowcase.jsx'
import ProjectModal from './components/portfolio/ProjectModal.jsx'
import AboutCapabilities from './components/portfolio/AboutCapabilities.jsx'
import FooterContact from './components/portfolio/FooterContact.jsx'
import { projects } from './data/portfolioData.js'

function App() {
  const [activeProjectIndex, setActiveProjectIndex] = useState(null)
  const closeProject = useCallback(() => setActiveProjectIndex(null), [])

  return (
    <>
      <HeaderHero />
      <main>
        <WorkShowcase onSelectProject={setActiveProjectIndex} />
        <AboutCapabilities />
        <FooterContact />
      </main>
      <AnimatePresence>
        {activeProjectIndex !== null && (
        <ProjectModal
          project={projects[activeProjectIndex]}
          currentIndex={activeProjectIndex}
          projectCount={projects.length}
          onClose={closeProject}
          onNavigate={setActiveProjectIndex}
        />
        )}
      </AnimatePresence>
    </>
  )
}

export default App
