import { motion } from 'framer-motion'
import { practiceAreas, images } from '../data/content'
import { IconArrow } from './Icons'
import Reveal from './ui/Reveal'

const col1 = practiceAreas.slice(0, 3)
const col2 = practiceAreas.slice(3)

export default function ExpertiseGrid() {
  return (
    <section className="relative py-20 sm:py-28 overflow-hidden">
      <img src={images.business} alt="" className="absolute inset-0 w-full h-full object-cover" aria-hidden="true" />
      <div className="absolute inset-0 bg-white/92" />
      <div className="absolute top-0 left-0 right-0 h-1 gradient-gold" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal className="text-center mb-12">
          <span className="text-xs uppercase tracking-[0.25em] text-gold-600 font-semibold">Fields Of Expertise</span>
          <h2 className="font-serif text-3xl sm:text-4xl text-ink mt-3">How We Can Help</h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="grid md:grid-cols-2 gap-x-20 gap-y-4 max-w-2xl mx-auto mb-10">
            <ul className="space-y-4">
              {col1.map((area) => (
                <ExpertiseItem key={area.title} area={area} />
              ))}
            </ul>
            <ul className="space-y-4">
              {col2.map((area) => (
                <ExpertiseItem key={area.title} area={area} />
              ))}
            </ul>
          </div>
          <div className="text-center">
            <motion.a
              href="#practice-areas"
              whileHover={{ scale: 1.03 }}
              className="inline-flex items-center gap-2 px-6 py-3 border-2 border-gold-400 text-gold-700 font-semibold rounded-full hover:bg-gold-50 transition-colors"
            >
              View All Practice Areas
              <IconArrow />
            </motion.a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function ExpertiseItem({ area }) {
  return (
    <motion.li whileHover={{ x: 8 }} className="group flex items-center gap-4">
      <div className="w-10 h-10 rounded-xl overflow-hidden shrink-0 border border-gold-100">
        <img src={area.image} alt="" className="w-full h-full object-cover" />
      </div>
      <a href="#practice-areas" className="text-ink font-medium group-hover:text-gold-600 transition-colors">
        {area.title}
      </a>
    </motion.li>
  )
}
