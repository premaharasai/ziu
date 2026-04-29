import { useRef } from 'react'
import { motion, useInView, useScroll, useTransform } from 'motion/react'
import Marquee from './Marquee'

const images = [
  {
    src: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    alt: 'Editorial fashion portrait with dramatic high-contrast lighting',
    caption: 'Campaign Visual',
    category: 'AI Image',
    aspect: 'portrait',
  },
  {
    src: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?w=800&q=80',
    alt: 'Minimalist product on a clean ivory surface',
    caption: 'Product Visual',
    category: 'AI Image',
    aspect: 'square',
  },
  {
    src: 'https://images.unsplash.com/photo-1618220252344-8ec99ec624b1?w=800&q=80',
    alt: 'Architectural interior with warm directional light and raw materials',
    caption: 'Interior Study',
    category: 'AI Image',
    aspect: 'landscape',
  },
  {
    src: 'https://images.unsplash.com/photo-1608501078713-8e445a709b39?w=800&q=80',
    alt: 'Rich earth-tone abstract texture with layered depth',
    caption: 'Texture Series',
    category: 'AI Image',
    aspect: 'portrait',
  },
  {
    src: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&q=80',
    alt: 'Editorial fashion shot with layered fabric and muted palette',
    caption: 'Brand Campaign',
    category: 'AI Image',
    aspect: 'landscape',
  },
  {
    src: 'https://images.unsplash.com/photo-1603205431166-24e63f8da6b2?w=800&q=80',
    alt: 'Luxury skincare product arranged on marble with soft shadow',
    caption: 'E-commerce Shot',
    category: 'AI Image',
    aspect: 'square',
  },
  {
    src: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80',
    alt: 'Modern residential architecture framed against pale sky',
    caption: 'Architecture Study',
    category: 'AI Image',
    aspect: 'portrait',
  },
  {
    src: 'https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?w=800&q=80',
    alt: 'Abstract composition with warm gradients and soft organic form',
    caption: 'Brand Texture',
    category: 'AI Image',
    aspect: 'landscape',
  },
  {
    src: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=800&q=80',
    alt: 'Clean fashion editorial look against a neutral backdrop',
    caption: 'Editorial Look',
    category: 'AI Image',
    aspect: 'square',
  },
]

const aspectMap: Record<string, string> = {
  portrait: 'aspect-[3/4]',
  landscape: 'aspect-[4/3]',
  square: 'aspect-square',
}

function GridItem({ image, index }: { image: (typeof images)[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  // Subtle parallax — each image shifts at a slightly different rate
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const yParallax = useTransform(scrollYProgress, [0, 1], [index % 2 === 0 ? 20 : -20, index % 2 === 0 ? -20 : 20])

  return (
    <motion.div
      ref={ref}
      className="relative overflow-hidden"
      initial="rest"
      whileHover="hover"
      animate="rest"
    >
      {/* Clip-path reveal on scroll enter */}
      <motion.div
        className={`w-full ${aspectMap[image.aspect]} overflow-hidden`}
        initial={{ clipPath: 'inset(100% 0 0 0)' }}
        animate={inView ? { clipPath: 'inset(0% 0 0 0)' } : { clipPath: 'inset(100% 0 0 0)' }}
        transition={{ duration: 1.1, delay: (index % 3) * 0.12, ease: [0.7, 0, 0.3, 1] }}
      >
        <motion.img
          src={image.src}
          alt={image.alt}
          loading={index < 3 ? 'eager' : 'lazy'}
          decoding="async"
          className="w-full h-full object-cover"
          style={{ y: yParallax }}
          variants={{ rest: { scale: 1 }, hover: { scale: 1.04 } }}
          transition={{ duration: 0.8, ease: [0.7, 0, 0.3, 1] }}
        />
      </motion.div>

      {/* Caption — fades in on hover via variant propagation */}
      <motion.div
        className="absolute inset-0 flex flex-col justify-end p-4 pointer-events-none"
        style={{ background: 'linear-gradient(to top, rgba(35,31,32,0.5) 0%, transparent 55%)' }}
        variants={{ rest: { opacity: 0 }, hover: { opacity: 1 } }}
        transition={{ duration: 0.35 }}
      >
        <p className="font-sans font-medium text-white text-sm leading-tight">{image.caption}</p>
        <p className="eyebrow text-white mt-1" style={{ fontSize: '0.56rem', opacity: 0.6 }}>
          {image.category}
        </p>
      </motion.div>
    </motion.div>
  )
}

export default function WorkGrid() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="py-24 md:py-32 bg-white" ref={ref}>
      {/* Marquee banner — replaces static eyebrow */}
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
