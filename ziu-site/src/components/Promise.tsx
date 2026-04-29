import { useRef } from 'react'
import { motion, useInView } from 'motion/react'

const sentence = ['It will be some of the', 'work your brand has ever had.']

export default function Promise() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      className="min-h-dvh bg-white flex flex-col items-center justify-center px-6 md:px-16 text-center"
      ref={ref}
      aria-label="Our promise"
    >
      {/* Eyebrow slides in from left */}
      <motion.p
        className="eyebrow mb-10 md:mb-14 self-start md:self-center"
        initial={{ opacity: 0, x: -24 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        The Promise
      </motion.p>

      <p
        className="display-serif text-raisin"
        style={{ fontSize: 'clamp(1.8rem, 5vw, 6.5rem)', lineHeight: 1.08, maxWidth: '18ch' }}
        aria-label="It will be some of the best work your brand has ever had."
      >
        {/* Line 1 — word by word */}
        <span className="block">
          {sentence[0].split(' ').map((word, i) => (
            <span
              key={i}
              style={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'bottom', marginRight: '0.28em' }}
            >
              <motion.span
                style={{ display: 'inline-block' }}
                initial={{ y: '110%', opacity: 0 }}
                animate={inView ? { y: '0%', opacity: 1 } : {}}
                transition={{ duration: 0.9, delay: 0.1 + i * 0.08, ease: [0.7, 0, 0.3, 1] }}
              >
                {word}
              </motion.span>
            </span>
          ))}{' '}
          {/* "best" — burnt orange with animated underline */}
          <span className="relative inline-block text-burnt" style={{ overflow: 'visible' }}>
            <span style={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'bottom' }}>
              <motion.span
                style={{ display: 'inline-block' }}
                initial={{ y: '110%', opacity: 0 }}
                animate={inView ? { y: '0%', opacity: 1 } : {}}
                transition={{ duration: 0.9, delay: 0.1 + 5 * 0.08, ease: [0.7, 0, 0.3, 1] }}
              >
                best
              </motion.span>
            </span>
            {/* Underline draws in */}
            <motion.span
              className="absolute left-0 bg-burnt"
              style={{ bottom: '-4px', height: '3px', display: 'block' }}
              initial={{ width: '0%' }}
              animate={inView ? { width: '100%' } : {}}
              transition={{ duration: 0.7, delay: 1.0, ease: [0.7, 0, 0.3, 1] }}
              aria-hidden="true"
            />
          </span>
        </span>

        {/* Line 2 */}
        <span className="block">
          {sentence[1].split(' ').map((word, i) => (
            <span
              key={i}
              style={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'bottom', marginRight: '0.28em' }}
            >
              <motion.span
                style={{ display: 'inline-block' }}
                initial={{ y: '110%', opacity: 0 }}
                animate={inView ? { y: '0%', opacity: 1 } : {}}
                transition={{ duration: 0.9, delay: 0.55 + i * 0.08, ease: [0.7, 0, 0.3, 1] }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </span>
      </p>

      <motion.p
        className="mt-12 font-sans font-light text-raisin"
        style={{ fontSize: 'clamp(0.75rem, 1vw, 0.875rem)', letterSpacing: '0.18em', textTransform: 'uppercase', opacity: 0 }}
        animate={inView ? { opacity: 0.38 } : {}}
        transition={{ duration: 1.0, delay: 1.3 }}
      >
        — That's the promise.
      </motion.p>
    </section>
  )
}
