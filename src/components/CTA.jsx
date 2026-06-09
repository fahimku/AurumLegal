import { motion } from 'framer-motion'
import { images } from '../data/content'
import { IconArrow } from './Icons'
import Reveal from './ui/Reveal'

export default function CTA() {
  return (
    <section className="py-16 sm:py-20 px-5 sm:px-8">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl min-h-[320px] flex items-center">
            <img src={images.team} alt="" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-ink/75" />
            <div className="absolute top-0 left-0 right-0 h-1 gradient-gold" />

            <div className="relative px-8 py-14 sm:px-16 sm:py-16 text-center max-w-2xl mx-auto">
              <h2 className="font-serif text-4xl sm:text-5xl text-white mb-4 leading-tight">
                Let&apos;s Achieve the Best Outcome Together
              </h2>
              <p className="text-white/70 text-lg mb-8">
                Book a consultation with our experienced team today.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <motion.a
                  href="#inquiry"
                  whileHover={{ scale: 1.03 }}
                  className="inline-flex items-center gap-2 px-8 py-4 gradient-gold text-white font-semibold rounded-full shadow-lg"
                >
                  Book a Consultation <IconArrow />
                </motion.a>
                <motion.a
                  href="#contact"
                  whileHover={{ scale: 1.03 }}
                  className="inline-flex items-center px-8 py-4 border-2 border-white/30 text-white font-medium rounded-full hover:bg-white/10"
                >
                  Contact Us
                </motion.a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
