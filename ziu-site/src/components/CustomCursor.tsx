import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'

export default function CustomCursor() {
  const [isHovering, setIsHovering] = useState(false)
  const [isClicking, setIsClicking] = useState(false)
  const mouseX = useMotionValue(-100)
  const mouseY = useMotionValue(-100)

  // Dot — fast
  const dotX = useSpring(mouseX, { stiffness: 800, damping: 50, mass: 0.2 })
  const dotY = useSpring(mouseY, { stiffness: 800, damping: 50, mass: 0.2 })

  // Ring — lags behind for trail effect
  const ringX = useSpring(mouseX, { stiffness: 120, damping: 22, mass: 0.6 })
  const ringY = useSpring(mouseY, { stiffness: 120, damping: 22, mass: 0.6 })

  const isTouchRef = useRef(
    typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches
  )

  useEffect(() => {
    if (isTouchRef.current) return

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
    }
    const onDown = () => setIsClicking(true)
    const onUp = () => setIsClicking(false)
    const onEnter = () => setIsHovering(true)
    const onLeave = () => setIsHovering(false)

    document.addEventListener('mousemove', onMove)
    document.addEventListener('mousedown', onDown)
    document.addEventListener('mouseup', onUp)

    const attach = () => {
      document.querySelectorAll('a, button, [data-cursor]').forEach((el) => {
        el.addEventListener('mouseenter', onEnter)
        el.addEventListener('mouseleave', onLeave)
      })
    }

    attach()
    const obs = new MutationObserver(attach)
    obs.observe(document.body, { childList: true, subtree: true })

    return () => {
      document.removeEventListener('mousemove', onMove)
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('mouseup', onUp)
      obs.disconnect()
    }
  }, [mouseX, mouseY])

  if (isTouchRef.current) return null

  return (
    <>
      {/* Lagging ring */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9998] rounded-full border border-burnt"
        style={{ x: ringX, y: ringY, translateX: '-50%', translateY: '-50%' }}
        animate={{
          width: isHovering ? 52 : isClicking ? 18 : 36,
          height: isHovering ? 52 : isClicking ? 18 : 36,
          opacity: isHovering ? 0.5 : 0.3,
          borderColor: isHovering ? '#B04925' : '#231F20',
        }}
        transition={{ duration: 0.3, ease: [0.7, 0, 0.3, 1] }}
      />

      {/* Fast dot */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999]"
        style={{ x: dotX, y: dotY, translateX: '-50%', translateY: '-50%' }}
      >
        <motion.div
          className="rounded-full bg-burnt"
          animate={{
            width: isHovering ? 6 : isClicking ? 12 : 6,
            height: isHovering ? 6 : isClicking ? 12 : 6,
            opacity: isClicking ? 0.9 : 1,
          }}
          transition={{ duration: 0.2, ease: [0.7, 0, 0.3, 1] }}
        />
      </motion.div>
    </>
  )
}
