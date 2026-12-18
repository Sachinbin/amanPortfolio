import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { motion as Motion, useAnimationControls, useReducedMotion } from 'framer-motion'
import { portraitImage } from '../../data/portfolioData.js'

const FIRST_NAME = 'AMAN'
const LAST_NAME = 'SAROJ'
const NAME_REVEAL_DURATION = 0.8
const NAME_SPREAD_DURATION = 0.75

const wordVariants = {
  hidden: {
    opacity: 0,
    clipPath: 'inset(0 100% 0 0)',
  },
  revealed: {
    opacity: 1,
    clipPath: 'inset(0 0 0 0)',
    transition: {
      duration: NAME_REVEAL_DURATION,
      ease: [0.22, 1, 0.36, 1],
    },
  },
}

function AnimatedNameWord({ word, controls, shouldReduceMotion }) {
  return (
    <Motion.span
      className="hero-name-word"
      aria-hidden="true"
      variants={wordVariants}
      initial={shouldReduceMotion ? false : 'hidden'}
      animate={controls}
    >
      {word}
    </Motion.span>
  )
}

function HeaderHero() {
  const shouldReduceMotion = useReducedMotion()
  const firstNameControls = useAnimationControls()
  const lastNameControls = useAnimationControls()
  const letterControls = useAnimationControls()
  const photoControls = useAnimationControls()
  const photoRef = useRef(null)
  const namesRevealed = useRef(false)
  const [photoHeight, setPhotoHeight] = useState(0)
  const spreadDistance = photoHeight / 2 + 12

  useLayoutEffect(() => {
    const photo = photoRef.current
    if (!photo) return undefined

    const updatePhotoHeight = () => {
      const nextHeight = photo.offsetHeight
      setPhotoHeight((currentHeight) => (
        currentHeight === nextHeight ? currentHeight : nextHeight
      ))
    }

    updatePhotoHeight()

    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', updatePhotoHeight)
      return () => window.removeEventListener('resize', updatePhotoHeight)
    }

    const observer = new ResizeObserver(updatePhotoHeight)
    observer.observe(photo)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (photoHeight === 0) return undefined

    let cancelled = false

    const playSequence = async () => {
      if (!namesRevealed.current) {
        const revealTransition = shouldReduceMotion ? { duration: 0.01 } : undefined
        await Promise.all([
          firstNameControls.start('revealed', revealTransition),
          lastNameControls.start('revealed', revealTransition),
        ])

        if (cancelled) return
        namesRevealed.current = true
      }

      const spreadTransition = shouldReduceMotion
        ? { duration: 0.01 }
        : {
            duration: NAME_SPREAD_DURATION,
            ease: [0.22, 1, 0.36, 1],
          }

      await Promise.all([
        firstNameControls.start({
          y: -spreadDistance,
          transition: spreadTransition,
        }),
        lastNameControls.start({
          y: spreadDistance,
          transition: spreadTransition,
        }),
      ])

      if (cancelled) return

      await letterControls.start({
        opacity: 1,
        scale: 1,
        transition: shouldReduceMotion
          ? { duration: 0.01 }
          : {
              opacity: { duration: 0.35, ease: 'easeOut' },
              scale: { type: 'spring', stiffness: 180, damping: 18 },
            },
      })

      if (cancelled) return

      await letterControls.start({
        opacity: 0,
        rotateY: -90,
        transition: {
          duration: shouldReduceMotion ? 0.01 : 0.45,
          ease: [0.45, 0, 0.55, 1],
        },
      })

      if (cancelled) return

      await photoControls.start({
        opacity: 1,
        rotateY: 0,
        transition: {
          duration: shouldReduceMotion ? 0.01 : 0.45,
          ease: [0.22, 1, 0.36, 1],
        },
      })
    }

    playSequence()

    return () => {
      cancelled = true
      firstNameControls.stop()
      lastNameControls.stop()
      letterControls.stop()
      photoControls.stop()
    }
  }, [
    firstNameControls,
    lastNameControls,
    letterControls,
    photoControls,
    photoHeight,
    shouldReduceMotion,
    spreadDistance,
  ])

  return (
    <>
      <Motion.header
        className="site-header"
        initial={shouldReduceMotion ? false : { opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <a className="wordmark" href="#home" aria-label="Aman G Saroj home">
          AMAN G SAROJ
        </a>
        <span className="header-year">©2026</span>
      </Motion.header>

      <Motion.section
        className="hero"
        id="home"
        aria-labelledby="hero-title"
      >
        <div className="hero-stack">
          <h1
            className="hero-name"
            id="hero-title"
            aria-label="Aman Saroj"
            style={photoHeight
              ? { '--hero-name-spread': `${spreadDistance}px` }
              : undefined}
          >
            <AnimatedNameWord
              word={FIRST_NAME}
              controls={firstNameControls}
              shouldReduceMotion={shouldReduceMotion}
            />
            <span className="hero-photo-position">
              <Motion.span
                className="hero-g-letter"
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0.5, rotateY: 0 }}
                animate={letterControls}
              >
                G
              </Motion.span>
              <Motion.span
                ref={photoRef}
                className="hero-image-frame"
                initial={{ opacity: 0, rotateY: -90 }}
                animate={photoControls}
              >
                <img src={portraitImage} alt="Portrait of Aman G Saroj" />
              </Motion.span>
            </span>
            <AnimatedNameWord
              word={LAST_NAME}
              controls={lastNameControls}
              shouldReduceMotion={shouldReduceMotion}
            />
          </h1>
          <Motion.div
            className="hero-caption"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: shouldReduceMotion ? 0.01 : 0.75,
              delay: shouldReduceMotion ? 0 : 2.95,
            }}
          >
            <p>PHOTOGRAPHER &amp; VISUAL STORYTELLER</p>
            <p>CAPTURING MOMENTS WITH CLARITY, EMOTION &amp; COMPOSITION</p>
          </Motion.div>
        </div>
        <Motion.a
          className="scroll-cue"
          href="#work"
          aria-label="Scroll to selected work"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: shouldReduceMotion ? 0.01 : 0.65,
            delay: shouldReduceMotion ? 0 : 3.25,
          }}
          whileHover={shouldReduceMotion ? {} : { y: 4 }}
        >
          <span>SCROLL TO EXPLORE</span>
          <span aria-hidden="true">↓</span>
        </Motion.a>
      </Motion.section>
    </>
  )
}

export default HeaderHero
