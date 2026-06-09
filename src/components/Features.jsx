import { motion } from 'framer-motion'
import { features } from '../data/content'
import { FeatureIcon } from './Icons'
import { StaggerContainer, StaggerItem } from './ui/Reveal'

export default function Features() {
  return (
    <section className="relative -mt-20 z-10 px-5 sm:px-8 pb-8">
      <div className="max-w-7xl mx-auto">
        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4" stagger={0.08}>
          {features.map((feature, index) => (
            <StaggerItem key={feature.title}>
              <motion.div
                whileHover={{ y: -6, scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="group relative bg-white rounded-2xl p-7 shadow-xl shadow-legal-950/5 border border-slate-100 hover:border-legal-200 card-shine cursor-default h-full"
              >
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-legal-100 to-transparent rounded-bl-3xl rounded-tr-2xl opacity-0 group-hover:opacity-100 transition-opacity" />

                <motion.div
                  whileHover={{ rotate: [0, -10, 10, 0] }}
                  transition={{ duration: 0.5 }}
                  className="w-12 h-12 rounded-2xl bg-gradient-to-br from-legal-600 to-legal-800 text-white flex items-center justify-center mb-5 shadow-lg shadow-legal-600/20 group-hover:from-aurum-500 group-hover:to-aurum-600 group-hover:shadow-aurum-500/20 transition-all duration-300"
                >
                  <FeatureIcon name={feature.icon} />
                </motion.div>

                <span className="text-[10px] font-bold uppercase tracking-widest text-legal-500 mb-2 block">
                  0{index + 1}
                </span>
                <h3 className="font-serif text-xl text-slate-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}
