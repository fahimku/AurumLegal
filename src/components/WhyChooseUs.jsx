import { motion } from 'framer-motion'
import { whyChooseUs } from '../data/content'
import { FeatureIcon } from './Icons'
import Reveal, { StaggerContainer, StaggerItem } from './ui/Reveal'

export default function WhyChooseUs() {
  return (
    <section className="py-24 sm:py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-14">
          <div className="gold-line w-16 mx-auto mb-6" />
          <span className="text-xs uppercase tracking-[0.25em] text-gold-600 font-semibold">Why Choose Us</span>
          <h2 className="font-serif text-4xl sm:text-5xl text-ink mt-3">Built on Trust & Excellence</h2>
        </Reveal>

        <StaggerContainer className="grid md:grid-cols-3 gap-6" stagger={0.1}>
          {whyChooseUs.map((item, index) => (
            <StaggerItem key={item.title}>
              <motion.div
                whileHover={{ y: -8 }}
                className="group bg-white rounded-3xl overflow-hidden border border-gold-100 card-lift h-full"
              >
                <div className="relative h-48 overflow-hidden">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover image-zoom" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/40 to-transparent" />
                  <div className="absolute top-4 left-4 w-10 h-10 rounded-xl gradient-gold text-white flex items-center justify-center shadow-lg">
                    <FeatureIcon name={item.icon} />
                  </div>
                </div>
                <div className="p-7">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-gold-500 mb-2 block">
                    0{index + 1}
                  </span>
                  <h3 className="font-serif text-xl text-ink mb-2">{item.title}</h3>
                  <p className="text-ink-muted text-sm leading-relaxed">{item.description}</p>
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}
