import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { practiceAreas } from '../data/content'
import { IconArrow } from './Icons'
import Reveal, { StaggerContainer, StaggerItem } from './ui/Reveal'

export default function Services() {
  const [expanded, setExpanded] = useState(0)

  return (
    <section id="services" className="py-24 sm:py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-14">
          <div className="gold-line w-16 mx-auto mb-6" />
          <span className="text-xs uppercase tracking-[0.25em] text-gold-600 font-semibold">Our Services</span>
          <h2 className="font-serif text-4xl sm:text-5xl text-ink mt-3">Comprehensive Legal Support</h2>
          <p className="text-ink-muted mt-4">
            From property transactions to complex disputes, we provide end-to-end legal
            services tailored to your needs.
          </p>
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-8 items-start">
          <Reveal className="relative rounded-3xl overflow-hidden aspect-[4/3] lg:aspect-auto lg:min-h-[480px] shadow-2xl shadow-gold-500/10 sticky top-28">
            <AnimatePresence mode="wait">
              <motion.img
                key={expanded}
                src={practiceAreas[expanded].image}
                alt={practiceAreas[expanded].title}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0 w-full h-full object-cover"
              />
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
            <div className="absolute top-0 left-0 right-0 h-1 gradient-gold" />
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <p className="font-serif text-2xl text-white">{practiceAreas[expanded].title}</p>
            </div>
          </Reveal>

          <StaggerContainer className="space-y-3" stagger={0.06}>
            {practiceAreas.map((area, index) => {
              const isOpen = expanded === index
              return (
                <StaggerItem key={area.title}>
                  <motion.div
                    onClick={() => setExpanded(index)}
                    whileHover={{ x: 4 }}
                    className={`cursor-pointer rounded-2xl border p-5 transition-all card-lift ${
                      isOpen
                        ? 'bg-white border-gold-300 shadow-lg shadow-gold-500/10'
                        : 'bg-white/60 border-gold-100 hover:border-gold-200'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-xl overflow-hidden shrink-0 border border-gold-100">
                        <img src={area.image} alt="" className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-serif text-lg text-ink">{area.title}</h3>
                        <AnimatePresence>
                          {isOpen && (
                            <motion.p
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="text-ink-muted text-sm mt-2 leading-relaxed overflow-hidden"
                            >
                              {area.description}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>
                      <motion.span animate={{ rotate: isOpen ? 45 : 0 }} className="text-gold-500 text-xl font-light shrink-0">+</motion.span>
                    </div>
                    {isOpen && (
                      <motion.a
                        href="#inquiry"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-gold-600 mt-4 ml-[72px]"
                      >
                        Learn More <IconArrow />
                      </motion.a>
                    )}
                  </motion.div>
                </StaggerItem>
              )
            })}
          </StaggerContainer>
        </div>
      </div>
    </section>
  )
}
