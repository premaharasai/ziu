import { useState, useRef } from 'react'
import { motion, AnimatePresence, useInView } from 'motion/react'

const services = [
  {
    number: '01',
    name: 'AI Image & Video Production',
    description:
      'Campaign stills, product visuals, motion clips, full video. Every frame is art-directed so you never get that flat, obviously-AI look.',
  },
  {
    number: '02',
    name: 'Brand Identity',
    description:
      'Logo, visual language, colour, typography, brand systems. Built with AI. Shaped by us. Unmistakably your brand.',
  },
  {
    number: '03',
    name: 'Website Design & Development',
    description:
      'Built to reflect the quality of what you do. Not just functional — designed to convert and to impress.',
  },
  {
    number: '04',
    name: 'Strategy & Creative Direction',
    description:
      "The thinking that makes everything else work. Same mood, same quality, same standard — whether it's three images or three hundred.",
  },
]

export default function Services() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="services" className="py-24 md:py-32 px-6 md:px-16 lg:px-24 bg-white" ref={ref}>
      {/* Eyebrow slides in from left */}
      <motion.p
        className="eyebrow mb-10 md:mb-12"
        initial={{ opacity: 0, x: -24 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        What We Do
      </motion.p>

      {/* Heading: word-by-word mask reveal */}
      <h2
        className="display-serif text-raisin max-w-3xl mb-16 md:mb-20"
        style={{ fontSize: 'clamp(1.75rem, 3.5vw, 3.75rem)' }}
      >
        {'Everything your brand needs to look extraordinary, built in one place.'
          .split(' ')
          .map((word, i) => (
            <span
              key={i}
              style={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'bottom', marginRight: '0.3em' }}
            >
              <motion.span
                style={{ display: 'inline-block' }}
                initial={{ y: '110%', opacity: 0 }}
                animate={inView ? { y: '0%', opacity: 1 } : {}}
                transition={{ duration: 0.75, delay: 0.15 + i * 0.04, ease: [0.7, 0, 0.3, 1] }}
              >
                {word}
              </motion.span>
            </span>
          ))}
      </h2>

      {/* Top hairline draws in */}
      <motion.div
        className="bg-raisin mb-0"
        style={{ height: '1px', transformOrigin: 'left' }}
        initial={{ scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : {}}
        transition={{ duration: 1.0, delay: 0.1, ease: [0.7, 0, 0.3, 1] }}
      />

      <div>
        {services.map((service, i) => (
          <motion.div
            key={service.number}
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.3 + i * 0.1 }}
          >
            <ServiceRow
              service={service}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          </motion.div>
        ))}
      </div>

      <motion.p
        className="mt-14 text-center font-sans font-light text-raisin"
        style={{
          fontSize: 'clamp(0.875rem, 1.2vw, 1rem)',
          opacity: 0,
          fontStyle: 'italic',
        }}
        animate={inView ? { opacity: 0.45 } : {}}
        transition={{ duration: 1.0, delay: 0.8 }}
      >
        Each service is designed to work on its own — and even better together.
      </motion.p>
    </section>
  )
}

function ServiceRow({
  service,
  isOpen,
  onToggle,
}: {
  service: (typeof services)[0]
  isOpen: boolean
  onToggle: () => void
}) {
  return (
    <div
      className="cursor-pointer group"
      style={{ color: isOpen ? '#B04925' : '#231F20', transition: 'color 0.35s ease' }}
      onClick={onToggle}
      data-cursor
      role="button"
      tabIndex={0}
      aria-expanded={isOpen}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onToggle()}
    >
      <div className="flex items-center gap-6 md:gap-16 py-6 md:py-8">
        {/* Number ticks up from 00 on open */}
        <motion.span
          className="font-sans font-light shrink-0 tabular-nums"
          style={{ fontSize: 'clamp(0.7rem, 0.9vw, 0.8rem)', letterSpacing: '0.1em', opacity: 0.45 }}
          animate={{ opacity: isOpen ? 1 : 0.45 }}
          transition={{ duration: 0.35 }}
        >
          {service.number}
        </motion.span>

        <span
          className="display-serif flex-1"
          style={{ fontSize: 'clamp(1.1rem, 2.8vw, 2.5rem)', fontWeight: 300 }}
        >
          {service.name}
        </span>

        <motion.span
          className="font-sans text-base shrink-0 leading-none"
          style={{ opacity: 0.45 }}
          animate={{ rotate: isOpen ? 45 : 0, opacity: isOpen ? 1 : 0.45 }}
          transition={{ duration: 0.35, ease: [0.7, 0, 0.3, 1] }}
          aria-hidden="true"
        >
          +
        </motion.span>
      </div>

      {/* Hairline divider */}
      <div className="h-px bg-raisin opacity-20" />

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.7, 0, 0.3, 1] }}
            className="overflow-hidden"
          >
            <p
              className="font-sans font-light pb-8"
              style={{
                fontSize: 'clamp(0.9rem, 1.2vw, 1.05rem)',
                lineHeight: 1.8,
                color: '#B04925',
                paddingLeft: 'clamp(2rem, 5vw, 5rem)',
                maxWidth: '44rem',
              }}
            >
              {service.description}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
