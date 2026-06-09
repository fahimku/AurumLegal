import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { galleryImages } from '../data/content'
import Reveal from './ui/Reveal'

export default function ImageGallery() {
  const [active, setActive] = useState(0)

  return (
    <section className="py-16 bg-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal className="mb-10">
          <div className="gold-line w-24 mb-6" />
          <h2 className="font-serif text-3xl sm:text-4xl text-ink">Excellence in Every Detail</h2>
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-4 lg:gap-5">
          <Reveal className="lg:col-span-7">
            <div className="relative rounded-3xl overflow-hidden aspect-[16/10] group cursor-pointer shadow-xl">
              <AnimatePresence mode="wait">
                <motion.img
                  key={active}
                  src={galleryImages[active].src}
                  alt={galleryImages[active].alt}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="w-full h-full object-cover image-zoom"
                />
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                <p className="text-white font-serif text-xl sm:text-2xl">{galleryImages[active].caption}</p>
              </div>
              <div className="absolute top-0 left-0 right-0 h-1 gradient-gold" />
            </div>
          </Reveal>

          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            {galleryImages.map((img, i) => (
              <Reveal key={img.alt} delay={i * 0.08}>
                <motion.button
                  onClick={() => setActive(i)}
                  whileHover={{ y: -4 }}
                  className={`relative rounded-2xl overflow-hidden aspect-square group text-left w-full ${
                    active === i ? 'ring-2 ring-gold-500 ring-offset-2' : ''
                  }`}
                >
                  <img src={img.src} alt={img.alt} className="w-full h-full object-cover image-zoom" />
                  <div className={`absolute inset-0 transition-colors ${
                    active === i ? 'bg-gold-500/20' : 'bg-ink/0 group-hover:bg-ink/10'
                  }`} />
                </motion.button>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
