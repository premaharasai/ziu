import { useRef } from 'react'
import { motion, useInView } from 'motion/react'

const steps = [
  { number: '01', label: 'Brief', body: 'Tell us your vision. We ask the right questions.' },
  { number: '02', label: 'Create', body: "We build, direct and refine until it's right." },
  { number: '03', label: 'Deliver', body: 'Polished, formatted and ready to use.' },
]

export default function Process() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="work" className="py-24 md:py-32 px-6 md:px-16 lg:px-24 bg-white" ref={ref}>
      <motion.p
        className="eyebrow mb-16 md:mb-20"
        initial={{ opacity: 0, x: -24 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        How It Works
      </motion.p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8 lg:gap-16 mb-20 md:mb-24">
        {steps.map((step, i) => (
          <motion.div
            key={step.number}
            className="relative"
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1.0, delay: 0.1 + i * 0.18, ease: [0.7, 0, 0.3, 1] }}
          >
            {/* Giant decorative number — scales in */}
            <motion.div
              className="display-serif text-raisin leading-none select-none pointer-events-none"
              style={{ fontSize: 'clamp(6rem, 14vw, 16rem)', lineHeight: 0.85 }}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={inView ? { opacity: 0.06, scale: 1 } : {}}
              transition={{ duration: 1.2, delay: 0.2 + i * 0.18, ease: [0.7, 0, 0.3, 1] }}
              aria-hidden="true"
            >
              {step.number}
            </motion.div>

            <div className="mt-[-1.5rem] md:mt-[-2rem] lg:mt-[-3rem]">
              {/* Step label slides in */}
              <div style={{ overflow: 'hidden' }}>
                <motion.h3
                  className="display-serif text-raisin mb-3"
                  style={{ fontSize: 'clamp(1.4rem, 2.2vw, 2.25rem)' }}
                  initial={{ y: '100%' }}
                  animate={inView ? { y: '0%' } : {}}
                  transition={{ duration: 0.75, delay: 0.35 + i * 0.18, ease: [0.7, 0, 0.3, 1] }}
                >
                  {step.label}
                </motion.h3>
              </div>
              <motion.p
                className="font-sans font-light text-raisin"
                style={{ fontSize: 'clamp(0.9rem, 1.15vw, 1.05rem)', lineHeight: 1.8, opacity: 0 }}
                animate={inView ? { opacity: 0.6 } : {}}
                transition={{ duration: 0.8, delay: 0.5 + i * 0.18 }}
              >
                {step.body}
              </motion.p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* CTA button — slides up */}
      <motion.div
        className="flex justify-center md:justify-start"
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.75, ease: [0.7, 0, 0.3, 1] }}
      >
        <motion.a
          href="#contact"
          className="group inline-flex items-center gap-3 bg-burnt text-white px-8 md:px-10 py-4 font-sans font-medium text-sm"
          style={{ letterSpacing: '0.12em', textTransform: 'uppercase' }}
          whileHover={{ y: -3, boxShadow: '0 12px 32px rgba(176,73,37,0.35)' }}
          whileTap={{ y: 0, boxShadow: '0 4px 12px rgba(176,73,37,0.2)' }}
          transition={{ duration: 0.3, ease: [0.7, 0, 0.3, 1] }}
          data-cursor
        >
          Book a Project
          <motion.span
            className="inline-block"
            animate={{ x: 0 }}
            whileHover={{ x: 6 }}
            transition={{ duration: 0.3, ease: [0.7, 0, 0.3, 1] }}
            aria-hidden="true"
          >
            →
          </motion.span>
        </motion.a>
      </motion.div>
    </section>
  )
}
