import { motion } from 'framer-motion'
import { heroValueProps, images } from '../data/content'
import { FeatureIcon, IconArrow } from './Icons'

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen bg-white overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full hidden lg:block">
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative h-full"
        >
          <img src={images.hero} alt="Justice scales" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/20 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-white/30 to-transparent" />
        </motion.div>
        <div className="absolute top-0 left-0 w-1 h-full gradient-gold" />
      </div>

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 pt-32 pb-12 lg:pb-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[70vh]">
          <div className="lg:pr-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-gold-50 border border-gold-200 rounded-full mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-gold-500" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-700">
                Trusted Australian Law Firm
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="font-serif text-5xl sm:text-6xl lg:text-7xl text-ink leading-[1.08] mb-6"
            >
              Trusted Legal Solutions
              <span className="block gradient-text-gold italic mt-2">Tailored for You.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-lg text-ink-muted max-w-xl leading-relaxed mb-10"
            >
              Aurum Legal Solutions is a client-focused law firm in Australia, delivering
              practical, strategic and cost-effective legal advice across a wide range of
              practice areas.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65 }}
              className="flex flex-wrap gap-4"
            >
              <motion.a
                href="#inquiry"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 px-8 py-4 gradient-gold text-white font-semibold rounded-full shadow-lg shadow-gold-500/25"
              >
                Book a Consultation
                <IconArrow />
              </motion.a>
              <motion.a
                href="#services"
                whileHover={{ scale: 1.03 }}
                className="inline-flex items-center gap-2 px-8 py-4 border-2 border-ink/10 text-ink font-medium rounded-full hover:border-gold-400 hover:text-gold-700 transition-all"
              >
                Our Services
              </motion.a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            className="lg:hidden relative rounded-3xl overflow-hidden aspect-[4/3] shadow-2xl shadow-gold-500/10"
          >
            <img src={images.hero} alt="Justice scales" className="w-full h-full object-cover" />
            <div className="absolute bottom-0 left-0 right-0 h-1 gradient-gold" />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-12 lg:mt-16"
        >
          <div className="bg-cream border border-gold-100 rounded-3xl overflow-hidden shadow-xl shadow-gold-500/5">
            <div className="grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gold-100">
              {heroValueProps.map((prop, i) => (
                <motion.div
                  key={prop.title}
                  whileHover={{ backgroundColor: '#fff' }}
                  className="flex items-center gap-4 p-6 sm:p-8 transition-colors"
                >
                  <div className="w-12 h-12 rounded-2xl gradient-gold text-white flex items-center justify-center shrink-0">
                    <FeatureIcon name={prop.icon} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-ink text-sm mb-0.5">{prop.title}</h3>
                    <p className="text-ink-muted text-xs leading-snug">{prop.subtitle}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
