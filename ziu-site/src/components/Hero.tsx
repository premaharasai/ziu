import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from 'motion/react'

const rotatingWords = ['Look Real', 'Emotional', 'Look Human', 'Save Costs', 'Tell Stories']

interface HeroProps {
  visible: boolean
}

function MaskedWord({ word, delay }: { word: string; delay: number }) {
  return (
    <span style={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'bottom' }}>
      <motion.span
        style={{ display: 'inline-block' }}
        initial={{ y: '110%' }}
        animate={{ y: '0%' }}
        transition={{ duration: 1.1, delay, ease: [0.7, 0, 0.3, 1] }}
      >
        {word}
      </motion.span>
    </span>
  )
}

export default function Hero({ visible }: HeroProps) {
  const [wordIndex, setWordIndex] = useState(0)
  const sectionRef = useRef<HTMLElement>(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const textY = useTransform(scrollYProgress, [0, 1], ['0px', '-80px'])
  const subtitleY = useTransform(scrollYProgress, [0, 1], ['0px', '-40px'])
  const scrollCueOpacity = useTransform(scrollYProgress, [0, 0.18], [1, 0])
  const smoothScrollCueOpacity = useSpring(scrollCueOpacity, { stiffness: 80, damping: 20 })

  useEffect(() => {
    if (!visible) return
    const interval = setInterval(() => {
      setWordIndex((i) => (i + 1) % rotatingWords.length)
    }, 2200)
    return () => clearInterval(interval)
  }, [visible])

  const line1Words = ['We', 'make', 'AI']

  return (
    <motion.section
      ref={sectionRef}
      className="relative min-h-dvh bg-white flex flex-col justify-center px-6 md:px-16 lg:px-24 overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.6, delay: 0.05 }}
      aria-label="Hero"
    >
      <div className="pt-24 pb-32">
        {/* Line 1: word-by-word mask reveal */}
        <motion.h1
          className="display-serif text-raisin"
          style={{
            fontSize: 'clamp(2.8rem, 9vw, 12rem)',
            lineHeight: 1.0,
            letterSpacing: '-0.02em',
            y: textY,
          }}
        >
          {/* "We make AI" — each word slides up through a mask */}
          <span className="block" aria-hidden="true">
            {line1Words.map((word, i) => (
              <span key={word}>
                {visible && <MaskedWord word={word} delay={0.3 + i * 0.12} />}
                {i < line1Words.length - 1 && ' '}
              </span>
            ))}
          </span>

          {/* Rotating burnt orange word */}
          <span className="block overflow-hidden" style={{ height: '1.05em' }}>
            <AnimatePresence mode="wait">
              <motion.span
                key={wordIndex}
                className="text-burnt block"
                initial={{ y: '100%' }}
                animate={{ y: '0%' }}
                exit={{ y: '-100%' }}
                transition={{ duration: 0.6, ease: [0.7, 0, 0.3, 1] }}
                aria-live="polite"
                aria-atomic="true"
              >
                {rotatingWords[wordIndex]}
              </motion.span>
            </AnimatePresence>
          </span>
        </motion.h1>

        {/* Subtitle — slides up with slight delay */}
        <motion.p
          className="mt-10 md:mt-14 font-sans font-light text-raisin max-w-xl md:max-w-2xl"
          style={{
            fontSize: 'clamp(0.9375rem, 1.4vw, 1.1875rem)',
            lineHeight: 1.75,
            opacity: 0,
            y: subtitleY,
          }}
          animate={visible ? { opacity: 0.75, y: subtitleY.get() } : {}}
          transition={{ duration: 1.0, delay: 0.9 }}
        >
          AI Image, Video, Brand &amp; Web — built by people who know how things should be shown.
        </motion.p>
      </div>

      {/* Animated scroll cue — fades out as you scroll */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: visible ? 1 : 0 }}
        style={{ opacity: smoothScrollCueOpacity }}
        transition={{ duration: 1.0, delay: 1.5 }}
        aria-hidden="true"
      >
        <motion.div
          className="w-px bg-raisin"
          animate={{ height: ['1.5rem', '3.5rem', '1.5rem'] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
          style={{ opacity: 0.25 }}
        />
        <span className="eyebrow text-raisin opacity-35" style={{ fontSize: '0.56rem' }}>
          scroll
        </span>
      </motion.div>
    </motion.section>
  )
}
