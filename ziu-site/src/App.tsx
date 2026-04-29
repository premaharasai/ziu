import { useState, useEffect } from 'react'
import Lenis from 'lenis'
import { MotionConfig, useReducedMotion } from 'motion/react'
import Loader from './components/Loader'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Services from './components/Services'
import Principles from './components/Principles'
import Process from './components/Process'
import WhyUs from './components/WhyUs'
import Promise from './components/Promise'
import WorkGrid from './components/WorkGrid'
import Footer from './components/Footer'
import CustomCursor from './components/CustomCursor'
import ScrollProgress from './components/ScrollProgress'

export default function App() {
  const [loaderDone, setLoaderDone] = useState(false)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    if (!loaderDone) return

    const lenis = new Lenis({
      duration: 1.4,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    })

    const raf = (time: number) => {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }
    requestAnimationFrame(raf)

    return () => lenis.destroy()
  }, [loaderDone])

  useEffect(() => {
    document.body.style.overflow = loaderDone ? 'auto' : 'hidden'
  }, [loaderDone])

  return (
    <MotionConfig
      reducedMotion={prefersReducedMotion ? 'always' : 'never'}
      transition={{ ease: [0.7, 0, 0.3, 1] }}
    >
      <ScrollProgress />
      <CustomCursor />
      <Loader onComplete={() => setLoaderDone(true)} />

      <div
        style={{
          opacity: loaderDone ? 1 : 0,
          transition: 'opacity 0.6s cubic-bezier(0.7,0,0.3,1)',
        }}
      >
        <Nav visible={loaderDone} />
        <main>
          <Hero visible={loaderDone} />
          <Services />
          <Principles />
          <Process />
          <WhyUs />
          <Promise />
          <WorkGrid />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  )
}
