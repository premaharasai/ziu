import { useRef, useState } from 'react'
import { motion, useInView, useScroll, useTransform, AnimatePresence } from 'motion/react'
import Marquee from './Marquee'

const images = [
  { src: '/work/model-01.jpg', alt: 'Model editorial portrait', caption: 'Campaign Visual', category: 'AI Image', aspect: 'portrait' },
  { src: '/work/model-02.jpg', alt: 'Model fashion editorial', caption: 'Brand Campaign', category: 'AI Image', aspect: 'portrait' },
  { src: '/work/model-03.jpg', alt: 'Editorial look', caption: 'Editorial Look', category: 'AI Image', aspect: 'square' },
  { src: '/work/model-04.jpg', alt: 'Fashion portrait', caption: 'Campaign Visual', category: 'AI Image', aspect: 'portrait' },
  { src: '/work/model-05.jpg', alt: 'Model campaign shot', caption: 'Brand Campaign', category: 'AI Image', aspect: 'landscape' },
  { src: '/work/model-06.jpg', alt: 'Editorial fashion', caption: 'Editorial Look', category: 'AI Image', aspect: 'portrait' },
  { src: '/work/model-07.jpg', alt: 'Model portrait study', caption: 'Portrait Study', category: 'AI Image', aspect: 'square' },
  { src: '/work/model-08.jpg', alt: 'Fashion campaign visual', caption: 'Campaign Visual', category: 'AI Image', aspect: 'portrait' },
  { src: '/work/model-09.jpg', alt: 'Brand editorial', caption: 'Brand Editorial', category: 'AI Image', aspect: 'landscape' },
]

const aspectMap: Record<string, string> = {
  portrait: 'aspect-[3/4]',
  landscape: 'aspect-[4/3]',
  square: 'aspect-square',
}

function GridItem({ image, index }: { image: (typeof images)[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const [loaded, setLoaded] = useState(false)
  const [lightbox, setLightbox] = useState(false)

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const yParallax = useTransform(scrollYProgress, [0, 1], [index % 2 === 0 ? 30 : -30, index % 2 === 0 ? -30 : 30])

  return (
    <>
      <motion.div
        ref={ref}
        className="relative overflow-hidden cursor-pointer"
        initial="rest"
        whileHover="hover"
        animate="rest"
        onClick={() => setLightbox(true)}
      >
        {/* Clip-path wipe reveal */}
        <motion.div
          className={`w-full ${aspectMap[image.aspect]} overflow-hidden bg-raisin/5`}
          initial={{ clipPath: 'inset(100% 0 0 0)' }}
          animate={inView ? { clipPath: 'inset(0% 0 0 0)' } : { clipPath: 'inset(100% 0 0 0)' }}
          transition={{ duration: 1.2, delay: (index % 3) * 0.1, ease: [0.7, 0, 0.3, 1] }}
        >
          {/* Shimmer placeholder until image loads */}
          {!loaded && (
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
              animate={{ x: ['-100%', '100%'] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
            />
          )}
          <motion.img
            src={image.src}
            alt={image.alt}
            loading={index < 3 ? 'eager' : 'lazy'}
            decoding="async"
            className="w-full h-full object-cover"
            style={{ y: yParallax }}
            variants={{ rest: { scale: 1 }, hover: { scale: 1.06 } }}
            transition={{ duration: 0.9, ease: [0.7, 0, 0.3, 1] }}
            onLoad={() => setLoaded(true)}
          />
        </motion.div>

        {/* Gradient overlay + caption on hover */}
        <motion.div
          className="absolute inset-0 flex flex-col justify-end p-4 pointer-events-none"
          style={{ background: 'linear-gradient(to top, rgba(35,31,32,0.65) 0%, transparent 55%)' }}
          variants={{ rest: { opacity: 0 }, hover: { opacity: 1 } }}
          transition={{ duration: 0.4 }}
        >
          <motion.p
            className="font-sans font-medium text-white text-sm leading-tight"
            variants={{ rest: { y: 6, opacity: 0 }, hover: { y: 0, opacity: 1 } }}
            transition={{ duration: 0.35, delay: 0.05 }}
          >
            {image.caption}
          </motion.p>
          <motion.p
            className="eyebrow text-white mt-1"
            style={{ fontSize: '0.56rem', opacity: 0.6 }}
            variants={{ rest: { y: 6, opacity: 0 }, hover: { y: 0, opacity: 0.6 } }}
            transition={{ duration: 0.35, delay: 0.1 }}
          >
            {image.category}
          </motion.p>
        </motion.div>

        {/* Corner expand icon */}
        <motion.div
          className="absolute top-3 right-3 w-7 h-7 rounded-full bg-white/90 flex items-center justify-center pointer-events-none"
          variants={{ rest: { opacity: 0, scale: 0.7 }, hover: { opacity: 1, scale: 1 } }}
          transition={{ duration: 0.3 }}
        >
          <span className="text-raisin" style={{ fontSize: '0.65rem', lineHeight: 1 }}>↗</span>
        </motion.div>
      </motion.div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            className="fixed inset-0 z-[500] flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={() => setLightbox(false)}
          >
            <motion.div
              className="absolute inset-0 bg-raisin/90 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            <motion.img
              src={image.src}
              alt={image.alt}
              className="relative z-10 max-w-[90vw] max-h-[90dvh] object-contain shadow-2xl"
              initial={{ scale: 0.88, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 10 }}
              transition={{ duration: 0.45, ease: [0.7, 0, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
            />
            <button
              className="absolute top-6 right-6 z-20 eyebrow text-white opacity-60 hover:opacity-100 transition-opacity"
              onClick={() => setLightbox(false)}
              aria-label="Close"
            >
              Close
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default function WorkGrid() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="py-24 md:py-32 bg-white" ref={ref}>
      <Marquee text="EVERYTHING YOU SEE HERE WAS MADE WITH AI" speed={28} />

      <div className="px-6 md:px-16 lg:px-24 mt-16 md:mt-20">
        <motion.p
          className="font-sans font-light text-raisin mb-14 md:mb-16 max-w-md"
          style={{ fontSize: 'clamp(0.9rem, 1.2vw, 1rem)', lineHeight: 1.75, opacity: 0, fontStyle: 'italic' }}
          animate={inView ? { opacity: 0.45 } : {}}
          transition={{ duration: 0.9, delay: 0.1 }}
        >
          We're not hiding that. We're proud of it — because this is what AI looks like when the
          right people are behind it.
        </motion.p>

        <div className="columns-2 md:columns-3 gap-3 md:gap-4">
          {images.map((image, i) => (
            <div key={i} className="mb-3 md:mb-4 break-inside-avoid">
              <GridItem image={image} index={i} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
