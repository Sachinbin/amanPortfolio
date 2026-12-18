import { motion as Motion, useReducedMotion } from 'framer-motion'
import { bio, portraitImage, services, subjects } from '../../data/portfolioData.js'
import {heroImage} from '../../data/portfolioData.js'

function AboutCapabilities() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <Motion.section
      className="about-section section-shell"
      id="about"
      aria-labelledby="about-heading"
      initial={shouldReduceMotion ? false : { opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.65 }}
    >
      <Motion.div
        className="about-intro"
        initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.18 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <p className="eyebrow">A LITTLE ABOUT ME</p>
        <div className="about-heading-row">
          <h2 id="about-heading">Behind<br />the lens</h2>
          <Motion.img
            className="about-portrait"
            src={heroImage}
            alt="Aman G Saroj"
            loading="lazy"
            whileHover={shouldReduceMotion ? {} : { scale: 1.04, rotate: 1 }}
            transition={{ duration: 0.35 }}
          />
        </div>
        <p className="about-copy">{bio}</p>
      </Motion.div>
      <div className="capabilities">
        <Motion.div
          className="capability-column"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: shouldReduceMotion ? 0 : 0.12 }}
        >
          <p className="eyebrow">WHAT I DO</p>
          <h3>SERVICES</h3>
          <ul>{services.map((service) => <li key={service}>{service}</li>)}</ul>
        </Motion.div>
        <Motion.div
          className="capability-column"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: shouldReduceMotion ? 0 : 0.2 }}
        >
          <p className="eyebrow">SUBJECTS</p>
          <h3>WHAT I SHOOT</h3>
          <ul>{subjects.map((subject) => <li key={subject}>{subject}</li>)}</ul>
        </Motion.div>
      </div>
    </Motion.section>
  )
}

export default AboutCapabilities
