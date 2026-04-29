import { motion } from 'motion/react'

interface MarqueeProps {
  text: string
  speed?: number
}

export default function Marquee({ text, speed = 22 }: MarqueeProps) {
  const unit = text + ' ——— '
  const repeated = Array(8).fill(unit).join('')

  return (
    <div className="overflow-hidden border-t border-b border-raisin/10 py-5 my-0">
      <motion.div
        style={{ display: 'flex', whiteSpace: 'nowrap', width: 'max-content' }}
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: speed, repeat: Infinity, ease: 'linear' }}
      >
        {/* Two identical copies — animate to -50% for a seamless loop */}
        {[0, 1].map((half) => (
          <span key={half} className="eyebrow" style={{ paddingRight: '0' }}>
            {repeated}
          </span>
        ))}
      </motion.div>
    </div>
  )
}
