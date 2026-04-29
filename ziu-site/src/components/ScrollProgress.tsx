import { useScroll, motion } from 'motion/react'

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  return (
    <motion.div
      className="fixed top-0 left-0 right-0 z-[200] bg-burnt"
      style={{ height: '2px', scaleX: scrollYProgress, transformOrigin: 'left' }}
    />
  )
}
