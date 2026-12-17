import { motion as Motion, useReducedMotion } from 'framer-motion'
import { contact } from '../../data/portfolioData.js'

function FooterContact() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <>
      <Motion.section
        className="contact-cta"
        id="contact"
        initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.18 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <p className="eyebrow">HAVE SOMETHING IN MIND?</p>
        <Motion.a
          href={`mailto:${contact.email}`}
          className="talk-link"
          whileHover={shouldReduceMotion ? {} : { scale: 1.025 }}
          transition={{ duration: 0.25 }}
        >
          <span>Let’s talk</span><span aria-hidden="true">↗</span>
        </Motion.a>
        <div className="contact-details">
          <a href={contact.phoneLink}>{contact.phone}</a>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
        </div>
      </Motion.section>

      <Motion.footer
        className="site-footer"
        initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
      >
        <div className="footer-topline">
          <a href={contact.instagram} target="_blank" rel="noreferrer">INSTAGRAM</a>
          <span>{contact.location}</span>
          <span>AVAILABLE WORLDWIDE</span>
        </div>
        <div className="footer-bottom">
          <p className="footer-question">Do you like<br /><span>What you see?</span></p>
          <Motion.a
            className="connect-link"
            href={contact.instagram}
            target="_blank"
            rel="noreferrer"
            whileHover={shouldReduceMotion ? {} : { x: 5 }}
          >
            LET’S CONNECT <span aria-hidden="true">↗</span>
          </Motion.a>
          <p className="copyright">2026 ® AMAN G SAROJ</p>
        </div>
      </Motion.footer>
    </>
  )
}

export default FooterContact
