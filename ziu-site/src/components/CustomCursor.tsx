import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'

export default function CustomCursor() {
  const [isHovering, setIsHovering] = useState(false)
  const mouseX = useMotionValue(-100)
  const mouseY = useMotionValue(-100)

  const springX = useSpring(mouseX, { stiffness: 600, damping: 45, mass: 0.3 })
  const springY = useSpring(mouseY, { stiffness: 600, damping: 45, mass: 0.3 })

  const isTouchRef = useRef(
    typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches
  )

  useEffect(() => {
    if (isTouchRef.current) return

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
    }

    const onEnter = () => setIsHovering(true)
    const onLeave = () => setIsHovering(false)

    document.addEventListener('mousemove', onMove)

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
      obs.disconnect()
    }
  }, [mouseX, mouseY])

  if (isTouchRef.current) return null

  return (
    <motion.div
      className="fixed top-0 left-0 pointer-events-none z-[9999]"
      style={{ x: springX, y: springY, translateX: '-50%', translateY: '-50%' }}
    >
      <motion.div
        className="rounded-full bg-burnt"
        animate={{
          width: isHovering ? 36 : 8,
          height: isHovering ? 36 : 8,
          opacity: isHovering ? 0.25 : 1,
        }}
        transition={{ duration: 0.25, ease: [0.7, 0, 0.3, 1] }}
      />
    </motion.div>
  )
}
