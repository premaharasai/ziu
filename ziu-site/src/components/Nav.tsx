import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'

const links = ['Work', 'About', 'Services', 'Contact']

interface NavProps {
  visible: boolean
}

export default function Nav({ visible }: NavProps) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 100)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
  }, [menuOpen])

  return (
    <>
      <motion.nav
        className="fixed top-0 left-0 right-0 z-50 px-6 md:px-8 py-5 md:py-6 flex items-center justify-between"
        initial={{ opacity: 0 }}
        animate={{ opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.8 }}
        style={{
          backgroundColor:
            scrolled || menuOpen ? 'rgba(255,255,255,0.95)' : 'transparent',
          backdropFilter: scrolled || menuOpen ? 'blur(12px)' : 'none',
          transition: 'background-color 0.4s ease, backdrop-filter 0.4s ease',
        }}
      >
        <a href="#" aria-label="Ziu Studio — home" onClick={() => setMenuOpen(false)}>
          <img
            src="/logos/ziu-monogram-black.png"
            alt="Ziu monogram"
            className="h-7 md:h-8 w-auto object-contain"
          />
        </a>

        <ul className="hidden md:flex items-center gap-10 list-none">
          {links.map((link) => (
            <li key={link}>
              <NavLink label={link} />
            </li>
          ))}
        </ul>

        <button
          className="md:hidden eyebrow text-raisin"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((o) => !o)}
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>
      </motion.nav>

      {/* Mobile fullscreen menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-white flex flex-col items-center justify-center gap-10"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            {links.map((link, i) => (
              <motion.a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="display-serif text-raisin hover:text-burnt transition-colors duration-300"
                style={{ fontSize: 'clamp(2.5rem, 8vw, 4rem)' }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
                onClick={() => setMenuOpen(false)}
              >
                {link}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

function NavLink({ label }: { label: string }) {
  return (
    <a
      href={`#${label.toLowerCase()}`}
      className="relative eyebrow text-raisin hover:text-burnt transition-colors duration-300 group"
    >
      {label}
      <span
        className="absolute bottom-[-3px] left-0 h-px bg-burnt w-0 group-hover:w-full transition-all duration-300 ease-out"
        aria-hidden="true"
      />
    </a>
  )
}
