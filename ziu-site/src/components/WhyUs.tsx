import { useEffect, useRef } from 'react'
import { motion, useInView, useMotionValue, useTransform, animate } from 'motion/react'

function CountUp({
  to,
  decimals = 0,
  suffix = '',
  duration = 1.8,
}: {
  to: number
  decimals?: number
  suffix?: string
  duration?: number
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })
  const count = useMotionValue(0)
  const display = useTransform(count, (v) => {
    const formatted =
      decimals > 0
        ? v.toFixed(decimals)
        : v >= 1000
        ? Math.floor(v).toLocaleString('en-US')
        : Math.floor(v).toString()
    return formatted + suffix
  })

  useEffect(() => {
    if (!inView) return
    const controls = animate(count, to, { duration, ease: 'easeOut' })
    return controls.stop
  }, [inView, count, to, duration])

  return (
    <span ref={ref}>
      <motion.span>{display}</motion.span>
    </span>
  )
}

export default function WhyUs() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const quoteWords =
    '"Most AI studios hand you a prompt and call it creative direction. We don\'t."'.split(' ')

  return (
    <section id="about" className="py-24 md:py-32 px-6 md:px-16 lg:px-24 bg-white" ref={ref}>
      {/* Pull quote — word-by-word mask reveal */}
      <blockquote
        className="display-serif text-raisin max-w-4xl mb-20 md:mb-28"
        style={{ fontSize: 'clamp(1.5rem, 3.5vw, 4rem)', lineHeight: 1.1, fontStyle: 'italic' }}
      >
        {quoteWords.map((word, i) => (
          <span
            key={i}
            style={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'bottom', marginRight: '0.3em' }}
          >
            <motion.span
              style={{ display: 'inline-block' }}
              initial={{ y: '110%', opacity: 0 }}
              animate={inView ? { y: '0%', opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: i * 0.05, ease: [0.7, 0, 0.3, 1] }}
            >
              {word}
            </motion.span>
          </span>
        ))}
      </blockquote>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
        {/* Left body copy */}
        <motion.div
          className="lg:col-span-5"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.35, ease: [0.7, 0, 0.3, 1] }}
        >
          {[
            "Ziu didn't come from chasing a trend. It came from fixing a real problem we kept running into — great products, bad visuals.",
            "We've spent the last year actually working through the messy side of AI. Not just testing tools, but building catalogs, running campaigns for multiple brands, figuring out what holds up in the real world and what doesn't. What we do now is based on that — not guesswork.",
            'Ziu is built by two people who understand both sides of the brief.',
          ].map((para, i) => (
            <motion.p
              key={i}
              className="font-sans font-light text-raisin mb-6"
              style={{ fontSize: 'clamp(0.9rem, 1.25vw, 1.1rem)', lineHeight: 1.9, opacity: 0 }}
              animate={inView ? { opacity: 0.82 } : {}}
              transition={{ duration: 0.9, delay: 0.5 + i * 0.12 }}
            >
              {para}
            </motion.p>
          ))}
        </motion.div>

        {/* Right — founder callouts with count-up stats */}
        <motion.div
          className="lg:col-span-6 lg:col-start-7 space-y-10 lg:space-y-14"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.5, ease: [0.7, 0, 0.3, 1] }}
        >
          {/* Geena */}
          <div className="border-l-2 border-burnt pl-7 py-1">
            <p
              className="font-sans font-light text-raisin mb-5"
              style={{ fontSize: 'clamp(0.875rem, 1.2vw, 1.05rem)', lineHeight: 1.85, opacity: 0.8 }}
            >
              Geena comes from building a community-first brand at scale. Not just content that
              performs, but content people connect with while marketing a major SaaS brand. That
              lens shapes every piece of work here.
            </p>
            <p className="display-serif text-burnt" style={{ fontSize: 'clamp(1.25rem, 2.2vw, 2rem)', lineHeight: 1.1 }}>
              <CountUp to={67} suffix=" episodes" />. <CountUp to={3.8} decimals={1} suffix="M impressions" />.
            </p>
          </div>

          {/* Gautam */}
          <div className="border-l-2 border-burnt pl-7 py-1">
            <p
              className="font-sans font-light text-raisin mb-5"
              style={{ fontSize: 'clamp(0.875rem, 1.2vw, 1.05rem)', lineHeight: 1.85, opacity: 0.8 }}
            >
              Gautam comes from the technical side. Years spent watching good products get
              misrepresented with bad visuals. He knows how things are actually built and how
              they should be shown.
            </p>
            <p className="display-serif text-burnt" style={{ fontSize: 'clamp(1.25rem, 2.2vw, 2rem)', lineHeight: 1.1 }}>
              Certified gemologist. <CountUp to={1500} suffix="+" /> pieces from sketch to production.
            </p>
          </div>
        </motion.div>
      </div>

      {/* Closing line */}
      <motion.div
        className="mt-20 md:mt-28"
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.9, delay: 0.65, ease: [0.7, 0, 0.3, 1] }}
      >
        {/* Hairline draws in */}
        <motion.div
          className="bg-raisin mb-12"
          style={{ height: '1px', opacity: 0.15, transformOrigin: 'left' }}
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : {}}
          transition={{ duration: 1.2, delay: 0.6, ease: [0.7, 0, 0.3, 1] }}
        />
        <p
          className="display-serif text-raisin text-center"
          style={{ fontSize: 'clamp(1.4rem, 3vw, 3.25rem)' }}
        >
          Ziu sits right in between those two worlds.
        </p>
        <p
          className="font-sans font-light text-raisin text-center mt-4"
          style={{ fontSize: 'clamp(0.875rem, 1.1vw, 1rem)', lineHeight: 1.8, opacity: 0.45, fontStyle: 'italic' }}
        >
          We don't just make things look good. We make sure the creative holds up to the product.
        </p>
      </motion.div>
    </section>
  )
}
