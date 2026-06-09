import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { practiceAreas } from '../data/content'
import { IconArrow } from './Icons'
import Reveal from './ui/Reveal'

export default function PracticeAreas() {
  const [active, setActive] = useState(0)
  const current = practiceAreas[active]

  return (
    <section id="practice-areas" className="py-24 sm:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14">
          <div>
            <div className="gold-line w-16 mb-6" />
            <span className="text-xs uppercase tracking-[0.25em] text-gold-600 font-semibold">Our Practice Areas</span>
            <h2 className="font-serif text-4xl sm:text-5xl text-ink mt-3">How We Can Help</h2>
          </div>
          <p className="text-ink-muted max-w-sm lg:text-right">
            Select a practice area to explore how our team can assist you.
          </p>
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-6 lg:gap-8">
          <Reveal className="lg:col-span-4" delay={0.1}>
            <div className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0">
              {practiceAreas.map((area, index) => (
                <motion.button
                  key={area.title}
                  onClick={() => setActive(index)}
                  whileHover={{ x: 4 }}
                  className={`flex-shrink-0 lg:flex-shrink flex items-center gap-3 text-left px-4 py-3.5 rounded-2xl border transition-all min-w-[220px] lg:min-w-0 ${
                    active === index
                      ? 'bg-gold-50 border-gold-300 shadow-md shadow-gold-500/10'
                      : 'bg-cream border-gold-50 hover:border-gold-200'
                  }`}
                >
                  <div className="w-12 h-12 rounded-xl overflow-hidden shrink-0 border border-gold-100">
                    <img src={area.image} alt="" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-gold-500 block">0{index + 1}</span>
                    <span className="font-medium text-ink text-sm">{area.title}</span>
                  </div>
                </motion.button>
              ))}
            </div>
          </Reveal>

          <Reveal className="lg:col-span-8" delay={0.15}>
            <div className="relative min-h-[420px] rounded-3xl overflow-hidden border border-gold-100 shadow-xl">
              <AnimatePresence mode="wait">
                <motion.img
                  key={active}
                  src={current.image}
                  alt={current.title}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-r from-ink/80 via-ink/50 to-ink/20" />
              <div className="absolute top-0 left-0 right-0 h-1 gradient-gold" />

              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="relative p-8 sm:p-12 flex flex-col justify-end min-h-[420px]"
                >
                  <span className="inline-block self-start px-3 py-1 rounded-full bg-gold-500/20 border border-gold-400/30 text-gold-200 text-xs font-semibold uppercase tracking-wider mb-4">
                    {current.short}
                  </span>
                  <h3 className="font-serif text-3xl sm:text-4xl text-white mb-4">{current.title}</h3>
                  <p className="text-white/80 text-lg leading-relaxed max-w-lg mb-8">{current.description}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex gap-2">
                      {practiceAreas.map((_, i) => (
                        <button
                          key={i}
                          onClick={() => setActive(i)}
                          className={`h-1.5 rounded-full transition-all ${
                            i === active ? 'w-8 bg-gold-400' : 'w-1.5 bg-white/30 hover:bg-white/50'
                          }`}
                        />
                      ))}
                    </div>
                    <motion.a
                      href="#inquiry"
                      whileHover={{ x: 4 }}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-gold-300 hover:text-gold-200"
                    >
                      Learn More <IconArrow />
                    </motion.a>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
