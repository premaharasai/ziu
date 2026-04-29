import { useRef } from 'react'
import { motion, useInView } from 'motion/react'

const principles = [
  {
    name: 'Craft.',
    body: 'Every frame is art-directed. You will never get that flat, obviously-AI look.',
  },
  {
    name: 'Consistency.',
    body: "Same mood, same quality, same standard — whether it's three images or three hundred.",
  },
  {
    name: 'Yours.',
    body: 'Built with AI. Shaped by us. Unmistakably your brand.',
  },
]

export default function Principles() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="py-24 md:py-32 px-6 md:px-16 lg:px-24 bg-white" ref={ref}>
      {/* Eyebrow slides in */}
      <motion.p
        className="eyebrow mb-10 md:mb-12"
        initial={{ opacity: 0, x: -24 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        What We Never Compromise On
      </motion.p>

      {/* "Three things." — character-by-character reveal */}
      <h2
        className="display-serif text-raisin mb-20 md:mb-28"
        style={{ fontSize: 'clamp(3rem, 8vw, 9rem)', lineHeight: 0.95 }}
        aria-label="Three things."
      >
        {'Three things.'.split('').map((char, i) => (
          <span
            key={i}
            style={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'bottom' }}
          >
            <motion.span
              style={{ display: 'inline-block' }}
              initial={{ y: '110%', opacity: 0 }}
              animate={inView ? { y: '0%', opacity: 1 } : {}}
              transition={{
                duration: 0.7,
                delay: 0.1 + i * 0.045,
                ease: [0.7, 0, 0.3, 1],
              }}
            >
              {char === ' ' ? ' ' : char}
            </motion.span>
          </span>
        ))}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-14 md:gap-8 lg:gap-24">
        {principles.map((p, i) => (
          <motion.div
            key={p.name}
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.3 + i * 0.15, ease: [0.7, 0, 0.3, 1] }}
          >
            {/* Animated top border draws in */}
            <motion.div
              className="bg-raisin mb-8"
              style={{ height: '1px', transformOrigin: 'left' }}
              initial={{ scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : {}}
              transition={{ duration: 0.9, delay: 0.35 + i * 0.15, ease: [0.7, 0, 0.3, 1] }}
            />

            <h3
              className="display-serif text-raisin mb-5"
              style={{ fontSize: 'clamp(2rem, 4.5vw, 5rem)', lineHeight: 1.0 }}
            >
              {p.name}
            </h3>
            <p
              className="font-sans font-light text-raisin"
              style={{ fontSize: 'clamp(0.9rem, 1.2vw, 1.05rem)', lineHeight: 1.8, opacity: 0.7 }}
            >
              {p.body}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
