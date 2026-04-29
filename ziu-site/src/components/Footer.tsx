import { useRef } from 'react'
import { motion, useInView } from 'motion/react'

const ctaWords = 'Book a Project'.split(' ')

export default function Footer() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <footer className="bg-white" ref={ref} id="contact">
      {/* Giant CTA — word-by-word reveal */}
      <section
        className="min-h-dvh flex items-center justify-center px-6 border-t border-raisin/10"
        aria-label="Book a project"
      >
        <a
          href="mailto:hello@ziu.studio"
          className="group display-serif text-raisin hover:text-burnt transition-colors duration-500 text-center block"
          style={{ fontSize: 'clamp(2.5rem, 8.5vw, 10.5rem)', lineHeight: 1.0 }}
          data-cursor
          aria-label="Book a project — send us an email"
        >
          {ctaWords.map((word, i) => (
            <span
              key={word}
              style={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'bottom', marginRight: '0.25em' }}
            >
              <motion.span
                style={{ display: 'inline-block' }}
                initial={{ y: '110%', opacity: 0 }}
                animate={inView ? { y: '0%', opacity: 1 } : {}}
                transition={{ duration: 1.0, delay: i * 0.14, ease: [0.7, 0, 0.3, 1] }}
              >
                {word}
              </motion.span>
            </span>
          ))}{' '}
          <span style={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'bottom' }}>
            <motion.span
              style={{ display: 'inline-block' }}
              initial={{ y: '110%', opacity: 0 }}
              animate={inView ? { y: '0%', opacity: 1 } : {}}
              transition={{ duration: 1.0, delay: ctaWords.length * 0.14, ease: [0.7, 0, 0.3, 1] }}
              className="inline-block transition-transform duration-500 group-hover:translate-x-5"
            >
              →
            </motion.span>
          </span>
        </a>
      </section>

      {/* Footer bar */}
      <motion.div
        className="border-t border-raisin/10 px-6 md:px-16 lg:px-24 py-10 md:py-12"
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.5 }}
      >
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 md:gap-6">
          <img
            src="/logos/ziu-wordmark-black.png"
            alt="Ziu Studio wordmark"
            style={{ height: '48px', width: 'auto' }}
            className="object-contain"
          />

          <p
            className="font-sans font-light text-raisin text-sm order-last md:order-none"
            style={{ opacity: 0.35, fontSize: '0.8125rem' }}
          >
            Made with care. &copy; 2026 Ziu Studio.
          </p>

          <div className="flex flex-col md:flex-row items-start md:items-center gap-5 md:gap-7">
            {[
              { label: 'hello@ziu.studio', href: 'mailto:hello@ziu.studio' },
              { label: 'Instagram', href: 'https://instagram.com/ziu.studio' },
              { label: 'LinkedIn', href: 'https://linkedin.com/company/ziu-studio' },
            ].map(({ label, href }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="eyebrow text-raisin hover:text-burnt transition-colors duration-300 group relative"
              >
                {label}
                <span className="absolute bottom-[-2px] left-0 h-px bg-burnt w-0 group-hover:w-full transition-all duration-300 ease-out" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </motion.div>
    </footer>
  )
}
